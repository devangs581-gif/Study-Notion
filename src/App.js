// App.js
import React, { useState } from 'react';
import NavBar from './Components/NavBar';
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import Login from './Pages/Login';
import DashBoard from './Pages/DashBoard';
import SignUp from './Pages/SignUp';
import PrivateRoute from './Components/PrivateRoute';
import { ToastContainer } from "react-toastify"; 
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [login, setLogin] = useState(false);

  return (
    <div className='w-screen h-screen bg-[#071225] flex flex-col'>
      <NavBar login={login} setLogin={setLogin}/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/DashBoard' element={
          <PrivateRoute login={login}>
          <DashBoard></DashBoard>
        </PrivateRoute>
        }></Route>
        <Route path='/SignUp' element={<SignUp setLogin={setLogin} />} />
        <Route path='/Login' element={<Login setLogin={setLogin} />} />
      </Routes>

      {/* ✅ Toast container should be here */}
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}

export default App;
