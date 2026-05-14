import React from 'react';
import AnimatedImg from "../../assets/LoginImg/loginImg.gif";

const LoginRight = () => {
  return (
    <div  className=' flex w-[40%] h-screen items-center justify-center'>
        <picture>
          <img src={AnimatedImg} alt={AnimatedImg} />
        </picture>
    </div>
  )
}

export default LoginRight