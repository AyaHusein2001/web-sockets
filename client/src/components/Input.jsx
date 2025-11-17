import React from 'react'

const Input = ({name,placeholder,handleInput}) => {
    
  return (
    <input name={name} className='input-field' placeholder={placeholder} onChange={handleInput} />
  )
}

export default Input
