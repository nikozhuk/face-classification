from io import BytesIO
import numpy as np
from PIL import Image
from tensorflow.keras.applications import imagenet_utils

def load_model():
    """
    TODO: Load the trained model that you trained.
    """
    model = False
    print("Model loaded.")
    return model

model = load_model()

def read_imagefile(file) -> Image.Image:
    """
    Convert the uploaded file to a PIL Image.
    """
    #return image

def predict(image: Image.Image):
    """
    Predict the class of the image using the loaded model.
    """
    #return preds