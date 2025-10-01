//hum home pa jab ha jaa paye jab login/signup kar chuka hu user aur customize page mai assisstant ka naam bhi rakh chuka hu aur image bhi select kar chuka hua uske badh ha home page pa user jaa sakta hai
import React, { useRef, useState } from 'react'
import { useContext } from 'react'
import { userdatacontext } from '../context/usercontext'
import {useNavigate} from "react-router-dom"
import { useEffect } from 'react'
import ai from "../assets/ai.gif"
import user from "../assets/user.gif"
import axios from "axios"
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross1 } from "react-icons/rx";

const home = () => {
  const { userdata, serverurl, setuserdata, getGeminiResponse } =useContext(userdatacontext);
  const navigate=useNavigate()
  const [listening,setlistening]=useState(false);
  const [usertext,setusertext]=useState("")
  const [aitext,setaitext]=useState("")
  const speakingref=useRef(false);
  const recognitionref=useRef(null);
  const isrecognizingref=useRef(false);
  //we are creating a global variable 
  const synth=window.speechSynthesis;
  const[ham,setham]=useState(false);

  const handlelogout=async()=>{
    try {
      const result=await axios.get(`${serverurl}/api/auth/logout`,{withCredentials:true})
      setuserdata(null)
      navigate("/login")
    } catch (error) {
      setuserdata(null)
      console.log(error)
    }
  } 

  const startrecognition=()=>{
    if(!speakingref.current && !isrecognizingref.current){
      try {
        recognitionref.current?.start();
      } catch (error) {
        if (error.name !== "InvalidStateError") {
          console.error("start error:", error);
        }
      }
    }
  }

  //now we are setting a speak function that speak the response and convert text to speech
  const speak=(text)=>{
    const utterence=new SpeechSynthesisUtterance(text)
    utterence.lang='hi-IN';
    const voices=window.speechSynthesis.getVoices()
    const hindivoice=voices.find(v=>v.lang==='hi-IN');
    if(hindivoice){
      utterence.voice=hindivoice;
    }

    speakingref.current=true
    utterence.onend=()=>{
      setaitext("")
      speakingref.current=false
      setTimeout(() => {
        startrecognition() //delay sa race condition avoid hoti hai
      }, 800);
    }
    synth.cancel(); //pehele se koi speech ho tun cancel kardu
    synth.speak(utterence)
  }

  //now we are handling commands of going to the other websites like gogle ,youtube etc.
  const handlecommand=(data)=>{
    const {type,userInput,response}=data
    speak(response);

  if(type==='google_search'){
    const query=encodeURIComponent(userInput);
    window.open(`https://www.google.com/search?q=${query}`,'_blank');
    //ye bas jo aap command doge usse google mai jaake search kardega aur _blank ka matlab ye bas isse naye tab mai jaake kho dega
  }

  if(type==='calculator_open'){
    window.open(`https://www.google.com/search?q=calculator`, "_blank");
  }

  if (type === "instagram_open") {
    window.open(`https://www.instagram.com/`, "_blank");
  }

  if (type === "facebook_open") {
    window.open(`https://www.facebook.com/`, "_blank");
  }

  if (type === "weather_show") {
    window.open(`https://www.google.com/search?q=weather`, "_blank");
  }

  if(type==='youtube_search' || type==='youtube_play'){
    const query=encodeURIComponent(userInput);
    window.open(`https://www.youtube.com/results?search_query=${query}`,`_blank`);
  }
}

  //now we are converting speech to text with the help of web speech api it is built in javascript
  //we are setting up recognition
  //web speech api mainly chrome browser pa ha aachi sa chalti hai baaki sab browser pa aachi sa nahi chalti
  useEffect(() => {
    const SpeechRecognition=window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition=new SpeechRecognition()
    recognition.continuous=true,
    recognition.lang="en-US"
    recognition.interimResults=false;
    recognitionref.current=recognition

    let ismounted=true;//flag to avoid setstate on unmounted component

    //start recognition after 1 sec delay only if component still mounted
    const starttimeout=setTimeout(() => {
      if(ismounted && !speakingref.current && !isrecognizingref.current){
        try {
          recognition.start()
        } catch (e) {
          if(e.name!== "InvalidStateError"){
            console.error(e)
          }
        }
      }
    }, 1000);


    recognition.onstart=()=>{
      isrecognizingref.current=true;
      setlistening(true);
    }

    recognition.onend=()=>{
      isrecognizingref.current=false;
      setlistening(false);
      if(ismounted && !speakingref.current){
        setTimeout(() => {
          if(ismounted){
            try {
              recognition.start()
            } catch (e) {
              if(e.name!=="InvalidStateError"){
                console.error(e);
              }
            }
          }
        }, 1000);
      }
    }

    recognition.onerror=(event)=>{
      console.warn("recognition error: ",event.error)
      isrecognizingref.current=false;
      setlistening(false);
      if(event.error!=="aborted" && ismounted && !speakingref.current){
        setTimeout(() => {
          if(ismounted){
            try {
              recognition.start()
            } catch (error) {
              if(e.name!=="InvalidStateError"){
                console.error(e);
              }
            }
          }
        }, 1000);
      }
    }


    recognition.onresult=async(e)=>{
      const transcript=e.results[e.results.length-1][0].transcript.trim()
      console.log(transcript)
      if(transcript.toLowerCase().includes(userdata.AssistantName.toLowerCase())){
        setaitext("")
        recognition.stop()
        isrecognizingref.current=false
        setlistening(false)
        const data=await getGeminiResponse(transcript)
        handlecommand(data)
        setaitext(data.response)
        setusertext("")
      }
    };
    
    //greeting code of the assistant
      const greeting = new SpeechSynthesisUtterance(`hello ${userdata.name}, what can i help you with?`);
      greeting.lang='hi-IN';
      window.speechSynthesis.speak(greeting);

     
    return ()=>{
      ismounted=false;
      clearTimeout(starttimeout)
      recognition.stop()
      setlistening(false)
      isrecognizingref.current=false
    } 
  }, [])
  
    

  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-[black] to-[#02023d] flex justify-center items-center flex-col gap-[15px] overflow-hidden">
      <GiHamburgerMenu
        className="lg:hidden text-white absolute top-[20px] 
      right-[20px] w-[25px] h-[25px] "
        onClick={() => setham(true)}
      />
      <div
        className={`absolute lg:hidden top-0 w-full h-full bg-[#00000053] backdrop-blur-lg p-[20px] flex flex-col gap-[20px] items-start ${
          ham ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <RxCross1
          className=" text-white absolute top-[20px] right-[20px] w-[25px] h-[25px]"
          onClick={() => setham(false)}
        />
        <button
          className="min-w-[150px] h-[60px] text-black font-semibold bg-white rounded-full text-[20px] cursor-pointer "
          onClick={handlelogout}
        >
          Log Out
        </button>
        <button
          className="min-w-[150px] h-[60px]  text-black font-semibold bg-white rounded-full text-[20px] cursor-pointer px-[20px] py-[10px]"
          onClick={() => navigate("/customize")}
        >
          Customize Your Assistant
        </button>
        <div className="w-full h-[2px] bg-gray-400">
          <h1 className="text-white font-semibold text-[19px]">History</h1>

          <div className="w-full h-[60%]  flex flex-col gap-[20px]">
            <div className=" text-gray-200 text-[18px] ">
              {userdata.history}
            </div>
          </div>
        </div>
      </div>
      <button
        className="min-w-[150px] h-[60px] mt-[30px] text-black font-semibold bg-white rounded-full text-[20px] absolute top-[20px] right-[20px] cursor-pointer hidden lg:block"
        onClick={handlelogout}
      >
        Log Out
      </button>
      <button
        className="min-w-[150px] h-[60px] mt-[30px] text-black font-semibold bg-white rounded-full text-[20px] absolute  top-[100px] right-[20px] cursor-pointer px-[20px] py-[10px] hidden lg:block"
        onClick={() => navigate("/customize")}
      >
        Customize Your Assistant
      </button>
      <div className="w-[300px] h-[400px] flex justify-center items-center overflow-hidden rounded-4xl shadow-lg">
        <img
          src={userdata?.AssistantImage}
          alt=""
          className="h-full object-cover "
        />
      </div>
      <h1 className="text-white text-[18px] font-semibold">
        I'm {userdata.AssistantName}
      </h1>
      {!aitext && <img src={ai} alt="" className="w-[200px]" />}
      {aitext && <img src={user} alt="" className="w-[200px]" />}
      <h1 className="text-white text-[18px] font-semibold">
        {usertext ? usertext : aitext ? aitext : null}
      </h1>
    </div>
  );
}

export default home
