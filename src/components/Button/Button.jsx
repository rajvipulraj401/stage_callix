import React from 'react'

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = 'px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:-translate-y-0.5'
  
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'border-2 border-white text-white hover:bg-white hover:text-gray-900',
    white: 'bg-white text-gray-900 hover:bg-gray-100'
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`
  
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button 