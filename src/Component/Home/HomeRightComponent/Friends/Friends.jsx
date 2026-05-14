import React, { useEffect, useState } from 'react';
import { HiOutlineDotsVertical } from 'react-icons/hi';
import AvatarImg from "../../../../assets/HomeImg/HomeImg.png";
import { getAuth } from 'firebase/auth';
import { getDatabase, ref, onValue, set, push, remove } from "firebase/database";
import moment from 'moment/moment.js';
import { useSelector, useDispatch } from "react-redux";
import { FriendsAction } from '../../../../Redux/Features/FriendsSlice';


const Friends = ({isChat = false}) => {
  const db = getDatabase();
  const dispatch = useDispatch();
  const auth = getAuth();
  const [FriendList, setFriendList] = useState([]);

      // todo fetch data from friend Request db

      useEffect(() => {
        const friendRef = ref(db, 'friends/');
        onValue(friendRef, (snapshot) => {
          const friendArr = [];
          snapshot.forEach((item) =>{   
            if(auth.currentUser.uid === item.val().WhoRecieveFriendRequestUid || auth.currentUser.uid == item.val().WhoSendFriendRequestUid)        
           friendArr.push(
              {...item.val(), friendKey: item.key}
            );     
          });
          setFriendList(friendArr);
  
        });
      }, []);
  
 
  //  todo : handleBlock function implement

  const handleBlock =(item ={}) =>{
    const blockUserRef = ref(db, 'blockUser/');
    set(push(blockUserRef), item).then(()=>{
      const removeFriends = ref(db, 'friends/' + item.friendKey);
      remove(removeFriends); 
    })
    
  }
  // handleFriends function implement
  const handleFriends = (item = {}) =>{
    // console.log(item);
  
    if(auth.currentUser.uid === item.WhoRecieveFriendRequestUid){
      dispatch(FriendsAction({
        id: item.WhoSendFriendRequestUid,
        name: item.WhoSendFriendRequestUserName,
        email: item.WhoSendFriendRequestEmail,
        profile_picture: item.WhoSendFriendRequestProfilePicture

      }))
    }else{
      dispatch(FriendsAction({
        id: item.WhoRecieveFriendRequestUid,
        name: item.WhoRecieveFriendRequestName,
        email: item.WhoRecieveFriendRequestEmail,
        profile_picture: item.WhoRecieveFriendRequestProfilePicture
      }))
    }  
  }
      
  return (
  <div className='self-end'>
    <div className='flex flex-col justify-end gap-y-6'>
      <div className={isChat ? 'w-full h-[347px] rounded-2xl shadow-2xl gap-x-2' : "w-[340px] h-[347px] rounded-2xl shadow-2xl gap-x-2"}>
        <div className='flex items-center justify-between px-5 pt-4'> 
          <h1 className='relative text-xl font-poppins font-semibold text-black'>Friends
          <span className="absolute -right-8 top-1 flex h-5 w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
            <span className="relative flex justify-center items-center rounded-full h-5 w-5 bg-green-500">
              {FriendList.length}
            </span>
          </span>
          </h1>
          <span className='text-2x text-Auth_main_color'><HiOutlineDotsVertical /></span>
        </div>

        <div className="w-full h-[88%] px-3 overflow-y-scroll scrollbar-thin scrollbar-thumb-sky-700 scrollbar-track-gray-300">
          {FriendList?.map((user, index)=>(
                      <div className='flex items-center mt-5 gap-x-3' onClick={() => handleFriends(user)}>
                      <div className='w-[80px] h-[80px] rounded-full shadow-2xl'>
                          <picture>
                            <img src={user.WhoSendFriendRequestProfilePicture ? user.WhoSendFriendRequestProfilePicture : AvatarImg} alt={AvatarImg} className='w-full h-full rounded-full object-cover' />
                          </picture>
                      </div>
                    <div className="basis-[70%] ml-2 flex flex-col justify-center items-start">
                      <h1 className='heading capitalize'>
                        {auth.currentUser.uid === user.WhoRecieveFriendRequestUid ? user.WhoSendFriendRequestUserName : user.WhoRecieveFriendRequestName}
                        </h1>
                      <p className="subHeading">{moment(user.createdAt).toNow()}</p>
                    </div>
                    <button className='buttonCommon rounded-lg py-2 px-1 ml-1 from-orange-500 to-red-500' onClick={() =>handleBlock(user)}>Block</button>       
                  </div>
                    
          ))}
        </div>
      </div>
    </div>   
  </div>
  )
}

export default Friends