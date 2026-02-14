import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchExpenses, addExpense, updateExpense, deleteExpense } from '../features/expenses/expensesSlice'
import Modal from '../components/ui/Modal'
import EntityForm from '../components/forms/EntityForm'
import Button from '../components/ui/Button'
import useToast from '../hooks/useToast'

const ExpensesManagement = ()=>{
  const dispatch = useDispatch()
  const { items, status } = useSelector(s=>s.expenses)
  const [open, setOpen] = useState(false)
  const [edit, setEdit] = useState(null)

  useEffect(()=>{ dispatch(fetchExpenses()) },[dispatch])
  const toast = useToast()

  const handleSave = (vals)=>{
    if(edit) dispatch(updateExpense(vals))
    else dispatch(addExpense({ ...vals, id: Date.now() }))
    setOpen(false)
    setEdit(null)
    toast.success(edit ? 'Expense updated' : 'Expense added')
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Expenses</h2>
        <Button onClick={()=>setOpen(true)}>Add Expense</Button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded shadow overflow-hidden">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Category</th>
              <th className="px-4 py-2 text-left">Amount</th>
              <th className="px-4 py-2 text-left">Note</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(it=> (
              <tr key={it.id} className="border-t">
                <td className="px-4 py-2">{it.date}</td>
                <td className="px-4 py-2">{it.category}</td>
                <td className="px-4 py-2">{it.amount}</td>
                <td className="px-4 py-2">{it.note}</td>
                <td className="px-4 py-2">
                  <Button variant="secondary" size="sm" onClick={()=>{ setEdit(it); setOpen(true) }} className="mr-2">Edit</Button>
                  <Button variant="danger" size="sm" onClick={()=>{ if(window.confirm('Delete expense?')){ dispatch(deleteExpense(it.id)); toast.success('Expense deleted') } }}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={open} onClose={()=>{ setOpen(false); setEdit(null) }}>
          <EntityForm initial={edit||{ date: '', category: '', amount: 0, note: '' }} onCancel={()=>{ setOpen(false); setEdit(null) }} onSubmit={handleSave} fields={[{key:'date',label:'Date',type:'date'},{key:'category',label:'Category',type:'text'},{key:'amount',label:'Amount',type:'number'},{key:'note',label:'Note',type:'textarea'}]} />
      </Modal>
    </div>
  )
}

export default ExpensesManagement
