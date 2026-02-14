import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Layout from '../components/layout/Layout'
import KpiCard from '../components/ui/KpiCard'
import SimpleChart from '../components/charts/SimpleChart'
import FarmSelector from '../components/ui/FarmSelector'
import Button from '../components/ui/Button'
import { fetchDashboard } from '../features/dashboard/dashboardSlice'

export default function Dashboard() {
  const dispatch = useDispatch()
  const farmTypes = useSelector((s) => s.farms.farmTypes)
  const dashboard = useSelector((s) => s.dashboard.data || {})

  useEffect(() => { dispatch(fetchDashboard()) }, [dispatch])

  const totalAnimals = (dashboard.goat?.total || 0) + (dashboard.poultry?.total || 0) + (dashboard.cow?.total || 0)

  const alerts = dashboard.alerts || [
    { id: 1, type: 'vaccination', text: '12 vaccinations due' },
    { id: 2, type: 'feed', text: 'Low feed stock at River Farm' },
    { id: 3, type: 'sick', text: '3 sick animals reported' },
    { id: 4, type: 'payment', text: 'Payment due: Supplier Invoice #432' },
  ]

  return (
    <Layout>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold">Dashboard</h1>
          <p className="text-sm text-gray-500">Overview — quick insights across your farms</p>
        </div>
        <div className="flex items-center gap-3">
          <FarmSelector />
          <Button className="px-4" onClick={() => {}}>Export</Button>
        </div>
      </div>

      {/* Animal Summary */}
      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-3">Animal Summary</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <KpiCard title="🐐 Total Goats" value={dashboard.goat?.total ?? '—'} icon="🐐" trend={dashboard.goat_trend} />
          <KpiCard title="🐔 Total Poultry" value={dashboard.poultry?.total ?? '—'} icon="🐔" trend={dashboard.poultry_trend} />
          <KpiCard title="🐄 Total Cows" value={dashboard.cow?.total ?? '—'} icon="🐄" trend={dashboard.cow_trend} />
          <KpiCard title="🟢 Active Animals" value={dashboard.active_animals ?? totalAnimals} icon="🟢" />
          <KpiCard title="🔴 Dead Animals" value={dashboard.dead_animals ?? 0} icon="🔴" />
          <KpiCard title="💰 Sold Animals" value={dashboard.sold_animals ?? 0} icon="💰" />
        </div>
      </section>

      {/* Production Summary */}
      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-3">Production Summary</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <KpiCard title="🥛 Today Milk Production" value={`${dashboard.milk_today ?? '—'} L`} icon="🥛" trend={dashboard.milk_trend} delta={dashboard.milk_delta} />
          <KpiCard title="🥚 Today Egg Production" value={dashboard.eggs_today ?? '—'} icon="🥚" trend={dashboard.egg_trend} delta={dashboard.egg_delta} />
          <KpiCard title="🍖 Meat Production" value={dashboard.meat_production ?? '—'} icon="🍖" trend={dashboard.meat_trend} />
          <KpiCard title="📈 Monthly Production" value={dashboard.monthly_production ?? '—'} icon="📈" trend={dashboard.monthly_production_trend} />
        </div>
      </section>

      {/* Financial Summary */}
      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-3">Financial Summary</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <KpiCard title="💰 Today Income" value={`$${dashboard.income_today ?? '—'}`} icon="💰" trend={dashboard.income_trend} delta={dashboard.income_delta} />
          <KpiCard title="💸 Today Expense" value={`$${dashboard.expense_today ?? '—'}`} icon="💸" trend={dashboard.expense_trend} delta={dashboard.expense_delta} />
          <KpiCard title="📊 Monthly Profit" value={`$${dashboard.monthly_profit ?? '—'}`} icon="📊" trend={dashboard.profit_trend} />
          <KpiCard title="📉 Monthly Loss" value={`$${dashboard.monthly_loss ?? '—'}`} icon="📉" trend={dashboard.loss_trend} />
        </div>
      </section>

      {/* Health Status */}
      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-3">Health Status</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <KpiCard title="💉 Vaccination Due" value={dashboard.vaccination_due ?? '—'} icon="💉" delta={dashboard.vaccination_delta} />
          <KpiCard title="🏥 Sick Animals" value={dashboard.sick_animals ?? '—'} icon="🏥" />
          <KpiCard title="🚨 Emergency Alerts" value={dashboard.emergency_alerts ?? 0} icon="🚨" />
        </div>
      </section>

      {/* Inventory Summary */}
      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-3">Inventory Summary</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <KpiCard title="🌾 Feed Stock" value={dashboard.feed_stock ?? '—'} icon="🌾" trend={dashboard.feed_trend} />
          <KpiCard title="💊 Medicine Stock" value={dashboard.medicine_stock ?? '—'} icon="💊" />
          <KpiCard title="⚠ Low Stock Alerts" value={dashboard.low_stock_alerts ?? 0} icon="⚠" />
        </div>
      </section>

      {/* Workforce Summary */}
      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-3">Workforce</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <KpiCard title="👷 Total Workers" value={dashboard.total_workers ?? '—'} icon="👷" />
          <KpiCard title="✅ Present Today" value={dashboard.present_today ?? '—'} icon="✅" />
          <KpiCard title="❌ Absent Today" value={dashboard.absent_today ?? '—'} icon="❌" />
          <KpiCard title="📈 Workforce Trend" value={dashboard.workforce_trend ?? '—'} icon="📈" trend={dashboard.workforce_trend_data} />
        </div>
      </section>

      {/* Charts and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="font-semibold">Milk Production (Daily)</div>
              <div className="text-xs text-gray-400">Last 7 days</div>
            </div>
            <SimpleChart labels={dashboard.milk_labels ?? ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]} data={dashboard.milk_data ?? [20,22,21,25,23,24,26]} label="Milk L" />
          </div>

          <div className="bg-white rounded-lg p-4 shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="font-semibold">Egg Production (Daily)</div>
              <div className="text-xs text-gray-400">Last 7 days</div>
            </div>
            <SimpleChart labels={dashboard.egg_labels ?? ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]} data={dashboard.egg_data ?? [200,220,210,230,250,260,270]} label="Eggs" />
          </div>

          <div className="bg-white rounded-lg p-4 shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="font-semibold">Income vs Expense</div>
              <div className="text-xs text-gray-400">Monthly</div>
            </div>
            <SimpleChart labels={dashboard.income_labels ?? ['W1','W2','W3','W4']} data={dashboard.income_data ?? [5000,7000,6500,8000]} label="Income" />
          </div>

          <div className="bg-white rounded-lg p-4 shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="font-semibold">Feed Consumption</div>
              <div className="text-xs text-gray-400">Last 7 days</div>
            </div>
            <SimpleChart labels={dashboard.feed_labels ?? ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]} data={dashboard.feed_data ?? [120,110,115,130,125,140,135]} label="Feed kg" />
          </div>
        </div>

        <aside className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow">
            <div className="font-semibold mb-3">Alerts & Notifications</div>
            <ul className="space-y-2 text-sm">
              {alerts.map(a => (
                <li key={a.id} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center">!</div>
                  <div>
                    <div className="font-medium">{a.text}</div>
                    <div className="text-xs text-gray-400">{a.type}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-lg p-4 shadow">
            <div className="font-semibold mb-3">Mortality Trend</div>
            <SimpleChart labels={dashboard.mortality_labels ?? ['Jan','Feb','Mar','Apr']} data={dashboard.mortality_data ?? [2,1,3,2]} label="Mortality" />
          </div>
        </aside>
      </div>
    </Layout>
  )
}
