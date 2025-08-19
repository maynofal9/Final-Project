import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import {  createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router-dom'
import Root from './pages/Root.jsx'
import Contant from './pages/Contant.jsx'

import ProjectDtails from './pages/Projects/ProjectDtails.jsx'
import { ThemeProvider } from './pages/ThemeContext.jsx'

const routes=createBrowserRouter([{
  path:"/" , element:<Root /> ,children:[{
    path:"/" , element:<Contant/> 
  }
,{
  path:'item/:index' , element:<ProjectDtails/>
}
]}])
createRoot(document.getElementById('root')).render(
  <StrictMode>
       <ThemeProvider>
  <RouterProvider router={routes}/>
  </ThemeProvider>
  </StrictMode>,
)
