import pandas as pd
import numpy as np
import re
import ast
import joblib
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor


def clean_price(price_str):
    if pd.isna(price_str) or price_str == "":
        return 0
    price_str = str(price_str).lower().replace("rs.", "").replace(",", "").strip()
    match = re.search(r"(\d+\.?\d*)", price_str)
    if not match:
        return 0
    val = float(match.group(1))
    if "cr" in price_str or "crore" in price_str:
        return val * 10_000_000
    elif "lakh" in price_str:
        return val * 100_000
    return val


def clean_land(area_str):
    if pd.isna(area_str) or area_str == "":
        return 0
    # Extracts the first number it finds in '4.0 aana'
    match = re.search(r"(\d+\.?\d*)", str(area_str))
    if match:
        return float(match.group(1)) * 342.25
    return 0


def process_amenities(df):
    # 1. Convert String "['A', 'B']" to actual Python List ['A', 'B']
    def safe_eval(x):
        try:
            if isinstance(x, str) and x.startswith("["):
                return ast.literal_eval(x)
            return []
        except:
            return []

    df["AMENITIES_LIST"] = df["AMENITIES"].apply(safe_eval)

    # 2. Join the items in each list with a pipe | so get_dummies can split them
    # We use .apply instead of .agg to avoid the TypeError
    amenities_series = df["AMENITIES_LIST"].apply(
        lambda x: "|".join(x) if isinstance(x, list) else ""
    )

    # 3. Create the dummy columns
    amenities_encoded = amenities_series.str.get_dummies(sep="|")

    return pd.concat([df, amenities_encoded], axis=1)


# --- EXECUTION ---

# Load your actual CSV
df = pd.read_csv("data/Nepali_house_dataset.csv")

# 1. Cleaning
df["price_numeric"] = df["PRICE"].apply(clean_price)
df["land_sqft"] = df["LAND AREA"].apply(clean_land)
df["road_width"] = df["ROAD ACCESS"].str.extract(r"(\d+)").fillna(0).astype(float)

# 2. Amenities Encoding (This will create a column for EVERY unique amenity)
df = process_amenities(df)

# 3. Handle specific numeric columns (BATHROOM, BEDROOM, etc.)
# Convert to numeric and fill NaN with 0 or the median
cols_to_fix = ["BEDROOM", "BATHROOM", "FLOOR"]
for col in cols_to_fix:
    df[col] = pd.to_numeric(df[col], errors="coerce").fillna(0)

# 4. Prepare X and y
# We drop all original text columns and the target
original_cols = [
    "TITLE",
    "LOCATION",
    "PRICE",
    "LAND AREA",
    "BUILDUP AREA",
    "ROAD ACCESS",
    "FACING",
    "BUILT YEAR",
    "PARKING",
    "AMENITIES",
    "AMENITIES_LIST",
    "price_numeric",
]

X = df.drop(columns=original_cols)
y = df["price_numeric"]

# 5. Training
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# 6. Save Model and Columns
joblib.dump(model, "models/nepal_house_model.joblib")
joblib.dump(X.columns.tolist(), "models/model_features.joblib")

print(f"Training Complete!")
print(f"Number of features being used: {len(X.columns)}")
print(f"Sample Features: {X.columns[:5].tolist()}")
