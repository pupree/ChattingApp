import React, { useState, useRef, useEffect } from 'react';
import Search from "../Search/Search.jsx";
import { FcSearch } from 'react-icons/fc';
import { HiOutlineDotsVertical } from 'react-icons/hi';
import AvatarImg from "../../../../assets/HomeImg/HomeImg.png";
import Modal from 'react-modal';
import Cropper from "react-cropper";
import "cropperjs/dist/cropper.css";
import { SuccessToast, ErrorToast } from "../../../../../Utils/Toast/Toast.js"
import { Circles } from 'react-loader-spinner';
import {
  getStorage,
  ref,
  uploadString,
  getDownloadURL,
} from "firebase/storage";
import { v4 as uuidv4 } from 'uuid';
import { getDatabase, ref as dbref, set, push,
  onValue } from "firebase/database";
import { getAuth } from "firebase/auth";
import moment from "moment";


const defaultSrc =
  "https://raw.githubusercontent.com/roadmanfong/react-cropper/master/example/img/child.jpg";

const customStyles = {
  content: {
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    marginRight: '-50%',
    transform: 'translate(-50%, -50%)',
  },
};

const GroupList = ({isChat = false}) => {
  const storage = getStorage();
   const db = getDatabase();
   const auth = getAuth();
  const [modalIsOpen, setIsOpen] = useState(false);
  const [allGroupList, setAllGroupList] = useState([]);
  const [allgroupRequestList, setallgroupRequestList] = useState([]);
  const [groupInputValue, setgroupInputValue] = useState({
    groupName: "",
    grouptagName: "",
  });
  
  // Error stste
  const [loading, setLoading] = useState(false);
 
  //  fetch group information
  useEffect(() => {
    const starCountRef = dbref(db, "groups/");
    onValue(starCountRef, (snapshot) => {
      const groupblankarr = [];
      snapshot.forEach((item) => {
        if (item.val().whoCreateGroupuid !== auth.currentUser.uid) {
          groupblankarr.push({ ...item.val(), groupKey: item.key });
        }
      });
      setAllGroupList(groupblankarr);
    });
  }, []);

  // fetch groupRequest data
  useEffect(() => {
    const starCountRef = dbref(db, "groupRequest/");
    onValue(starCountRef, (snapshot) => {
      const groupRequestblankarr = [];
      snapshot.forEach((item) => {
        groupRequestblankarr.push(
          item.val().groupKey + item.val().whoJoinGroupUid,
        );
      });
      setallgroupRequestList(groupRequestblankarr);
    });
  }, []);


  function openModal() {
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
  }

  // copper all state
  const [image, setImage] = useState(defaultSrc);
  const [cropData, setCropData] = useState("#");
  const cropperRef = useRef(null);
     
// crop onchange function
const onChange = (e) => {
  e.preventDefault();
  let files;
  if (e.dataTransfer) {
    files = e.dataTransfer.files;
  } else if (e.target) {
    files = e.target.files;
  }
  const reader = new FileReader();
  reader.onload = () => {
    setImage(reader.result);
  };
  reader.readAsDataURL(files[0]);
};

const getCropData = () => {
  if (typeof cropperRef.current?.cropper !== "undefined") {
    setCropData(cropperRef.current?.cropper.getCroppedCanvas().toDataURL());
    SuccessToast("Crop Done", "top-center");
  }
};

// onGroup change handaler function implement
const onGroupchangehandaler = (event) => {
  const { id, value } = event.target;
  setgroupInputValue({
    ...groupInputValue,
    [id]: value,
  });
};

// todo handleGroup function implement
const handleGroup = () => {
  const {grouptagName, groupName} = groupInputValue;
 
  if(!cropData || !grouptagName || !groupName){
   return ErrorToast(`Must fillup the GrouptagName or GroupName`, "top-center", 7000)
  }
  setLoading(true);
  
  const storageRef = ref(storage, `GroupImage/image${uuidv4()}`);
  uploadString(storageRef, cropData, "data_url")
    .then((snapshot) => {
      setCropData("");
    })
    .then(() => {
      return getDownloadURL(storageRef);
    })
    .then((groupDownloadImageUrl) => {
      set(push(dbref(db, 'groups/')) , {
        whoCreateGroupUid: auth.currentUser.uid,
        whoCreateGroupName: auth.currentUser.displayName,
        whoCreateGroupProfile_picture: auth.currentUser.photoURL,
        whoCreateGroupEmail: auth.currentUser.email,
        groupName: groupInputValue.groupName,
        groupTagName: groupInputValue.grouptagName,
        groupphoto: groupDownloadImageUrl, createdAt: moment().format(" MM DD YYYY, h:mm:ss a"),
      });
    }).catch((err) =>{
      setLoading(false);
      ErrorToast(`Error from create group ${err}`, "top-center")
    })
    .finally(()=>{
      setgroupInputValue({
        groupName: "",
        grouptagName: "",
      });
      setCropData("");
      setImage("");
      setLoading(false);
      closeModal();
    })
}

// todo handlejoinGroup funciton implement
// @param({item})
const handlejoinGroup = (item = {}) => {
  set(push(dbref(db, "groupRequest/")), {
    ...item,
    whoJoinGroupUid: auth.currentUser.uid,
    whoJoinGroupName: auth.currentUser.displayName,
    whoJoinGroupEmail: auth.currentUser.email,
    whoJoinGroupProfile_picture: auth.currentUser.photoURL,
    createdAt: moment().format(" MM DD YYYY, h:mm:ss a"),
  });
};

  return (
    <>
    <div className='flex flex-col gap-y-6'>
      <div>
        <div className='relative'>
          <span className='absolute top-[20%] left-[10px] text-2xl text-Auth_main_color'><FcSearch /></span>
          <Search className="w-[380px] border-[1px] border-gray-400 py-2 px-10 rounded-2xl shadow-xl" />
          <span className='absolute top-[20%] right-[5px] text-2x text-Auth_main_color'><HiOutlineDotsVertical /></span>
        </div>
      </div>
      <div className={isChat ? "w-[380px] h-[347px] rounded-2xl shadow-2xl" : "w-[380px] h-[347px] rounded-2xl shadow-2xl"}>
        <div className='flex items-center justify-between px-5 pt-4'> 
          <h1 className='text-xl font-poppins font-semibold text-black'>GroupList{allGroupList.length}</h1>
          <span className='text-2x text-Auth_main_color'>
           <button className='buttonCommon rounded-lg py-2 px-2 ml-4' onClick={openModal}>Create Group</button>
          </span>
        </div>

      <div className={ allGroupList?.length > 0 ? "w-full h-[88%] px-3 overflow-y-scroll scrollbar-thin scrollbar-thumb-sky-700 scrollbar-track-gray-300" : "flex h-full items-center justify-center"}>
        
      {allGroupList?.length > 0 ? (allGroupList?.map((item) => (
        <div
          className="mt-5 flex items-center gap-x-3"
          key={item.groupKey}
        >
          <div className="h-[88px] w-[80px] rounded-full shadow-2xl">
            <picture>
              <img
                src={item ? item.groupPhoto : AvatarImg}
                alt={item ? item.groupPhoto : AvatarImg}
                className="h-full w-full rounded-full object-cover"
              />
            </picture>
          </div>
          <div className="ml-2 flex basis-[40%] flex-col items-start justify-center">
            <h1 className="heading">
              {item ? item.groupName : "Friends Reunion"}
            </h1>
            <p className="subHeading">
              {item ? item.groupTagName : "Hi Guys, Wassup!"}
            </p>
          </div>
          {allgroupRequestList?.includes(
            item.groupKey + auth.currentUser.uid,
          ) ? (
            <span className="text-2xl text-Auth_main_color">
              <button className="buttonCommon ml-4 rounded-lg px-2 py-2">
                Request Pending
              </button>
            </span>
          ) : (
            <span className="text-2xl text-Auth_main_color">
              <button
                className="buttonCommon ml-4 rounded-lg px-2 py-2"
                onClick={() => handlejoinGroup(item)}
              >
                Join
              </button>
            </span>
          )}
        </div>
      ))
      ) : (
      <div
        className="mb-4 rounded-lg bg-red-50 p-4 text-sm text-red-800 dark:bg-gray-800 dark:text-red-400"
        role="alert"
      >
        <span className="font-medium">Danger alert!</span> Change a few No
        Group Create a New Group
      </div>
      )}
     </div>

      <Modal
      isOpen={modalIsOpen} 
      onRequestClose={closeModal}
      style={customStyles}
      contentLabel="Example Modal"
    > 
      <button className='w-10 h-10 rounded-full bg-red-500 text-white' onClick={closeModal}>
        X
      </button>
      <h1 className='capitalize text-center text-xl'>Group Information</h1>
      <form onSubmit={(e)=> e.preventDefault()}>
        <label htmlFor="groupName">
          {" "}
          GroupName 
          <span className='text-red-500'>*</span>
          </label>
        <input className="w-full border-2 border-red-200 bg-gray-100 py-2 px-2 rounded-xl" id='groupName' name='groupName' type='text' value={groupInputValue.groupName} onChange={onGroupchangehandaler}/>


        <label htmlFor="groupTagName">
          GroupTagName 
          <span className='text-red-500'>*</span>
          </label>
        <input className="w-full border-2 border-red-200 bg-gray-100 py-2 px-2 rounded-xl" id='groupTagName' name='groupTagName' type='text' value={groupInputValue.grouptagName} onChange={onGroupchangehandaler}/>
  
        {/* copper body */}
      <div>
        <div className="my-10">
          <input type="file" onChange={onChange} />
        </div>
        <div className='flex w-[1200px] justify-between'>
          <div className="h-[250px] w-[400px]">
            <Cropper
            ref={cropperRef}
            style={{ height: "100%"}}
            zoomTo={0.3}
            initialAspectRatio={1.1}
            preview=".img-preview"
            src={image}
            viewMode={1}
            minCropBoxHeight={10}
            minCropBoxWidth={10}
            background={false}
            responsive={true}
            autoCropArea={1}
            checkOrientation={false} // https://github.com/fengyuanchen/cropperjs/issues/671
            guides={true}
            />
          </div>
          {/* preview */}
          <div className="relative h-[250px] w-[350px] bg-red-700">
                  <h1 className="absolute -top-[63px] rounded-xl bg-red-500 px-5 py-3 text-white">
                      Preview
                  </h1>
                  <div className="img-preview preview_box z-10 h-[250px] overflow-hidden" />
                  </div>
                  {/* preview end */}
                  {/* crop div */} 

                  <div className="relative h-[250px] w-[350px] bg-blue-400">
                    <h1 className="absolute -top-7">
                      <button
                        onClick={getCropData}
                        className="absolute -top-[30px] text-nowrap rounded-xl bg-blue-400 px-20 py-3 text-white"
                      >
                        Crop Image
                      </button>
                    </h1>
                    <img className="cropImage" src={cropData} alt="cropped" />
                  </div>
                    {/* crop div end*/} 
        </div> 
      </div>
        {/* copper body end*/}                   
      
        {loading? (<button className="mt-5 w-full bg-blue-500 py-3 text-base text-white"><span className='flex justify-center'>
                                                        <Circles
                                                        height="30"
                                                        width="80"
                                                        color="#fff"
                                                        ariaLabel="circles-loading"
                                                        wrapperStyle={{}}
                                                        wrapperClass=""
                                                        visible={true}
                                                        />
                    </span></button>) : (<button className="mt-5 mb-15 w-full bg-blue-500 py-3 text-base text-white" onClick={handleGroup}>Create Group</button> )}
      </form>
      </Modal>
    </div>
    </div>
    </>
    
  )
}

export default GroupList




    
  
   

