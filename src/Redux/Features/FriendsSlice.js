import { createSlice } from '@reduxjs/toolkit'

export const friendsSlice = createSlice({
  name: 'friends',
  initialState: {
    friendsInfo: {}
  },
  reducers: {
    FriendsAction: (state, action) => {
      state.friendsInfo = action.payload
    },

  }
})

// Action creators are generated for each case reducer function
export const { FriendsAction } = friendsSlice.actions

export default friendsSlice.reducer