import React from 'react'
import { useNavigate } from 'react-router-dom'
const Login = () => {
    const navigate=useNavigate()
const login=()=>{
    const user=[{name:"abc",age:23},{name:"xyz",age:24}];
    navigate("/dashbord", {state:{user}}) 
    
}
  return (
    <div>
        <button onClick={login}>click</button>
    </div>
  )
}

export default Login