import React, {useState} from 'react';
import { FaEye,   FaEyeSlash} from "react-icons/fa";
import {isEmailvalid, userNameValidator, passwordisValid} from "../../../Utils/Validation/Validation";
import { getAuth, createUserWithEmailAndPassword, updateProfile, sendEmailVerification } from "firebase/auth";
import {SuccessToast, ErrorToast, InfoToast} from "../../../Utils/Toast/Toast.js";
import { Circles } from 'react-loader-spinner';
import { getDatabase, push, ref, set } from "firebase/database";
import moment from 'moment/moment.js';
import { Link, useNavigate } from "react-router-dom";


const RegistrationLeft = () => {
  const auth = getAuth();
  const navigate = useNavigate();
  const db = getDatabase();
  const[Eye, setEye] = useState(0);
  const[Email, setEmail] = useState("");
  const[fullName, setfullName] = useState("");
  const[password, setPassword] = useState("");
//  Error state
const[fullNameError, setfullNameError] = useState("");
const[emailError, setemailError] = useState("");
const[passwordError, setpasswordError] = useState("");
const [loading, setLoading] = useState(false);

// todo: handleEye function
  // @param({})

  const handleEye = () =>{
    setEye(!Eye)
  }
  // handle email
  const handleEmail = (event) =>{
    setEmail(event.target.value);
  }



  // todo handle signup function implement
  // @param ({})
  const handleSignUp = () =>{
    if(!fullName || !userNameValidator(fullName)){
      setfullNameError("Full Name Missing or Full Name 5 to 20 char");
    }else if(!Email || !isEmailvalid(Email)){
      setfullNameError("");
      setemailError("Email missing or invalid Email");
    }else if(!password || !passwordisValid(password)){
      setemailError("")
      setpasswordError("Password Missing or must be 8 char uppercase lowercase and special char");
    }else{
      setLoading(true);
      createUserWithEmailAndPassword(auth, Email, password)
      .then((userinfo)=>{
        SuccessToast(`${fullName} registration successfully`);
       
      }).then(() =>{
        updateProfile(auth.currentUser, {
          displayName: fullName,
        })
      })
      .then(() => {
        sendEmailVerification(auth.currentUser).then(() =>{
          // InfoToast(`${auth.currentUser.displayName} Please check your mail`)
        })
      })
      .then(() => {
        const userRef = ref(db, "users/");
        set(push(userRef), {
          userUid: auth.currentUser.uid,
          userEmail: auth.currentUser.email,
          userName: fullName,
          UserphotoUrl: '',
          createdAt: moment().format("MM DD YYYY, h:mm:ss a")
        })
        .then(()=>{
          navigate("/")
        })
        // const userRef = ref(db, "users/" + auth.currentUser.uid);
        // set (userRef, {
        //   userUid: auth.currentUser.uid,
        //   userEmail: auth.currentUser.email,
        //   userName: fullName,
        //   createdAt: moment().format("MM DD YYYY, h:mm:ss a")
        //   // createdAt: new Date().getFullYear()
        // })
      })
      .catch((err)=>{
        // setLoading(false);
        ErrorToast(`${err.code}`, "top-left", 7000) 
      })
      .finally(() => {
        setEmail("");
        setfullName("");
        setPassword("");
        setfullNameError("");
        setpasswordError("");
        setemailError("");
        setLoading(false);
      })
    
    }
  }


  return (
    <div className='w-[60%] h-screen'>
        <div className='flex h-full justify-center items-center'>
            <div className='flex flex-col gap-y-10'>
              <div>
                <h1 className='font-bold text-Auth_main_color text-[49px] font-customNunito'>Get started with easily register</h1>
                <p className='text-xl font-customNunito font-normal text-[rgba(0,0,0,0.42)]'>Free register and you can enjoy it</p>
              </div>
              <div className='flex'>
                  <form action="#" method='post' className='basis-[70%]' onSubmit={(e)=>e.preventDefault()}> 
                    <div className='w-full flex flex-col items-stretch justify-start gap-y-8'>
                     <div className='grow'> 
                        <fieldset className='rounded-lg border-2 border-[rgba(17,23,93,0.62)] px-3 py-3'>
                           <legend className='text-Auth_main_color font-customNunito px-3 text-sm font-semibold'>Full Name</legend>
                           <input type="text" name='name' value={fullName} id='fillName' className='w-full' placeholder='example: Gulshan Pupry'
                           onChange={(e)=> setfullName(e.target.value)}/>
                        </fieldset>
                        <span className='text-red-600 mt-1 block'>{fullNameError}</span>
                      </div>
                      <div>
                        <fieldset className='rounded-lg border-2 border-[rgba(17,23,93,0.62)] px-3 py-3'>
                           <legend className='text-Auth_main_color font-customNunito px-3 text-sm font-semibold'>Email</legend>
                           <input type="text" name='email' value={Email} id='email' className='w-full' placeholder='example: info@gmail.com'
                           onChange={handleEmail}/>
                        </fieldset>
                        <span className='text-red-600 mt-1 block'>{emailError}</span>
                      </div>
                      <div>
                        <fieldset className='rounded-lg border-2 border-[rgba(17,23,93,0.62)] px-3 py-3'>
                           <legend className='text-Auth_main_color font-customNunito px-3 text-sm font-semibold'>Password</legend>
                           <div className='flex justify-between items-center'>
                           <input type={Eye ? "text" : "password"} name='password' value={password} id='password' className='w-full' placeholder='********'
                           onChange={(e)=> setPassword(e.target.value)}/>
                          <span onClick={handleEye}>
                            {Eye? (<FaEyeSlash className='cursor-pointer text-2xl'/>) : ( <FaEye className='cursor-pointer text-2xl'/>)}
                          </span>
                           </div>
                        </fieldset>
                        <span className='text-red-600 mt-1 block'>{passwordError}</span>
                      </div>
                    </div>
                    <button className='mt-5 w-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 py-5 font-customNunito font-medium text-center text-white' 
                    onClick={handleSignUp}>{loading? (<span className='flex justify-center'>
                                                        <Circles
                                                        height="30"
                                                        width="80"
                                                        color="#fff"
                                                        ariaLabel="circles-loading"
                                                        wrapperStyle={{}}
                                                        wrapperClass=""
                                                        visible={true}
                                                        />
                    </span>) : "Sign Up"}
                    </button>
                    <p className='text-xl font-normal text-Auth_main_color mt-3 flex justify-center items-center'>Allready have an account ? <span className='text-[#EA6c00] hover:underline cursor-pointer'><Link to={"/login"}>Sign In</Link></span></p>
                  </form>
              </div>
            </div> 
        </div>
    </div>
  )
}

export default RegistrationLeft