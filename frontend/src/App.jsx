import React, { useCallback, useContext } from 'react'
import { Routes,Route, Navigate } from 'react-router-dom'
import Signup from './components/signup'
import Login from './components/login'
import Customize from "./components/customize"
import {userdatacontext} from './context/usercontext'
import Home from "./components/home" 
import Customize2 from './components/customize2'
const App = () => {
  const {userdata,setuserdata}=useContext(userdatacontext)
  return (
    <Routes>
      <Route
        path="/"
        element={
          userdata?.AssistantImage && userdata?.AssistantName ? (
            <Home />
          ) : (
            <Navigate to={"/customize"} />
          )
        }
      />
      {/* jab bhi mai /signup path mai jaayunga tu signup page render ho jaayega */}
      <Route
        path="/signup"
        element={!userdata ? <Signup /> : <Navigate to={"/"} />}
      />
      <Route
        path="/login"
        element={!userdata ? <Login /> : <Navigate to={"/"} />}
      />
      <Route
        path="/customize"
        element={userdata ? <Customize /> : <Navigate to={"/signup"} />}
      />
      <Route
        path="/customize2"
        element={userdata ? <Customize2 /> : <Navigate to={"/signup"} />}
      />
    </Routes>
  );
}

export default App
