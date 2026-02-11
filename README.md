# Placement Predictor App 🎓

A modern web application that predicts placement chances based on CGPA and IQ using a Machine Learning model.

## Features
- **Placement Prediction**: Predicts if a student will get placed.
- **Visual Feedback**:
    - **Success**: Confetti animation 🎉 + Cheerful music.
    - **Failure**: Sad shake animation 😢 + Motivational music.
- **Audio Controls**: Mute button included.
- **Modern UI**: Glassmorphism design with responsive layout.

## Setup Instructions

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd Placement-Predictor
    ```

2.  **Create a virtual environment**:
    ```bash
    python3 -m venv venv
    source venv/bin/activate
    ```

3.  **Install dependencies**:
    ```bash
    pip install -r requirements.txt
    ```

4.  **Run the application**:
    ```bash
    python app.py
    ```

5.  **Open in browser**:
    Go to `http://localhost:8080`

## Technologies Used
- Python (Flask)
- Scikit-learn
- HTML/CSS/JavaScript
- Canvas Confetti
