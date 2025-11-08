import React from 'react'

interface MyInputProps {
  label?: string;
  type: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  value?: any;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

const MyInput = ({ label="", type, name , placeholder, required, value, onChange, className="" }: MyInputProps) => {
  return (
    <label className={`flex flex-col text-left gap-2 ${className}`}>
      {label &&
        <span className='text-sm'>
          {label}
          {required && <span className='text-red-500'> *</span>}
        </span>
      }
      <input
        type={type}
        name={name}
        className={`flex-1 h-10 border border-gray-300 rounded p-2 w-full`}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={onChange}
      />
    </label>
  )
}

export default MyInput