import { createSlice } from '@reduxjs/toolkit'

const slice = createSlice({
  name: 'notifications',
  initialState: { list: [] },
  reducers: {
    pushNotification(state, action) { state.list.unshift(action.payload) },
    removeNotification(state, action) { state.list = state.list.filter(n => n.id !== action.payload) },
    clearNotifications(state) { state.list = [] }
  }
})

export const { pushNotification, removeNotification, clearNotifications } = slice.actions
export default slice.reducer
