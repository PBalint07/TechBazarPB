import React from 'react'
import { Outlet } from 'react-router'
import { Header } from './Header'
import '../App.css'

export const Layout = () => {
    return (
        <div className='tb-layout'>
            <div className='tb-container'>
                <Header />
                <main className='tb-main'>
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
