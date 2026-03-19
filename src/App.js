import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import {BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import Addproduct from './components/AddProduct';
import Mpesa from './components/Mpesa';
import Getproductsdetails from './components/GetProductsDetails';

function App() {
  return (

    <Router>
    <div className="App">
      <header className="App-header">

        <h1>Stylesphere</h1>
      </header>

      <nav>

        <Link to="/signup" className="btn btn-dark m-3 text-white btn-outline-primary">Sign up</Link>
        <Link to="/signin" className="btn btn-dark m-3 text-white btn-outline-primary">Sign in</Link>
        <Link to="/addproducts" className="btn btn-dark m-3 text-white btn-outline-primary">Add Products</Link>
        <Link to="/" className="btn btn-dark m-3 text-white btn-outline-primary">Get Product Details</Link>

       

       

  

      </nav>


      <Routes>
         
        <Route path='/signup' element={<SignUp/>}/>
        <Route path='/signin' element={<SignIn/>}/>
        <Route path='/addproducts' element={<Addproduct/>}/>
        <Route path='/' element={<Getproductsdetails/>}/>
        <Route path='/mpesa' element={<Mpesa/>}/>
        
    

      </Routes>
     

      </div>
      
      </Router>

      
    
    




      
  );
}

export default App;
