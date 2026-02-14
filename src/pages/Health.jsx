import React from 'react'
import Layout from '../components/layout/Layout'
import AlertPanel from '../components/ui/AlertPanel'

const ALERTS = [
  { title: 'Vaccine overdue', message: '3 goats are overdue for vaccination', type: 'warning' },
]

export default function Health(){
  return (
    <Layout>
      <h1 className="text-2xl font-semibold mb-4">Health & Vaccination</h1>
      <AlertPanel alerts={ALERTS} />
    </Layout>
  )
}
