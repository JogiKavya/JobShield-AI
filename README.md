# JobShield AI – Fake Job Posting Detection System

## Overview

JobShield AI is an AI-powered fake job posting detection system that uses Natural Language Processing (NLP) and Machine Learning to identify potentially fraudulent job advertisements.

Users can enter job posting details through an interactive web interface and receive a prediction indicating whether the posting is likely legitimate or potentially fraudulent.

The system uses text preprocessing and TF-IDF feature extraction to convert job descriptions into numerical features and applies machine learning algorithms to classify job postings.

## Live Demo

- **Frontend:** https://jobshield-ai-frontend-c30b.onrender.com
- **Backend API:** https://jobshield-ai-2ci6.onrender.com
- **Backend Health Check:** https://jobshield-ai-2ci6.onrender.com/api/health

*Note: The backend is hosted on Render's free tier and may take some time to respond after a period of inactivity.*

## Features

- Fake job posting classification
- NLP-based text preprocessing
- TF-IDF feature extraction
- Comparison of three machine learning algorithms
- Automatic selection of the best-performing model
- Fraudulent-class prediction score
- Interactive and responsive web interface
- Flask REST API integration
- Separate frontend and backend deployment

## Machine Learning Models

Three machine learning algorithms were trained and evaluated:

1. Logistic Regression
2. Multinomial Naive Bayes
3. Random Forest Classifier

The best model is selected based on the **fraudulent-class F1 score**, balancing precision and recall.

The selected model is a Scikit-learn Pipeline containing TF-IDF feature extraction and Logistic Regression.

## Technology Stack

### Frontend
- React
- Vite
- Tailwind CSS
- JavaScript

### Backend
- Python
- Flask
- Flask-CORS
- REST API

### Machine Learning and Data Processing
- Scikit-learn
- Pandas
- NumPy
- TF-IDF
- Joblib

### Tools and Deployment
- Visual Studio Code
- Git and GitHub
- Render

## Dataset

This project uses the **Fake Job Postings Dataset (EMSCAD)**.

Dataset source:

https://www.kaggle.com/datasets/shivamb/real-or-fake-fake-jobposting-prediction

The dataset contains approximately 17,880 job posting records with information such as job title, company profile, description, requirements, and fraudulent-job labels.

### Dataset Setup

1. Download the dataset from Kaggle.
2. Extract the downloaded ZIP file.
3. Create a folder named `dataset` in the project root.
4. Place the CSV file inside the folder and rename it to:

`fake_job_postings.csv`

Expected location:

`dataset/fake_job_postings.csv`

## Project Structure

```text
JobShield-AI/
│
├── backend/
│   └── app.py
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── dataset/
│   └── fake_job_postings.csv
│
├── models/
│   └── best_model.pkl
│
├── train_model.py
├── explore_data.py
├── requirements.txt
├── .gitignore
└── README.md
```

## Installation and Execution

### 1. Clone the Repository

```bash
git clone https://github.com/JogiKavya/JobShield-AI.git
cd JobShield-AI
```

### 2. Set Up the Python Environment

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required Python packages:

```bash
pip install -r requirements.txt
```

### 3. Prepare the Dataset

Download and extract the dataset from Kaggle.

Place the CSV file at:

```text
dataset/fake_job_postings.csv
```

### 4. Train the Machine Learning Model

Run:

```bash
python train_model.py
```

This trains and evaluates the machine learning models and saves the selected model as:

```text
models/best_model.pkl
```

### 5. Start the Backend

From the project root, run:

```bash
python backend/app.py
```

The Flask backend runs locally at:

```text
http://127.0.0.1:5000
```

### 6. Start the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173/
```

## Model Evaluation

The models were evaluated using a held-out test split. The selected Logistic Regression model achieved the following results:

| Metric | Result |
|---|---:|
| Accuracy | 98.43% |
| Fraud-class Precision | 79.70% |
| Fraud-class Recall | 90.75% |
| Fraud-class F1 Score | 84.86% |

These results represent performance on the project's held-out test split. They do not guarantee the same performance on new or real-world job postings.

## How It Works

1. The user enters job posting details.
2. The backend receives the submitted information through a REST API.
3. The text is processed and transformed using the trained TF-IDF pipeline.
4. The selected Logistic Regression model generates a classification.
5. The application displays the prediction and model score to the user.

## Disclaimer

JobShield AI provides machine learning-based predictions and does not verify or confirm whether a job posting is fraudulent.

A legitimate-looking posting may still be fraudulent, and a suspicious-looking posting may be legitimate. Users should independently verify employers, company websites, contact details, and job advertisements before sharing personal information or applying.

## Author

**Jogi Kavya**

B.Tech – Computer Science and Engineering  
Vignan's Institute of Information Technology (VIIT)  
Graduating Batch: 2027

**GitHub:** https://github.com/JogiKavya
