# TYPHOON TRACER: DATA-DRIVEN TRACK FORECASTING FOR WESTERN PACIFIC BASIN TYPHOONS USING SUPERVISED MACHINE LEARNING REGRESSION MODELS

A full-stack web application that forecasts typhoon tracks in the Western Pacific Basin from historical storm data, comparing four supervised machine learning regression models.

---

## 🚀 Overview

Typhoon Tracer lets users enter storm observations (i.e., latitude, longitude, and time gap) and returns a predicted track from the selected model. It pairs a **React frontend** with a **Python (FastAPI) backend**, so predictions are fast, interactive, and easy to extend.

- **Data source:** International Best Track Archive for Climate Stewardship (IBTrACS), filtered to Western Pacific Basin storms.
- **Models compared:** K-Nearest Neighbors (KNN), Nearest Centroid, Random Forest, and XGBoost.
- **Goal:** Evaluate how well simple and ensemble supervised learning methods forecast typhoon movement from past best-track records.

## 🤖 Machine Learning Models

| Model | Type | Role in the Project |
|---|---|---|
| **K-Nearest Neighbors (KNN)** | Instance-based | Predicts the next position from the most similar historical track points |
| **Nearest Centroid** | Prototype-based | Matches inputs to the closest class or cluster centroid, serving as a lightweight baseline |
| **Random Forest** | Ensemble (bagging) | Averages many decision trees to capture non-linear patterns and reduce overfitting |
| **XGBoost** | Ensemble (boosting) | Builds trees sequentially, each correcting the errors of the last, for high accuracy |

## ✨ Features

- Input storm parameters and get an instant track prediction
- Choose between the four models and compare their outputs
- Visualize the predicted track on a map
- Predict tracks for past typhoons (e.g., Sinlaku) to check results against the best-track record

## 🛠️ Tech Stack

**Frontend**
- React
- JavaScript
- CSS / Tailwind CSS

**Backend**
- Python
- FastAPI
- NumPy
- Scikit-learn
- XGBoost

**Data**
- IBTrACS (International Best Track Archive for Climate Stewardship)

## 📸 Preview

### Prediction for Typhoon Sinlaku
<img src="./screenshots/track2.png" width="600"/>

### Prediction from Custom Input
<img src="./screenshots/track1.png" width="600"/>
