import React , {useState , useEffect} from 'react'
import axios from 'axios';
import Api from '../Apis/APis';


const HomePage = () => {
  const handleLogout = async () => {
    try{
        const res = await axios.post(`${Api.defaults.baseURL}/auth/logout` , {} , {
          withCredentials:true,
        })
        if(res.data.ok === true){
          alert("Logout successful");
          window.location.href = "/login";
        }
    }catch(err){
      console.log(err);
    }
  }
  return (
    <div>
      <h1>hello this Ora the social web page</h1>

      <button onClick={handleLogout} className='px-10 py-5 border'>logout</button>
    </div>
  )
}

export default HomePage
