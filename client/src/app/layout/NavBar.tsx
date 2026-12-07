import { DarkMode } from '@mui/icons-material'
import LightMode from '@mui/icons-material/LightMode'
import { AppBar, IconButton, Toolbar, Typography } from '@mui/material'
import React from 'react'

type Props = {
  toggleDarkMode: () => void
  darkMode: boolean
}

export default function NavBar( {toggleDarkMode, darkMode}: Props) {


  return (
  <AppBar position="fixed"> 
      <Toolbar>
        <Typography variant="h6">RE-STORE</Typography>
        <IconButton onClick = {toggleDarkMode}>
          {darkMode ? <DarkMode/> : <LightMode/>}
       
        </IconButton>
      </Toolbar>
  </AppBar>
  )
}
