from io import BytesIO
import numpy as np
from PIL import Image
#from tensorflow.keras.applications import imagenet_utils
from keras.models import load_model
from keras.preprocessing import image
import keras.utils
import os
from io import BytesIO
import urllib

def load_model():
    """
    Load the trained and saved model.
    """
    # Load the saved model

    # 1.link to the pet faces emotions classification trained base model. ~ 0.42 accuracy
    #weights_url = "https://drive.google.com/file/d/1rDiUpuQkBiGh9-o0rqg4Tpr9U0Fg-ati/view?usp=drive_link"
    #weights_file = "faces_base.h5"

    # 2.link to the pet faces emotions classification trained model with transfer learning on top of inception v3 model.
    #weights_url = "https://drive.google.com/file/d/1z35VeMp0IeT5qWsKwhe-fVM0R_dasXer/view?usp=drive_link"
    #weights_file = "faces_transfer_inception_v3.h5"

    # 3.link to the pet faces emotions classification trained model with transfer learning on top of inception v3 model.
    #weights_url = "https://drive.google.com/file/d/13Xx5rm_jMSfcbt4I-g4vQA63ermZjRzo/view?usp=drive_link"
    #weights_file = "balanced_dataset_efficientNEtB5.h5"


    model = keras.models.load_model("balanced_dataset_efficientNEtB5.h5")
    print("Model loaded.")

    return model

model = load_model()

def read_imagefile(file) -> Image.Image:
    """
    Convert the uploaded file to a PIL Image.
    """
    # image upload
    try:
        img = Image.open(file.file)
        if img.mode in ("RGBA", "p"):
            img = img.convert("RGB")
        buffer = BytesIO()
        img.save(buffer, 'JPEG')

    except Exception:
        return {"message": "There was an error uploading the file"}
    finally:
        file.file.close()
        buffer.close()
        img.close
  #  print("Image converted to PIL Image")

    return img

def predict(image: Image.Image):
    """
    Predict the class of the image using the loaded model.
    """
    image = image.resize((224,224))
    x = keras.utils.img_to_array(image)
    x = np.expand_dims(x, axis=0)

    images = np.vstack([x])
    classes = model.predict(images, batch_size=10)
    
    #dict_keys(['Angry', 'Other', 'Sad', 'happy'])
    prediction_prob = classes[0]

    #convert array to string
    prediction_prob_str = np.array2string(prediction_prob, precision=2, separator=',',
                      suppress_small=True)

    emotion_label = np.argmax(classes[0])

    # Map the predicted label to emotion class
    emotion_classes = {0: 'angry',  1: 'other', 2: 'sad', 3: 'happy'}
    predicted_emotion = emotion_classes[emotion_label]

    print(predicted_emotion, prediction_prob_str)
    return predicted_emotion, prediction_prob_str