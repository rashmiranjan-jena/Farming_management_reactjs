import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { USE_MOCK } from '../../utils/config'

export const fetchStaff = createAsyncThunk('staff/fetch', async () => {
  if (USE_MOCK) {
    const { default: MOCK } = await import('../../mock/data')
    return MOCK.users
  }
  return []
})

const slice = createSlice({
  name: 'staff',
  initialState: { list: [], status: 'idle' },
  reducers: {
    addStaff(state, action) { state.list.unshift(action.payload) },
    updateStaff(state, action) { const i = state.list.findIndex(u=>u.id===action.payload.id); if(i!==-1) state.list[i]=action.payload },
    deleteStaff(state, action) { state.list = state.list.filter(u=>u.id!==action.payload) }
  },
  extraReducers: (b)=>{ b.addCase(fetchStaff.fulfilled, (s,a)=>{ s.list = a.payload; s.status='succeeded' }) }
})

export const { addStaff, updateStaff, deleteStaff } = slice.actions
export default slice.reducer
