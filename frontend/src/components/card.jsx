import React, { useContext } from 'react'
import { userdatacontext } from '../context/usercontext'

const card = ({image}) => {
  const {
    serverurl,
    userdata,
    setuserdata,
    backendimage,
    frontendimage,
    setbackendimage,
    setfrontendimage,
    selectedimage,
    setselectedimage,
  } = useContext(userdatacontext);
  return (
    <div className={`w-[70px] h-[140px]  lg:w-[140px] lg:h-[250px] bg-[#020220] border-2 border-[#0000ff66] rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-950 cursor-pointer hover:border-4 hover:border-white ${selectedimage==image?"border-4 border-white shadow-2xl shadow-blue-950":null}`} 
    onClick={()=>{setselectedimage(image) 
    setbackendimage(null)
    setfrontendimage(null)}}>
    <img src={image} className='h-full object-cover' />
         
    </div>
  )
}

export default card
