"use client"
import { InputProps } from "@/types"


const Input:React.FC<InputProps> = ({label ,id , name , type , autoComplete , value , onChange}) => {
  return (
   <> 
   <label htmlFor={id} className='block text-sm font-medium text-gray-700'>{label}</label>
   <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        required
        className='w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900'
        />
   </>
  )
}

export default Input