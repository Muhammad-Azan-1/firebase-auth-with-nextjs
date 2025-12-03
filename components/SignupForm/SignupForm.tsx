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
    const user = useSelector((state: RootState) => state.authState.user)

    useEffect(() => {
        if (user) {
            router.push(redirect)
        }
    }, [user, router, redirect])

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault()
        dispatch(SignUpUser(signUpState))

            .finally(() => {
                setSignUpState({
                    name: "",
                    email: "",
                    password: ""
                })
            })
    }

    return (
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
            <div className='text-sm text-center'>
                <p className='text-gray-600'>
                    Already a user?{' '}
                    <Link href={redirect !== '/' ? `/Login?redirect=${redirect}` : '/Login'} className='font-medium text-indigo-600 hover:text-indigo-500 hover:underline'>
                        Log In
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default SignupForm