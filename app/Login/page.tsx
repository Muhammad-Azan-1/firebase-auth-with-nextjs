import LoginForm from '@/components/LoginForm/LoginForm'
import React from 'react'

const Login = () => {
  console.log("login from server")
  return (
    <div className='flex justify-center items-center w-full min-h-screen bg-gray-100'>
      <LoginForm />
    </div>
  )
}

export default Login



