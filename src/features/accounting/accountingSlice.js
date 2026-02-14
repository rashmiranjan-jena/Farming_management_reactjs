import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { USE_MOCK } from '../../utils/config'

export const fetchAccounting = createAsyncThunk('accounting/fetch', async () => {
  if (USE_MOCK) {
    const { default: MOCK } = await import('../../mock/data')
    return MOCK.accounting
  }
  return {}
})

const slice = createSlice({ name: 'accounting', initialState: { data: {}, status: 'idle' }, reducers: {}, extraReducers: (b) => { b.addCase(fetchAccounting.fulfilled, (s,a)=>{ s.data = a.payload; s.status='succeeded' }) } })

export default slice.reducer
