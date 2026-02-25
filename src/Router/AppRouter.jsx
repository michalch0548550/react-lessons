import React from 'react'
import { Route, Router, Routes } from 'react-router-dom'
import About from '../pages/About'
import Contact from '../pages/Contact'
import HomePage from '../pages/HomePage'
import NotFound from '../pages/NotFound'


const AppRouter = () => {
    return (
        <Routes>
            <Route index element={<HomePage />} />
            <Route path='about' element={<About />} />
            <Route path='contact' element={<Contact />} />
            <Route path='*' element={<NotFound />} />
        </Routes>
    )
}

export default AppRouter

