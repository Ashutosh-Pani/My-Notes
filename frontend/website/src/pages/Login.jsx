import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate();
    const submitHandler = async (e) =>{
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:5000/api/auth/login", { email, password})
            if(response.data.success)
                navigate('/')
            localStorage.setItem("token",response.data.token)
        } catch (error) {
            console.log(error)
        }
    }

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-r from-purple-600 to-blue-500">
      <form onSubmit={submitHandler} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Login Account
        </h2>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Email</label>
          <input
            onChange={(e) =>{setEmail(e.target.value)}}
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">Password</label>
          <input
            onChange={(e) =>{setPassword(e.target.value)}}
            type="password"
            placeholder="Enter your password"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-linear-to-r from-purple-600 to-blue-500 text-white py-2 rounded-lg font-semibold hover:from-blue-500 hover:to-purple-600 transition duration-300"
        >
          Login
        </button>

        <p className="text-center text-gray-600 mt-4">
         Don't have an account?{" "}
          <a href="/register" className="text-blue-500 font-medium hover:underline">
            Signup
          </a>
        </p>
      </form>
    </div>
  );
};

export default Login ;