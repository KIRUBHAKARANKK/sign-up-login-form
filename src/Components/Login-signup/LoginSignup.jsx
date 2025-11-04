import {React,useState} from 'react'
import './LoginSignup.css'
import envelope from '../Assets/envelope.png'
import lock from '../Assets/lock.png'
import user from '../Assets/user.png'

export const LoginSignup = () => {
  const [action,setAction]=useState("Login")
  return (
    <div className="container">
      <div className="header">
        <div className="text">
          {action}
        </div>
        <div className="underline"></div>
      </div>
      <div className="inputs">
        {action ==="Login"?<div></div>:<div className="input">
          <img src={user} alt=""></img>
          <input type="text" placeholder='Name'></input>
        </div>}
        

        <div className="input">
          <img src={envelope} alt=""></img>
          <input type="email" placeholder='Email'></input>
        </div>

        <div className="input">
          <img src={lock} alt=" "></img>
          <input type="password" placeholder='Password'></input>
        </div>
      </div>
      {action==="Sign Up"?<div></div>:<div className="forgot-password">Lost Password? <span>Click here</span></div>}
      
      <div className="submit-container">
           <div className={action==="Login"?"submit gray":"submit"} onClick={()=>{setAction("Sign Up")}}>Sign up</div>
           <div className={action==="Sign Up"?"submit gray":"submit"} onClick={()=>{setAction("Login")}}>Login</div>
      </div>
    </div>
 )
}
