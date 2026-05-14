import React from 'react';

import Image from '../../assets/RegistrationImg/animationImg.gif'

const RegistrationRight = () => {
  return (
    <div className=' flex w-[40%] h-screen items-center justify-center'>
      <picture>
        <img src={Image} alt={Image}/>
      </picture>
    </div>
  )
}

export default RegistrationRight