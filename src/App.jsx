import React from 'react'
import Login from './pages/login'
import SignUp from './pages/SignUp'
import { Route, Routes } from 'react-router-dom'
import TodoAppWithFB from './pages/dashbord'
import AuthRoute from './routes/authRoute'
import PrivateRoute from './routes/privateRoute'

const App = () => {
  return (
    <>
        <Routes>
            <Route element={<AuthRoute />}>
              <Route path='/' element={<Login />}></Route>
              <Route path='/SignUp' element={<SignUp />}></Route>
            </Route>

            <Route element={<PrivateRoute />}>
              <Route path='/dashbord' element={<TodoAppWithFB />}/>

            </Route>
        </Routes>
    </>
  )
}

export default App
