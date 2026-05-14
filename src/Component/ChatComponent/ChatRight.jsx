import React, { useState, useEffect, useRef } from 'react';
import Profile from "../../assets/HomeImg/HomeImg.png";
import { HiOutlineDotsVertical } from 'react-icons/hi';
import { FaCameraRetro, FaSmile } from "react-icons/fa";
import { IoPaperPlane } from "react-icons/io5";
import EmojiPicker from 'emoji-picker-react';
import { useSelector} from "react-redux";
import { set, getDatabase, ref, push, onValue } from "firebase/database";
import moment from "moment";
import Modal from 'react-modal';
import { getAuth } from 'firebase/auth';
import { getStorage, ref as uploadref, uploadBytesResumable, getDownloadURL } from "firebase/storage";



const customStyles = {
    content: {
      top: '50%',
      left: '50%',
      right: 'auto',
      width: '60%',
      bottom: 'auto',
      marginRight: '-50%',
      transform: 'translate(-50%, -50%)',
    },
  };
const ChatRight = () => {
    const db = getDatabase();
    const auth =  getAuth();
    const emojiRef = useRef(null); 
    const [showEmoji, setShowEmoji] = useState(false);
    const [message, setMessage] = useState("");
    const [progress, setProgress] = useState(null);
    const [modalIsOpen, setIsOpen] = useState(false);
    const [image, setImage] = useState("");
    const [singleMsg, setsingleMsg] = useState([]);

  function openModal() {
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
  }


    // handle Emoji function implement
   const handleEmoji = ()  =>{
        setShowEmoji(!showEmoji)
   }

//    handle input function
   const handleInput = (event) =>{
    const { value } = event.target;
    setMessage(value); 
   }

//  onEmojiClick function implement  
   const handleEmojipicker = (event) =>{
    setMessage((prev)=>{
        return `${prev}${event?.emoji}`
    }) 
   }
   const {friendsInfo} = useSelector((state) =>state.friend);

  
   const handleMsgSent = () =>{
    if(friendsInfo){
      if(message){
        set(push(ref(db, 'singleMsg/')), {
            WhoSendMsgUid: auth.currentUser.uid,
            WhoSendMsgName: auth.currentUser.displayName,
            WhoSendMsgEmail: auth.currentUser.email,
            WhoSendMsgProfilePicture: auth.currentUser.photoURL,
            WhoReceiveMsgUid: friendsInfo?.id || "",
            WhoReceiveMsgName: friendsInfo?.name || "",
            WhoReceiveMsgEmail: friendsInfo?.email || "",
            WhoReceiveMsgProfilePicture: friendsInfo?.ProfilePicture || "",
            msg: message || "",
            image: image ? image : null,
            createdAt: moment().format(" MM DD YYYY, h:mm:ss a")
          }).then(() =>{
            console.log("done");
          }).catch((err) =>{
            console.error("message", err);
          }).finally(() =>{
            setMessage("");
            setShowEmoji(false)
          });
      } else{
        set(push(ref(db, 'singleMsg/')), {
          WhoSendMsgUid: auth.currentUser.uid,
          WhoSendMsgName: auth.currentUser.displayName,
          WhoSendMsgEmail: auth.currentUser.email,
          WhoSendMsgProfilePicture: auth.currentUser.photoURL,
          WhoReceiveMsgUid: friendsInfo?.id || "",
          WhoReceiveMsgName: friendsInfo?.name || "",
          WhoReceiveMsgEmail: friendsInfo?.email || "",
          WhoReceiveMsgProfilePicture: friendsInfo?.ProfilePicture || "",
          msg: message || "",
          image: image ? image : null,
          createdAt: moment().format(" MM DD YYYY, h:mm:ss a")
        }).then(() =>{
          console.log("Image send done");
        }).catch((err) =>{
          console.error("message", err);
        }).finally(() =>{
          setMessage("");
          setShowEmoji(false);
          setImage("");
        })
      }
    }

   };
 
  

  // handler image Picker
const handleImagePicker = (event) =>{
  const storage = getStorage();
  const storageRef = uploadref(storage, 'images/' + event.target.files[0]?.name);
  const uploadTask = uploadBytesResumable(storageRef, event.target.files[0]);

  uploadTask.on('state_changed', 
    (snapshot) => {
      const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
      setProgress(progress)
     
    }, 
    (error) => {
        console.error("error from image upload L", error)
    }, 
    () => {
      closeModal();
      getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
        setImage(downloadURL);
      });
    },

  )
  
}

// fetch data from single msg
useEffect(() => {
  const fetchData = () =>{
    const starCountRef = ref(db, "singleMsg/" );
    
    onValue(starCountRef, (snapshot) => {
      let singleMsg =[];
      snapshot.forEach((item) =>{
        if(auth.currentUser.uid == item.val().WhoReceiveMsgUid || 
        auth.currentUser.uid == item.val().WhoSendMsgUid)
          {
            singleMsg.push({...item, singleMsgKey: item.key})
          }
       
      })
        setsingleMsg(singleMsg)
    });
   
  }
  fetchData();

}, [])


