import { configureStore } from '@reduxjs/toolkit';
import friendsSlice from "./Features/FriendsSlice"

export default configureStore({
  reducer: {
    friend: friendsSlice,
  }
})