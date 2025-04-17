import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Container, 
  Typography, 
  Box, 
  Button, 
  Grid, 
  Paper, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText 
} from '@mui/material';
import AssessmentIcon from '@mui/icons-material/Assessment';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import MedicalInformationIcon from '@mui/icons-material/MedicalInformation';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import PsychologyIcon from '@mui/icons-material/Psychology';

// Use an icon instead of an image as a fallback
// import brainImage from '../assets/brain-scan.jpg';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        {/* Hero Section */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            gap: 4,
            mb: 6,
          }}
        >
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="h2"
              component="h1"
              sx={{
                fontWeight: 700,
                mb: 2,
                fontSize: { xs: '2.5rem', md: '3.5rem' },
              }}
            >
              Parkinson's Disease Prediction
            </Typography>
            <Typography
              variant="h5"
              color="text.secondary"
              sx={{ mb: 3, lineHeight: 1.5 }}
            >
              Advanced machine learning model to help predict Parkinson's disease
              using voice measurement data.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={() => navigate('/predict')}
              sx={{ mr: 2, py: 1.5, px: 4 }}
            >
              Start Prediction
            </Button>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              onClick={() => navigate('/about')}
              sx={{ py: 1.5, px: 4 }}
            >
              Learn More
            </Button>
          </Box>
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* Replace image with an icon since we don't have the actual image */}
            <Paper
              elevation={3}
              sx={{
                width: '100%',
                maxWidth: 500,
                height: 300,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: 2,
                backgroundColor: '#f0f8ff', // Light blue background
                padding: 4,
                textAlign: 'center'
              }}
            >
              <PsychologyIcon sx={{ fontSize: 100, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">
                Parkinson's Disease Voice Analysis
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Using voice measurements to detect early signs of Parkinson's disease
              </Typography>
            </Paper>
          </Box>
        </Box>

        {/* Features Section */}
        <Typography
          variant="h4"
          component="h2"
          sx={{ fontWeight: 600, mb: 4, textAlign: 'center' }}
        >
          Features of Our Prediction Tool
        </Typography>
        <Grid container spacing={4} sx={{ mb: 6 }}>
          <Grid item xs={12} md={4}>
            <Paper
              elevation={2}
              sx={{
                p: 3,
                height: '100%',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'translateY(-5px)' },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <AssessmentIcon color="primary" sx={{ fontSize: 40, mr: 1 }} />
                <Typography variant="h5" component="h3" sx={{ fontWeight: 600 }}>
                  Advanced Analytics
                </Typography>
              </Box>
              <Typography variant="body1">
                Our model utilizes multiple voice measurements to provide a comprehensive
                prediction of Parkinson's disease likelihood.
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper
              elevation={2}
              sx={{
                p: 3,
                height: '100%',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'translateY(-5px)' },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <MonitorHeartIcon color="primary" sx={{ fontSize: 40, mr: 1 }} />
                <Typography variant="h5" component="h3" sx={{ fontWeight: 600 }}>
                  Early Detection
                </Typography>
              </Box>
              <Typography variant="body1">
                Early detection is crucial in managing Parkinson's. Our tool helps
                in identifying potential indicators based on voice biomarkers.
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper
              elevation={2}
              sx={{
                p: 3,
                height: '100%',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'translateY(-5px)' },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <MedicalInformationIcon color="primary" sx={{ fontSize: 40, mr: 1 }} />
                <Typography variant="h5" component="h3" sx={{ fontWeight: 600 }}>
                  Research-Based
                </Typography>
              </Box>
              <Typography variant="body1">
                Our model is trained on high-quality datasets and follows
                scientific methodologies for accurate predictions.
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* How It Works Section */}
        <Box sx={{ mb: 6 }}>
          <Typography
            variant="h4"
            component="h2"
            sx={{ fontWeight: 600, mb: 4, textAlign: 'center' }}
          >
            How It Works
          </Typography>
          <Paper elevation={2} sx={{ p: 4, borderRadius: 2 }}>
            <List>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleOutlineIcon color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary="Input Voice Measurements"
                  secondary="Enter voice measurement data including jitter, shimmer, and other acoustic parameters."
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleOutlineIcon color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary="Advanced Analysis"
                  secondary="Our machine learning model analyzes the input data and identifies patterns associated with Parkinson's disease."
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleOutlineIcon color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary="Get Results"
                  secondary="Receive a prediction result with probability score and interpretation."
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleOutlineIcon color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary="Consult Healthcare Provider"
                  secondary="Share results with your healthcare provider for professional medical advice."
                />
              </ListItem>
            </List>
          </Paper>
        </Box>

        {/* Call to Action */}
        <Box
          sx={{
            backgroundColor: 'primary.main',
            color: 'white',
            p: 4,
            borderRadius: 2,
            textAlign: 'center',
          }}
        >
          <Typography variant="h4" component="h2" sx={{ mb: 2 }}>
            Ready to Try Our Prediction Tool?
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            Get started with our Parkinson's disease prediction tool today.
          </Typography>
          <Button
            variant="contained"
            size="large"
            color="secondary"
            onClick={() => navigate('/predict')}
            sx={{ py: 1.5, px: 4 }}
          >
            Start Prediction Now
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default HomePage; 