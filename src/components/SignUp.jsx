import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'


const SignUp = () => {

  // initialize our hoooks 

  const[username,setUsername]=useState("")
  const[email,setEmail]=useState("")
  const[phone,setPhone]=useState("")
  const[password, setPassword]=useState("")


  const[loading,setLoading]=useState("")
  const[success,setSucccess]=useState("")
  const[error,setError]=useState("")

  // create a function to send our data to the backend


  const submit=async(e)=>{

    e.preventDefault()
    setLoading("Please wait as we upload your data")

    try {

      const data=new FormData()

      data.append("username",username)
      data.append("email",email)
      data.append("phone",phone)
      data.append("password",password)

      // call the api to send this data to the database

      const response=await axios.post("https://chombalewis.alwaysdata.net/api/signup",data)

      setLoading("")

      setSucccess(response.data.message)

      // reset the form after sending data

      setUsername("")
      setEmail("")
      setPassword("")
      setPhone("")

    } catch (error) {

      setLoading("")

      setError(error.message)



      
    }



  }

  return (
    <div className="row justify-content-center mt-5">
      
      <div className='col-md-6 card shadow'>
        <h1>Sign Up</h1>

        <form action="" onSubmit={submit}>

          <p className='text-warning'>{loading}</p>
          <p className='text-success'>{success}</p>
          <p className='text-danger'>{error}</p>


          {username}

          <input type="text"placeholder='Enter your username' className='form-control' value={username} onChange={(e)=>setUsername(e.target.value)}/>
          <br />
          <br />

          <input type="email"placeholder='Enter your email' className='form-control' value={email} onChange={(e)=>setEmail(e.target.value)}/> 

          <br />
          <br />

          <input type="tel"placeholder='Enter phone number' className='form-control' value={phone} onChange={(e)=>setPhone(e.target.value)}/>

          <br />
          <br />

          <input type="password"placeholder='Enter your password' className='form-control' value={password} onChange={(e)=>setPassword(e.target.value)}/>

          <br />
          <br />

          <input type="submit" value="signup" className='btn bg-primary text-white w-100' />

          <br />

          <p>Already have an account? <Link to="/signin">Sign in</Link></p>
          
        
        






        </form>
      </div>





    </div>
  )
}

export default SignUp