import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { USE_MOCK } from '../../utils/config'

export const fetchTasks = createAsyncThunk('tasks/fetch', async () => {
  if (USE_MOCK) {
    const { default: MOCK } = await import('../../mock/data')
    return MOCK.tasks
  }
  return {}
})

const slice = createSlice({ name: 'tasks', initialState: { data: {}, status: 'idle' }, reducers: {}, extraReducers: (b) => { b.addCase(fetchTasks.fulfilled, (s,a)=>{ s.data = a.payload; s.status='succeeded' }) } })

export default slice.reducer
