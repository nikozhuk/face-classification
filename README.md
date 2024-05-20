# Face Classification Challenge

## Description

This challenge is designed for new recruits to demonstrate their skills in building a complete image classification system. The system will consist of a frontend built with ReactJS, which allows users to upload images. These images will then be sent to a FastAPI backend, where they will be classified using a pre-trained model. The classification results, along with the accuracy, will be returned to the frontend and displayed alongside the uploaded image.

<img width="993" alt="Screenshot 2024-05-09 at 20 37 04" src="https://github.com/pragmaticindustries/face-classification-challenges/assets/81425945/7a1dc597-1181-48ff-afe7-663b24e48aac">

## Objectives

- Build a ReactJS frontend that allows users to upload images for classification.
- Develop a FastAPI backend that receives images, classifies them using a pre-trained model, and returns the classification results and accuracy.
- Display the classification results and accuracy on the frontend.

## Getting Started

### Prerequisites

- Node.js and npm
- Python 3.7 or higher
- FastAPI
- Uvicorn
- TensorFlow or PyTorch (depending on the pre-trained model)

### Installation

#### Frontend Setup

1. Clone the repository and navigate to the frontend directory:

    ```bash
    git clone https://github.com/REPO_URL.git
    cd face-classification-challenges/frontend
    ```

2. Install the necessary npm packages:

    ```bash
    npm install
    ```
3. Start the React development server:

    ```bash
    npm start
    ```
    The frontend should now be running on http://localhost:3000.

#### Classification API Setup
1. Navigate to the backend directory:

    ```bash
    cd ../classification_api
    ```
2. Create a virtual environment and activate it:

    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows use `venv\Scripts\activate`
    ```
3. Install the required Python packages:

    ```bash
    pip install fastapi uvicorn tensorflow
    ```
4. Start the FastAPI server:

    ```bash
    uvicorn main:app --reload
    ```
    The Classification API should now be running on http://localhost:8000/docs.

#### Usage
1. Open the frontend application in your browser at http://localhost:3000.

2. Use the image upload input to select an image for classification.

3. Submit the image, and wait for the classification results and accuracy to be displayed.

### Challenge Task
Your task is to train a model, and integrate the frontend and backend api components to ensure seamless communication between them. Specifically, you need to:
- Train and evaluate a classifier using data located in classification_api/dataset.
- Save the trained model in either H5 or Keras format.
- Modify the frontend to send the uploaded image to the FastAPI backend.
- Implement an endpoint in the FastAPI backend that accepts image uploads, classifies the image using a pre-trained model, and returns the classification results and accuracy.
- Display the results and accuracy on the frontend alongside the uploaded image.
### Evaluation Criteria
- Functionality: The system correctly classifies images and displays the results.
- Code Quality: The code is well-organized, commented, and follows best practices.
- Creativity: Any additional features or improvements that enhance the user experience.

Good luck with the challenge ⍢! 😇
