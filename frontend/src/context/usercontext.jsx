import axios from "axios"
import React, { createContext,useState } from 'react'
import { useEffect } from 'react'

export const userdatacontext=createContext()

function usercontext({children}) {
  //this is the backend server url
  const serverurl="https://nova-backend-pxa6.onrender.com"

  const [userdata,setuserdata]=useState(null)
  const [frontendimage,setfrontendimage]=useState(null);
  const [backendimage, setbackendimage] = useState(null);
  const [selectedimage,setselectedimage]=useState(null);
  const handleCurrentUser=async()=>{
    try {
      const result=await axios.get(`${serverurl}/api/user/current`,{withCredentials:true})
      setuserdata(result.data)
    } catch (error) {
      console.log(error)
    }
  }

  const getGeminiResponse=async(command)=>{
     try {
      const result=await axios.post(`${serverurl}/api/user/askfromassistant`,{command},{withCredentials:true})
      return result.data;

     } catch (error) {
      console.log(error)
     } 
  }

  useEffect(() => {
    handleCurrentUser()
  }, [])
  

    const value = {
      serverurl,
      userdata,
      setuserdata,
      backendimage,
      frontendimage,
      setbackendimage,
      setfrontendimage,
      selectedimage,
      setselectedimage,
      getGeminiResponse,
    };

  return (
    <div>
      <userdatacontext.Provider value={value}>
        {children}
      </userdatacontext.Provider>
    </div>
  );
}

export default usercontext
