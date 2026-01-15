import { Route, Routes } from 'react-router-dom'
import UsersPage from '../pages/UsersPage'

export const AppRoutes = () => {
  return (
    <Routes>
        <Route path='/' element={<UsersPage/>}/>
    </Routes>
  )
}
