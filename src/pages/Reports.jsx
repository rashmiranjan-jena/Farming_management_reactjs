import React from 'react'
import Layout from '../components/layout/Layout'
import SimpleChart from '../components/charts/SimpleChart'

export default function Reports(){
  return (
    <Layout>
      <h1 className="text-2xl font-semibold mb-4">Reports & Analytics</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SimpleChart labels={["Jan","Feb","Mar","Apr"]} data={[100,120,110,130]} label="Revenue" />
        <SimpleChart labels={["Jan","Feb","Mar","Apr"]} data={[50,40,60,55]} label="Mortality" />
      </div>
    </Layout>
  )
}
