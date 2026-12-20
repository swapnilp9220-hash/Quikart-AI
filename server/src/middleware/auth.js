const jwt=require('jsonwebtoken');
function auth(req,res,next){const header=req.headers.authorization; if(!header?.startsWith('Bearer ')) return res.status(401).json({message:'Authentication required'}); try{req.user=jwt.verify(header.slice(7),process.env.JWT_SECRET||'quickkart-demo-secret'); next();}catch{return res.status(401).json({message:'Invalid or expired token'});}}
function admin(req,res,next){if(req.user?.role!=='admin')return res.status(403).json({message:'Admin access required'});next();}
module.exports={auth,admin};
