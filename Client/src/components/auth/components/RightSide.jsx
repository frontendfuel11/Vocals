import React from 'react'
import logo from "../../../assets/logo/Ora s.png"
import {Link} from 'react-router-dom'
import Login from '../forms/Login'
const LoginPage = () => {
  return (
    <div className='lg:w-[60%] w-full h-full lg:h-[95vh] flex items-center flex-col bg-white rounded-3xl font-DM'>
      <div className="w-full h-20 flex justify-between items-center lg:pl-5 lg:pr-10">
          <div className="lg:h-15 lg:w-15 h-9 w-9">
               <img src={logo} alt="" className='h-full w-full rounded-full' />
          </div>
          <div className="">
               <span className='lg:text-[1rem] text-sm  font-normal '>Don't have an account ? {""} <Link to="/auth/signup" className='font-bold underline-offset-1 underline'>Sign up</Link> </span>
          </div>
      </div>
      <div className="lg:mt-30 mt-10">
          <h4 className='lg:text-3xl text-xl w-[80%] lg:w-full mx-auto  text-center font-bold text-heading font-oswald'>Welcome back to Ora! It's great to see you again</h4>
          <p className='lg:text-[1rem] text-xs font-normal text-subtext text-center mt-2'>Enter your details to get sign in and access your details</p>
          <Login/>
      </div>
    </div>
  )
}

export default LoginPage
