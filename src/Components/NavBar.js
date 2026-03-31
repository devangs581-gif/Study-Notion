import React from 'react'
import logo from '../Asset/Logo.svg'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from "react-toastify";

export default function NavBar(props){
  let login=props.login;
  let setLogin=props.setLogin;
  const navigate=useNavigate();
  function logoutHandler(){
      setLogin(false);
      navigate("/Home");
  }
  return (
    <div className="flex items-center  text-white px-6 py-4 justify-around"> 
      {/* Logo */}
      <Link to="/">
        <img src={logo} alt="Logo" className="h-8 w-auto" />
      </Link>

      {/* Navigation */}
      <nav>
        <ul className="flex gap-3">
          <li>
            <Link to="/" className="hover:text-yellow-400">Home</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-yellow-400">Contact</Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-yellow-400">About</Link>
          </li>
        </ul>
      </nav>

      {/* Button Div */}
      <div className='flex gap-5'>
        {/* Login kai true ya false hone sai pata padd jayega ki apn konse page par hain agr login page pr nhi hain
        tohh Login and SignUP button visible honge !!! */}
           {!login&&
               <Link to={"/Login"}>
                  <button >Login</button>
               </Link>
           }

           {!login&&
                <Link to={"/SignUP"}>
                  <button >SignUp</button>
                  </Link>
           }

           {login&&
               <Link to={"/Home"} >
                   <button onClick={logoutHandler}>LogOut</button>
               </Link>
           }

           {login&&
               <Link to={"/DashBoard"}>
                   <button >DashBoard</button>
               </Link>
           }
      </div>
    </div>
  )
}
