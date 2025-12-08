"use client"
import React, { useState } from 'react'
import Input from '../Input/Input'
import { useDispatch } from 'react-redux'
import { userSignUp } from '@/types'
import { SignUpUser } from '@/redux/actions/auth-actions'
import { AppDispatch, RootState } from "@/redux/store/store"
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'


const SignupForm = () => {

    const [signUpState, setSignUpState] = useState<userSignUp>({
        name: '',
        email: '',
        password: ''
    })

    const dispatch = useDispatch<AppDispatch>()
    const router = useRouter()
    const searchParams = useSearchParams()
    const redirect = searchParams.get('redirect') || '/'

    const { user, loading, error, emailSent } = useSelector((state: RootState) => state.authState)

    console.log("redirect", redirect)
    console.log("emailSent", emailSent)
    console.log("loading", loading)
    console.log("error", error)


    // Only redirect if user is logged in (not for signup flow)
    useEffect(() => {
        if (user) {
            router.push(redirect)
        }
    }, [user, router, redirect])



    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault()
        dispatch(SignUpUser(signUpState , redirect))
            .finally(() => {
                setSignUpState({
                    name: "",
                    email: "",
                    password: ""
                })
            })
    }

    return (

        <div className='relative flex justify-center items-center w-full min-h-screen bg-gray-100'>

            {/* Show "Verify Email" message after signup */}
            {emailSent ? (
                <div className='w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md text-center'>
                    <div className='flex justify-center'>
                        <svg className='w-16 h-16 text-green-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 19v-8.93a2 2 0 01.89-1.664l7-4.666a2 2 0 012.22 0l7 4.666A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76' />
                        </svg>
                    </div>
                    <h2 className='text-2xl font-bold text-gray-900'>Verify Your Email</h2>
                    <p className='text-gray-600'>
                        We've sent a verification link to your email address.
                        Please check your inbox and click the link to verify your account.
                    </p>
                    <div className='pt-4'>
                        <Link
                            href='/Login'
                            className='w-full inline-block px-4 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
                        >
                            Go to Login
                        </Link>
                    </div>
                    <p className='text-sm text-gray-500'>
                        Didn't receive the email? Check your spam folder.
                    </p>
                </div>
            ) : (
                /* Show Signup Form */
                <div className='w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md'>
                    <h2 className='text-2xl font-bold text-center text-gray-900'>Sign Up</h2>
                    <form className='space-y-4' onSubmit={handleSignup}>
                        <div>
                            <Input
                                id='username'
                                name='username'
                                type='text'
                                autoComplete='username'
                                value={signUpState?.name}
                                onChange={(e) => setSignUpState({ ...signUpState, name: e?.target.value })}
                                label='User name'
                            />
                        </div>
                        <div>
                            <Input
                                id='email'
                                name='email'
                                type='email'
                                autoComplete='email'
                                value={signUpState?.email}
                                onChange={(e) => setSignUpState({ ...signUpState, email: e?.target.value })}
                                label='Email address'
                            />
                        </div>
                        <div>
                            <Input
                                id='password'
                                name='password'
                                type='password'
                                autoComplete='new-password'
                                value={signUpState?.password}
                                onChange={(e) => setSignUpState({ ...signUpState, password: e?.target.value })}
                                label='Password'
                            />
                        </div>
                        <div>
                            <button
                                type='submit'
                                className='w-full px-4 cursor-pointer py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
                            >
                                Sign Up
                            </button>
                        </div>
                    </form>
                    {error && (
                        <div className="p-3 text-sm text-red-500 bg-red-50 border border-red-200 rounded-md text-center">
                            Email is already in use
                        </div>
                    )}
                    <div className='text-sm text-center'>
                        <p className='text-gray-600'>
                            Already a user?{' '}
                            <Link href={redirect !== '/' ? `/Login?redirect=${redirect}` : '/Login'} className='font-medium text-indigo-600 hover:text-indigo-500 hover:underline'>
                                Log In
                            </Link>
                        </p>
                    </div>
                </div>
            )}

            {/* Loading overlay */}
            <div className={`absolute top-0 flex justify-center items-center left-0 w-full h-full bg-black/50 z-[1] ${loading ? 'flex' : 'hidden'}`}>
                <div className="loader"></div>
            </div>

        </div>
    )
}

export default SignupForm




// hidden ${loading ? 'block' : 'hidden'}