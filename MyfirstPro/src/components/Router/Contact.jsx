import React from 'react'
import { useNavigate } from "react-router-dom";
import { Typography, Button, Box } from "@mui/material";

function Contact() {
  const navigate = useNavigate();

  return (
    <Box>
      <Typography variant="body1" paragraph>
        15, Gopalakrishnan Street, Adambakkam, Chennai - 600032<br />
        Phone: 9889880668<br />
        Email: contact@softtechashram.com
      </Typography>
      <Box sx={{ mt: 2 }}>
        <Button variant="contained" color="primary" onClick={() => navigate("/")}>
          Go to Home
        </Button>
        <Button variant="outlined" sx={{ ml: 2 }} onClick={() => navigate(-1)}>
          Go Back
        </Button>
      </Box>
    </Box>
  );
}

export default Contact