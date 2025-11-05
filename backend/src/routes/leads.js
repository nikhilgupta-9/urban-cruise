const express = require('express');
const router = express.Router();
const { getAllLeads, createLead, updateLead } = require('../controllers/leadController');

router.route('/')
    .get(getAllLeads)
    .post(createLead);

router.route('/:id')
    .put(updateLead);


    // this rout use for fetch for creating report 
    router.get('/reports/all', async (req, res) => {
        try{
            const leads = await LeadCard.find({});
            res.json(leads);
        }catch(error){
            console.error(error);
            res.status(500).json({error: 'server error' + error.message});
        }
    })

module.exports = router;