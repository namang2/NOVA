import {Schema,model} from "mongoose"

const userschema=new Schema({
    //user credentials
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },

    //virtual assistant credentials
    AssistantName:{
        type:String,
    },
    AssistantImage:{
        type:String,
    },
    history:[
        {type:String}
    ]
},{timestamps:true})

const User=model("User",userschema)

export default User;