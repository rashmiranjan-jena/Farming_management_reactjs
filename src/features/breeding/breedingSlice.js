import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { USE_MOCK } from '../../utils/config'

export const fetchBreeding = createAsyncThunk('breeding/fetch', async () => {
  if (USE_MOCK) {
    const { default: MOCK } = await import('../../mock/data')
    return MOCK.breeding
  }
  return {}
})

const slice = createSlice({ name: 'breeding', initialState: { data: {}, status: 'idle' }, reducers: {}, extraReducers: (b) => { b.addCase(fetchBreeding.fulfilled, (s,a)=>{ s.data = a.payload; s.status='succeeded' }) } })

export default slice.reducer
