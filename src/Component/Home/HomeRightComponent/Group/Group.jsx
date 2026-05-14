import React, { useState,  useEffect } from 'react';
import { HiOutlineDotsVertical } from 'react-icons/hi';
import AvatarImg from "../../../../assets/HomeImg/HomeImg.png";
import { getDatabase, ref, onValue, set, remove } from "firebase/database";
import { getAuth } from "firebase/auth";
import moment from "moment/moment";


const Group = () => {
const db = getDatabase();
const auth = getAuth();
const [allGroupList, setAllGroupList] = useState([]);
const [allgroupRequestList, setallgroupRequestList] = useState([]);

useEffect(() => {
  const FetchGroups = () =>{
    const starCountRef = ref(db, "groups/");
    onValue(starCountRef, (snapshot) =>{
      const groupBlankarr =[];
      snapshot.forEach((item) =>{
        if(item.val().whoCreateGroupuid === auth.currentUser.uid){
          groupBlankarr.push({...item.val(), groupKey: item.key});
        }
      });
      setAllGroupList(groupBlankarr);
    });
  };
  const FetchGroupRequest = () => {
    const starCountRef = ref(db, "groupRequest/");
    onValue(starCountRef, (snapshot) => {
      const groupblankarr = [];
      snapshot.forEach((item) => {
        groupblankarr.push({ ...item.val(), groupRequestKey: item.key });
      });
      setallgroupRequestList(groupblankarr);
    });
  };
  FetchGroups();
  FetchGroupRequest();
  
}, [])

// handleAceptRequest function
const handleAceptRequest = (group) => {
  // console.log(group);
  set(ref(db, "/groupMember" ), {
    ...group,
    createdAt: moment().format(" MM DD YYYY, h:mm:ss a"),
  }).then(()=>{
    remove(ref(db, `groupRequest/${group.groupRequestKey}`))
  })
};

// handleRejectRequest function
const handleRejectRequest = (group ={}) =>{
  remove(ref(db, `groupRequest/${group.groupRequestKey}`));
}

  return (
    <>
   
    <div className="self-end">
      <div className="flex flex-col justify-end gap-y-6">
        <div className="h-[347px] w-[340px] rounded-2xl shadow-2xl gap-x-2">
          <div className="flex items-center justify-between px-7 pt-4">
            <h1 className="font-poppins text-xl font-semibold text-black">
              My Group {allGroupList?.length}
            </h1>
            <span className="text-2xl text-Auth_main_color">
              <HiOutlineDotsVertical />
            </span>
          </div>

          <div
            className={
              allGroupList?.length > 0
                ? "h-[88%] w-full overflow-y-scroll rounded-2xl px-3 scrollbar-thin scrollbar-track-gray-300 scrollbar-thumb-sky-400"
                : "flex h-full items-center justify-center"
            }
          >
            {allGroupList?.length > 0 ? (
              allGroupList?.map((item) => (
                <div
                  className="mt-5 flex items-center gap-x-3"
                  key={item.groupKey}
                >
                  <div className="h-[80px] w-[80px] rounded-full shadow-2xl">
                    <picture>
                      <img
                        src={item ? item.groupPhoto : AvatarImg}
                        alt={item ? item.groupPhoto : AvatarImg}
                        className="h-full w-full rounded-full object-cover"
                      />
                    </picture>
                  </div>
                  <div className="ml-2 flex basis-[45%] flex-col items-start justify-center">
                    <h1 className="heading">
                      {item ? item.groupName : "Friends Reunion"}
                    </h1>
                    <p className="subHeading">
                      {item ? item.groupTagName : "Hi Guys, Wassup!"}
                    </p>
                  </div>
                  {allgroupRequestList?.map(
                    (group) =>
                      group.groupKey == item.groupKey && (
                        <div className="flex gap-x-2">
                          <button
                            className="rounded-xl bg-blue-500 px-6 py-2 text-white"
                            onClick={() => handleAceptRequest(group)}
                          >
                            Accept
                          </button>
                          <button className="rounded-xl bg-red-500 px-6 py-2 text-white" onClick={() => handleRejectRequest(group)}>
                            Reject
                          </button>
                        </div>
                      ),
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
        </div>
      </div>
    </div>

    </>
  )
}

export default Group