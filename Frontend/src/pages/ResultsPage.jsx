import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  Grid,
  Divider,
  CircularProgress,
  Alert
} from '@mui/material';
import { 
  CheckCircle as CheckCircleIcon, 
  ErrorOutline as ErrorOutlineIcon,
  ArrowBack as ArrowBackIcon,
  ContactPage as ContactPageIcon
} from '@mui/icons-material';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(ArcElement, Tooltip, Legend);

const ResultsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get result from location state
  const result = location.state?.result;
  
  // Redirect to prediction form if no result is available
  if (!result) {
    return (
      <Container maxWidth="md">
        <Box sx={{ my: 8, textAlign: 'center' }}>
          <Alert severity="warning" sx={{ mb: 3 }}>
            No prediction result found. Please submit the form to get a prediction.
          </Alert>
          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate('/predict')}
            startIcon={<ArrowBackIcon />}
          >
            Go to Prediction Form
          </Button>
        </Box>
      </Container>
    );
  }
  
  // Extract data from the result
  const { prediction, probability, status, confidence } = result;
  
  // Prepare chart data
  const chartData = {
    labels: ['Parkinson\'s', 'Healthy'],
    datasets: [
      {
        data: prediction === 1 ? [probability, 1 - probability] : [1 - probability, probability],
        backgroundColor: [
          'rgba(220, 0, 78, 0.7)',
          'rgba(33, 150, 83, 0.7)',
        ],
        borderColor: [
          'rgba(220, 0, 78, 1)',
          'rgba(33, 150, 83, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };
  
  // Chart options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            let label = context.label || '';
            if (label) {
              label += ': ';
            }
            label += (context.raw * 100).toFixed(2) + '%';
            return label;
          }
        }
      }
    },
  };
  
  // Interpret the probability value
  const getConfidenceLevel = (prob) => {
    const confidenceValue = prediction === 1 ? prob : 1 - prob;
    if (confidenceValue >= 0.9) return 'Very High';
    if (confidenceValue >= 0.75) return 'High';
    if (confidenceValue >= 0.6) return 'Moderate';
    if (confidenceValue >= 0.5) return 'Low';
    return 'Very Low';
  };
  
  // Determine color based on prediction
  const predictionColor = prediction === 1 ? 'error.main' : 'success.main';
  
  // Confidence level
  const confidenceLevel = getConfidenceLevel(probability);
  
  // Recommendations based on prediction
  const recommendations = prediction === 1 ? [
    'Consult with a neurologist specializing in movement disorders.',
    'Consider a comprehensive neurological examination.',
    'Follow up with additional clinical tests for a definitive diagnosis.',
    'Monitor symptoms and maintain a symptom diary.',
    'Explore early intervention options if diagnosis is confirmed.'
  ] : [
    'Continue with regular health check-ups.',
    'Maintain a healthy lifestyle with regular exercise.',
    'Consider periodic voice assessments if concerned about future risk.',
    'Be aware of early symptoms of Parkinson\'s disease.',
    'Consult a healthcare provider if any concerning symptoms develop.'
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          Prediction Results
        </Typography>
        <Typography variant="body1" sx={{ mb: 4 }}>
          Below are the results of the Parkinson's disease prediction analysis based on the voice measurements provided.
        </Typography>

        <Grid container spacing={4}>
          {/* Prediction Result */}
          <Grid item xs={12} md={8}>
            <Paper 
              elevation={3} 
              sx={{ 
                p: 4, 
                mb: 4,
                borderTop: 5,
                borderColor: predictionColor
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                {prediction === 1 ? (
                  <ErrorOutlineIcon color="error" sx={{ fontSize: 40, mr: 2 }} />
                ) : (
                  <CheckCircleIcon color="success" sx={{ fontSize: 40, mr: 2 }} />
                )}
                <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
                  {status}
                </Typography>
              </Box>
              
              <Divider sx={{ my: 3 }} />
              
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    Prediction
                  </Typography>
                  <Typography variant="body1" sx={{ color: predictionColor, fontWeight: 500 }}>
                    {prediction === 1 ? 'Parkinson\'s Disease Detected' : 'No Parkinson\'s Disease Detected'}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    Confidence Level
                  </Typography>
                  <Typography variant="body1">
                    {confidenceLevel} ({confidence})
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                    Probability Score
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box sx={{ position: 'relative', display: 'inline-flex', mr: 2 }}>
                      <CircularProgress
                        variant="determinate"
                        value={probability * 100}
                        color={prediction === 1 ? 'error' : 'success'}
                        size={60}
                        thickness={5}
                      />
                      <Box
                        sx={{
                          top: 0,
                          left: 0,
                          bottom: 0,
                          right: 0,
                          position: 'absolute',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Typography variant="caption" component="div" color="text.secondary">
                          {`${Math.round(probability * 100)}%`}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {prediction === 1 
                        ? 'Probability of Parkinson\'s disease'
                        : 'Probability of being healthy'
                      }
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
          
          {/* Chart */}
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 4, height: '100%' }}>
              <Typography variant="h6" component="h3" sx={{ mb: 2, fontWeight: 600 }}>
                Prediction Probability
              </Typography>
              <Box sx={{ height: 250, mt: 3 }}>
                <Pie data={chartData} options={chartOptions} />
              </Box>
            </Paper>
          </Grid>
          
          {/* Recommendations */}
          <Grid item xs={12}>
            <Paper elevation={3} sx={{ p: 4 }}>
              <Typography variant="h6" component="h3" sx={{ mb: 3, fontWeight: 600 }}>
                Recommendations
              </Typography>
              <Alert severity={prediction === 1 ? 'warning' : 'info'} sx={{ mb: 3 }}>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {prediction === 1 
                    ? 'Based on the analysis, it is recommended to consult with a healthcare professional for further evaluation.' 
                    : 'The analysis indicates low likelihood of Parkinson\'s disease, but regular health check-ups are always recommended.'
                  }
                </Typography>
              </Alert>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Here are some suggested next steps:
              </Typography>
              <Grid container spacing={2}>
                {recommendations.map((recommendation, index) => (
                  <Grid item xs={12} md={6} key={index}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1 }}>
                      <Box
                        sx={{
                          minWidth: 24,
                          height: 24,
                          borderRadius: '50%',
                          bgcolor: prediction === 1 ? 'error.light' : 'success.light',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mr: 1.5,
                          fontSize: 14,
                          fontWeight: 'bold',
                        }}
                      >
                        {index + 1}
                      </Box>
                      <Typography variant="body1">{recommendation}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Grid>
          
          {/* Disclaimer */}
          <Grid item xs={12}>
            <Paper elevation={2} sx={{ p: 3, bgcolor: '#f8f9fa' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Important Disclaimer
              </Typography>
              <Typography variant="body2" color="text.secondary">
                This prediction is based on machine learning analysis of voice measurements and should be used for informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
        
        {/* Action Buttons */}
        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
          <Button
            variant="outlined"
            color="primary"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/predict')}
          >
            Back to Prediction Form
          </Button>
          <Button
            variant="contained"
            color="primary"
            startIcon={<ContactPageIcon />}
            onClick={() => window.print()}
          >
            Print Results
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default ResultsPage; 