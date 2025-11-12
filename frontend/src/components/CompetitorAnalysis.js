import React, { useState } from 'react';

function CompetitorAnalysis() {
    const [url, setUrl] = useState('');
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleAnalyze = async () => {
        if (!url) return;
        setLoading(true);
        try {
            const response = await fetch('/api/competitors', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url }),
            });
            const data = await response.json();
            setResults(data);
        } catch (error) {
            console.error('Error fetching competitor analysis:', error);
        }
        setLoading(false);
    };

    return (
        <div className="module">
            <h2>Competitor Analysis</h2>
            <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Enter competitor shop URL or keywords"
            />
            <button onClick={handleAnalyze} disabled={loading}>
                {loading ? 'Analyzing...' : 'Analyze'}
            </button>
            <div className="results">
                {results && (
                    <div>
                        <h3>Results for "{results.competitor}"</h3>
                        <p><strong>Strengths:</strong> {results.strengths.join(', ')}</p>
                        <p><strong>Pricing Range:</strong> {results.pricingRange}</p>
                        <p><strong>Design Trends:</strong> {results.designTrends.join(', ')}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default CompetitorAnalysis;