
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os
import re

app = Flask(__name__)
CORS(app)

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "..",
    "models",
    "best_model.pkl"
)

model = joblib.load(MODEL_PATH)


def clean_text(text):
    text = str(text).lower()
    text = re.sub(r"http\S+|www\S+", " ", text)
    text = re.sub(r"[^a-z0-9\s]", " ", text)
    text = re.sub(r"\s+", " ", text)
    return text.strip()


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "JobShield AI API is running",
        "status": "success"
    })


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "healthy",
        "model_loaded": True
    })


@app.route("/api/predict", methods=["POST"])
def predict():

    data = request.get_json(silent=True) or {}

    title = str(data.get("title", "") or "")
    company = str(data.get("company", "") or "")
    description = str(data.get("description", "") or "")
    requirements = str(data.get("requirements", "") or "")
    benefits = str(data.get("benefits", "") or "")

    if not title.strip() and not description.strip():
        return jsonify({
            "error": "Please enter a job title or description"
        }), 400

    combined_text = " ".join([
        title,
        company,
        description,
        requirements,
        benefits
    ])

    combined_text = clean_text(combined_text)

    prediction = int(model.predict([combined_text])[0])

    probabilities = model.predict_proba([combined_text])[0]

    classes = list(model.classes_)
    fraud_index = classes.index(1)

    fraud_probability = float(probabilities[fraud_index])

    return jsonify({
        "prediction": prediction,
        "result": (
            "Potentially Fraudulent"
            if prediction == 1
            else "Likely Legitimate"
        ),
        "fraud_probability": round(
            fraud_probability * 100, 2
        ),
        "warning": (
            "This is an ML prediction, not a verified fraud determination."
        )
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)
