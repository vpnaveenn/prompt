const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001; // Changed port to 3001 to avoid conflict with React's default 3000

app.use(cors());
app.use(express.json());

// Placeholder API for Trending Keyword Analysis
app.post('/api/keywords', (req, res) => {
    const { keyword } = req.body;
    console.log(`Received keyword analysis request for: ${keyword}`);
    // Mock data response
    res.json({
        keyword: keyword,
        searchVolume: Math.floor(Math.random() * 5000) + 1000,
        trendData: [12, 19, 3, 5, 2, 3].map(v => v * Math.random() * 5),
        competition: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)]
    });
});

// Placeholder API for Competitor Analysis
app.post('/api/competitors', (req, res) => {
    const { url } = req.body;
    console.log(`Received competitor analysis request for: ${url}`);
    // Mock data response
    res.json({
        competitor: url,
        strengths: ['Strong SEO', 'Unique Designs', 'Good Pricing'],
        pricingRange: '$15 - $30',
        designTrends: ['Vintage', 'Minimalist', 'Humor']
    });
});

// Placeholder API for Seasonal Trend Insights
app.get('/api/seasonal', (req, res) => {
    console.log('Received seasonal trend request');
    // Mock data for a chart
    res.json({
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        data: [10, 20, 55, 60, 80, 40, 35, 45, 70, 90, 100, 120]
    });
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});