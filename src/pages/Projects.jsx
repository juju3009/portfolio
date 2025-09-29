import React from 'react'
import { Stack } from "@mui/material";
import ProjectCard from "../components/ProjectCard";
import "./Projects.css";

function Projects() {
     const projects = [
    {
      title: "Portfolio Website",
      image: "https://mir-s3-cdn-cf.behance.net/projects/404/a2f882224632473.Y3JvcCwxMzgwLDEwODAsMjcwLDA.jpg",
      description: "My personal portfolio built with React and Material-UI.",
      techStack: ["React", "MUI", "CSS"],
      githubLink: "https://github.com/yourname/portfolio",
      liveLink: "https://yourportfolio.netlify.app"
    },
    {
      title: "E-Bank Demo Website",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN6KWV_NqSFRfFkDoHbbK-qxkNY-5TtDtnwA&s",
      description: "A simple web application built with HTML, CSS, and JavaScript. It includes a home page, registration and login functionality, and a bank transfers page. Each transaction records the date, time, and updated balance dynamically.",
      techStack: ["HTML", "CSS", "Jvascript"],
      githubLink: "https://github.com/yourname/weather-app",
      liveLink: "https://weatherapp.netlify.app"
    },
    {
      title: "Calculator",
      image: "https://img.freepik.com/free-vector/calculator-floating-cartoon-vector-icon-illustration-finance-business-icon-concept-isolated-flat_138676-9297.jpg?semt=ais_hybrid&w=740&q=80",
      description: "A simple, responsive calculator built using JavaScript and CSS for basic arithmetic operations.",
      techStack: ["Javascript", "CSS"],
      githubLink: "https://github.com/yourname/weather-app",
      liveLink: "https://github.com/yourname/weather-app"
    }
  ];

  return (
    <div className="projects-container">
      <Stack
        direction="row"
        spacing={3}
        flexWrap="wrap"
        justifyContent="center"
        padding="2rem"
        className="projects-page"
      >
        {projects.map((proj, idx) => (
          <ProjectCard key={idx} {...proj} />
        ))}
      </Stack>
    </div>
  )
}

export default Projects
