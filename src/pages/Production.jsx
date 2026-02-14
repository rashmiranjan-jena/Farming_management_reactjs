import React from 'react'
import Layout from '../components/layout/Layout'
import SimpleChart from '../components/charts/SimpleChart'

export default function Production(){
  return (
    <Layout>
      <h1 className="text-2xl font-semibold mb-4">Production</h1>
      <SimpleChart labels={["Mon","Tue","Wed","Thu","Fri"]} data={[50,60,55,70,65]} label="Milk (L)" />
    </Layout>
  )
}
