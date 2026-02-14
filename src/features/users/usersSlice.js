import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { USE_MOCK } from '../../utils/config'

export const fetchUsers = createAsyncThunk('users/fetch', async () => {
  if (USE_MOCK) {
    const { default: MOCK } = await import('../../mock/data')
    return MOCK.users
  }
  return []
})

const slice = createSlice({
  name: 'users',
  initialState: { list: [], status: 'idle' },
  reducers: {
    addUser(state, action) {
      state.list.unshift(action.payload)
    },
    updateUser(state, action) {
      const idx = state.list.findIndex((u) => u.id === action.payload.id)
      if (idx !== -1) state.list[idx] = action.payload
    },
    deleteUser(state, action) {
      state.list = state.list.filter((u) => u.id !== action.payload)
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.list = action.payload
      state.status = 'succeeded'
    })
  }
})

export const { addUser, updateUser, deleteUser } = slice.actions
export default slice.reducer
