import React from 'react';
import { Box, Container, Typography, Link, Divider } from '@mui/material';

const Footer = () => {
  return (
    <Box component="footer" sx={{ 
      py: 3, 
      mt: 'auto',
      backgroundColor: '#f8f9fa',
      borderTop: '1px solid #e0e0e0'
    }}>
      <Container maxWidth="lg">
        <Divider sx={{ mb: 2 }} />
        <Box sx={{ 
          display: 'flex', 
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: { xs: 2, sm: 0 } }}>
            © {new Date().getFullYear()} Parkinson's Disease Predictor
          </Typography>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 1, sm: 2 }
          }}>
            <Link color="inherit" href="#" underline="hover">
              <Typography variant="body2">Privacy Policy</Typography>
            </Link>
            <Link color="inherit" href="#" underline="hover">
              <Typography variant="body2">Terms of Service</Typography>
            </Link>
            <Link color="inherit" href="#" underline="hover">
              <Typography variant="body2">Contact</Typography>
            </Link>
          </Box>
        </Box>
        <Typography
          variant="caption"
          color="text.secondary"
          align="center"
          sx={{ mt: 2, display: 'block' }}
        >
          This tool is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer; 