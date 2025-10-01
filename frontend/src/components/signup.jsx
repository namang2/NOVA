import React, { useContext, useState } from "react";
import bg2 from "../assets/bg2.webp";
import { useNavigate } from "react-router-dom";
import { userdatacontext } from "../context/usercontext";
import axios from "axios"

const signup = () => {
    //it is used to directly go to the login page
    const navigate=useNavigate();

    //now we are creating state to manage name,emaila and password
    const [name,setname]=useState("")
    const [email,setemail]=useState("")
    const [password, setpassword] =useState("");
    const [err,seterr]=useState("")
    const [loading,setloading]=useState(false);

    //now we are imporitng the server url from context hook
    const { serverurl,userdata, setuserdata } = useContext(userdatacontext);

    //now we are handling the sign up form
    const handlesignup=async (e)=>{
        e.preventDefault();
        setloading(true)
        seterr("")
        try {
            //withcredentials true isliye kar raha hai kyuki jab hum signup karne ke badh token generate kar raha tha wo cookie ma easily store hu
            let result=await axios.post(`${serverurl}/api/auth/signup`,{name,email,password},{withCredentials:true})
            setuserdata(result.data)
            setloading(false);
            navigate("/customize")
        } catch (error) {
          console.log(error)
          setuserdata(null);
          setloading(false);
          seterr(error.response.data.message)
        }
    }

  return (
    <div
      className="w-full h-[100vh] bg-cover flex justify-center items-center"
      style={{ backgroundImage: `url(${bg2})` }}
    >
      <form className="w-[90%] h-[600px] max-w-[500px] bg-[#000000500] backdrop-blur shadow-lg shadow-black flex flex-col items-center justify-center gap-[20px] px-[20px]" onSubmit={handlesignup}>
        <h1 className="text-white text-[30px] font semibold mb-[30px]">
          Register To <span className="text-blue-400"> Virtual Assistant</span>
        </h1>
        <input
          type="text"
          placeholder="Enter your Name"
          className="w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]"
          required
          onChange={(e) => setname(e.target.value)}
          value={name}
        />
        <input
          type="email"
          placeholder="Enter your Email"
          className="w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]"
          required
          onChange={(e) => setemail(e.target.value)}
          value={email}
        />
        <div className="w-full h-[60px] border-2 border-white bg-transparent text-white rounded-full text-[18px]">
          <input
            type="password"
            placeholder="Enter your Password"
            className="w-full h-full rounded-full outline-none bg-transparent placeholder-gray-300 px-[20px] py-[10px]"
            required
            onChange={(e) => setpassword(e.target.value)}
            value={password}
          />
        </div>

        {/* isme ye paragraph tabhi chalega chalega jab koi error aayega aur err ki length 0 sa badi hogi */}
        {err.length>0 && <p className="text-red-500">
          *{err}
          </p>}


        <button className="min-w-[150px] h-[60px] mt-[30px] text-black font-semibold bg-white rounded-full text-[20px]" disabled={loading}>
          {loading?"Loading...":"Sign Up"}
        </button>

        <p
          className="text-[white] text-[18px] cursor-pointer"
          onClick={() => navigate("/login")}
        >
          Already have an account ?
          <span className="text-blue-400"> Sign In</span>
        </p>
      </form>
    </div>
  );
};

export default signup;
