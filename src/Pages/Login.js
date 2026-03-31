import React from 'react'
import Template from '../Components/Template';
import image from '../Asset/login.png'
export default function Login(props) {
  let setLogin=props.setLogin;
  const data={
    title:"Welcome Back",
    desc1:"Build skills for today,tomorrow and beyond.",
    desc2:"Education to future-proof your career",
    formtype:"LoginForm",
    image:image,
  };

  return (
    <div>
        <Template {...data} setLogin={setLogin}></Template> 
    </div>
  )
}
