import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { selectFarm } from '../../features/farms/farmsSlice'

export default function FarmSelector() {
  const farms = useSelector((s) => s.farms.farmTypes)
  const dispatch = useDispatch()

  return (
    <select className="p-2 border rounded" onChange={(e) => dispatch(selectFarm(e.target.value))}>
      <option value="">Select farm</option>
      {farms.map((f, idx) => (
        <option key={idx} value={f}>{f}</option>
      ))}
    </select>
  )
}
