import React from 'react'
import { createBrowserRouter } from 'react-router-dom'


import RootLayout from '../layout/RootLayout.jsx' 
import Index from '../pages/Index.jsx'

const router = createBrowserRouter([
    {
        path : '/',
        element : <RootLayout/>,
        children : [
            {
                index : true,
                element : <Index/>
            }
        ]
    }
])

export default router
