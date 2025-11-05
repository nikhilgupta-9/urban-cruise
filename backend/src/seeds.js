// this is dummy data show on dashboard seeding file 
const mongoose = require('mongoose');
const Lead = require('./models/Lead.model');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    const leads = [
      { name: 'Aarav Mehta', email: 'aarav@example.com', phone: '9876543210', source: 'website', status: 'new' },
      { name: 'Neha Verma', email: 'neha@example.com', phone: '9898989898', source: 'meta_ads', status: 'qualified' },
      { name: 'Vikas Patel', email: 'vikas@example.com', phone: '9123456789', source: 'google_ads', status: 'contacted' },
      { name: 'Ritu Sharma', email: 'ritu@example.com', phone: '9112233445', source: 'website', status: 'new' },
      { name: 'Karan Singh', email: 'karan@example.com', phone: '9998877665', source: 'meta_ads', status: 'lost' }
    ];

    await Lead.insertMany(leads);
    console.log('Leads inserted successfully-- Dummy Data');
    process.exit();
  })
  .catch(err => console.error('Error seeding leads:', err));
