import React from 'react'
import { useNavigate } from 'react-router-dom'
import { IconButton } from '.'

export const BackButton = () => {
  const navigate = useNavigate()
  return (
    <IconButton name="arrow-left" color="text" onPress={() => navigate(-1)} />
  )
}
export default BackButton