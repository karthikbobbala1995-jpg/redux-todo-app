import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Layout from './Components/Layout'
import Dashboard from './Components/Dashboard'
import Add from './Components/Add'
import Update from './Components/Update'
import ProtectedRoutes from './Components/ProtectedRoutes'
import Login from './Components/Login'
import PublicRoutes from './Components/PublicRoutes'
import Register from './Components/Register'

function App() {
    return (
        <>
            <Routes>

    {/* Public Routes */}
    <Route element={<PublicRoutes />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
    </Route>

    {/* Protected Routes */}
    <Route element={<ProtectedRoutes />}>
        <Route path="/" element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="add" element={<Add />} />
            <Route path="update" element={<Update />} />
        </Route>
    </Route>

</Routes>
        </>

    )

}

export default App
