import React, { useState } from 'react';
import axios from 'axios';

function ImageUploader() {
    const [image, setImage] = useState(null);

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
        } catch (error) {
            console.error('Error uploading image:', error);
        }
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
            <div className="row">
                { //TODO: Handle the results here:
                }
            </div>
        </div>
    );
}

export default ImageUploader;