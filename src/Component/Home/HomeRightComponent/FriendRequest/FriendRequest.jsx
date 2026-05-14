import React, { useEffect, useState } from 'react';
import { HiOutlineDotsVertical } from 'react-icons/hi';
import AvatarImg from "../../../../assets/HomeImg/HomeImg.png";
import { getAuth } from 'firebase/auth';
import { getDatabase, ref, onValue, set, push, remove } from "firebase/database";
import moment from 'moment/moment.js';


const FriendRequest = () => {
  const db = getDatabase();
  const auth = getAuth();
  const [FriendRequestList, setFriendRequestList] = useState([]);


    // todo fetch data from friend Request db

    useEffect(() => {
      const friendRequestRef = ref(db, 'friendRequest/');
      onValue(friendRequestRef, (snapshot) => {
        const friendRequestArr = [];
        snapshot.forEach((item) =>{
          if(auth.currentUser.uid === item.val().WhoRecieveFriendRequestUid)
          friendRequestArr.push(
            {...item.val(), friendRequestKey: item.key});        
        })

        setFriendRequestList(friendRequestArr);  

      });
    }, []);



// todo : handleRejectFrndReq function implement
// @params({item})

const handleRejectFrndReq = (item) =>{
  const removeFriendReq = ref(db, 'friendRequest/' + item.friendRequestKey);
  remove(removeFriendReq);
}



// todo : handleAcceptFrndReq function implement
// @params({item})

const handleAcceptFrndReq = (item) =>{
  set(push(ref(db, "friends/")), {
    ...item, 
    friendRequestKey : null,
    createdAt: moment().format("MM DD YYYY, h:mm:ss a"),
  }).then(()=>{
    const removeFriendReq = ref(db, 'friendRequest/' + item.friendRequestKey);
    remove(removeFriendReq);
  })
}



  return (
    <>
    <div className='self-end'>
      <div className='w-[380px] h-[347px] rounded-2xl shadow-2xl'>
        <div className='flex items-center justify-between px-5 pt-4'> 
        <h1 className='relative text-xl font-poppins font-semibold text-black'>Friend Request
          <span className="absolute -right-8 top-1 flex h-5 w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
            <span className="relative flex justify-center items-center rounded-full h-5 w-5 bg-green-500">
              {FriendRequestList.length}
            </span>
          </span>
          </h1>
         
          <span className='text-2x text-Auth_main_color'><HiOutlineDotsVertical /></span>
        </div>
        <div className="w-full h-[88%] px-3 overflow-y-scroll scrollbar-thin scrollbar-thumb-sky-700 scrollbar-track-gray-300">
          {FriendRequestList?.map((item)=>(
                      <div className='flex items-center mt-5 gap-x-3' key={item.friendRequestKey}>
                      <div className='w-[80px] h-[50px] rounded-full shadow-2xl'>
                          <picture>
                            <img src={item.WhoSendFriendRequestProfilePicture || AvatarImg} alt={AvatarImg} className='w-full h-full rounded-full object-cover' />
                          </picture>
                      </div>
                    <div className="basis-[25%] ml-2 flex flex-col justify-start items-start">
                      <h1 className='heading capitalize'>{item.WhoSendFriendRequestUserName}</h1>
                      <p className="subHeading">{item.WhoSendFriendRequestEmail}</p>
                    </div>
                      <div className='flex'>
                      <button className='buttonCommon rounded-lg py-2 px-1 ml-1' onClick={() =>handleAcceptFrndReq(item)}>Accept</button>        
                      <button className='buttonCommon rounded-lg py-2 px-1 ml-1 from-orange-500 to-red-500' onClick={() =>handleRejectFrndReq()}>Reject</button>  
                      </div>
                    </div>
                    
          ))}
        </div>
      </div>
    </div>
    </>
  )
}

export default FriendRequest