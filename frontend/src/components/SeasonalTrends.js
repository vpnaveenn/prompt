import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function SeasonalTrends() {
    const [chartData, setChartData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSeasonalData = async () => {
            try {
                const response = await fetch('/api/seasonal');
                const data = await response.json();
                setChartData({
                    labels: data.labels,
                    datasets: [
                        {
                            label: 'Seasonal Trend',
                            data: data.data,
                            fill: false,
                            borderColor: 'rgb(75, 192, 192)',
                            tension: 0.1,
                        },
                    ],
                });
            } catch (error) {
                console.error('Error fetching seasonal data:', error);
            }
            setLoading(false);
        };

        fetchSeasonalData();
    }, []);

    return (
        <div className="module">
            <h2>Seasonal Trend Insights</h2>
            <div className="chart-container" style={{ height: '300px', position: 'relative' }}>
                {loading && <p>Loading chart...</p>}
                {chartData && !loading && (
                    <Line
                        data={chartData}
                        options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: {
                                    position: 'top',
                                },
                                title: {
                                    display: true,
                                    text: 'Keyword Popularity Over Time',
                                },
                            },
                        }}
                    />
                )}
            </div>
        </div>
    );
}

export default SeasonalTrends;