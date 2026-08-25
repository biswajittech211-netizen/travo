const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Provider = require('../models/Provider');
const Destination = require('../models/Destination');
const TravelOption = require('../models/TravelOption');

dotenv.config({ path: '../.env' }); // load from parent folder if run from scripts, or local

// Seed Data
const destinations = [
  { name: 'Bhubaneswar', code: 'BBI', gradient: 'linear-gradient(135deg, #12c2e9 0%, #c471ed 50%, #f64f59 100%)', description: 'The Temple City of India.', popular: true },
  { name: 'Kolkata', code: 'CCU', gradient: 'linear-gradient(135deg, #FF416C 0%, #FF4B2B 100%)', description: 'The City of Joy.', popular: true },
  { name: 'Delhi', code: 'DEL', gradient: 'linear-gradient(135deg, #8A2387 0%, #E94057 50%, #F27121 100%)', description: 'The Capital City of India.', popular: true },
  { name: 'Mumbai', code: 'BOM', gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', description: 'The Dream City of India.', popular: true },
  { name: 'Bengaluru', code: 'BLR', gradient: 'linear-gradient(135deg, #3a7bd5 0%, #3a6073 100%)', description: 'The Silicon Valley of India.', popular: true },
  { name: 'Hyderabad', code: 'HYD', gradient: 'linear-gradient(135deg, #FC466B 0%, #3F5EFB 100%)', description: 'The Pearl City.', popular: true },
  { name: 'Chennai', code: 'MAA', gradient: 'linear-gradient(135deg, #f12711 0%, #f5af19 100%)', description: 'Gateway to the South.', popular: true },
  { name: 'Pune', code: 'PNQ', gradient: 'linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)', description: 'The Oxford of the East.', popular: true }
];

const providers = [
  // Bus
  { name: 'RedBus', websiteUrl: 'https://www.redbus.in', rating: 4.5, description: 'India\'s leading bus ticket booking platform.' },
  { name: 'AbhiBus', websiteUrl: 'https://www.abhibus.com', rating: 4.2, description: 'Reliable bus ticketing service.' },
  { name: 'IntrCity SmartBus', websiteUrl: 'https://www.intrcity.com', rating: 4.6, description: 'Premium fleet of smart safe buses.' },
  { name: 'OSRTC', websiteUrl: 'https://www.osrtc.in', rating: 3.9, description: 'Odisha State Road Transport Corporation.' },
  // Train
  { name: 'IRCTC', websiteUrl: 'https://www.irctc.co.in', rating: 4.1, description: 'Official railway ticket booking service.' },
  // Flight
  { name: 'IndiGo', websiteUrl: 'https://www.goindigo.in', rating: 4.3, description: 'India\'s preferred budget airline.' },
  { name: 'Air India', websiteUrl: 'https://www.airindia.com', rating: 4.0, description: 'The national carrier of India.' },
  { name: 'Vistara', websiteUrl: 'https://www.airvistara.com', rating: 4.7, description: 'Premium full-service airline.' },
  { name: 'SpiceJet', websiteUrl: 'https://www.spicejet.com', rating: 3.7, description: 'Low cost domestic carrier.' },
  { name: 'Akasa Air', websiteUrl: 'https://www.akasaair.com', rating: 4.2, description: 'New age domestic airline.' },
  // Cab
  { name: 'Uber', websiteUrl: 'https://www.uber.com/in/en', rating: 4.4, description: 'Global ridesharing provider.' },
  { name: 'Ola', websiteUrl: 'https://www.olacabs.com', rating: 4.2, description: 'India\'s popular cab hailing platform.' },
  { name: 'MakeMyTrip Cabs', websiteUrl: 'https://www.makemytrip.com/cabs', rating: 4.3, description: 'Intercity and outstation cabs.' },
  { name: 'Savaari', websiteUrl: 'https://www.savaari.com', rating: 4.5, description: 'Premium outstation cab rental service.' },
  // Car Rental
  { name: 'Zoomcar', websiteUrl: 'https://www.zoomcar.com', rating: 4.0, description: 'Self-drive car sharing marketplace.' },
  { name: 'Revv', websiteUrl: 'https://www.revv.co.in', rating: 4.1, description: 'Flexible self-drive car subscriptions.' },
  { name: 'Myles', websiteUrl: 'https://www.mylescars.com', rating: 4.2, description: 'Premium self-drive car rentals.' }
];

const generateOptions = () => {
  const options = [];
  const cities = ['Bhubaneswar', 'Kolkata', 'Delhi', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Chennai', 'Pune'];

  for (let i = 0; i < cities.length; i++) {
    for (let j = 0; j < cities.length; j++) {
      if (i === j) continue;
      const src = cities[i];
      const dest = cities[j];

      // BUS OPTIONS (2-3 options per route)
      options.push({
        mode: 'bus',
        provider: 'RedBus',
        source: src,
        destination: dest,
        departureTime: '08:00',
        arrivalTime: '15:30',
        duration: '7h 30m',
        price: 650,
        rating: 4.3,
        bookingUrl: 'https://www.redbus.in/bus-tickets',
        available: true,
        seatsAvailable: 15,
        details: {
          ac: true,
          sleeper: true,
          busType: 'Volvo AC Multi-Axle Sleeper (2+1)'
        }
      });
      options.push({
        mode: 'bus',
        provider: 'IntrCity SmartBus',
        source: src,
        destination: dest,
        departureTime: '20:30',
        arrivalTime: '04:15',
        duration: '7h 45m',
        price: 850,
        rating: 4.6,
        bookingUrl: 'https://www.intrcity.com/search',
        available: true,
        seatsAvailable: 8,
        details: {
          ac: true,
          sleeper: true,
          busType: 'BharatBenz AC Sleeper (2+1) with Washroom'
        }
      });
      options.push({
        mode: 'bus',
        provider: 'OSRTC',
        source: src,
        destination: dest,
        departureTime: '10:00',
        arrivalTime: '18:15',
        duration: '8h 15m',
        price: 490,
        rating: 3.8,
        bookingUrl: 'https://www.osrtc.in',
        available: true,
        seatsAvailable: 24,
        details: {
          ac: false,
          sleeper: false,
          busType: 'Non-AC Deluxe Seater (2+2)'
        }
      });

      // TRAIN OPTIONS (2-3 options per route)
      options.push({
        mode: 'train',
        provider: 'IRCTC',
        source: src,
        destination: dest,
        departureTime: '06:10',
        arrivalTime: '13:00',
        duration: '6h 50m',
        price: 345, // SL fare
        rating: 4.2,
        bookingUrl: 'https://www.irctc.co.in/nget/train-search',
        available: true,
        seatsAvailable: 45,
        details: {
          trainName: 'Express Shatabdi',
          trainNumber: '12822',
          classOptions: ['SL', '3A', '2A', '1A', 'CC'],
          fares: { 'SL': 345, '3A': 890, '2A': 1250, '1A': 2100, 'CC': 680 }
        }
      });
      options.push({
        mode: 'train',
        provider: 'IRCTC',
        source: src,
        destination: dest,
        departureTime: '14:20',
        arrivalTime: '21:30',
        duration: '7h 10m',
        price: 920, // 3A fare
        rating: 4.5,
        bookingUrl: 'https://www.irctc.co.in/nget/train-search',
        available: true,
        seatsAvailable: 12,
        details: {
          trainName: 'Vande Bharat Express',
          trainNumber: '22896',
          classOptions: ['CC', 'EC'],
          fares: { 'CC': 920, 'EC': 1750 }
        }
      });

      // FLIGHT OPTIONS (2-3 options per route)
      options.push({
        mode: 'flight',
        provider: 'IndiGo',
        source: src,
        destination: dest,
        departureTime: '11:15',
        arrivalTime: '12:35',
        duration: '1h 20m',
        price: 3600,
        rating: 4.4,
        bookingUrl: 'https://www.goindigo.in',
        available: true,
        seatsAvailable: 28,
        details: {
          airline: 'IndiGo',
          flightNumber: '6E-452',
          stops: 0,
          baggageCabin: '7 Kgs',
          baggageCheckin: '15 Kgs'
        }
      });
      options.push({
        mode: 'flight',
        provider: 'Vistara',
        source: src,
        destination: dest,
        departureTime: '16:45',
        arrivalTime: '19:10',
        duration: '2h 25m',
        price: 4950,
        rating: 4.7,
        bookingUrl: 'https://www.airvistara.com',
        available: true,
        seatsAvailable: 14,
        details: {
          airline: 'Vistara',
          flightNumber: 'UK-729',
          stops: 1,
          baggageCabin: '7 Kgs',
          baggageCheckin: '20 Kgs'
        }
      });

      // CAB / TAXI OPTIONS (Economy, Sedan, SUV, Premium)
      options.push({
        mode: 'cab',
        provider: 'Ola',
        source: src,
        destination: dest,
        departureTime: 'Flexi Time',
        arrivalTime: 'Based on Travel',
        duration: '7h',
        price: 4200,
        rating: 4.1,
        bookingUrl: 'https://www.olacabs.com',
        available: true,
        seatsAvailable: 4,
        details: {
          vehicleCategory: 'Sedan',
          carModel: 'Maruti Suzuki Dzire or similar',
          includedKm: 350,
          fuelType: 'CNG/Petrol'
        }
      });
      options.push({
        mode: 'cab',
        provider: 'Uber',
        source: src,
        destination: dest,
        departureTime: 'Flexi Time',
        arrivalTime: 'Based on Travel',
        duration: '6h 45m',
        price: 6500,
        rating: 4.3,
        bookingUrl: 'https://www.uber.com/in/en',
        available: true,
        seatsAvailable: 6,
        details: {
          vehicleCategory: 'SUV',
          carModel: 'Toyota Innova Crysta',
          includedKm: 350,
          fuelType: 'Diesel'
        }
      });
      options.push({
        mode: 'cab',
        provider: 'Savaari',
        source: src,
        destination: dest,
        departureTime: 'Flexi Time',
        arrivalTime: 'Based on Travel',
        duration: '7h 15m',
        price: 3600,
        rating: 4.5,
        bookingUrl: 'https://www.savaari.com',
        available: true,
        seatsAvailable: 4,
        details: {
          vehicleCategory: 'Economy',
          carModel: 'Hyundai Grand i10 or similar',
          includedKm: 320,
          fuelType: 'Petrol'
        }
      });

      // CAR RENTAL OPTIONS (Zoomcar, Revv)
      options.push({
        mode: 'car_rental',
        provider: 'Zoomcar',
        source: src,
        destination: dest,
        departureTime: 'Self-Pickup',
        arrivalTime: 'Return post lease',
        duration: 'Per Day basis',
        price: 1800, // price per day
        rating: 4.1,
        bookingUrl: 'https://www.zoomcar.com',
        available: true,
        seatsAvailable: 5,
        details: {
          transmission: 'Manual',
          seatingCapacity: 5,
          deposit: 1500,
          carModel: 'Hyundai i20'
        }
      });
      options.push({
        mode: 'car_rental',
        provider: 'Revv',
        source: src,
        destination: dest,
        departureTime: 'Self-Pickup',
        arrivalTime: 'Return post lease',
        duration: 'Per Day basis',
        price: 2500,
        rating: 4.2,
        bookingUrl: 'https://www.revv.co.in',
        available: true,
        seatsAvailable: 5,
        details: {
          transmission: 'Automatic',
          seatingCapacity: 5,
          deposit: 2000,
          carModel: 'Hyundai Creta (AT)'
        }
      });
      options.push({
        mode: 'car_rental',
        provider: 'Zoomcar',
        source: src,
        destination: dest,
        departureTime: 'Self-Pickup',
        arrivalTime: 'Return post lease',
        duration: 'Per Day basis',
        price: 4500,
        rating: 4.4,
        bookingUrl: 'https://www.zoomcar.com',
        available: true,
        seatsAvailable: 7,
        details: {
          transmission: 'Automatic',
          seatingCapacity: 7,
          deposit: 3000,
          carModel: 'Mahindra XUV700 (AT)'
        }
      });
    }
  }

  return options;
};

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/travo';
    console.log(`Connecting to database: ${mongoUri}`);
    await mongoose.connect(mongoUri);

    console.log('Connected! Clearing existing data...');
    await Provider.deleteMany({});
    await Destination.deleteMany({});
    await TravelOption.deleteMany({});

    console.log('Inserting Providers...');
    await Provider.insertMany(providers);

    console.log('Inserting Destinations...');
    await Destination.insertMany(destinations);

    console.log('Generating Travel Options...');
    const allOptions = generateOptions();
    console.log(`Inserting ${allOptions.length} Travel Options...`);
    await TravelOption.insertMany(allOptions);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
