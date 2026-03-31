import React from 'react'
import image from '../Asset/signup.png'
import Template from '../Components/Template';
export default function SignUp(props) {
    let setLogin=props.setLogin;
    const data={
    title:"Join the millions learning to code with StudyNotion for free",
    desc1:"Build skills for today,tomorrow and beyond.",
    desc2:"Education to future-proof your career",
    formtype:"SignUp",
    image:image,
  };
  
  return (
    <div>
        <Template {...data} setLogin={setLogin}/>
    </div>
  )
}
