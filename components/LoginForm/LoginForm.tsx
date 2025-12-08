"use client"
import React, { useState, useEffect } from 'react'
import Input from '../Input/Input'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser } from '@/redux/actions/auth-actions'
import { AppDispatch, RootState } from '@/redux/store/store'
import { LoginUser } from '@/types'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'

const LoginForm = () => {
    const [loginState, setLoginState] = useState<LoginUser>({
        email: "",
        password: ""
    })

    const dispatch = useDispatch<AppDispatch>()
    const router = useRouter()
    const searchParams = useSearchParams()
    const redirect = searchParams.get('redirect') || '/'

    const { user, loading, error } = useSelector((state: RootState) => state.authState)

    console.log("redirect", redirect)


    useEffect(() => {
        if (user) {
            router.push(redirect) //* after login user will be redirected to the page they were trying to access
        }
    }, [user, router, redirect])

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        dispatch(loginUser(loginState))
            .finally(() => {
                setLoginState({
                    email: "",
                    password: ""
                })
            })
    }

    return (
        <div className='relative flex justify-center items-center w-full min-h-screen bg-gray-100'>
            <div className='w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md'>
                <h2 className='text-2xl font-bold text-center text-gray-900'>Log In</h2>
                <form className='space-y-4' onSubmit={handleLogin}>
                    <div>
                        <Input
                            id='email'
                            name='email'
                            type='email'
                            autoComplete='email'
                            value={loginState?.email}
                            onChange={(e) => setLoginState({ ...loginState, email: e.target.value })}
                            label='Email address'
                        />
                    </div>
                    <div>
                        <Input
                            id='password'
                            name='password'
                            type='password'
                            autoComplete='current-password'
                            value={loginState?.password}
                            onChange={(e) => setLoginState({ ...loginState, password: e.target.value })}
                            label='Password'
                        />
                    </div>
                    <div>
                        <button
                            type='submit'
                            className='w-full px-4 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
                        >
                            Log In
                        </button>
                    </div>
                </form>
                {error && (
                <div className="p-3 text-sm text-red-500 bg-red-50 border border-red-200 rounded-md text-center">
                     Invalid Email or Password
                 </div>
                    )}
                <div className='text-sm text-center'>
                    <p className='text-gray-600'>
                        New to the platform?{' '}
                        <Link href={redirect !== '/' ? `/Signup?redirect=${redirect}` : '/Signup'} className='font-medium text-indigo-600 hover:text-indigo-500 hover:underline'>
                            Sign Up
                        </Link>
                    </p>
                </div>

                <div className={`absolute top-0 flex justify-center items-center left-0 w-full h-full  bg-black/50 z-[1] ${loading ? 'block' : 'hidden'} `}>
                    <div className="loader"></div>
                </div>
            </div>
        </div>
    )
}

export default LoginForm