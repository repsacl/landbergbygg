import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, Navigate, Outlet, RouterProvider, ScrollRestoration } from 'react-router-dom'
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'

import App from './Pages/App.jsx'
import Personvern from './Pages/Personvern.jsx'
import Nopage from './Pages/NoPage.jsx'

import NavBar from './Components/NavBar'
import Footer from './Components/Footer'

import './index.css'

function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />
      <main className="grow">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <Nopage />,
    children: [
      { index: true, element: <App /> },
      { path: 'personvern', element: <Personvern /> },
      // Gamle adresser som kan ligge i Google eller i bokmerker
      { path: 'om', element: <Navigate to="/#om" replace /> },
      { path: 'kontakt', element: <Navigate to="/#kontakt" replace /> },
      { path: '*', element: <Nopage /> },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* reducedMotion="user" slår av bevegelser for dem som har bedt om det på enheten sin */}
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
    </LazyMotion>
  </React.StrictMode>,
)
