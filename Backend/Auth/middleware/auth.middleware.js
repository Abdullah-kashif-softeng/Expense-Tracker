import jwt from "jsonwebtoken"

const auth=(req,res,next)=>{
    try{
    const token=req.cookies.token;
    //req.header("Authorization")?.replace("Bearer ","");
    if(!token){
        return res.status(401).send({error:"Access denied. No token provided."});
    }
    const decoded=jwt.verify(token,"$$##xxx##$$");
    req.user=decoded;
    next();
    }catch(err){
   console.log(err);
   return res.status(403).json({msg:"Invalid token or expired"});
    }
}
export default auth;