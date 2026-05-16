const express=require('express');
const ip=require('ip');
const app=express();
const redis=require('./helpers/redis');



const MAX_ALLOWED_REQUESTS=5;
const MAX_TIME=10;

//ip_mapping={}; 
//setInterval(()=>{
//  ip_mapping={};
//  console.log('IP mapping cleared');
//},MAX_TIME);

app.use(async(req,res,next)=>{
    const myip=ip.address();
    const request=await redis.incr(myip);
    if(request===1){
        await redis.expire(myip,MAX_TIME);
    }
    if(request>MAX_ALLOWED_REQUESTS){
        return res.status(429).json({ message: "Too Many Requests" });
    }
    //ip_mapping[myip]=ip_mapping[myip]+1||1;
    //console.log(`Received request no: ${ip_mapping[myip]} from IP: ${myip}`);
    //if(ip_mapping[myip]>MAX_ALLOWED_REQUESTS){
        
      //  res.status(429).send('Too Many Requests');
    //}
    next();
});
app.get('/',(req,res)=>{
    console.log('Received a request');
    console.log("My IP Address:", ip.address());
    res.status(200).send('Okay');
});
app.listen(8000,()=>{
    console.log('Server is running on port 8000');
});