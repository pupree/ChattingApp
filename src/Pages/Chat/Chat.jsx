
import React from 'react';
import GroupList from "../../Component/Home/HomeRightComponent/GroupList/GroupList";
import Friends from "../../Component/Home/HomeRightComponent/Friends/Friends";
import ChatRight from "../../Component/ChatComponent/ChatRight"

const Chat = () => {
  return (
    <>
       <div className='px-6 flex w-full gap-x-6'>
        <div className='w-[40%] h-[125vh] rounded-xl'>
          <GroupList isChat={true} />
          <Friends isChat={true} />
        </div>
        <div className='w-[70%] h-[125vh] rounded-xl border-2 border-gray-400'>
          <ChatRight />
        </div>
       
       </div>
    </>
  )
}

export default Chat