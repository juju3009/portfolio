import React from 'react'
import { Card, CardMedia, CardContent, CardActions, Typography, Button, Chip, Stack } from "@mui/material";
import './ProjectCard.css'
function ProjectCard({ title, image, description, techStack, githubLink, liveLink }) {
  return (
       <Card className="project-card">
      {/* Project Image */}
      <CardMedia
        component="img"
        height="180"
        image={image}
        alt={title}
        className="project-image"
      />

      {/* Project Info */}
      <CardContent className="project-content">
        <Typography gutterBottom variant="h5" className="project-title">
          {title}
        </Typography>

        <Typography variant="body2" className="project-description">
          {description}
        </Typography>

        {/* Tech Stack Chips */}
        <Stack direction="row" spacing={1} className="tech-stack">
          {techStack.map((tech, idx) => (
            <Chip key={idx} label={tech} className="tech-chip" />
          ))}
        </Stack>
      </CardContent>

      {/* Buttons */}
      <CardActions className="project-actions">
        {githubLink && (
          <Button
            size="small"
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn"
          >
            GitHub
          </Button>
        )}
        {liveLink && (
          <Button
            size="small"
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn"
          >
            Live Demo
          </Button>
        )}
      </CardActions>
    </Card>
  )
}

export default ProjectCard
