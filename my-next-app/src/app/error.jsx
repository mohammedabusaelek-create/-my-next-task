"use client"

import React from 'react'

const error = ({error}) => {
  return (
    <div>
      <h1> error Page </h1>
      <p>{error.message}</p>
    </div>
  )
}

export default error
