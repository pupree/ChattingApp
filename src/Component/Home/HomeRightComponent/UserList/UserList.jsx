import React, { useEffect, useState } from 'react';
import { HiOutlineDotsVertical } from 'react-icons/hi';
import AvatarImg from "../../../../assets/HomeImg/HomeImg.png";
import { getDatabase, ref, onValue, set, push } from "firebase/database";
import { getAuth } from 'firebase/auth';
import moment from 'moment/moment.js';

const UserList = () => {
  const db = getDatabase();
  const auth = getAuth();
  const [userList, setuserList] = useState([]);
  const [FriendRequestList, setFriendRequestList] = useState([]);



  useEffect(() => {
    const userRef = ref(db, 'users/');
    onValue(userRef, (snapshot) => {
      const userBlankArr = [];
      snapshot.forEach((item) =>{
        if(auth.currentUser.uid !== item.val().userUid)
        userBlankArr.push({
          ...item.val(),
          userKey: item.key
        });
      });
      setuserList(userBlankArr);
      
    });
  }, [])

  
  // todo fetch data from friend Request db
  useEffect(() => {
    const friendRequestRef = ref(db, 'friendRequest/');
    onValue(friendRequestRef, (snapshot) => {
      const friendRequestArr = [];
      snapshot.forEach((item) =>{
        if(true)
        friendRequestArr.push(item.val().WhoSendFriendRequestUid + item.val().WhoRecieveFriendRequestUid)
      });
      setFriendRequestList(friendRequestArr);
      
    });
  }, [])
 

//  todo : handle friend request function implement

const handleFriendRequest = (item) =>{
  set(push(ref(db, 'friendRequest/')), {
    WhoSendFriendRequestUserName: auth.currentUser.displayName,
    WhoSendFriendRequestUid: auth.currentUser.uid, 
    WhoSendFriendRequestEmail: auth.currentUser.email,
    WhoSendFriendRequestProfilePicture: auth.currentUser.photoURL ? auth.currentUser.photoURL : null,
    
    WhoRecieveFriendRequestUid: item.userUid,
    WhoRecieveFriendRequestName: item.userName,
    WhoRecieveFriendRequestEmail: item.userEmail,
    WhoRecieveFriendRequestProfilePicture: item.UserphotoUrl ? item.UserphotoUrl : null,
    WhoRecieveFriendRequestUserKey: item.userKey,
    createdAt: moment().format("MM DD YYYY, h:mm:ss a"),
  });
  
} ;

  return (
    <>
    <div className='self-end'>
     <div className='flex flex-col justify-end gap-y-6'>
      <div className='w-[340px] h-[347px] rounded-2xl shadow-2xl'>
        <div className='flex items-center justify-between px-5 pt-4'> 
          <h1 className='relative text-xl font-poppins font-semibold text-black'>User List
          <span className="absolute -right-8 top-1 flex h-5 w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
            <span className="relative flex justify-center items-center rounded-full h-5 w-5 bg-green-500">
              {userList.length}

            </span>
          </span>
          </h1>
          
          <span className='text-2x text-Auth_main_color'><HiOutlineDotsVertical /></span>
        </div>
        <div className="w-full h-[88%] px-3 overflow-y-scroll scrollbar-thin scrollbar-thumb-sky-700 scrollbar-track-gray-300">
          {userList?.map((item)=>(
                      <div className='flex items-center mt-5 gap-x-3' key={item.userUid}>
                        <div className='w-[80px] h-[50px] rounded-full shadow-2xl'>
                          <picture>
                            <img src={item.UserphotoUrl ? item.UserphotoUrl : AvatarImg} alt={item.UserphotoUrl ? item.UserphotoUrl : AvatarImg} className='w-full h-full rounded-full object-cover' />
                          </picture>
                        </div>
                        <div className="basis-[70%] ml-2 flex flex-col justify-center items-start">
                          <h1 className='heading'>{item.userName}</h1>
                          <p className="subHeading">{item.userEmail}</p>
                        </div>

                        {FriendRequestList.includes(auth.currentUser.uid + item.userUid || item.userUid + auth.currentUser.uid) ? (<button className='buttonCommon rounded-lg py-2 px-4 ml-4'>
                          -
                        </button>) : (<button className='buttonCommon rounded-lg py-2 px-4 ml-4' onClick={()=>
                          handleFriendRequest(item)
                        }>
                          +
                        </button>)}
                              
                      </div>
                    
          ))}
        </div>
      </div>
      </div>

    </div>
    </>
  )
}

export default UserList