import React, { useEffect, useState } from 'react';
import Avatar from "../../assets/HomeImg/HomeImg.png"
import { IoCloudUploadOutline } from 'react-icons/io5';
import { getAuth, updateProfile } from "firebase/auth";
import chat from "../../assets/HomeImg/chat.gif";
import Notification from "../../assets/HomeImg/notification.gif";
import Gear from "../../assets/HomeImg/gear.gif";
import HomeIllustration from "../../assets/HomeImg/home-illustration.gif";
import logout from "../../assets/HomeImg/logout.png";
import { Link, useLocation } from 'react-router-dom';
import { Uploader } from "uploader"; // Installed by "react-uploader".
import { UploadButton } from "react-uploader";
import { getDatabase, ref, onValue, update } from "firebase/database";


const HomeLeft = () => {
    
const Location = useLocation();
const auth = getAuth();
const db = getDatabase();
const [user, setUser] = useState({});
const uploader = Uploader({
    apiKey: "free" // Get production API keys from Bytescale
  });
  const options = { multi: false, mime: "image/jpeg" };

// todo:  fetch data from user db
useEffect(() => {
   const getUserData = () =>{
    const starCountRef = ref(db, 'users/');
    onValue(starCountRef, (snapshot) => {
        snapshot.forEach((item) =>{
          if(auth.currentUser.uid === item.val().userUid){
            setUser({...item.val(), userKey: item.key})
          }
          
        });
        
      });
  
   }
   getUserData();
}, [])



  return (
    <div className='flex flex-col w-[220px] h-[125vh] items-center gap-y-10 rounded-2xl bg-gradient-to-l from-sky-500 to-indigo-300'>
       <div className='relative h-32 w-30 mt-3 shadow-2xl rounded-full  cursor-pointer'>
       <picture>
            <img src={user ? user.UserphotoUrl : Avatar} alt={Avatar} className='h-full w-full object-cover p-3 rounded-full'/>
        </picture>
        <UploadButton uploader={uploader}
                options={options}
                onComplete={(files) =>                       
              // `users/${user.userKey}`
                   update(ref(db, "users/" + user.userKey), {                    
                    UserphotoUrl: files[0].fileUrl
                  }).then(()=>{
                    updateProfile(auth.currentUser, {
                      photoURL: files[0].fileUrl,
                    })
                    
                  })
                }>
    {({onClick}) =>
      (<button onClick={onClick}>
        <span>
        <IoCloudUploadOutline className='absolute text-4xl text-black top-[60%] left-[35%]'/>
        </span>
      </button>
    )}
  </UploadButton>
        
       </div>
       <h1 className='text-white font-customNunito text-[16px] font-bold capitalize text-wrap break-words w-[160px]'>
        
            {user? user.userName : "Name Missing"}
       </h1>
       <div>
        <ul className='flex flex-col items-center gap-y-5'>
            
            <li className= {`relative flex ${Location.pathname === "/" && "w-[166px] bg-white py-1  justify-center rounded-l-lg after:absolute after:top-[0px] after:right-[-10px] after:w-[15px] after:h-full after:bg-red-600 after:rounded-l-lg"}`}>
                <Link to={"/"}>
                <img src={HomeIllustration} alt={HomeIllustration} className='w-16 h-full object-cover mix-blend-multiply' />
                </Link>
                
            </li>
            <li className= {`relative flex ${Location.pathname === "/chat" && "w-[166px] bg-white py-1  justify-center rounded-l-lg after:absolute after:top-[0px] after:right-[-10px] after:w-[15px] after:h-full after:bg-red-600 after:rounded-l-lg"}`}>
                <Link to={"/chat"}> 
                   <img src={chat} alt={chat} className='w-16 h-full object-cover mix-blend-multiply'/>
                </Link>
                
            </li>
            <li className= {`relative flex ${Location.pathname === "/setting" && "w-[166px] bg-white py-1  justify-center rounded-l-lg after:absolute after:top-[0px] after:right-[-10px] after:w-[15px] after:h-full after:bg-red-600 after:rounded-l-lg"}`}>
                <Link to={"/setting"}>
                   <img src={Gear} alt={Gear} className='w-16 h-full object-cover mix-blend-multiply'/>
                </Link>
                
            </li>
     
            <li className= {`relative flex ${Location.pathname === "/notification" && "w-[166px] bg-white py-1  justify-center rounded-l-lg after:absolute after:top-[0px] after:right-[-10px] after:w-[15px] after:h-full after:bg-red-600 after:rounded-l-lg"}`}>
            <Link to={"/notification"}>
            {" "}
                <img src={Notification} alt={Notification} className='w-16 h-full object-cover mix-blend-multiply'/>
            </Link>
           
            </li>

        </ul>
       </div>
       <div className='cursor-pointer'>
        <picture>
            <img src={logout} alt={logout} />
        </picture>
       </div>
    </div>
  )
}

export default HomeLeft