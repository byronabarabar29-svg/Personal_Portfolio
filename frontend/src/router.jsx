import React from 'react'
import { createBrowserRouter } from 'react-router-dom'


import RootLayout from '../layout/RootLayout.jsx' 

const router = createBrowserRouter([
    {
        path : '/',
        element : <RootLayout/>,
        children : [
            
        ]
    }
])

export default router
