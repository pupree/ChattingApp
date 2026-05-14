import React, { useState } from 'react';
import { FaEye,   FaEyeSlash} from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import {isEmailvalid, passwordisValid} from "../../../Utils/Validation/Validation";
import { ColorRing } from "react-loader-spinner";
import { getAuth, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { ErrorToast, SuccessToast } from '../../../Utils/Toast/Toast';
import { getDatabase, push, ref, set } from "firebase/database";
import moment from 'moment/moment.js';
import { Link, useNavigate } from "react-router-dom";


 
const LoginLeft = () => {
  const auth = getAuth();
  const db = getDatabase();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const[Eye, setEye] = useState(0);
  const [loginInput, setLoginInput] = useState()

  const[loginError, setloginError] = useState({
    emailError: (""),
    passwordError: ("")
  });
 
  // todo: handleEye function
  // @param({})
  const handleEye = () =>{
    setEye(!Eye)
  }

  // todo takes a input from email & password
  // @paramps({event})
  const handleInput = (event) =>{
    const { id, value } = event.target;
    setLoginInput({
      ...loginInput,
      [id]: value,
      
    })
  }
  
  // todo handleSignin function implementation
  // @paramps()

  const handleSignin = () =>{
    
    const {email, password} = loginInput;
    if(!email || !isEmailvalid(email)){
      setloginError({
        ...loginError,
        emailError: "Email missing or invalid Email"
      })
  
    }else if(!password || !passwordisValid(password)){
      setloginError({
        ...loginError,
        emailError: "",
        passwordError: "Password Missing or must be 8 char uppercase lowercase and special char"
      })
    }else{
      setLoading(true);
      signInWithEmailAndPassword(auth, email, password)
        .then(() => {
        SuccessToast(`Login Successfull`);
        navigate("/");
  })
        .catch((error) => {
        const errorCode = error.code;
          ErrorToast(`${errorCode}`, "top-center")
  }).finally(() =>{
    setLoading(false)
    setloginError({
      ...loginError,
      emailError: "",
      passwordError: ""
    });
    setLoginInput({
      email: (""),
      password: ("")
    })
  })
       
    }
  }

// todo handle Login With Google function implementation

const handleLoginWithGoogle = () =>{
  const provider = new GoogleAuthProvider();
  signInWithPopup(auth, provider)
  .then((result) => {
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential.accessToken;
    const user = result.user;
    return user;
  }).then((user)=>{
    const { photoUrl, displayName, email, localId } = user.reloadUserInfo;
    // console.log(photoUrl, displayName, email, localId);
    const userRef = ref(db, "users/");
    set(push(userRef), {
      userUid: localId,
      userEmail: email,
      userName: displayName,
      UserphotoUrl:  photoUrl ?  photoUrl: "",
      createdAt: moment().format("MM DD YYYY, h:mm:ss a")
    });
    
  }).then(()=>{
    navigate("/");
  })
  .catch((error) => {
    const errorCode = error.code;
    ErrorToast(`${errorCode}`);
  });
}

  return (
    <div className='w-[60%] h-screen'>
        <div className='flex h-full justify-center items-center'>
            <div className='flex flex-col gap-y-6'>

              <div className='flex flex-col gap-y-6'>
                <h1 className='font-bold text-Auth_main_color text-[49px] font-customNunito'>
                  Login to your account!               
                </h1>
                <div className='flex w-[40%] items-center cursor-pointer justify-center gap-x-2 py-4 border-[1px] border-gray-300 rounded-xl' onClick={handleLoginWithGoogle}>
                  <span><FcGoogle /></span>
                  <button>Login With Google</button>
                </div>
              </div>

              <div>
                <form action="#" method='post' onSubmit={(e)=>e.preventDefault()}>
                  <div className='flex flex-col gap-y-6'>
                  <div>
                    <fieldset className='rounded-lg border-2 border-[rgba(17,23,93,0.62)] px-3 py-3'>
                      <legend className='text-Auth_main_color font-customNunito px-3 text-sm font-semibold'>Email</legend>
                      <input type="text" name='email' id='email' className='w-full' placeholder='example: info@gmail.com' onChange={handleInput}
                      />
                    </fieldset>
                    <span className='text-red-600 mt-5 block'>{loginError.emailError && loginError.emailError}</span>
                  </div> 
                  <div>
                        <fieldset className='rounded-lg border-2 border-[rgba(17,23,93,0.62)] px-3 py-3'>
                           <legend className='text-Auth_main_color font-customNunito px-3 text-sm font-semibold'>Password</legend>
                           <div className='flex justify-between items-center'>
                           <input type={Eye ? "text" : "password"} name='password' id='password' className='w-full' placeholder='********' 
                           onChange={handleInput}
                           />
                          <span onClick={handleEye}>
                            {Eye? (<FaEyeSlash className='cursor-pointer text-2xl'/>) : ( <FaEye className='cursor-pointer text-2xl'/>)}
                          </span>
                           </div>
                        </fieldset>
                        <span className='text-red-600 mt-5 block'>{loginError.passwordError && loginError.passwordError}</span>
                      </div>            
                  </div>
                </form>
              </div>
              <button onClick={handleSignin} className='mt-5 w-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 py-5 font-customNunito font-medium text-center text-white'>{loading? (<span className='flex justify-center'>
                        <ColorRing
                        visible={true}
                        height="30"
                        width="30"
                        ariaLabel="color-ring-loading"
                        wrapperStyle={{}}
                        wrapperClass="color-ring-wrapper"
                        colors={['#e15b64', '#f47e60', '#f8b26a', '#abbd81', '#849b87']}
  />
                    </span>) : "Sign In"}
              </button>
              <p className='text-xl font-normal text-Auth_main_color mt-3 flex justify-center items-center'>Don’t have an account ?<span className='text-[#EA6c00] hover:underline cursor-pointer'><Link to={"/registration"}>Sign Up</Link> </span></p>                                           
            </div>
        </div>
    </div>
  )
}

export default LoginLeft