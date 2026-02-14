import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Layout from '../components/layout/Layout'
import Modal from '../components/ui/Modal'
import EntityForm from '../components/forms/EntityForm'
import Table from '../components/ui/Table'
import Button from '../components/ui/Button'
import { fetchInventory, addItem, updateItem, deleteItem } from '../features/inventory/inventorySlice'

const COLUMNS = [ { key: 'id', title: 'ID' }, { key: 'name', title: 'Item' }, { key: 'qty', title: 'Quantity' }, { key: 'unit', title: 'Unit' } ]

export default function Inventory(){
  const dispatch = useDispatch()
  const { items } = useSelector(s=>s.inventory)
  const [open, setOpen] = useState(false)
  const [edit, setEdit] = useState(null)

  useEffect(()=>{ dispatch(fetchInventory()) },[dispatch])

  const handleSave = (vals)=>{
    if(edit) dispatch(updateItem(vals))
    else dispatch(addItem({ ...vals, id: String(Date.now()) }))
    setOpen(false); setEdit(null)
  }

  return (
    <Layout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold">Feed & Inventory</h1>
          <Button onClick={()=>setOpen(true)}>Add Item</Button>
        </div>

        <Table columns={COLUMNS} data={items||[]} />

        <Modal open={open} onClose={()=>{ setOpen(false); setEdit(null) }}>
          <EntityForm initial={edit||{ id:'', name:'', qty:0, unit:'' }} onCancel={()=>{ setOpen(false); setEdit(null) }} onSubmit={handleSave} fields={[{key:'name',label:'Name',type:'text'},{key:'qty',label:'Quantity',type:'number'},{key:'unit',label:'Unit',type:'text'}]} />
        </Modal>
      </div>
    </Layout>
  )
}
