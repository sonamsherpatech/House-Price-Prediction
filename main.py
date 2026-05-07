from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import pandas as pd
import numpy as np
from typing import List

from fastapi.middleware.cors import CORSMiddleware

from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os

app = FastAPI(title="Nepal House Price Predictor")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 1. Load the trained model and the exact feature order
model = joblib.load("models/nepal_house_model.joblib")
model_features = joblib.load("models/model_features.joblib")

# 2. Serve Static Files (The React Build)
# We check if the dist folder exists first
frontend_path = "frontend/dist"
if os.path.exists(frontend_path):
    app.mount("/assets", StaticFiles(directory=f"{frontend_path}/assets"), name="assets")

    @app.get("/")
    def serve_frontend():
        return FileResponse(f"{frontend_path}/index.html")

# 2. Define the Request Body
class HouseRequest(BaseModel):
    land_sqft: float
    bedroom: int
    bathroom: int
    floor: float
    road_width: float
    selected_amenities: List[str]


def format_nepali_price(amount):
    if amount >= 10_000_000:
        return f"{amount / 10_000_000:.2f} Crore"
    elif amount >= 100_000:
        return f"{amount / 100_000:.2f} Lakh"
    else:
        return f"{amount:,.2f}"


@app.post("/predict")
def predict_price(house: HouseRequest):
    # 3. Create a dictionary with all 77 features initialized to 0
    # This ensures we match the training data structure exactly
    input_data = {feature: 0 for feature in model_features}

    # 4. Fill in the numeric values
    input_data["land_sqft"] = house.land_sqft
    input_data["BEDROOM"] = house.bedroom
    input_data["BATHROOM"] = house.bathroom
    input_data["FLOOR"] = house.floor
    input_data["road_width"] = house.road_width

    # 5. Flip the switches for selected amenities
    # If user sends "Parking", and "Parking" was a feature during training, set to 1
    for amenity in house.selected_amenities:
        if amenity in input_data:
            input_data[amenity] = 1

    # 6. Convert to DataFrame (ensuring column order matches model_features)
    input_df = pd.DataFrame([input_data])[model_features]

    # 7. Make Prediction
    prediction = model.predict(input_df)[0]

    # Format the result nicely
    return {
        "predicted_price_raw": round(prediction, 2),
        "formatted_price": format_nepali_price(prediction),
        "status": "success",
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
