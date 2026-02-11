
from flask import Flask, request, jsonify, render_template
import pickle
import numpy as np
import os

app = Flask(__name__)

# Load Model
MODEL_PATH = 'model.pkl'
model = None

# Approximate Scaler Statistics (Derived from notebook analysis)
# Since the scaler was not saved, we use estimated stats from the training data.
# CGPA: range [3.3, 8.5], std ~1.14
# IQ: range [37, 233], std ~39.94
CGPA_MEAN = 5.99  # Approximate
CGPA_STD = 1.14
IQ_MEAN = 123.0   # Approximate
IQ_STD = 39.94

try:
    if os.path.exists(MODEL_PATH):
        with open(MODEL_PATH, 'rb') as f:
            model = pickle.load(f)
        print("Model loaded successfully.")
    else:
        print(f"Error: {MODEL_PATH} not found.")
except Exception as e:
    print(f"Error loading model: {e}")

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    if not model:
        return jsonify({'error': 'Model not loaded'}), 500

    try:
        data = request.get_json()
        
        # Input Validation
        try:
            cgpa = float(data.get('cgpa'))
            iq = float(data.get('iq'))
        except (ValueError, TypeError):
             return jsonify({'error': 'Invalid input values'}), 400

        if not (0 <= cgpa <= 10):
            return jsonify({'error': 'CGPA must be between 0 and 10'}), 400
        if not (70 <= iq <= 200): # IQ constraint from user prompt is 70-200. Dataset min was 37 but we follow user rule.
            return jsonify({'error': 'IQ must be between 70 and 200'}), 400

        # Preprocessing (Standard Scaling)
        cgpa_scaled = (cgpa - CGPA_MEAN) / CGPA_STD
        iq_scaled = (iq - IQ_MEAN) / IQ_STD
        
        input_data = np.array([[cgpa_scaled, iq_scaled]])
        
        # Prediction
        prediction = model.predict(input_data)[0]
        # predict_proba returns [prob_0, prob_1]
        probability = model.predict_proba(input_data)[0][1] 

        return jsonify({
            'placement': int(prediction),
            'probability': float(probability)
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(host='localhost', port=8080, debug=True)
