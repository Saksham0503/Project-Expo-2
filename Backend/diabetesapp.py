from flask import Flask, request, jsonify, render_template
import numpy as np
import pickle

# Load the trained ML model and scaler
model = pickle.load(open('model.pkl', 'rb'))
scaler = pickle.load(open('scaler.pkl', 'rb'))

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('diabetespage.html')  # Serve the HTML page

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        features = np.array([[data['pregnancies'], data['glucose'], data['bloodPressure'], 
                              data['skinThickness'], data['insulin'], data['bmi'], 
                              data['pedigree'], data['age']]])

        # Scale the input data
        scaled_features = scaler.transform(features)

        # Make prediction
        prediction = model.predict(scaled_features)
        result = "Diabetic" if prediction[0] == 1 else "Not Diabetic"

        return jsonify({'prediction': result})
    
    except Exception as e:
        return jsonify({'error': str(e)})

if __name__ == '__main__':
    app.run(debug=True)