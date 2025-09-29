import React from 'react'
import './Home.css'
import { Stack, Box, Button, Typography } from "@mui/material";
import SocialLinks from "../components/SocialLinks";
import juju from '../pages/juju.jpg'
import resume from '../pages/resume.pdf'

function Home() {
  return (
    <Stack className="home-stack">

      {/* Intro Section */}
      <Box className="intro-section">
        <Box className="intro-box">
          <Typography variant="h4" gutterBottom>
            Hello, I’m <span className="highlight">Juju M Philip</span>
          </Typography>
          <Typography variant="body1" gutterBottom>
            I’m a frontend developer who loves creating fast, modern, and accessible web apps.
          </Typography>
          <SocialLinks />
        </Box>
      </Box>

      {/* Hero Section */}
      <Box className="hero-section">
        {/* Left Side */}
        <Box className="hero-left">
          <Typography variant="h3" component="h1" gutterBottom>
            Crafting <span className="highlight">Modern Interfaces</span>
          </Typography>
          <Typography className="hero-tagline">
            React | Material-UI | Responsive Design | Frontend Developer 
          </Typography>
          <SocialLinks />
          {/* Resume Download Button */}
          <Button
            variant="contained"
            color="success"
            className="resume-btn"
            href={resume} 
            download
          >
            Download Resume
          </Button>
        </Box>

        {/* Right Side - Avatar */}
        <Box className="hero-right">
          <img
            src={juju}
            alt="My Pic"
            className="avatar"
          />
        </Box>
      </Box>

      {/* Projects Section */}
      <Box className="projects-section">
        <Typography variant="h4" gutterBottom>
          Explore My Projects
        </Typography>
        <Button
          variant="contained"
          className="projects-btn"
          href="/projects"
        >
          View Projects
        </Button>
      </Box>

    </Stack>
  )
}

export default Home
