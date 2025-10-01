import User from "../models/usermodel.js"
import bcrypt from "bcryptjs"
import generatetoken from "../config/token.js";
//we are creating a user signup and login logic
//we are also exporting it while creating it


//*************sign up logic**************
export const signup=async(req,res)=>{
    try {
        const {name,email,password}=req.body;
        const existEmail=await User.findOne({email})
        if(existEmail){
            return res.status(400).json({message:"email already exists!"})
        }
        if(password.length<6){
            return res.status(400).json({message:"password must be of at least 6 characters!"})
        }
        //now we are hashing the passwotd with the help of bcryptjs
        const hashedPassword=await bcrypt.hash(password,10) //in this 10 is the salt length
        const user=await User.create({
            name,
            password:hashedPassword,
            email,
        })
        //now we are generating a token when the user do signup then there wil be a generation of token so when the user once login it will login untill the token expire and the user does no wants to do the login again and again
        //ye _id mongo db defaulty create karta hai jab bhi koi new entry save hoti hai tu
        const token=await generatetoken(user._id)

        //now we are generating a cookie that stores token
        res.cookie("token",token,{
            httpOnly:true,
            maxAge:7*24*60*60*1000,   //it also has the expire date of the cookie
            sameSite:"strict",
            secure:false,
        })
        return res.status(201).json(user)

    } catch (error) {
        return res.status(500).json({message:`sign up error ${error}`})
    }
}


//*********login logic***********
export const login=async(req,res)=>{
    try {
        const {email,password}=req.body;
        const user=await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"email does not exists exists!"})
        }
        
        //now we are checking the hashed password with the password used by user for login
        const ismatch=await bcrypt.compare(password,user.password)
        if(!ismatch){
            return res.status(400).json({message:"incorrect password"})
        }
        
        //ye token jab user login karega tab generate hoga
        const token=await generatetoken(user._id)

        //now we are genrating a cookie that stores token
        res.cookie("token",token,{
            httpOnly:true,
            maxAge:7*24*60*60*1000,   //it is also the expire date of the cookie
            sameSite:"strict",
            secure:false,
        })
        return res.status(200).json(user)

    } catch (error) {
        return res.status(500).json({message:`login error ${error}`})
    }
}

//***********logout logic*********
//hamara user tab tak login rahega jab tak cookie ka andar token store hai us user ka
//if we remove the token from the cookie then the user get log out
export const logout=async(req,res)=>{
    try {
        // now we are clearing a cookie 
        res.clearCookie("token")
        return res.status(200).json({message:"logout successfully"})
    } catch (error) {
        return res.status(500).json({message:`logout error ${error}`})
    }
}