import Link from 'next/link'
import React from 'react'
import './servises.css'

const page = () => {
  return (
    <div className='servises-container'>
      <Link className='servises' href="/services/vikas">services</Link>
    </div>
    
  )
}

export default page