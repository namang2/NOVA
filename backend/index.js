//*********** we also require an important package to connect forntend and backend that is cors*********8
import express from "express"
import dotenv from "dotenv"
dotenv.config();
import connectdb from "./config/db.js"
import authrouter from "./routes/authroutes.js"
import cookieParser from "cookie-parser";
import cors from "cors"
import userrouter from "./routes/userroutes.js";
import geminiResponse from "./gemini.js";

const app=express();

//it is mainly used to connect backend to frontend 
//***********mainly axios is used in frontend ti handle apis and cors is used in backend to give response to the frontend server only
//it is the url of frontend all the response go to this port 5173 and all the request come from this url only
app.use(cors({
    origin:"https://nova-7nfb.onrender.com",
    credentials:true
}))

const port=process.env.PORT || 5000;

//now we are using middleware in our app
app.use(express.json());
app.use(cookieParser());


//we are mounting the authrouters in our app
app.use("/api/auth",authrouter);

//we are mounting the userrouter in our app
app.use("/api/user",userrouter);

//this route is for checking the gemini api is working correct or not
// app.get("/",async (req,res)=>{
//     let prompt=req.query.prompt
//     let data=await geminiResponse(prompt)
//     res.json(data)
// })

app.listen(port,()=>{
    //when the server start listening it directly connect to database
    connectdb();
    console.log(`server is started at ${port}`)
})
