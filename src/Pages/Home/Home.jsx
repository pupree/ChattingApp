import React from 'react';
import GroupList from '../../Component/Home/HomeRightComponent/GroupList/GroupList';
import Friends from '../../Component/Home/HomeRightComponent/Friends/Friends';
import UserList from '../../Component/Home/HomeRightComponent/UserList/UserList';
import FriendRequest from '../../Component/Home/HomeRightComponent/FriendRequest/FriendRequest';
import Group from '../../Component/Home/HomeRightComponent/Group/Group';
import BlockUser from '../../Component/Home/HomeRightComponent/BlockUser/BlockUser';


const Home = () => {
  return (
    <div className='flex w-full flex-wrap justify-between'>
        <GroupList />
        <Friends />
        <UserList />
        <FriendRequest />
        <Group />
        <BlockUser />
    </div>
  )
}

export default Home