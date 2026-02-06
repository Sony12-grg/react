import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../assets/components/Header'
import Footer from '../assets/components/footer'

export default function Mainlayout() {
  return (
    <div>
        <Header  />
        <Outlet />
        <Footer  />
    </div>
  )
}
