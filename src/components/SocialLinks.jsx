import React from 'react'
import { Box, IconButton, Tooltip } from "@mui/material";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

function SocialLinks() {
    const links = [
    { icon: <FaLinkedin />, url: "https://www.linkedin.com/in/juju-m-philip-818a5027b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", label: "LinkedIn" },
    { icon: <FaGithub />, url: "https://github.com/juju3009", label: "GitHub" },
  ];
  return (
    <div>
 <Box display="flex" gap={1}>
  {links.map((link, index) => (
    <Tooltip key={index} title={link.label}>
      <IconButton
        component="a"
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        sx={{ color: "green" }} 
      >
        {link.icon}
      </IconButton>
    </Tooltip>
  ))}
</Box>

    </div>
  )
}

export default SocialLinks
