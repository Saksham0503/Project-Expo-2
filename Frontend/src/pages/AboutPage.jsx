import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ScienceIcon from '@mui/icons-material/Science';
import BiotechIcon from '@mui/icons-material/Biotech';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';

const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          About the Parkinson's Disease Prediction Tool
        </Typography>
        
        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <ScienceIcon color="primary" sx={{ fontSize: 40, mr: 2 }} />
                <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
                  Understanding Our Approach
                </Typography>
              </Box>
              
              <Typography variant="body1" paragraph>
                Parkinson's disease is a progressive neurological disorder that affects movement and can be difficult
                to diagnose in its early stages. Our prediction tool uses machine learning to analyze voice measurements,
                which can reveal subtle changes often present in people with Parkinson's disease.
              </Typography>
              
              <Typography variant="body1" paragraph>
                Voice analysis has emerged as a promising non-invasive method for early Parkinson's detection. People with
                Parkinson's disease often exhibit changes in their speech patterns, including reduced loudness, breathiness,
                roughness of voice, and exaggerated pitch variations.
              </Typography>
              
              <Box sx={{ my: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  The Science Behind Our Model
                </Typography>
                <Typography variant="body1" paragraph>
                  Our prediction model is based on a Random Forest classifier trained on the UCI Parkinson's Dataset.
                  This dataset contains 22 voice measurements from 195 voice recordings from 31 people, 23 with Parkinson's disease.
                  The model analyzes various acoustic features extracted from voice recordings to identify patterns associated with Parkinson's disease.
                </Typography>
              </Box>
            </Paper>
            
            <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <BiotechIcon color="primary" sx={{ fontSize: 40, mr: 2 }} />
                <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
                  Voice Measurement Features
                </Typography>
              </Box>
              
              <Typography variant="body1" paragraph>
                Our model analyzes 22 different voice measurement features, which can be grouped into several categories:
              </Typography>
              
              <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    Fundamental Frequency Features
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <List dense>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircleOutlineIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="MDVP:Fo(Hz)" 
                        secondary="Average vocal fundamental frequency" 
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircleOutlineIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="MDVP:Fhi(Hz)" 
                        secondary="Maximum vocal fundamental frequency" 
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircleOutlineIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="MDVP:Flo(Hz)" 
                        secondary="Minimum vocal fundamental frequency" 
                      />
                    </ListItem>
                  </List>
                </AccordionDetails>
              </Accordion>
              
              <Accordion>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    Jitter Measurements (Frequency Perturbation)
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2" paragraph>
                    Jitter measures variations in the fundamental frequency of the voice. Increased jitter is often 
                    associated with pathological voices.
                  </Typography>
                  <List dense>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircleOutlineIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="MDVP:Jitter(%)" 
                        secondary="Percentage of jitter" 
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircleOutlineIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="MDVP:Jitter(Abs)" 
                        secondary="Absolute jitter in microseconds" 
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircleOutlineIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="MDVP:RAP, MDVP:PPQ, Jitter:DDP" 
                        secondary="Different measures of jitter variation" 
                      />
                    </ListItem>
                  </List>
                </AccordionDetails>
              </Accordion>
              
              <Accordion>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    Shimmer Measurements (Amplitude Perturbation)
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2" paragraph>
                    Shimmer measures variations in the amplitude of the voice. Like jitter, increased shimmer 
                    can be an indicator of pathological voices.
                  </Typography>
                  <List dense>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircleOutlineIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="MDVP:Shimmer, MDVP:Shimmer(dB)" 
                        secondary="Measures of variation in amplitude" 
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircleOutlineIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Shimmer:APQ3, Shimmer:APQ5, MDVP:APQ, Shimmer:DDA" 
                        secondary="Different measures of shimmer variation" 
                      />
                    </ListItem>
                  </List>
                </AccordionDetails>
              </Accordion>
              
              <Accordion>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    Noise and Nonlinear Measures
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <List dense>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircleOutlineIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="NHR, HNR" 
                        secondary="Noise-to-Harmonics and Harmonics-to-Noise ratios" 
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircleOutlineIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="RPDE, D2" 
                        secondary="Nonlinear dynamical complexity measures" 
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircleOutlineIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="DFA" 
                        secondary="Signal fractal scaling exponent" 
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircleOutlineIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="spread1, spread2, PPE" 
                        secondary="Nonlinear measures of fundamental frequency variation" 
                      />
                    </ListItem>
                  </List>
                </AccordionDetails>
              </Accordion>
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <HealthAndSafetyIcon color="primary" sx={{ fontSize: 40, mr: 2 }} />
                <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
                  About Parkinson's Disease
                </Typography>
              </Box>
              
              <Typography variant="body1" paragraph>
                Parkinson's disease is a neurodegenerative disorder that affects predominantly dopamine-producing 
                neurons in a specific area of the brain called substantia nigra.
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 2 }}>
                Common Symptoms:
              </Typography>
              
              <List dense>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleOutlineIcon color="primary" fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary="Tremor, mainly at rest" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleOutlineIcon color="primary" fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary="Bradykinesia (slowness of movement)" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleOutlineIcon color="primary" fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary="Limb rigidity" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleOutlineIcon color="primary" fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary="Gait and balance problems" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleOutlineIcon color="primary" fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary="Voice and speech changes" />
                </ListItem>
              </List>
              
              <Divider sx={{ my: 3 }} />
              
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                Early Detection is Key
              </Typography>
              
              <Typography variant="body2" paragraph sx={{ mt: 1 }}>
                Early detection of Parkinson's disease can lead to better management strategies and potentially 
                improved quality of life. Our prediction tool aims to aid in this early detection process.
              </Typography>
              
              <Box sx={{ mt: 3 }}>
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  onClick={() => navigate('/predict')}
                  sx={{ mb: 2 }}
                >
                  Try the Prediction Tool
                </Button>
                <Button
                  variant="outlined"
                  color="primary"
                  fullWidth
                  component="a"
                  href="https://www.parkinson.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Learn More at Parkinson.org
                </Button>
              </Box>
            </Paper>
            
            <Paper elevation={3} sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <MedicalServicesIcon color="primary" sx={{ fontSize: 40, mr: 2 }} />
                <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
                  For Medical Professionals
                </Typography>
              </Box>
              
              <Typography variant="body1" paragraph>
                This tool is designed to be an aid for preliminary assessment and is not intended to replace 
                comprehensive clinical evaluation. It may be useful for:
              </Typography>
              
              <List>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleOutlineIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText primary="Screening in clinical settings" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleOutlineIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText primary="Remote pre-assessment of patients" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleOutlineIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText primary="Research in voice-based diagnostics" />
                </ListItem>
              </List>
              
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                For additional technical information about the model or to discuss integration with clinical systems,
                please contact our technical team.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default AboutPage; 