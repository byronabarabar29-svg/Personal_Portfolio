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
], {
    basename: import.meta.env.BASE_URL,
})

export default router
