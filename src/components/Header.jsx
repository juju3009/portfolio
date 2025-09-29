import React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { FaUserGraduate } from "react-icons/fa";
import { Link } from 'react-router-dom';
function Header() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ backgroundColor: '#00e676' }}>
        <Toolbar>
          
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
           <FaUserGraduate /> Portfolio
          </Typography>
   
<Button  component={Link} to="/">
  Home
</Button>
<Button  component={Link} to="/About">
  About
</Button>
<Button  component={Link} to="/Contact">
  Contact
</Button>   
        </Toolbar>
      </AppBar>
    </Box>
  );
}

export default Header;
