import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Layout from '../components/layout/Layout'
import Table from '../components/ui/Table'
import Modal from '../components/ui/Modal'
import EntityForm from '../components/forms/EntityForm'
import Button from '../components/ui/Button'
import { fetchStaff, addStaff, updateStaff, deleteStaff } from '../features/staff/staffSlice'

const COLUMNS = [ { key: 'id', title: 'ID' }, { key: 'name', title: 'Name' }, { key: 'roles', title: 'Roles', render: r => (r.roles || r.role ? (r.roles ? r.roles.join(', ') : r.role) : '') }, { key:'actions', title:'Actions', render: r => (<div className="flex gap-2"><Button variant="ghost" size="sm">Edit</Button><Button variant="danger" size="sm">Delete</Button></div>) } ]

export default function Staff(){
  const dispatch = useDispatch()
  const { list } = useSelector(s=>s.staff)
  const [open, setOpen] = useState(false)
  const [edit, setEdit] = useState(null)

  useEffect(()=>{ dispatch(fetchStaff()) },[dispatch])

  const handleSave = (vals)=>{
    if(edit) dispatch(updateStaff(vals))
    else dispatch(addStaff({ ...vals, id: String(Date.now()) }))
    setOpen(false); setEdit(null)
  }

  return (
    <Layout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold">Staff Management</h1>
          <Button onClick={()=>setOpen(true)}>Add Staff</Button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded shadow overflow-hidden">
          <table className="min-w-full table-auto">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Roles</th>
                <th className="px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {(list||[]).map(u=> (
                <tr key={u.id} className="border-t">
                  <td className="px-4 py-2">{u.id}</td>
                  <td className="px-4 py-2">{u.name}</td>
                  <td className="px-4 py-2">{(u.roles||u.role||[]).toString()}</td>
                  <td className="px-4 py-2">
                    <Button variant="secondary" size="sm" className="mr-2" onClick={()=>{ setEdit(u); setOpen(true) }}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={()=>dispatch(deleteStaff(u.id))}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Modal open={open} onClose={()=>{ setOpen(false); setEdit(null) }}>
          <EntityForm initial={edit||{ id:'', name:'', roles:[] }} onCancel={()=>{ setOpen(false); setEdit(null) }} onSubmit={handleSave} fields={[{key:'name',label:'Name',type:'text'},{key:'roles',label:'Roles (comma separated)',type:'text'}]} />
        </Modal>
      </div>
    </Layout>
  )
}
