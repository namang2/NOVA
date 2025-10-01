import React, { useContext, useRef, useState } from 'react'
import Card from "../components/card"
import img1 from "../assets/img1.jpg"
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img7 from "../assets/img7.jpg";
import img8 from "../assets/img8.jpg";
import img9 from "../assets/img9.jpg";
import { RiImageAddFill } from "react-icons/ri";
import { userdatacontext } from '../context/usercontext';
import { useNavigate } from 'react-router-dom';
import { IoArrowBackOutline } from "react-icons/io5";
const customize = () => {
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
  const inputimage=useRef();
  const navigate=useNavigate();


  const handleimage=(e)=>{
    const file=e.target.files[0]
    setbackendimage(file);
    setfrontendimage(URL.createObjectURL(file))
  }

  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353] flex justify-center items-center flex-col p-[20px] ">
       <IoArrowBackOutline className='absolute top-[30px] left-[30px] text-white w-[25px] h-[25px] cursor-pointer' onClick={()=>navigate("/")}/>
      <h1 className="text-white text-[30px] mb-[30px] text-center">
        Select your <span className="text-blue-200">Assistant Image</span>
      </h1>
      <div className="w-full max-w-[900px] flex justify-center items-center flex-wrap gap-[15px]">
        <Card image={img1} />
        <Card image={img2} />
        <Card image={img3} />
        <Card image={img4} />
        <Card image={img5} />
        <Card image={img7} />
        <Card image={img8} />
        <Card image={img9} />
        <div
          className={`w-[70px] h-[140px]  lg:w-[140px] lg:h-[250px] bg-[#020220] border-2 border-[#0000ff66] rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-950 cursor-pointer hover:border-4 hover:border-white flex items-center justify-center ${
            selectedimage == "input"
              ? "border-4 border-white shadow-2xl shadow-blue-950"
              : null
          }`}
          onClick={() => {
            inputimage.current.click();
            setselectedimage("input");
          }}
        >
          {!frontendimage && (
            <RiImageAddFill className="text-white w-[25px] h-[25px] " />
          )}
          {frontendimage && (
            <img src={frontendimage} className="h-full object-cover " />
          )}
        </div>
        <input
          type="file"
          accept="image/*"
          ref={inputimage}
          hidden
          onChange={handleimage}
        />
      </div>
      {selectedimage && (
        <button className="min-w-[150px] h-[60px] mt-[30px] text-black font-semibold bg-white rounded-full text-[20px] cursor-pointer" onClick={()=>{navigate("/customize2")}}>
          Next
        </button>
      )}
    </div>
  );
}

export default customize
