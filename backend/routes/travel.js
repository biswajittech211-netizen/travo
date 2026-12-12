const express = require('express');
const router = express.Router();
const TravelOption = require('../models/TravelOption');
const Provider = require('../models/Provider');
const Destination = require('../models/Destination');

// Helper to escape user-provided strings before building RegExp
const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const REDBUS_SLUGS = {
  bengaluru: 'bangalore'
};

const formatRedbusDate = (dateStr) => {
  if (!dateStr) return '';
  const parts = String(dateStr).split('-');
  if (parts.length !== 3) return dateStr;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthIdx = Number(parts[1]) - 1;
  if (monthIdx < 0 || monthIdx > 11) return dateStr;
  return `${parts[2].padStart(2, '0')}-${months[monthIdx]}-${parts[0]}`;
};

const buildRedbusUrl = (source, destination, date) => {
  const toSlug = (city) => {
    const clean = city.trim().toLowerCase();
    return REDBUS_SLUGS[clean] || clean.replace(/\s+/g, '-');
  };
  const formattedDate = formatRedbusDate(date);
  return `https://www.redbus.in/bus-tickets/${toSlug(source)}-to-${toSlug(destination)}?fromCityName=${encodeURIComponent(source.trim())}&toCityName=${encodeURIComponent(destination.trim())}&onwardDate=${encodeURIComponent(formattedDate)}`;
};

// Helper to convert duration string (e.g. "7h 30m") to minutes for sorting
const parseDurationToMinutes = (durationStr, mode) => {
  if (!durationStr) return 999999;
  if (mode === 'cab' || mode === 'car_rental') return 0; // flexible/day based
  
  let minutes = 0;
  const hourMatch = durationStr.match(/(\d+)\s*h/);
  const minMatch = durationStr.match(/(\d+)\s*m/);
  
  if (hourMatch) minutes += parseInt(hourMatch[1], 10) * 60;
  if (minMatch) minutes += parseInt(minMatch[1], 10);
  return minutes;
};

