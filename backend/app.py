from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import os
import pickle

app = Flask(__name__)
# CORS is CRITICAL: It allows your React frontend (port 5173) to talk to Flask (port 5000) without being blocked by security.
CORS(app) 

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Safely load the model pipelines
try:
    model = joblib.load(os.path.join(BASE_DIR, 'ipl_model.pkl'))
    scaler = joblib.load(os.path.join(BASE_DIR, 'scaler.pkl'))
    with open(os.path.join(BASE_DIR, 'features.pkl'), 'rb') as f:
        features = pickle.load(f)
    print("✅ System Online: ML Models and Features loaded successfully.")
except Exception as e:
    print(f"⚠️ Error loading ML models. Ensure your .pkl files are in the backend folder: {e}")
    features = []

ALL_TEAMS = ['DC', 'GT', 'KKR', 'LSG', 'MI', 'PBKS', 'RCB', 'RR', 'SRH']

def build_feature_vector(data):
    role = data.get('role', 'AR')
    
    # Map the React payload to the exact math the AI expects
    row = {
        'Base': float(data.get('base_price', 0.5)),
        'Matches_Played': float(data.get('matches', 0)),
        'Total_Runs': float(data.get('total_runs', 0)),
        'Batting_Average': float(data.get('batting_avg', 0)),
        'Strike_Rate': float(data.get('strike_rate', 0)),
        'Highest_Score': float(data.get('highest_score', 0)),
        'Total_Wickets': float(data.get('total_wickets', 0)),
        'Bowling_Average': float(data.get('bowling_avg', 0)),
        'Economy_Rate': float(data.get('economy_rate', 0)),
        'Bowling_Strike_Rate': float(data.get('bowling_sr', 0)),
        'Role_BAT': 1 if role == 'BAT' else 0,
        'Role_BOWL': 1 if role == 'BOWL' else 0,
    }
    
    selected_team = data.get('team', '')
    for t in ALL_TEAMS:
        row[f'Team_{t}'] = 1 if selected_team == t else 0

    # Align exactly with the features.pkl list
    vector = [row.get(f, 0) for f in features]
    return np.array(vector).reshape(1, -1)

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        
        # Process the data through the AI pipeline
        X = build_feature_vector(data)
        X_scaled = scaler.transform(X)
        prediction = model.predict(X_scaled)[0]
        
        return jsonify({'success': True, 'price_cr': round(float(prediction), 2)})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)