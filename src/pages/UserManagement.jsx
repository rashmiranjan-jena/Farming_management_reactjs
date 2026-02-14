import React, { useEffect, useState } from 'react'
import Layout from '../components/layout/Layout'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers, addUser, updateUser, deleteUser } from '../features/users/usersSlice'
import Table from '../components/ui/Table'
import Modal from '../components/ui/Modal'
import UserForm from '../components/forms/UserForm'
import Button from '../components/ui/Button'
import useToast from '../hooks/useToast'

export default function UserManagement(){
  const dispatch = useDispatch()
  const users = useSelector(s => s.users.list)
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  useEffect(()=>{ dispatch(fetchUsers()) }, [dispatch])
  const toast = useToast()

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'name', title: 'Name' },
    { key: 'email', title: 'Email' },
    { key: 'roles', title: 'Roles', render: r => r.roles?.join(', ') },
    { key: 'actions', title: 'Actions', render: (r) => (
      <div className="flex gap-2">
        <Button variant="secondary" size="sm" onClick={()=>{ setEditing(r); setOpen(true) }} className="bg-yellow-400">Edit</Button>
        <Button variant="danger" size="sm" onClick={()=>{ if(window.confirm('Delete user?')){ dispatch(deleteUser(r.id)); toast.success('User deleted') } }}>Delete</Button>
      </div>
    ) }
  ]

  function handleCreate(){ setEditing(null); setOpen(true) }

  function handleSubmit(user){
    if (editing) dispatch(updateUser(user))
    else dispatch(addUser(user))
    setOpen(false)
    toast.success(editing ? 'User updated' : 'User added')
  }

  return (
    <Layout>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">User Management</h1>
        <div>
          <Button onClick={handleCreate}>Add User</Button>
        </div>
      </div>

      <Table columns={columns} data={users} />

      <Modal open={open} onClose={()=>setOpen(false)} title={editing ? 'Edit User' : 'Add User'}>
        <UserForm initial={editing} onCancel={()=>setOpen(false)} onSubmit={handleSubmit} />
      </Modal>
    </Layout>
  )
}
