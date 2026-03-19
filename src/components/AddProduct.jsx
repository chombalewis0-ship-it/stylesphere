import React from 'react'
import axios from 'axios'
import { useState } from 'react'



const Addproduct = () => {
  const[product_name,setProduct_name]=useState("")
  const[product_description,setProduct_description]=useState("")
  const[product_cost,setProduct_cost]=useState("")
  const[product_photo,setProduct_photo]=useState("")

  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")

  const[success,setSucccess]=useState("")
  const submit=async(e)=>{

   e.preventDefault()
   setLoading("Please wait as we upload your product")

   try {

    const data=new FormData()

      data.append("product_name",product_name)
      data.append("product_description",product_description)
      data.append("product_cost",product_cost)
      data.append("product_photo",product_photo)


      const response=await axios.post("https://chombalewis.alwaysdata.net/api/addproducts",data)

      setLoading("")

      setSucccess(response.data.message)

      // reset the form after sending data

      
    } catch (error) {

      setLoading("")

      setError(error.message)



      
   }
  }
  
  return (

   <div className='row justify-content-center'>

      <div className='col-md-6 card shadow'>

        <h1>Upload product</h1>

    <form action="" onSubmit={submit}>

          <p className='text-warning'>{loading}</p>
          <p className='text-success'>{success}</p>
          <p className='text-danger'>{error}</p>      
        

        <input type="text" placeholder='Enter product Name' className='form-control' value={product_name} onChange={(e)=>setProduct_name(e.target.value)} required/>

        <br /> 
        <br />

        <textarea name="" id="" placeholder='Describe Your Product' className='form-control' value={product_cost} onChange={(e)=>setProduct_cost(e.target.value)} required></textarea>

     

        <br /> 
        <br />
        
        <input type="text" placeholder='Enter product cost' className='form-control' value={product_description} onChange={(e)=>setProduct_description(e.target.value)} required />

        <br /> 
        <br />

        <h5>Upload Product Photo</h5>

        <input type="file" placeholder='' className='form-control' accept='image/*' onChange={(e)=>setProduct_photo(e.target.files[0])} required />

        <br /> 
        <br />

        <input type="button" className='btn btn-secondary w-100' value="Purchase Now" />





        </form>




      </div>


    </div>
  )
}

  


export default Addproduct