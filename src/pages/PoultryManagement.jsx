import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Layout from '../components/layout/Layout'
import Modal from '../components/ui/Modal'
import EntityForm from '../components/forms/EntityForm'
import Button from '../components/ui/Button'
import { fetchPoultryData, addEntity, updateEntity, deleteEntity } from '../features/poultry/poultrySlice'

export default function PoultryManagement(){
  const dispatch = useDispatch()
  const { entities } = useSelector(s=>s.poultry)
  const [open, setOpen] = useState(false)
  const [edit, setEdit] = useState(null)

  useEffect(()=>{ dispatch(fetchPoultryData()) },[dispatch])

  const handleSave = (vals)=>{
    if(edit) dispatch(updateEntity(vals))
    else dispatch(addEntity({ ...vals, id: String(Date.now()) }))
    setOpen(false); setEdit(null)
  }

  return (
    <Layout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Poultry Management</h2>
          <Button onClick={()=>setOpen(true)}>Add Batch</Button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded shadow overflow-hidden">
          <table className="min-w-full table-auto">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">Flock</th>
                <th className="px-4 py-2 text-left">Count</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {(entities||[]).map(it=> (
                <tr key={it.id} className="border-t">
                  <td className="px-4 py-2">{it.id}</td>
                  <td className="px-4 py-2">{it.flock}</td>
                  <td className="px-4 py-2">{it.count}</td>
                  <td className="px-4 py-2">{it.status}</td>
                  <td className="px-4 py-2">
                    <Button variant="secondary" size="sm" onClick={()=>{ setEdit(it); setOpen(true) }} className="mr-2">Edit</Button>
                    <Button variant="danger" size="sm" onClick={()=>dispatch(deleteEntity(it.id))}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Modal open={open} onClose={()=>{ setOpen(false); setEdit(null) }}>
          <EntityForm initial={edit||{ id:'', flock:'', count:0, status:'Good' }} onCancel={()=>{ setOpen(false); setEdit(null) }} onSubmit={handleSave} fields={[{key:'flock',label:'Flock',type:'text'},{key:'count',label:'Count',type:'number'},{key:'status',label:'Status',type:'select',options:[{value:'Good',label:'Good'},{value:'Problem',label:'Problem'},{value:'Sold',label:'Sold'}]}]} />
        </Modal>
      </div>
    </Layout>
  )
}
