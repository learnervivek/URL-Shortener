const express= require ("express")
const URL = require('../models/url');
const router =express.Router();



router.get('/',async(req,res)=>{
    const allurls=await URL.find({});
    console.log('URLs fetched:', allurls);
    console.log('Number of URLs:', allurls.length);
    return res.render('home',{
        urls:allurls,
    })
})


module.exports=router;