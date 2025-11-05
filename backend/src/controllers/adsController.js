const axios = require('axios');
const Lead = require('../models/Lead.model');

// fetch meta ads 
exports.fetchMetaAds = async (req, res) => {
    try{
        const { META_ACCESS_TOKEN, META_AD_ACCOUNT_ID } = process.env;
        const url = `https://graph.facebook.com/v21.0/${META_AD_ACCOUNT_ID}/ads?fields=id,name,insights{impressions,clicks,spend}&access_token=${META_ACCESS_TOKEN}`;

        const { data} = await axios.get(url);

        // now meta data save in our database 
        await Lead.insertMany(data.data.map(ad =>  ({  
        source: 'Meta',
      adId: ad.id,
      name: ad.name,
      impressions: ad.insights?.data?.[0]?.impressions || 0,
      clicks: ad.insights?.data?.[0]?.clicks || 0,
      spend: ad.insights?.data?.[0]?.spend || 0
    })));

    res.json({ message: 'Meta ads data fetched and saved successfully', ads: data.data});
    } catch (error){
        console.error(error);
        res.status(500).json({ error: error.message});
    }
}


// fetch google ads data 

exports.fetchGoogleAds = async (req, res) => {
    try {
        const { GOOGLE_DEVELOLPER_TOKEN, GOOGLE_REFESH_TOKEN } = process.env;

        // THIS IS REAL GOOGLE API FETCH LINK AND I already install google ads-api npm package
        // but for now I use dummy data 

        // const url = `https://googleads.googleapis.com/v10/customers/{ENTER_CUSTOMER_ID}/googleAds:searchStream`;

        const adsData = [
            {source: 'Google', adId: '123', name: 'Google ad 1', impressions: 1432, clicks: 123, spend: 456.78},
            {source: 'Google', adId: '124', name: 'Google ad 2', impressions: 2332, clicks: 123, spend: 656.78}
        ];

        // now google ads data save in out database 
        await Lead.insertMany(adsData);

        res.json({ message: 'Google ads data fetched add saved successfully', ads: adsData});

    } catch (error) {
        console.error(error);
        res.status(500).json({error: error.message});
    }
}