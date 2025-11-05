const mongoose = require('mongoose');

const LeadSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: String,
    service: String,
    meddage: String,

    source: {
        type: String,
        required: true,
        enum: ['website', 'meta_ads', 'google_ads'],
        default: 'website'
    },
    campaign: String, 
    keyword: String,

    status:{
        type: String,
        enum: ['new', 'contacted', 'qualified', 'lost'],
        default: 'new'
    },
    assinedTo: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// query run faster 
LeadSchema.index({ email: 1, source: 1});
LeadSchema.index({ createdAt: -1 });
LeadSchema.index({ status: 1 });

module.exports = mongoose.model('Lead', LeadSchema);