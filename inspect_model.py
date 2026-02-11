
import pickle
import numpy as np
from sklearn.linear_model import LogisticRegression

try:
    with open('model.pkl', 'rb') as f:
        obj = pickle.load(f)
        print(f"Type: {type(obj)}")
        if hasattr(obj, 'steps'):
            print("It is a Pipeline.")
            for name, step in obj.steps:
                print(f"Step: {name}, Type: {type(step)}")
        else:
            print("It is NOT a Pipeline.")
            if isinstance(obj, LogisticRegression):
                 print(f"Coefficients: {obj.coef_}")
                 print(f"Intercept: {obj.intercept_}")
except Exception as e:
    print(f"Error loading model: {e}")
