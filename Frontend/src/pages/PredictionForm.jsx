import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Grid,
  Paper,
  Divider,
  Alert,
  CircularProgress,
  Tooltip,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  useTheme,
  useMediaQuery
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InfoIcon from '@mui/icons-material/Info';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';

// API URL - Using relative paths for single server approach
const API_URL = '/api';

const PredictionForm = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Form state
  const [formData, setFormData] = useState({
    MDVP_Fo_Hz: '',
    MDVP_Fhi_Hz: '',
    MDVP_Flo_Hz: '',
    MDVP_Jitter_percent: '',
    MDVP_Jitter_Abs: '',
    MDVP_RAP: '',
    MDVP_PPQ: '',
    Jitter_DDP: '',
    MDVP_Shimmer: '',
    MDVP_Shimmer_dB: '',
    Shimmer_APQ3: '',
    Shimmer_APQ5: '',
    MDVP_APQ: '',
    Shimmer_DDA: '',
    NHR: '',
    HNR: '',
    RPDE: '',
    DFA: '',
    spread1: '',
    spread2: '',
    D2: '',
    PPE: ''
  });

  // Loading and error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [features, setFeatures] = useState(null);

  // Fetch feature information from the API
  useEffect(() => {
    const fetchFeatures = async () => {
      try {
        const response = await axios.get(`${API_URL}/features`);
        setFeatures(response.data);
      } catch (err) {
        console.error('Error fetching feature information:', err);
      }
    };

    fetchFeatures();
  }, []);

  // Feature tooltips/descriptions
  const featureDescriptions = {
    MDVP_Fo_Hz: 'Average vocal fundamental frequency',
    MDVP_Fhi_Hz: 'Maximum vocal fundamental frequency',
    MDVP_Flo_Hz: 'Minimum vocal fundamental frequency',
    MDVP_Jitter_percent: 'Measure of variation in fundamental frequency',
    MDVP_Jitter_Abs: 'Absolute measure of frequency perturbation',
    MDVP_RAP: 'Relative amplitude perturbation measure',
    MDVP_PPQ: 'Five-point period perturbation quotient',
    Jitter_DDP: 'Average absolute difference of differences between cycles',
    MDVP_Shimmer: 'Measure of variation in amplitude',
    MDVP_Shimmer_dB: 'Measure of variation in amplitude in decibels',
    Shimmer_APQ3: 'Three-point amplitude perturbation quotient',
    Shimmer_APQ5: 'Five-point amplitude perturbation quotient',
    MDVP_APQ: 'Amplitude perturbation quotient',
    Shimmer_DDA: 'Average absolute differences between consecutive differences',
    NHR: 'Noise to harmonic ratio',
    HNR: 'Harmonic to noise ratio',
    RPDE: 'Recurrence period density entropy measure',
    DFA: 'Signal fractal scaling exponent',
    spread1: 'Nonlinear measure of fundamental frequency variation',
    spread2: 'Nonlinear measure of fundamental frequency variation',
    D2: 'Correlation dimension',
    PPE: 'Pitch period entropy'
  };

  // Sample data for quick testing
  const sampleData = {
    MDVP_Fo_Hz: 154.23,
    MDVP_Fhi_Hz: 197.07,
    MDVP_Flo_Hz: 116.32,
    MDVP_Jitter_percent: 0.00662,
    MDVP_Jitter_Abs: 0.00005,
    MDVP_RAP: 0.00324,
    MDVP_PPQ: 0.00351,
    Jitter_DDP: 0.00971,
    MDVP_Shimmer: 0.01921,
    MDVP_Shimmer_dB: 0.17494,
    Shimmer_APQ3: 0.00998,
    Shimmer_APQ5: 0.01112,
    MDVP_APQ: 0.01330,
    Shimmer_DDA: 0.02994,
    NHR: 0.00803,
    HNR: 23.03,
    RPDE: 0.51338,
    DFA: 0.68251,
    spread1: -5.69774,
    spread2: 0.21556,
    D2: 2.11369,
    PPE: 0.16360
  };

  // Load sample data
  const loadSampleData = () => {
    setFormData(sampleData);
  };

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Only allow numbers and decimal points
    if (value === '' || /^[0-9]*\.?[0-9]*$/.test(value)) {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  // Validate form
  const validateForm = () => {
    // Check if any field is empty
    for (const key in formData) {
      if (formData[key] === '') {
        setError(`Please fill in all fields. ${key} is missing.`);
        return false;
      }
    }
    
    setError('');
    return true;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    
    try {
      // Convert form values to numbers
      const numericalData = {};
      for (const key in formData) {
        numericalData[key] = parseFloat(formData[key]);
      }
      
      // Send data to API
      const response = await axios.post(`${API_URL}/predict`, numericalData);
      
      // Navigate to results page with the prediction data
      navigate('/results', { state: { result: response.data } });
    } catch (err) {
      console.error('Error making prediction:', err);
      setError('An error occurred while making the prediction. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Clear form data
  const handleClear = () => {
    setFormData({
      MDVP_Fo_Hz: '',
      MDVP_Fhi_Hz: '',
      MDVP_Flo_Hz: '',
      MDVP_Jitter_percent: '',
      MDVP_Jitter_Abs: '',
      MDVP_RAP: '',
      MDVP_PPQ: '',
      Jitter_DDP: '',
      MDVP_Shimmer: '',
      MDVP_Shimmer_dB: '',
      Shimmer_APQ3: '',
      Shimmer_APQ5: '',
      MDVP_APQ: '',
      Shimmer_DDA: '',
      NHR: '',
      HNR: '',
      RPDE: '',
      DFA: '',
      spread1: '',
      spread2: '',
      D2: '',
      PPE: ''
    });
    setError('');
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          Parkinson's Disease Prediction Form
        </Typography>
        <Typography variant="body1" sx={{ mb: 4 }}>
          Enter the voice measurement data below to predict the likelihood of Parkinson's disease.
          All fields are required for an accurate prediction.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, mb: 4 }}>
          <Box component="form" onSubmit={handleSubmit}>
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
                Voice Measurement Parameters
              </Typography>
              <Box>
                <Button 
                  variant="outlined" 
                  color="primary" 
                  onClick={loadSampleData}
                  sx={{ mr: 1 }}
                >
                  Load Sample Data
                </Button>
                <Button 
                  variant="outlined" 
                  color="secondary" 
                  onClick={handleClear}
                >
                  Clear Form
                </Button>
              </Box>
            </Box>

            <Divider sx={{ mb: 3 }} />

            <Grid container spacing={3}>
              {/* Form fields organized in sections */}
              <Grid item xs={12}>
                <Accordion defaultExpanded={true}>
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="fundamental-frequency-content"
                    id="fundamental-frequency-header"
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Fundamental Frequency Features
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="MDVP:Fo(Hz)"
                          name="MDVP_Fo_Hz"
                          value={formData.MDVP_Fo_Hz}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.MDVP_Fo_Hz}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="MDVP:Fhi(Hz)"
                          name="MDVP_Fhi_Hz"
                          value={formData.MDVP_Fhi_Hz}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.MDVP_Fhi_Hz}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="MDVP:Flo(Hz)"
                          name="MDVP_Flo_Hz"
                          value={formData.MDVP_Flo_Hz}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.MDVP_Flo_Hz}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              </Grid>

              <Grid item xs={12}>
                <Accordion defaultExpanded={true}>
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="jitter-measures-content"
                    id="jitter-measures-header"
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Jitter Measures (Frequency Perturbation)
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="MDVP:Jitter(%)"
                          name="MDVP_Jitter_percent"
                          value={formData.MDVP_Jitter_percent}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.MDVP_Jitter_percent}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="MDVP:Jitter(Abs)"
                          name="MDVP_Jitter_Abs"
                          value={formData.MDVP_Jitter_Abs}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.MDVP_Jitter_Abs}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="MDVP:RAP"
                          name="MDVP_RAP"
                          value={formData.MDVP_RAP}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.MDVP_RAP}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="MDVP:PPQ"
                          name="MDVP_PPQ"
                          value={formData.MDVP_PPQ}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.MDVP_PPQ}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="Jitter:DDP"
                          name="Jitter_DDP"
                          value={formData.Jitter_DDP}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.Jitter_DDP}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              </Grid>

              <Grid item xs={12}>
                <Accordion defaultExpanded={true}>
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="shimmer-measures-content"
                    id="shimmer-measures-header"
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Shimmer Measures (Amplitude Perturbation)
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="MDVP:Shimmer"
                          name="MDVP_Shimmer"
                          value={formData.MDVP_Shimmer}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.MDVP_Shimmer}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="MDVP:Shimmer(dB)"
                          name="MDVP_Shimmer_dB"
                          value={formData.MDVP_Shimmer_dB}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.MDVP_Shimmer_dB}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="Shimmer:APQ3"
                          name="Shimmer_APQ3"
                          value={formData.Shimmer_APQ3}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.Shimmer_APQ3}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="Shimmer:APQ5"
                          name="Shimmer_APQ5"
                          value={formData.Shimmer_APQ5}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.Shimmer_APQ5}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="MDVP:APQ"
                          name="MDVP_APQ"
                          value={formData.MDVP_APQ}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.MDVP_APQ}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="Shimmer:DDA"
                          name="Shimmer_DDA"
                          value={formData.Shimmer_DDA}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.Shimmer_DDA}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              </Grid>

              <Grid item xs={12}>
                <Accordion defaultExpanded={true}>
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="harmonic-measures-content"
                    id="harmonic-measures-header"
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Harmonic and Nonlinear Measures
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="NHR"
                          name="NHR"
                          value={formData.NHR}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.NHR}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="HNR"
                          name="HNR"
                          value={formData.HNR}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.HNR}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="RPDE"
                          name="RPDE"
                          value={formData.RPDE}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.RPDE}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="DFA"
                          name="DFA"
                          value={formData.DFA}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.DFA}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="spread1"
                          name="spread1"
                          value={formData.spread1}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.spread1}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="spread2"
                          name="spread2"
                          value={formData.spread2}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.spread2}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="D2"
                          name="D2"
                          value={formData.D2}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.D2}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="PPE"
                          name="PPE"
                          value={formData.PPE}
                          onChange={handleChange}
                          variant="outlined"
                          InputProps={{
                            endAdornment: (
                              <Tooltip title={featureDescriptions.PPE}>
                                <IconButton size="small">
                                  <HelpOutlineIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ),
                          }}
                        />
                      </Grid>
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              </Grid>
            </Grid>

            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                size="large"
                disabled={loading}
                sx={{ minWidth: 200, py: 1.5 }}
              >
                {loading ? (
                  <CircularProgress size={24} />
                ) : (
                  'Make Prediction'
                )}
              </Button>
            </Box>
          </Box>
        </Paper>

        <Paper elevation={2} sx={{ p: 3, backgroundColor: '#f8f9fa' }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
            <InfoIcon color="info" sx={{ mr: 1, mt: 0.5 }} />
            <Typography variant="body2" color="text.secondary">
              <strong>Note:</strong> This prediction tool uses machine learning to analyze voice measurements
              and predict the likelihood of Parkinson's disease. The results should be used for informational
              purposes only and are not a substitute for professional medical diagnosis. Always consult with
              a healthcare provider for proper diagnosis and treatment.
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default PredictionForm; 