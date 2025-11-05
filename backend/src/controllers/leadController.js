const Lead = require('../models/Lead.model');

const getAllLeads = async (req, res)=> {
    try {
         const { source, status, sort} = req.query;

         const query = {};
         if(source) query.source = source;
         if(status) query.status = status;

         const sortBy = {};
         if(sort) {
            const [field, order] = sort.split(':');
            sortBy[field] = order === 'desc' ? -1 : 1;
         }else{
            sortBy.createdAt = -1;
         }

         const leads = await Lead.find(query).sort(sortBy);
         res.json(leads);
    }catch(err){
        console.error(err);
        res.status(500).json({error: 'server error'+ err.message})
    }
};


const createLead = async (req, res) => {
    try{
        const lead = new Lead(req.body);
        const savedLead = await lead.save();
        res.status(201).json(savedLead);
    } catch(error){
        console.error(error);
        res.status(400).json({error: 'server error' + error.message});
    }
}


const updateLead = async (req, res) => {
    try{
        const lead = await Lead.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true, runValidators: true}
        );
        if(!lead){
            return res.status(404).json({message: 'Lead not found'})
        }
        res.json(lead);
    }catch (error){
        console.error(error);
        res.status(400).json({error: 'server error' + error.message});
    }
};

module.exports = {
    getAllLeads,
    createLead,
    updateLead
};