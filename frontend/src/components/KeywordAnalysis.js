import React, { useState } from 'react';

function KeywordAnalysis() {
    const [keyword, setKeyword] = useState('');
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleAnalyze = async () => {
        if (!keyword) return;
        setLoading(true);
        try {
            const response = await fetch('/api/keywords', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ keyword }),
            });
            const data = await response.json();
            setResults(data);
        } catch (error) {
            console.error('Error fetching keyword analysis:', error);
            // In a real app, you'd want to show an error message to the user
        }
        setLoading(false);
    };

    return (
        <div className="module">
            <h2>Trending Keyword Analysis</h2>
            <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Enter keywords or product categories"
            />
            <button onClick={handleAnalyze} disabled={loading}>
                {loading ? 'Analyzing...' : 'Analyze'}
            </button>
            <div className="results">
                {results && (
                    <div>
                        <h3>Results for "{results.keyword}"</h3>
                        <p><strong>Search Volume:</strong> {results.searchVolume}</p>
                        <p><strong>Competition:</strong> {results.competition}</p>
                        {/* A simple representation of trend data */}
                        <p><strong>Trend Data (Sample):</strong> {results.trendData.join(', ')}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default KeywordAnalysis;