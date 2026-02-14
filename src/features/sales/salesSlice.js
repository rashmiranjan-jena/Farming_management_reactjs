import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { USE_MOCK } from '../../utils/config'

export const fetchSales = createAsyncThunk('sales/fetch', async () => {
  if (USE_MOCK) {
    const { default: MOCK } = await import('../../mock/data')
    return MOCK.sales
  }
  return {}
})

const slice = createSlice({
  name: 'sales',
  initialState: { data: {}, orders: [], status: 'idle' },
  reducers: {
    addOrder(state, action) { state.orders.unshift(action.payload) },
    updateOrder(state, action) { const i=state.orders.findIndex(o=>o.id===action.payload.id); if(i!==-1) state.orders[i]=action.payload },
    deleteOrder(state, action) { state.orders = state.orders.filter(o=>o.id!==action.payload) }
  },
  extraReducers: (b)=>{ b.addCase(fetchSales.fulfilled, (s,a)=>{ s.data=a.payload; s.orders = (a.payload.milkSales||[]).map(x=>({ ...x, id: x.id })); s.status='succeeded' }) }
})

export const { addOrder, updateOrder, deleteOrder } = slice.actions
export default slice.reducer