// @route   GET api/travel/search
// @desc    Search and compare travel options
// @access  Public
router.get('/search', async (req, res) => {
  try {
    const {
      mode,
      source,
      destination,
      date,
      minPrice,
      maxPrice,
      rating,
      departureTimeBracket, // 'morning', 'afternoon', 'evening', 'night'
      provider, // Comma-separated names
      // Mode-specific filters
      ac, // bus
      sleeper, // bus
      trainClass, // train
      flightStops, // flight
      vehicleCategory, // cab
      transmission, // car_rental
      seatingCapacity // car_rental
    } = req.query;

    // Validation
    if (!mode || !source || !destination || !date) {
      return res.status(400).json({ message: 'Please provide mode, source, destination, and date.' });
    }

    if (source.trim().toLowerCase() === destination.trim().toLowerCase()) {
      return res.status(400).json({ message: 'Source and Destination cannot be the same.' });
    }

    const srcClean = source.trim();
    const destClean = destination.trim();

    // Build DB Query
    const query = {
      mode,
      source: { $regex: new RegExp(`^${escapeRegExp(srcClean)}$`, 'i') },
      destination: { $regex: new RegExp(`^${escapeRegExp(destClean)}$`, 'i') }
    };

    const isLiveRedbus =
      mode === 'bus' &&
      srcClean.toLowerCase() === 'bhubaneswar' &&
      destClean.toLowerCase() === 'bengaluru';

    // Sync live Redbus data for Bhubaneswar -> Bengaluru Bus while preserving existing _ids
    if (isLiveRedbus) {
      try {
        const fs = require('fs');
        const path = require('path');
        const liveDataPath = path.join(__dirname, '../redbus_live_data.json');
        if (fs.existsSync(liveDataPath)) {
          const liveData = JSON.parse(fs.readFileSync(liveDataPath, 'utf8'));
          const bookingUrl = buildRedbusUrl('Bhubaneswar', 'Bengaluru', date);

          await Promise.all(
            liveData.map((item, idx) =>
              TravelOption.findOneAndUpdate(
                {
                  mode: 'bus',
                  provider: item.operator,
                  source: 'Bhubaneswar',
                  destination: 'Bengaluru',
                  departureTime: item.departureTime
                },
                {
                  $set: {
                    arrivalTime: item.arrivalTime,
                    duration: item.duration,
                    price: item.price,
                    rating: item.rating,
                    bookingUrl,
                    available: true,
                    details: {
                      ac: item.type.toLowerCase().includes('a/c') || item.type.toLowerCase().includes('ac'),
                      sleeper: item.type.toLowerCase().includes('sleeper'),
                      busType: item.type
                    }
                  },
                  $setOnInsert: {
                    seatsAvailable: 6 + ((idx * 3) % 12)
                  }
                },
                { upsert: true, new: true }
              )
            )
          );
        }
      } catch (err) {
        console.error('Error updating database with live Redbus prices:', err);
      }
    }

    const rawOptions = await TravelOption.find(query);
    const variationPercent = Math.sin(Date.now() / 60000) * 0.03; // deterministic per minute

    // Convert Mongoose documents to plain objects (flattening Map fields like train fares)
    let options = rawOptions.map(opt => {
      const optObj = opt.toObject ? opt.toObject({ flattenMaps: true }) : { ...opt };

      if (!isLiveRedbus) {
        optObj.price = Math.round(optObj.price * (1 + variationPercent));
        if (optObj.details?.fares && typeof optObj.details.fares === 'object') {
          const adjustedFares = {};
          for (const [cls, fare] of Object.entries(optObj.details.fares)) {
            adjustedFares[cls] = Math.round(fare * (1 + variationPercent));
          }
          optObj.details.fares = adjustedFares;
        }
        if (optObj.mode === 'bus' && optObj.provider === 'RedBus') {
          optObj.bookingUrl = buildRedbusUrl(optObj.source, optObj.destination, date);
        }
      }
      optObj.isLive = isLiveRedbus;
      return optObj;
    });

    // Mode-specific train class adjustment before price filters so maxPrice filters the selected class fare
    if (mode === 'train' && trainClass && trainClass !== 'undefined') {
      options = options.filter(opt => opt.details?.classOptions?.includes(trainClass));
      options = options.map(opt => {
        if (opt.details?.fares && opt.details.fares[trainClass] !== undefined) {
          return { ...opt, price: opt.details.fares[trainClass] };
        }
        return opt;
      });
    }

    // Filter results programmatically
    if (minPrice && !Number.isNaN(Number(minPrice))) {
      options = options.filter(opt => opt.price >= Number(minPrice));
    }
    if (maxPrice && !Number.isNaN(Number(maxPrice))) {
      options = options.filter(opt => opt.price <= Number(maxPrice));
    }
    if (rating && !Number.isNaN(Number(rating))) {
      options = options.filter(opt => opt.rating >= Number(rating));
    }

    // Provider filter
    if (provider && provider !== 'undefined') {
      const providerList = provider.split(',').map(p => p.trim().toLowerCase()).filter(Boolean);
      if (providerList.length > 0) {
        options = options.filter(opt => providerList.includes(opt.provider.toLowerCase()));
      }
    }

    // Departure time bracket filter
    if (departureTimeBracket && departureTimeBracket !== 'undefined') {
      options = options.filter(opt => {
        if (opt.departureTime === 'Flexi Time' || opt.departureTime === 'Self-Pickup') return true;
        const parts = opt.departureTime.split(':').map(Number);
        if (parts.length < 2 || Number.isNaN(parts[0])) return true;
        const timeVal = parts[0] + (parts[1] || 0) / 60;

        if (departureTimeBracket === 'night' && timeVal >= 0 && timeVal < 5) return true;
        if (departureTimeBracket === 'morning' && timeVal >= 5 && timeVal < 12) return true;
        if (departureTimeBracket === 'afternoon' && timeVal >= 12 && timeVal < 17) return true;
        if (departureTimeBracket === 'evening' && timeVal >= 17 && timeVal < 24) return true;
        return false;
      });
    }

    // Mode-specific filtering
    if (mode === 'bus') {
      if (ac === 'true' || ac === 'false') {
        const isAc = ac === 'true';
        options = options.filter(opt => opt.details?.ac === isAc);
      }
      if (sleeper === 'true' || sleeper === 'false') {
        const isSleeper = sleeper === 'true';
        options = options.filter(opt => opt.details?.sleeper === isSleeper);
      }
    } else if (mode === 'flight') {
      if (flightStops !== undefined && flightStops !== '' && flightStops !== 'undefined' && !Number.isNaN(Number(flightStops))) {
        options = options.filter(opt => opt.details?.stops === Number(flightStops));
      }
    } else if (mode === 'cab') {
      if (vehicleCategory && vehicleCategory !== 'undefined') {
        options = options.filter(opt => opt.details?.vehicleCategory === vehicleCategory);
      }
    } else if (mode === 'car_rental') {
      if (transmission && transmission !== 'undefined') {
        options = options.filter(opt => opt.details?.transmission === transmission);
      }
      if (seatingCapacity && seatingCapacity !== 'undefined' && !Number.isNaN(Number(seatingCapacity))) {
        options = options.filter(opt => opt.details?.seatingCapacity === Number(seatingCapacity));
      }
    }

    // Apply Sorting
    const sort = req.query.sort || 'cheapest';
    if (sort === 'cheapest') {
      options.sort((a, b) => a.price - b.price);
    } else if (sort === 'expensive') {
      options.sort((a, b) => b.price - a.price);
    } else if (sort === 'highest_rated') {
      options.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'earliest') {
      options.sort((a, b) => {
        if (a.departureTime === 'Flexi Time' || a.departureTime === 'Self-Pickup') return 1;
        if (b.departureTime === 'Flexi Time' || b.departureTime === 'Self-Pickup') return -1;
        return a.departureTime.localeCompare(b.departureTime);
      });
    } else if (sort === 'fastest') {
      options.sort((a, b) => parseDurationToMinutes(a.duration, mode) - parseDurationToMinutes(b.duration, mode));
    }

    res.json(options);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/travel/destinations
// @desc    Get popular destinations
// @access  Public
router.get('/destinations', async (req, res) => {
  try {
    const list = await Destination.find({ popular: true });
    res.json(list);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/travel/providers
// @desc    Get all providers
// @access  Public
router.get('/providers', async (req, res) => {
  try {
    const list = await Provider.find({});
    res.json(list);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/travel/:id
// @desc    Get travel option by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const option = await TravelOption.findById(req.id || req.params.id);
    if (!option) {
      return res.status(404).json({ message: 'Travel option not found' });
    }
    res.json(option);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/travel
// @desc    Create a travel option
// @access  Public (for demo purpose, normally private/admin)
router.post('/', async (req, res) => {
  try {
    const newOption = new TravelOption(req.body);
    const saved = await newOption.save();
    res.json(saved);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT api/travel/:id
// @desc    Update a travel option
// @access  Public (for demo purpose)
router.put('/:id', async (req, res) => {
  try {
    const updated = await TravelOption.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/travel/:id
// @desc    Delete a travel option
// @access  Public (for demo purpose)
router.delete('/:id', async (req, res) => {
  try {
    await TravelOption.findByIdAndDelete(req.params.id);
    res.json({ message: 'Travel option deleted successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
