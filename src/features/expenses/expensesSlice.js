import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { USE_MOCK } from '../../utils/config'

export const fetchExpenses = createAsyncThunk('expenses/fetch', async () => {
  if (USE_MOCK) {
    const { default: MOCK } = await import('../../mock/data')
    return MOCK.expenses
  }
  return {}
})

const slice = createSlice({
  name: 'expenses',
  initialState: { data: {}, items: [], status: 'idle' },
  reducers: {
    addExpense(state, action) { state.items.unshift(action.payload) },
    updateExpense(state, action) { const i = state.items.findIndex(it=>it.id===action.payload.id); if(i!==-1) state.items[i]=action.payload },
    deleteExpense(state, action) { state.items = state.items.filter(it=>it.id!==action.payload) }
  },
  extraReducers: (b)=>{ b.addCase(fetchExpenses.fulfilled, (s,a)=>{ s.data=a.payload; s.items = (a.payload.feed||[]); s.status='succeeded' }) }
})

export const { addExpense, updateExpense, deleteExpense } = slice.actions
export default slice.reducer
