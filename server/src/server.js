require('dotenv').config({path:require('path').join(__dirname,'../../.env')});
const express=require('express'); const cors=require('cors'); const {connectDB}=require('./config/db');
const app=express(); app.use(cors({origin:process.env.CLIENT_URL||true})); app.use(express.json({limit:'1mb'}));
app.use('/api',require('./routes/api')); app.get('/api/health',(req,res)=>res.json({status:'ok',demoMode:!process.env.MONGODB_URI}));
app.use((err,req,res,next)=>res.status(err.status||500).json({message:err.message||'Server error'}));
const port=process.env.PORT||5000;
if (require.main === module) connectDB().finally(()=>app.listen(port,()=>console.log(`QUICKKART API running on http://localhost:${port}`)));
module.exports=app;
