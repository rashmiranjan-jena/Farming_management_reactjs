import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Layout from '../components/layout/Layout'
import Table from '../components/ui/Table'
import Modal from '../components/ui/Modal'
import EntityForm from '../components/forms/EntityForm'
import Button from '../components/ui/Button'
import { fetchSales, addOrder, updateOrder, deleteOrder } from '../features/sales/salesSlice'

const COLUMNS = [ { key: 'id', title: 'Invoice' }, { key: 'date', title: 'Date' }, { key: 'amount', title: 'Amount' }, { key:'actions', title:'Actions', render: (r)=> (<div className="flex gap-2"><Button variant="ghost" size="sm">Edit</Button><Button variant="danger" size="sm">Delete</Button></div>) } ]

export default function Sales(){
  const dispatch = useDispatch()
  const { orders } = useSelector(s=>s.sales)
  const [open, setOpen] = useState(false)
  const [edit, setEdit] = useState(null)

  useEffect(()=>{ dispatch(fetchSales()) },[dispatch])

  const handleSave = (vals)=>{
    if(edit) dispatch(updateOrder(vals))
    else dispatch(addOrder({ ...vals, id: String(Date.now()) }))
    setOpen(false); setEdit(null)
  }

  return (
    <Layout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold">Sales</h1>
          <Button onClick={()=>setOpen(true)}>New Invoice</Button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded shadow overflow-hidden">
          <table className="min-w-full table-auto">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-4 py-2 text-left">Invoice</th>
                <th className="px-4 py-2 text-left">Date</th>
                <th className="px-4 py-2 text-left">Amount</th>
                <th className="px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {(orders||[]).map(o=> (
                <tr key={o.id} className="border-t">
                  <td className="px-4 py-2">{o.id}</td>
                  <td className="px-4 py-2">{o.date}</td>
                  <td className="px-4 py-2">{o.amount}</td>
                  <td className="px-4 py-2">
                    <Button variant="secondary" size="sm" className="mr-2" onClick={()=>{ setEdit(o); setOpen(true) }}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={()=>dispatch(deleteOrder(o.id))}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Modal open={open} onClose={()=>{ setOpen(false); setEdit(null) }}>
          <EntityForm initial={edit||{ id:'', date:'', amount:0 }} onCancel={()=>{ setOpen(false); setEdit(null) }} onSubmit={handleSave} fields={[{key:'date',label:'Date',type:'date'},{key:'amount',label:'Amount',type:'number'}]} />
        </Modal>
      </div>
    </Layout>
  )
}
