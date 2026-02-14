import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import farmsReducer from '../features/farms/farmsSlice'
import dashboardReducer from '../features/dashboard/dashboardSlice'
import goatsReducer from '../features/goats/goatsSlice'
import poultryReducer from '../features/poultry/poultrySlice'
import cowsReducer from '../features/cows/cowsSlice'
import inventoryReducer from '../features/inventory/inventorySlice'
import productionReducer from '../features/production/productionSlice'
import salesReducer from '../features/sales/salesSlice'
import expensesReducer from '../features/expenses/expensesSlice'
import staffReducer from '../features/staff/staffSlice'
import notificationsReducer from '../features/notifications/notificationsSlice'
import usersReducer from '../features/users/usersSlice'
import feedingReducer from '../features/feeding/feedingSlice'
import healthReducer from '../features/health/healthSlice'
import breedingReducer from '../features/breeding/breedingSlice'
import accountingReducer from '../features/accounting/accountingSlice'
import reportsReducer from '../features/reports/reportsSlice'
import tasksReducer from '../features/tasks/tasksSlice'

const store = configureStore({
  reducer: {
    auth: authReducer,
    farms: farmsReducer,
    dashboard: dashboardReducer,
    goats: goatsReducer,
    poultry: poultryReducer,
    cows: cowsReducer,
    inventory: inventoryReducer,
    production: productionReducer,
    sales: salesReducer,
    expenses: expensesReducer,
    staff: staffReducer,
    notifications: notificationsReducer,
    users: usersReducer,
    feeding: feedingReducer,
    health: healthReducer,
    breeding: breedingReducer,
    accounting: accountingReducer,
    reports: reportsReducer,
    tasks: tasksReducer,
  },
})

export default store
