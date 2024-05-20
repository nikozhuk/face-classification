import React, { useState } from 'react';
import axios from 'axios';

function ImageUploader() {
    const [image, setImage] = useState(null);
    const [predictedEmotions, setPredictedEmotions] = useState('');
    const [predictionProbabilities, setpredictionProbabilities] = useState('');

    const emotionToEmoji = {
        sad: '😢',
        happy: '😊',
        angry: '😠',
        other: '😐'
    };

    const emotions = ['angry', 'other', 'sad', 'happy'];

    const onImageChange = event => {
        setImage(event.target.files[0]);
    };

    const onSubmit = async () => {
        const formData = new FormData();
        formData.append("file", image);

        try {
            const response = await axios.post('http://localhost:8000/predict/image', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            // use the response to show the results
            if  (response.status == 200) {
                console.log('API Response:', response.data);
                setPredictedEmotions(response.data.predicted_emotions[0]);
                setpredictionProbabilities(response.data.prediction_probability[0]);
                //console.log(response.data.predicted_emotions)
                //console.log(response.data.prediction_probability)
                
            } else{
                console.error("Failed to upload file.")
            }
            
        } catch (error) {
            console.error('Error uploading image:', error);
        }
    };

    const getEmoji = (emotions) => {
        return emotionToEmoji[emotions]|| '😐'; // Default to 'other' emoji if emotion is not recognized
    };

    const parseProbabilities = (probabilityString) => {
        // Ensure the input is a string before processing
        if (typeof probabilityString !== 'string') {
            return [];
        }

         // Log the string for debugging
         console.log('Probability String:', probabilityString);

        return probabilityString
            .replace(/[\[\]\s]/g, '') // Remove brackets and spaces
            .split(',') // Split into array
            .map(Number); // Convert to numbers 
    };

    const renderProbabilities = () => {
        if (!predictionProbabilities) return null;

        const probabilities = parseProbabilities(predictionProbabilities);

        return emotions.map((emotion, index) => (
            <div key={emotion}>
                {emotion}: {(probabilities[index] * 100).toFixed(2)}%
            </div>
        ));
    };

    return (
        <div className="container mt-5">
            <div className="row border-bottom" style={{minHeight:'30vh'}}>
                <div className="col-md-6" style={{ display: 'flex', flexDirection: 'column' }}>
                    <input type="file" className="form-control" onChange={onImageChange} accept="image/*" />
                    <button className="btn btn-primary mt-2" style={{ alignSelf: 'flex-end' }} onClick={onSubmit}>Upload and Predict Image</button>
                </div>
                <div className="col-md-6">
                    {image && <img src={URL.createObjectURL(image)} alt="Preview" className="img-thumbnail" />}
                </div>
            </div>
            <div className="row" mt-3>
                <div className="col-12">
                <textarea className="form-control" rows="5" readOnly value={predictedEmotions}>
               </textarea>
               {predictedEmotions && (
                        <div style={{ fontSize: '2rem', marginTop: '1rem' }}>
                            {getEmoji(predictedEmotions)}
                        </div>
                    )}
                     <div className="mt-3">
                        {renderProbabilities()}
                    </div>
               </div>
            </div>
        </div>
    );
}

export default ImageUploader;