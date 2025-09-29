import React from 'react'
import { Box, Grid, Typography } from "@mui/material";
import juju1 from '../pages/juju1.jpg'
function About() {
  return (



    <Box sx={{ p: 3, textAlign: "center" }}>
      {/* Image at the Top */}
      <Box
        component="img"
        src={juju1}
        alt="Profile"
        sx={{
          width: { xs: 150, md: 250 },
          height: { xs: 150, md: 250 },
          borderRadius: 2,
          border: "4px solid #00e676",                  // green border
          boxShadow: "0 6px 18px rgba(0,230,118,0.3)",   // green shadow
          backgroundColor: "#0b0b0b",                    // black behind image
          padding: "5px",
          marginBottom: "2rem",                          // space below image
          display: "block",
          mx: "auto"                                     // center horizontally
        }}
      />

      {/* Text Section */}
      <Grid container spacing={2} justifyContent="center">
        <Grid item xs={12} md={8}>
          <Typography variant="h4" gutterBottom sx={{ color: "#0b0b0b" }}>
            About Me
          </Typography>
          <Typography sx={{ color: "#0b0b0b", lineHeight: 1.8, textAlign: "justify" }}>
            I am Juju M. Philip, a passionate and driven B.Tech graduate in Electronics and Computer Science. 
            From the beginning of my academic journey, I have been fascinated by the intersection of technology 
            and problem-solving, which inspired me to dive deep into software development. My strong foundation 
            in electronics and computer science has provided me with a unique perspective, allowing me to 
            understand both the hardware and software aspects of technology.
            <br /><br />
            Currently, I am honing my skills as a MERN Stack Intern at Luminar Technolab, Kochi, where I am gaining 
            practical industry experience in building full-stack web applications. This internship has enabled me 
            to work on real-world projects, collaborate with professional teams, and apply modern development 
            practices in a professional setting.
            <br /><br />
            Over time, I have completed numerous hands-on projects using HTML, CSS, JavaScript, and React, which 
            have helped me develop a solid understanding of frontend development and responsive design principles. 
            Through these projects, I have learned to create user-friendly, dynamic, and visually appealing web 
            applications that prioritize both functionality and user experience.
            <br /><br />
            I am deeply passionate about web development, user interfaces, and creating modern digital experiences. 
            My curiosity drives me to continuously learn new technologies and frameworks, stay updated with industry 
            trends, and push the boundaries of what I can build.
            <br /><br />
            With a strong foundation, practical experience, and a relentless drive to grow, I am eager to contribute 
            to innovative projects, solve challenging problems, and continue evolving as a full-stack developer in 
            the fast-paced world of web development.
          </Typography>
        </Grid>
      </Grid>
    </Box>

  )
}

export default About
