import { useNavigate } from "react-router-dom"
import "./Login.css"
import React, { useEffect, useState } from "react"
import { toast, ToastContainer } from "react-toastify"
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
  let navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  function handleSubmit(e){
    e.preventDefault() 

    if(email === "admin@gmail.com" && password === "admin321"){
      toast.success("Successfully logged in")
      setTimeout(() => {
        navigate('/home')
      }, 1000)
    } else {
      toast.error("Incorrect email or password")
    }
  }

  return (
    <>
      <ToastContainer position="top-center" autoClose={2000} />
      <div className="LoginPage">
        <form onSubmit={handleSubmit}>
         <div className="header">
           <h1 className="signin">CRUD OPERATIONS</h1><br /><br />
          <h3>SIGN IN</h3>
          <p className="fontmin">Enter your credentials to access your account</p><br /><br />
         </div>
          <p>Email</p><br />
          <input 
            type="email"
            placeholder="Enter your email" 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
          <br/><br />
          <p>Password</p><br />
          <input 
            type="password" 
            placeholder="Enter your password" 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
          <br/><br/><br />
          <button type="submit"><p className="loginbtn">SIGN IN</p></button>
          <br/><br/>
          <p style={{ paddingLeft:"40px"}}>Forgot your password? <a href="#">Reset Password</a></p>
        </form>
      </div>
    </>
  )
}

export default Login