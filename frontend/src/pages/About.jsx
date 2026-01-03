import { Container, Typography, Paper, Box } from '@mui/material';

export default function About() {
  return (
    <Container maxWidth="md">
      <Paper sx={{ p: 4, mt: 4, borderRadius: 3 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold">About MiniTrend</Typography>
        <Typography variant="body1" paragraph>
          MiniTrend ek advanced Product Trend Analyzer hai jo users ke behavior (views aur likes) ko track karke real-time trending data dikhata hai.
        </Typography>
        <Typography variant="body1">
          Hamara mission hai simple aur effective data visualization provide karna bina kisi complex ecommerce setup ke.
        </Typography>
      </Paper>
    </Container>
  );
}