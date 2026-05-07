import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score
from sklearn.ensemble import RandomForestRegressor

# 1. Create our Dataset
data = {
    "sq_ft": [1500, 2500, 1800, 1200, 3000, 2200, 1600, 2800],
    "distance_city_miles": [5, 15, 2, 20, 25, 10, 8, 12],
    "has_pool": [0, 1, 0, 0, 1, 1, 0, 1],  # Binary Encoding (0 or 1)
    "neighborhood": [
        "Downtown",
        "Suburb",
        "Downtown",
        "Rural",
        "Suburb",
        "Suburb",
        "Downtown",
        "Suburb",
    ],
    "price": [350000, 450000, 400000, 200000, 500000, 420000, 360000, 480000],
}

df = pd.DataFrame(data)

# 2. Handle the "Neighborhood" category (One-Hot Encoding)
# This turns the 1 neighborhood column into 3 (is_Downtown, is_Rural, is_Suburb)
df = pd.get_dummies(df, columns=["neighborhood"])

# 3. Separate features (X) and Target (y)
X = df.drop("price", axis=1)
y = df["price"]

# 4. Split the data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# 5. Initialize and Train the model
# model = LinearRegression()
model = RandomForestRegressor(n_estimators=100) # 100 trees in the forest
model.fit(X_train, y_train)

# Match each feature name with its calculated weights
# coffecients = pd.DataFrame(model.coef_, X.columns, columns=["Weight"])
# print(coffecients)

#Save the model into a file
joblib.dump(model, "models/house_model.joblib")
joblib.dump(X.columns.tolist(), "models/model_features.joblib")

# 6. Make predictions on the "Test" data
y_pred = model.predict(X_test)

# 7. Evaluate the performance
mse = mean_squared_error(y_test, y_pred)
rmse = np.sqrt(mse)  # Square root of MSE gives us error in actual "Dollar" units
r2 = r2_score(y_test, y_pred)

print(f"Model R-squared: {r2:.2f}")
print(f"Average Error: {rmse:.2f}")
