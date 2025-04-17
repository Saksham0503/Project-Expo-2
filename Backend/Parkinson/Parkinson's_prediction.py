import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import matplotlib.pyplot as plt
import seaborn as sns
import os

# Set the path to save the model and scaler
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MODEL_PATH = os.path.join(BASE_DIR, 'model.pkl')
SCALER_PATH = os.path.join(BASE_DIR, 'scaler.pkl')

def load_data():
    """
    Load Parkinson's dataset and prepare it for machine learning.
    Returns X (features) and y (target) after preprocessing.
    """
    # Download the dataset from UCI ML Repository
    url = "https://archive.ics.uci.edu/ml/machine-learning-databases/parkinsons/parkinsons.data"
    try:
        data = pd.read_csv(url)
    except Exception as e:
        print(f"Error downloading data: {e}")
        # Fall back to local file if it exists
        try:
            data = pd.read_csv("parkinsons.data")
        except:
            raise Exception("Could not load dataset.")

    # Display basic information
    print("Dataset Information:")
    print(f"Shape: {data.shape}")
    print(f"Columns: {data.columns.tolist()}")
    print(f"Target distribution: {data['status'].value_counts()}")
    
    # Separate features and target
    X = data.drop(['name', 'status'], axis=1)
    y = data['status']
    
    # Store column names for later reference
    feature_names = X.columns
    joblib.dump(feature_names, os.path.join(BASE_DIR, "feature_names.pkl"))
    
    return X, y, feature_names

def train_model(X, y, feature_names):
    """
    Train a Random Forest model for Parkinson's detection.
    """
    # Split the data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Scale the features
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Train model - using RandomForest for this application
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train_scaled, y_train)
    
    # Evaluate the model
    y_pred = model.predict(X_test_scaled)
    accuracy = accuracy_score(y_test, y_pred)
    print(f"\nModel Accuracy: {accuracy * 100:.2f}%")
    
    # More detailed evaluation
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))
    
    # Plot confusion matrix
    cm = confusion_matrix(y_test, y_pred)
    plt.figure(figsize=(8, 6))
    sns.heatmap(cm, annot=True, fmt='d', cmap='Blues')
    plt.title('Confusion Matrix')
    plt.ylabel('Actual Label')
    plt.xlabel('Predicted Label')
    plt.savefig(os.path.join(BASE_DIR, 'confusion_matrix.png'))
    
    # Feature importance
    feature_importance = model.feature_importances_
    feature_importance_df = pd.DataFrame({
        'Feature': feature_names,
        'Importance': feature_importance
    }).sort_values(by='Importance', ascending=False)
    
    print("\nFeature Importance:")
    print(feature_importance_df.head(10))
    
    # Plot feature importance
    plt.figure(figsize=(12, 8))
    sns.barplot(x='Importance', y='Feature', data=feature_importance_df.head(10))
    plt.title('Top 10 Feature Importance')
    plt.tight_layout()
    plt.savefig(os.path.join(BASE_DIR, 'feature_importance.png'))
    
    # Save the model and scaler
    joblib.dump(model, MODEL_PATH)
    joblib.dump(scaler, SCALER_PATH)
    
    print(f"\nModel and scaler saved at {MODEL_PATH} and {SCALER_PATH}")
    
    return model, scaler, X_test_scaled, y_test

def explain_features():
    """
    Provide explanation for the features used in the Parkinson's dataset
    """
    explanations = {
        'MDVP:Fo(Hz)': 'Average vocal fundamental frequency',
        'MDVP:Fhi(Hz)': 'Maximum vocal fundamental frequency',
        'MDVP:Flo(Hz)': 'Minimum vocal fundamental frequency',
        'MDVP:Jitter(%)': 'Several measures of variation in fundamental frequency',
        'MDVP:Jitter(Abs)': 'Several measures of variation in fundamental frequency',
        'MDVP:RAP': 'Several measures of variation in fundamental frequency',
        'MDVP:PPQ': 'Several measures of variation in fundamental frequency',
        'Jitter:DDP': 'Several measures of variation in fundamental frequency',
        'MDVP:Shimmer': 'Several measures of variation in amplitude',
        'MDVP:Shimmer(dB)': 'Several measures of variation in amplitude',
        'Shimmer:APQ3': 'Several measures of variation in amplitude',
        'Shimmer:APQ5': 'Several measures of variation in amplitude',
        'MDVP:APQ': 'Several measures of variation in amplitude',
        'Shimmer:DDA': 'Several measures of variation in amplitude',
        'NHR': 'Measures of ratio of noise to tonal components in the voice',
        'HNR': 'Measures of ratio of noise to tonal components in the voice',
        'RPDE': 'Nonlinear dynamical complexity measures',
        'DFA': 'Signal fractal scaling exponent',
        'spread1': 'Nonlinear measures of fundamental frequency variation',
        'spread2': 'Nonlinear measures of fundamental frequency variation',
        'D2': 'Nonlinear dynamical complexity measures',
        'PPE': 'Nonlinear measures of fundamental frequency variation'
    }
    
    print("\nFeature Explanations:")
    for feature, explanation in explanations.items():
        print(f"{feature}: {explanation}")
    
    return explanations

def main():
    print("==== Parkinson's Disease Prediction Model ====")
    X, y, feature_names = load_data()
    model, scaler, X_test, y_test = train_model(X, y, feature_names)
    feature_explanations = explain_features()
    
    print("\nModel Training Complete!")
    print("This model can now be used to predict Parkinson's disease based on voice measurements.")

if __name__ == "__main__":
    main()
