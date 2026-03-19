import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const SignIn = () => {

  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")

  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")

  const navigate=useNavigate();

  const submit=async(e) =>{

    e.preventDefault(

      setLoading('Please wait as we process your data')
    )

  try {

    const data=new FormData()

    data.append("email",email)
    data.append("password",password)



    const response=await axios.post("https://chombalewis.alwaysdata.net/api/signin",data)

    console.log("The response is",response);
    

    setLoading("");


    if (response.data.user){
      // if user is found, store user details on localstorage

      localStorage.setItem("user", JSON.stringify(response.data.user));
      setSuccess(response.data.message);

      // rEDIRECT TO /GETPRODUCT COMPONENT

      setTimeout(()=>{
       navigate("/");

      },2000)
    }  

    else {

        setError(response.data.message)


      }

  } catch (error) {

    setLoading("")
    setError(error.message)

    
  }

  }
  return (
    <div className='row justify-content-center'>
      <div className='col-md-6 card shadow mt-5'>

        <h1>Sign In</h1>
        <form action="" onSubmit={submit}>

          <p className='text-warning'>{loading}</p>
          <p className='text-success'>{success}</p>
          <p className='text-danger'>{error}</p>



          <input type="email" placeholder=" Enter your email" className='form-control' value={email} onChange={(e) =>setEmail(e.target.value)}required/>
          <br />
          <br />

          <input type="password" placeholder='Enter your password' className='form-control' value={password} onChange={(e)=>setPassword(e.target.value)} required/>
          <br />
          <br />

          <button type='submit' className='btn btn-primary w-100 text-white'>Sign In</button>
          <br />


          <p>Don't have an account? <Link to="/signup"> Sign up</Link></p>

          <br />
          



        </form>
      </div>
        

        
        
    </div>
  )
}

export default SignIn