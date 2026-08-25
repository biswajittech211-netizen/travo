const express = require('express');
const router = express.Router();
const TravelOption = require('../models/TravelOption');
const Provider = require('../models/Provider');
const Destination = require('../models/Destination');

// Helper to convert duration string (e.g. "7h 30m") to minutes for sorting
const parseDurationToMinutes = (durationStr, mode) => {
  if (!durationStr) return 999999;
  if (mode === 'cab' || mode === 'car_rental') return 0; // flexible/day based
  
  let minutes = 0;
  const hourMatch = durationStr.match(/(\d+)\s*h/);
  const minMatch = durationStr.match(/(\d+)\s*m/);
  
  if (hourMatch) minutes += parseInt(hourMatch[1]) * 60;
  if (minMatch) minutes += parseInt(minMatch[1]);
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
      passengers = 1,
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

    // Build DB Query
    let query = {
      mode,
      source: { $regex: new RegExp(`^${source.trim()}$`, 'i') },
      destination: { $regex: new RegExp(`^${destination.trim()}$`, 'i') }
    };

    // Live real-time price fetching from Redbus for Bhubaneswar -> Bengaluru Bus
    if (mode === 'bus' && source.trim().toLowerCase() === 'bhubaneswar' && destination.trim().toLowerCase() === 'bengaluru') {
      try {
        const fs = require('fs');
        const path = require('path');
        const liveDataPath = path.join(__dirname, '../redbus_live_data.json');
        if (fs.existsSync(liveDataPath)) {
          const liveData = JSON.parse(fs.readFileSync(liveDataPath, 'utf8'));
          
          // Clear existing bus options for this route in MongoDB
          await TravelOption.deleteMany({
            mode: 'bus',
            source: { $regex: new RegExp(`^bhubaneswar$`, 'i') },
            destination: { $regex: new RegExp(`^bengaluru$`, 'i') }
          });
          
          // Map scraped data to database schema format
          const newOptions = liveData.map(item => ({
            mode: 'bus',
            provider: item.operator,
            source: 'Bhubaneswar',
            destination: 'Bengaluru',
            departureTime: item.departureTime,
            arrivalTime: item.arrivalTime,
            duration: item.duration,
            price: item.price,
            rating: item.rating,
            bookingUrl: `https://www.redbus.in/bus-tickets/bhubaneswar-to-bangalore?fromCityName=Bhubaneswar&toCityName=Bengaluru&onwardDate=${date}`,
            available: true,
            seatsAvailable: Math.floor(Math.random() * 15) + 5,
            details: {
              ac: item.type.toLowerCase().includes('a/c') || item.type.toLowerCase().includes('ac'),
              sleeper: item.type.toLowerCase().includes('sleeper'),
              busType: item.type
            }
          }));
          
          await TravelOption.insertMany(newOptions);
          console.log('Successfully updated database with live Redbus data!');
        }
      } catch (err) {
        console.error('Error updating database with live Redbus prices:', err);
      }
    }

    let options = await TravelOption.find(query);

    // Apply simulated real-time price fluctuation for all options (except the live Bhubaneswar -> Bengaluru bus options)
    // to give a real-time dynamic pricing feel
    options = options.map(opt => {
      const optObj = opt.toObject ? opt.toObject() : opt;
      const isLiveRedbus = mode === 'bus' && 
                           source.trim().toLowerCase() === 'bhubaneswar' && 
                           destination.trim().toLowerCase() === 'bengaluru';
      
      if (!isLiveRedbus) {
        // Vary the price by ±3% depending on search time
        const variationPercent = (Math.sin(Date.now() / 60000) * 0.03); // deterministic per minute
        optObj.price = Math.round(optObj.price * (1 + variationPercent));
      }
      return optObj;
    });

    // Filter results programmatically/via query
    if (minPrice) {
      options = options.filter(opt => opt.price >= Number(minPrice));
    }
    if (maxPrice) {
      options = options.filter(opt => opt.price <= Number(maxPrice));
    }
    if (rating) {
      options = options.filter(opt => opt.rating >= Number(rating));
    }

    // Provider filter
    if (provider) {
      const providerList = provider.split(',').map(p => p.trim().toLowerCase());
      options = options.filter(opt => providerList.includes(opt.provider.toLowerCase()));
    }

    // Departure time bracket filter
    if (departureTimeBracket) {
      options = options.filter(opt => {
        if (opt.departureTime === 'Flexi Time' || opt.departureTime === 'Self-Pickup') return true;
        const [hours, mins] = opt.departureTime.split(':').map(Number);
        const timeVal = hours + mins / 60;

        if (departureTimeBracket === 'night' && (timeVal >= 0 && timeVal < 5)) return true;
        if (departureTimeBracket === 'morning' && (timeVal >= 5 && timeVal < 12)) return true;
        if (departureTimeBracket === 'afternoon' && (timeVal >= 12 && timeVal < 17)) return true;
        if (departureTimeBracket === 'evening' && (timeVal >= 17 && timeVal < 24)) return true;
        return false;
      });
    }

    // Mode-specific filtering
    if (mode === 'bus') {
      if (ac !== undefined) {
        const isAc = ac === 'true';
        options = options.filter(opt => opt.details.ac === isAc);
      }
      if (sleeper !== undefined) {
        const isSleeper = sleeper === 'true';
        options = options.filter(opt => opt.details.sleeper === isSleeper);
      }
    } else if (mode === 'train') {
      if (trainClass) {
        // filter trains that support the class selected
        options = options.filter(opt => opt.details.classOptions.includes(trainClass));
        // Modify price to reflect class selection
        options = options.map(opt => {
          const optObj = opt.toObject();
          if (optObj.details.fares && optObj.details.fares[trainClass]) {
            optObj.price = optObj.details.fares[trainClass];
          }
          return optObj;
        });
      }
    } else if (mode === 'flight') {
      if (flightStops !== undefined) {
        options = options.filter(opt => opt.details.stops === Number(flightStops));
      }
    } else if (mode === 'cab') {
      if (vehicleCategory) {
        options = options.filter(opt => opt.details.vehicleCategory === vehicleCategory);
      }
    } else if (mode === 'car_rental') {
      if (transmission) {
        options = options.filter(opt => opt.details.transmission === transmission);
      }
      if (seatingCapacity) {
        options = options.filter(opt => opt.details.seatingCapacity === Number(seatingCapacity));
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
