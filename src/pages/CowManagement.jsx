import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Layout from '../components/layout/Layout'
import Modal from '../components/ui/Modal'
import EntityForm from '../components/forms/EntityForm'
import Button from '../components/ui/Button'
import { fetchCowData, addEntity, updateEntity, deleteEntity } from '../features/cows/cowsSlice'

export default function CowManagement(){
  const dispatch = useDispatch()
  const { entities } = useSelector(s=>s.cows)
  const [open, setOpen] = useState(false)
  const [edit, setEdit] = useState(null)

  useEffect(()=>{ dispatch(fetchCowData()) },[dispatch])

  const handleSave = (vals)=>{
    if(edit) dispatch(updateEntity(vals))
    else dispatch(addEntity({ ...vals, id: String(Date.now()) }))
    setOpen(false); setEdit(null)
  }

  return (
    <Layout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Cow / Dairy Management</h2>
          <Button onClick={()=>setOpen(true)}>Add Cow</Button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded shadow overflow-hidden">
          <table className="min-w-full table-auto">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">Tag</th>
                <th className="px-4 py-2 text-left">Breed</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {(entities||[]).map(it=> (
                <tr key={it.id} className="border-t">
                  <td className="px-4 py-2">{it.id}</td>
                  <td className="px-4 py-2">{it.tag}</td>
                  <td className="px-4 py-2">{it.breed}</td>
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
          <EntityForm initial={edit||{ id:'', tag:'', breed:'', status:'Healthy' }} onCancel={()=>{ setOpen(false); setEdit(null) }} onSubmit={handleSave} fields={[{key:'tag',label:'Tag',type:'text'},{key:'breed',label:'Breed',type:'text'},{key:'status',label:'Status',type:'select',options:[{value:'Healthy',label:'Healthy'},{value:'Milking',label:'Milking'},{value:'Dry',label:'Dry'}]}]} />
        </Modal>
      </div>
    </Layout>
  )
}
