import React from 'react'
import { useState } from 'react'

import { useNavigate } from "react-router-dom";

function Login() {
    const[username,Setusername]=useState("")
    // const[email,Setemail]=useState("");
    const[password,Setpassword]=useState("");
    const[error,Seterror]=useState("");
    const[message,Setmessage]=useState("")
    const navigate=useNavigate();
function handleLogin(){
    
    if(!username||!password){
        Setmessage("please fill the neccessary details");

    }
    // else if(!email.includes("@")){
    //     Seterror("email should in the form of @")
    // }

    const pattern= /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\W]).{8,}$/ ;
    if(!pattern.test(password)){
      Seterror("password must contain 8+ character one lower case and one uppercase letter and one special character");
      Setmessage("")
    
     
      
    }
    

    

    else if(username=="quelty" && password=="Qwelty@123"){
        Setmessage("Login successfull");
         
        Seterror("");
        navigate("/dashboard");
    }
    else{ 
        Setmessage("invalid credential");
        Seterror("");
    }
    console.log(username);
    console.log(password);
    
   

}

  return (
    
  <div className="min-h-screen flex items-center justify-center bg-gray-800">
    
    <div className="bg-white p-8 rounded-2xl shadow-xl w-96">
      
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
        Welcome Back 
      </h2>



      <div className="mb-4">
        <label className="block text-sm text-gray-600 mb-1">Username</label>
        <input
          type="username"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => Setusername(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      
      {/* <div className="mb-4">
        <label className="block text-sm text-gray-600 mb-1">Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => Setemail(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div> */}

      
      <div className="mb-4">
        <label className="block text-sm text-gray-600 mb-1">Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => Setpassword(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

    <p className="text-red-500 text-sm mb-2 text-center">
  {error}
</p>

<p className="text-red-500 text-sm mb-3 text-center">
  {message}
</p>
      
      <button
        onClick={handleLogin}
        className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
      >
        Login
      </button>


    </div>
  </div>
);
  
}

export default Login