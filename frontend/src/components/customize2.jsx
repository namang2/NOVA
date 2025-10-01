import React, { useContext, useState } from 'react'
import { userdatacontext } from '../context/usercontext';
import axios from "axios"
import { IoArrowBackOutline } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';

const customize2 = () => {
  const { userdata, backendimage, selectedimage, serverurl, setuserdata } =useContext(userdatacontext);
  const [assistantname,setassistantname]=useState(userdata?.AssistantName || "")
  const [loading,setloading]=useState(false)
  const navigate=useNavigate();

  const handleUpdateAssistant=async()=>{
    try {
      setloading(true)
      let formData=new FormData();
      formData.append("AssistantName", assistantname);
      if(backendimage){
        formData.append("AssistantImage", backendimage);
      }
      else{
        formData.append("imageurl",selectedimage)
      }
      const result=await axios.post(`${serverurl}/api/user/update`,formData,{withCredentials:true})
      setloading(false)
      console.log(result.data)
      setuserdata(result.data)
      navigate("/")
    } catch (error) {
      setloading(false);
      console.log(error)
    }
  }

  return (
    <div className=" w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353] flex justify-center items-center flex-col p-[20px] relative">
      <IoArrowBackOutline className='absolute top-[30px] left-[30px] text-white w-[25px] h-[25px] cursor-pointer' onClick={()=>navigate("/customize")}/>
      <h1 className="text-white text-[30px] mb-[30px] text-center">
        Enter your <span className="text-blue-200">Assistant name</span>
      </h1>
      <input
        type="text"
        placeholder="eg -> jarvis"
        className="w-full max-w-[600px] h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]"
        required
        onChange={(e) => setassistantname(e.target.value)}
        value={assistantname}
      />
      {assistantname && (
        <button
          className="min-w-[300px] h-[60px] mt-[30px] text-black font-semibold bg-white rounded-full text-[20px] cursor-pointer "
          disabled={loading}
          onClick={() => {
            handleUpdateAssistant();
          }}
        >
          {!loading ? "Finally Create Your Assistant" : "Loading..."}
        </button>
      )}
    </div>
  );
}

export default customize2
