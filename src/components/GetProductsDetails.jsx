import React from 'react'
import axios from 'axios'
import { useState ,useEffect} from 'react'
import { useNavigate } from 'react-router-dom'

const GetProductsDetails = () => {

  
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")
  const[products,setProducts]=useState([])

  const navigate=useNavigate()

  const image_url="https://chombalewis.alwaysdata.net/static/images/"

  // CREATE OUR FUNCTION TO GET OUR PRODUCT FROM API

  const fetchproducts=async()=>{

    setLoading("Please wait as we retrieve your product")

    try {

      const response=await axios.get("https://chombalewis.alwaysdata.net/api/getproductdetails")
      
      setProducts(response.data)
      console.log("the response is",response );

      setLoading("")



    } catch (error) {

      setLoading("")
      setError(error.message)


    }
  }

  // end of function to call the useEffect 

  useEffect(()=>{

    fetchproducts()


  },[])

  return (


    <div className='row'>
       <h1>Available Products</h1>

      <p className='text-warning'>{loading}</p>
      <p className='text-danger'>{error}</p>

      {/* loop through our product and get products individually */}

      {products.map((product)=>(


    

      <div className='col-md-3 justify-content-center'>

        <div className='card shadow m-4'>
        <img src={image_url +product.product_photo} alt="cake" className='product_img mt-4' />


        <div className='card-body'>



          <h4 className='text-success'>{product.product_name}</h4>

          <p className='text-secondary'>{product.product_description}</p>
          {/* <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Error, debitis?</p> */}
          <p className='text-warning'>ksh:{product.product_cost}</p>
          <input type="button" className='btn btn-secondary w-100 value="Make Payments' value="Purchase Now" onClick={()=>navigate("/mpesa",{state:{product}})} />









        </div>

       

        </div>


      </div>
        ))}

     </div> 
  )
}

  
  
  








      


export default GetProductsDetails