// Now take a span Refference
  // useEffect(() => {
  //   document.addEventListener('click', (e) =>{
  //     if(emojiRef.current.contains(e.target)){
  //     setShowEmoji(!showEmoji)
  //   }else{
  //     setShowEmoji(false)
  //   }
  //   })
  // }, [showEmoji])
  

return (
    <div>
        <div className='flex items-center gap-x-5 relative border-b-2 border-b-gray-400 p-4'>
            <div className="w-[100px] h-[100px] rounded-full shadow-gray-100">
                <picture>
                    <img src={friendsInfo.ProfilePicture || Profile} alt={Profile} className='h-full w-full object-cover' />
                </picture>
            </div>
            <div>
                <h3 className='font-semibold font-poppins capitalize text-black text-[24px]'>
                    {friendsInfo.name || "Mern 2307"}
                </h3>
                <p className='font-normal text-poppins text-sm opacity-75'>Online</p>
            </div>
            <span className='absolute top-[20%] right-[5px] text-2x text-Auth_main_color'><HiOutlineDotsVertical /></span>
        </div>
        {/* chat body */}
        <div className='h-[85vh] overflow-y-scroll bg-blue-300 p-6 backgroundImage'>      
           <div className='flex flex-col justify-between gap-y-4'>
            {singleMsg?.map((msg) =>
             auth.currentUser.uid == msg.WhoSendMsgUid && 
             msg.WhoReceiveMsgUid == friendsInfo.id ? (
              msg.image ? (<div className='w-[30%] self-end'>
                <div className='w-full text-wrap text-center bg-red-500'>
                  <img src={msg.image} alt="" />
                </div>
                <p>Today, 2:05pm</p>
            </div>) : (<div className='w-[30%] self-end'>
                <div className='box--right w-full text-wrap text-center py-4 bg-red-500'>
                   <span>{msg.msg}</span>
                </div>
                <p>Today, 2:05pm</p>
            </div>)
) : (   msg.image ? (
<div className='w-[30%] self-start'>
  <div className='w-full text-wrap text-center bg-red-500'>
     <img src={msg.image} alt="" />
  </div>
  <p>Today 2:05pm</p>
</div>
) : (
<div className='w-[30%] self-start'>
  <div className='box w-full text-wrap text-center py-4 bg-red-500'>
     <span>{msg.msg}</span>
  </div>
  <p>Today 2:05pm</p>
</div>)

                )
              )}
            </div>         
        </div>
        {/* chat body end */}
        <div className='mx-4 my-3 flex items-center justify-between rounded-lg bg-gray-100 p-2 shadow-md relative'>
            <input type="text" placeholder='type a message...' 
            onChange={handleInput}
            value={message}
             className='flex-grow bg-transparent p-2 text-sm outline-none' />
           <div className='flex items-center gap-x-4'>
           <button className='text-gray-500 hover:text-gray-700'>
                <span onClick={handleEmoji}><FaSmile className='text-xl text-yellow-500'/></span>

                {showEmoji && (
                    <span className='absolute bottom-[105%] left-[40%]'> 
                      <EmojiPicker onEmojiClick={handleEmojipicker} />
                    </span>
                )}
            </button>
            <button className='text-gray-500 hover:text-gray-700' onClick={openModal}>
                <span>
                    <FaCameraRetro className='text-xl'/>
                </span>
            </button>
            {friendsInfo.id ? (<button className='rounded-full bg-purple-500 p-2 text-white' onClick={handleMsgSent}>
                <IoPaperPlane />
            </button>) : ( 
              <button className='rounded-full bg-purple-500 p-2 text-white'>
                <IoPaperPlane />
            </button>)}

           </div>
        </div>

        {/* Modal Body*/}
        <div>
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        style={customStyles}
        contentLabel="Example Modal"
      >
        
        <button onClick={closeModal} className='h-10 w-10 text-white bg-red-600 mb-10 rounded-full'>X</button>
        <form onSubmit={(e) =>e.preventDefault()}>
          
<div className="flex items-center justify-center w-full">
    <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-600">
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <svg className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
            </svg>
            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
        </div>
        <input id="dropzone-file" type="file" className="hidden" onChange={handleImagePicker} />
    </label>
</div> 
{progress >= 1 ? (  
  <div className="w-full bg-gray-200 rounded-full dark:bg-gray-700">
    <div className="w-full my-2 py-2 bg-blue-600 font-bold hover:bg-blue-500 text-xs text-white text-center leading-none rounded-lg" 
    style={{width: `${Math.ceil(progress)}%`}}>{Math.ceil(progress)}%
    </div>
  </div>) : (<button className='w-full my-2 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-500'>Send</button>)
}       
        </form>
      </Modal>
        </div>
        {/* Modal Body end*/}
    </div>
  )
}

export default ChatRight