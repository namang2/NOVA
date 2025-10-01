import jwt from "jsonwebtoken"
const generatetoken=async(userId)=>{
    try{
        //we are generating a token when the user sigin it will create a token that has user credentials stored
        const token=await jwt.sign({userId},process.env.JWT_SECRET,{expiresIn:"10d"})
        return token;
    }
    catch(error){
        console.log(error)
    }
}

export default generatetoken;