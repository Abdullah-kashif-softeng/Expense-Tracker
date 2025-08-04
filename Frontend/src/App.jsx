import React, { useState } from 'react'
import Welcome from './pages/Welcome'
import Login from './pages/Login'
import {Navigate, Route, Routes } from 'react-router-dom'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Expense from './pages/Expense'
import ShowExpenses from './pages/ShowExpenses'
const App = () => {
  const [userLogin,setUserLogin]=useState(null);
  return (
    <>
    <Routes>
  <Route path='/' element={<Welcome/>}></Route>
 <Route path='/login' element={<Login setuser={setUserLogin}/>}></Route>
<Route path='/signup' element={<Signup/>}></Route>
<Route path='/dashboard' element={userLogin?<Dashboard/>:<Navigate to="/login" />}></Route>
<Route path='/expense' element={userLogin?<Expense />:<Navigate to="/login"/>} ></Route>
<Route path='/showexpense' element={userLogin?<ShowExpenses/>:<Navigate to="/login"/>}></Route>
    </Routes>
    
    </>
  )
}

export default App