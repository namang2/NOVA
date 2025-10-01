import jwt from "jsonwebtoken"
//ye middleware cookie mai sa token ki id uthayega usme sa user ki id nikalegajisne wo token generate kiya hai
const authmiddleware=async(req,res,next)=>{
    try {
        const token=req.cookies.token
        if(!token){
            return res.status(400).json({message:"user token not found"})
        }
        const verifyToken=await jwt.verify(token,process.env.JWT_SECRET);

        //req ek bhot bada object hai tu uske andar ek key bana dete hai userid jisme hum verifytoken ki id daal denge
        req.userId=verifyToken.userId;
        next();
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"authentication error"})
    }
}

export default authmiddleware;