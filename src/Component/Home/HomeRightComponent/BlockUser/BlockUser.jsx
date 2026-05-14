import React, { useEffect, useState } from 'react';
import { HiOutlineDotsVertical } from 'react-icons/hi';
import AvatarImg from "../../../../assets/HomeImg/HomeImg.png";
import { getAuth } from 'firebase/auth';
import { getDatabase, ref, onValue, set, push, remove } from "firebase/database";
import moment from 'moment/moment.js';

const BlockUser = () => {
  const db = getDatabase();
  const auth = getAuth();
  const [blockList, setBlockList] = useState([]);
  const [realTime, setRealTime] = useState(false);



    // todo fetch data from Block user db

    useEffect(() => {
      const friendRequestRef = ref(db, 'blockUser/');
      onValue(friendRequestRef, (snapshot) => {
        const friendRequestArr = [];
        snapshot.forEach((item) =>{
          if(item.val().WhoRecieveFriendRequestUid === auth.currentUser.uid);
          friendRequestArr.push(
            {...item.val(), blockKey: item.key});        
        })

        setBlockList(friendRequestArr);  
      });
    }, [realTime]);
    // console.log(realTime);
    
    // unblock function implement
    const unBlockUser = (item ={}) =>{
      let blankObj = {};
      for(let key of Object.keys(item)){
        if(key === "blockKey" || key === "createdAt"){
          continue;
        }
        Object.assign(blankObj, {[key]: item[key]});
      }
      set(push(ref(db, "friends/")),{
        ...blankObj,
        createdAt: moment().format("MM DD YYYY, h:mm:ss a"),
      }).then(()=>{
        const removeBlockRef = ref(db, "blockUser/" + item.blockKey);
        remove(removeBlockRef);
      }).catch((err)=>{
        console.log("error from set frnd in block component", err);      
      }).finally(()=>{
        setRealTime(!realTime)
      })

    }




  return (
    <>
    <div className='self-end'>
      <div className='w-[340px] h-[347px] rounded-2xl shadow-2xl'>
        <div className='flex items-center justify-between px-5 pt-4'> 
            <h1 className='relative text-xl font-poppins font-semibold text-black'>Block User
            <span className="absolute -right-8 top-1 flex h-5 w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
            <span className="relative flex justify-center items-center rounded-full h-5 w-5 bg-green-500">
              {blockList.length}
            </span>
          </span>
          </h1>
          <span className='text-2x text-Auth_main_color'><HiOutlineDotsVertical /></span>
        </div>
        <div className="w-full h-[88%] px-3 overflow-y-scroll scrollbar-thin scrollbar-thumb-sky-700 scrollbar-track-gray-300">
          {blockList.map((item)=>(
                      <div className='flex items-center mt-5 gap-x-3'>
                      <div className='w-[80px] h-[80px] rounded-full shadow-2xl'>
                          <picture>
                            <img src={item.WhoSendFriendRequestProfilePicture ? item.WhoSendFriendRequestProfilePicture : AvatarImg} alt={AvatarImg} className='w-full h-full rounded-full object-cover' />
                          </picture>
                      </div>
                    <div className="basis-[70%] ml-2 flex flex-col justify-center items-start">
                      <h1 className='heading'>{item.WhoSendFriendRequestUserName}</h1>
                      <p className="subHeading">{item.WhoSendFriendRequestUserName}</p>
                    </div>
                    <button className='buttonCommon rounded-lg py-2 px-2 ml-2' onClick={()=>unBlockUser(item)}>Unblock</button>        
                    </div>
                    
          ))}
        </div>
      </div>
    </div>
    </>
  )
}

export default BlockUser