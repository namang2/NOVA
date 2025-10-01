import User from "../models/usermodel.js"
import uploadOnCloudinary from "../config/cloudinary.js"
import geminiResponse from "../gemini.js"
import moment from "moment"

export const getCurrentUser=async(req,res)=>{
    try {
        const userid=req.userId 
        //iss line sa user ki id sa hum user find kar raha hai lekin password nahi laa raha isliya "-password" likha hai
        const user=await User.findById(userid).select("-password")
        if(!user){
            return res.status(400).json({message:"user not found"})
        }
        return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json({message:"get current user error"})
    } 
}

export const updateAssistant=async(req,res)=>{
    try{
       const {AssistantName,imageurl}=req.body
       let AssistantImage; 
       if(req.file){
        AssistantImage=await uploadOnCloudinary(req.file.path)
       }
       else{
        AssistantImage=imageurl
       }

       //now updating the user
       const user=await User.findByIdAndUpdate(req.userId,{
        AssistantName,AssistantImage
       },{new:true}).select("-password")
       return res.status(200).json(user);
    } catch (error) {
         return res.status(400).json({message:"update assistant error"})
    }
}


//now we are creating a controller for virtual assistant 
export const askfromassistant=async(req,res)=>{
    try {
        const {command}=req.body
        const user=await User.findById(req.userId);
        user.history.push(command)
        
        const userName=user.name;
        const assistantName=user.AssistantName;
        const result=await geminiResponse(command,assistantName,userName)
        //now we removing the special characters and giving only the clean response in json only and checking the res is in json only or not
        const jsonMatch=result.match(/{[\s\S]*}/)
        if(!jsonMatch){
            return res.status(400).json({response:"sorry,i can't understand"})
        }
        const geminiresult=JSON.parse(jsonMatch[0])
        console.log(geminiresult)
        const type=geminiresult.type
        switch (type) {
            //we are installing a moment package by which we can get our current date,time ,etc. syntax->npm i moment
            case 'get_date':
                return res.json({
                    type,
                    userInput:geminiresult.userInput,
                    response:`current date is ${moment().format("YYYY-MM-DD")}`
                })

            case 'get_time':
                return res.json({
                    type,
                    userInput:geminiresult.userInput,
                    response:`current time is ${moment().format("hh:mm A")}`
                })
                
            case 'get_day':
                return res.json({
                    type,
                    userInput:geminiresult.userInput,
                    response:`Today is ${moment().format("dddd")}`
                })
                
            case 'get_month':
                return res.json({
                    type,
                    userInput:geminiresult.userInput,
                    response:`current Month is ${moment().format("MMMM")}`
                }) 
                break;
        
            case "general":
            case "google_search":
            case "youtube_search":
            case "youtube_play":
            case "calculator_open":
            case "instagram_open":
            case "facebook_open":
            case "weather_show":
                return res.json({
                    type,
                    userInput:geminiresult.userInput,
                    response:geminiresult.response,
                })  
                
            default:
                return res.status(400).json({response:"i didn't understand that command"})
        }
    } catch (error) {
        return res.status(500).json({
            response:"ask assistant error"
        })
    }
}
