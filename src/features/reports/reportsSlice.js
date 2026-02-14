import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { USE_MOCK } from '../../utils/config'

export const fetchReports = createAsyncThunk('reports/fetch', async () => {
  if (USE_MOCK) {
    const { default: MOCK } = await import('../../mock/data')
    return MOCK.reports
  }
  return {}
})

const slice = createSlice({ name: 'reports', initialState: { data: {}, status: 'idle' }, reducers: {}, extraReducers: (b) => { b.addCase(fetchReports.fulfilled, (s,a)=>{ s.data = a.payload; s.status='succeeded' }) } })

export default slice.reducer
