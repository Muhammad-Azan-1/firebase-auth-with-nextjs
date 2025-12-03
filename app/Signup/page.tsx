import SignupForm from '@/components/SignupForm/SignupForm'
import React from 'react'


const Signup = () => {
  console.log("Sign Up")
  return (
    <div className='flex justify-center items-center w-full min-h-screen bg-gray-100'>
      <SignupForm />
    </div>
  )
}

export default Signup