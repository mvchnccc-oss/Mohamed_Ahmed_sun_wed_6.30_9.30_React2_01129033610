import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Homepage from './Pages/Homepage'
import Notfoundpage from './Pages/Notfoundpage'
import Mainlayout from './Layouts/Mainlayout'
import Mealdetails from './Pages/Mealdetails '

const routers =  createBrowserRouter([
  {path: "" , element: <Mainlayout /> , children:[
    {index: true , element: <Homepage />},
    {path: "/recipe/:id" , element: <Mealdetails />},
    {path: "*" , element: <Notfoundpage />},
  ] }
])

export default function App() {
  return <>
  <RouterProvider router={routers}></RouterProvider>
  </>
}
