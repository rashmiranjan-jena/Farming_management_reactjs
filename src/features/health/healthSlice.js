import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { USE_MOCK } from '../../utils/config'

export const fetchHealth = createAsyncThunk('health/fetch', async () => {
  if (USE_MOCK) {
    const { default: MOCK } = await import('../../mock/data')
    return MOCK.health
  }
  return {}
})

const slice = createSlice({ name: 'health', initialState: { data: {}, status: 'idle' }, reducers: {}, extraReducers: (b) => { b.addCase(fetchHealth.fulfilled, (s,a)=>{ s.data = a.payload; s.status='succeeded' }) } })

export default slice.reducer
