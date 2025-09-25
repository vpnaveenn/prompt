from flask import Flask, render_template, request, jsonify
from pytrends.request import TrendReq
import pandas as pd
from datetime import datetime, timedelta

app = Flask(__name__, template_folder='templates')

def generate_mock_data(niche):
    """Generates a plausible-looking, static dataset for the given niche."""
    end_date = datetime.now()
    start_date = end_date - timedelta(days=5*365)

    date_rng = pd.date_range(start=start_date, end=end_date, freq='W-SUN')

    # Generate some semi-random data that looks like a trend
    data = [abs(hash(str(date) + niche)) % 100 for date in date_rng]

    # Create a DataFrame
    df = pd.DataFrame(date_rng, columns=['date'])
    df[niche] = data

    return df

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/trends')
def get_trends():
    niche = request.args.get('niche')
    if not niche:
        return jsonify({"error": "Niche parameter is required"}), 400

    try:
        # Attempt to fetch real data from Google Trends
        pytrends = TrendReq(hl='en-US', tz=360, timeout=(10, 25))
        kw_list = [niche]
        pytrends.build_payload(kw_list, cat=0, timeframe='today 5-y', geo='', gprop='')
        interest_over_time_df = pytrends.interest_over_time()

        if interest_over_time_df.empty:
            return jsonify({"error": "Could not find any trend data for this niche.", "mock_data": False}), 404

        interest_over_time_df.reset_index(inplace=True)
        interest_over_time_df['date'] = interest_over_time_df['date'].dt.strftime('%Y-%m-%d')

        data = interest_over_time_df[['date', niche]].to_dict(orient='records')
        return jsonify({"data": data, "mock_data": False})

    except Exception as e:
        # Check if the error is due to rate limiting (429)
        if "response with code 429" in str(e):
            print("Google Trends API rate limit exceeded. Falling back to mock data.")
            mock_df = generate_mock_data(niche)
            mock_df['date'] = mock_df['date'].dt.strftime('%Y-%m-%d')
            data = mock_df[['date', niche]].to_dict(orient='records')
            return jsonify({"data": data, "mock_data": True, "error_message": "Displaying mock data due to API rate limits."})

        # For other errors, return a generic error message
        return jsonify({"error": f"An unexpected error occurred: {e}", "mock_data": False}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5001)