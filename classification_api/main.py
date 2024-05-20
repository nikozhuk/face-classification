from utils import load_model, predict, read_imagefile
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from io import BytesIO
import tensorflow as tf
import os
from PIL import Image

app = FastAPI()

# Allow CORS for all origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def say_hello():
    return {"message": "Hello! Welcome to the classification API."}

@app.post("/predict/image")
async def predict_api(file: UploadFile = File(...)):
    """
    Accept an image upload and predict its class.
    """

    image = read_imagefile(file)
    predicted_emotion, prediction_prob_str = predict(image)
       
    return {"message": f"Successfully uploaded  {file.filename}", 
            "predicted_emotions": {predicted_emotion}, 
            "prediction_probability" :{prediction_prob_str}}
    #return response

"""
if you want to use the python main.py to start the api, remove the next comments
"""
"""
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
"""
