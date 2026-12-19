# JobShield AI – Fake Job Posting Detection System

## Overview
JobShield AI is an AI-powered fake job posting detection system that uses Natural Language Processing (NLP) and Machine Learning to identify potentially fraudulent job advertisements.

Users can enter job posting details and receive a prediction indicating whether the posting is likely legitimate or potentially fraudulent.

## Features
- Fake job posting classification
- Text preprocessing using NLP techniques
- TF-IDF feature extraction
- Comparison of three machine learning algorithms
- Fraudulent-class model score
- Interactive web interface
- Flask REST API integration

## Machine Learning Models
1. Logistic Regression
2. Multinomial Naive Bayes
3. Random Forest

The best model is selected based on fraudulent-class F1 score.

## Technology Stack
- Python
- Pandas and NumPy
- Scikit-learn
- TF-IDF
- Flask
- React
- Vite
- Tailwind CSS

## Dataset
Fake Job Postings Dataset (EMSCAD).

Download the dataset from Kaggle:
https://www.kaggle.com/datasets/shivamb/real-or-fake-fake-jobposting-prediction

Place the CSV file at:

`dataset/fake_job_postings.csv`

## Installation and Execution

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/JobShield-AI.git
cd JobShield-AI
```

### 2. Set up Python
```bash
python -m venv venv
```

Activate on Windows:
```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:
```bash
pip install pandas numpy matplotlib seaborn scikit-learn flask flask-cors joblib
```

### 3. Train the model
```bash
python train_model.py
```

### 4. Start the backend
```bash
python backend/app.py
```

### 5. Start the frontend

Open another terminal:
```bash
cd frontend
npm install
npm install tailwindcss @tailwindcss/vite lucide-react
npm run dev
```

Open http://localhost:5173/

## Model Evaluation
The initial dataset evaluation produced:

| Metric | Result |
|---|---:|
| Accuracy | 98.43% |
| Fraud-class Precision | 79.70% |
| Fraud-class Recall | 90.75% |
| Fraud-class F1 Score | 84.86% |

These metrics are based on the project's held-out test split and are not a guarantee of real-world performance.

## Disclaimer
JobShield AI provides machine learning predictions, not verified fraud determinations. Users should independently verify employers and job advertisements before applying.

## Author
Jogi Kavya

B.Tech – Computer Science and Engineering
