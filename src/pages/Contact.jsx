import React from 'react'
import { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";
function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("Please fill all fields!");
      return;
    }
    alert("Message sent!");
    setForm({ name: "", email: "", message: "" });
    setError("");
  };

  return (
    <div>
      <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: `url("https://www.shutterstock.com/image-illustration/telephone-envelope-letter-email-symbols-600nw-1784113403.jpg")`, // Replace with your preferred image
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3,
      }}
    >
      {/* Form Container */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          maxWidth: 400,
          width: "90%",
          backgroundColor: "rgba(0, 0, 0, 0.7)", // semi-transparent black background
          p: 4,
          borderRadius: 3,
          boxShadow: "0 8px 20px rgba(0, 230, 118, 0.3)", // subtle green glow
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{ textAlign: "center", color: "#00e676", fontWeight: "bold" }}
        >
          Contact Me
        </Typography>

        {error && (
          <Typography color="error" sx={{ textAlign: "center", mb: 2 }}>
            {error}
          </Typography>
        )}

        <TextField
          label="Name"
          name="name"
          fullWidth
          margin="normal"
          value={form.name}
          onChange={handleChange}
          InputLabelProps={{ style: { color: "#fff" } }}
          sx={{
            input: { color: "#fff" },
            "& .MuiOutlinedInput-root": {
              "& fieldset": { borderColor: "#00e676" },
              "&:hover fieldset": { borderColor: "#00c46a" },
            },
          }}
        />

        <TextField
          label="Email"
          name="email"
          type="email"
          fullWidth
          margin="normal"
          value={form.email}
          onChange={handleChange}
          InputLabelProps={{ style: { color: "#fff" } }}
          sx={{
            input: { color: "#fff" },
            "& .MuiOutlinedInput-root": {
              "& fieldset": { borderColor: "#00e676" },
              "&:hover fieldset": { borderColor: "#00c46a" },
            },
          }}
        />

        <TextField
          label="Message"
          name="message"
          multiline
          rows={4}
          fullWidth
          margin="normal"
          value={form.message}
          onChange={handleChange}
          InputLabelProps={{ style: { color: "#fff" } }}
          sx={{
            textarea: { color: "#fff" },
            "& .MuiOutlinedInput-root": {
              "& fieldset": { borderColor: "#00e676" },
              "&:hover fieldset": { borderColor: "#00c46a" },
            },
          }}
        />

        <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
          <Button
            type="submit"
            variant="contained"
            sx={{
              backgroundColor: "#00e676",
              color: "#0b0b0b",
              fontWeight: "bold",
              width: "50%",
              "&:hover": {
                backgroundColor: "#00c46a",
              },
            }}
          >
            Send
          </Button>
        </Box>
      </Box>
    </Box>
    </div>
  )
}

export default Contact
