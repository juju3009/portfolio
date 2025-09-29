import React from 'react'
import Stack from '@mui/material/Stack';
import { Box } from '@mui/material';

function Footers() {
  return (
    <div>
     <Box style={{backgroundColor:'#00e676'}}>

<Stack
  direction="column"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
  }}
>
    <h3>Contact Us</h3>
    <h5>jujumphilip@gmail.com</h5>
    <h5>8289924148</h5>
<p>Connect with Us</p>
Designed & Built using React
</Stack>
        </Box> 
    </div>
  )
}

export default Footers
