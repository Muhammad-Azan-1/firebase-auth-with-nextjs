"use client"
import React from 'react'
import { Provider } from 'react-redux'
import store from '@/redux/store/store'
import AuthProvider from '../authProivder/authProvider'

// this is the main function which provides the axes of redux to all the pages  it
const MainProvider = ({ children }: { children: React.ReactNode }) => {
    console.log("main provider rendered")
    return (
        <Provider store={store}>
            <AuthProvider>
                {children}
            </AuthProvider>
        </Provider>
    )
}

export default MainProvider



