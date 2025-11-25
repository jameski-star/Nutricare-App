import React, { useState, useRef } from 'react'
import styled from 'styled-components'
import tf from '../utils/tensorflowMock'
import { FOOD_DATABASE } from '../utils/foodModelHelper'
import { MODEL_PATHS } from '../utils/modelConfig'
import { loadFoodModel, preprocessImage, predictFood, identifyFood } from '../utils/foodModelHelper'
import LoadingMessage from '../components/LoadingMessage'

const ScannerContainer = styled.div`
  padding: 2rem 0;
`

const ScannerHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  h1 {
    color: #2c3e50;
    margin-bottom: 1rem;
  }
  
  p {
    color: #6c757d;
    max-width: 600px;
    margin: 0 auto;
  }
`

const ScannerArea = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  text-align: center;
  margin-bottom: 2rem;
`

const UploadArea = styled.div`
  border: 2px dashed #ced4da;
  border-radius: 8px;
  padding: 3rem 2rem;
  margin-bottom: 2rem;
  cursor: pointer;
  transition: border-color 0.3s ease;
  
  &:hover {
    border-color: #28a745;
  }
  
  .upload-icon {
    font-size: 3rem;
    color: #6c757d;
    margin-bottom: 1rem;
  }
  
  h3 {
    color: #2c3e50;
    margin-bottom: 0.5rem;
  }
  
  p {
    color: #6c757d;
  }
`

const CameraButton = styled.button`
  background: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    background: #218838;
  }
`

const PreviewImage = styled.img`
  max-width: 100%;
  max-height: 300px;
  border-radius: 8px;
  margin: 1rem 0;
`

const ScanButton = styled.button`
  background: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.75rem 2rem;
  font-size: 1.1rem;
  cursor: pointer;
  margin: 1rem 0;
  
  &:hover {
    background: #218838;
  }
  
  &:disabled {
    background: #6c757d;
    cursor: not-allowed;
  }
`

const ResultsSection = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  margin-top: 2rem;
`

const FoodInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`

const FoodImage = styled.img`
  width: 150px;
  height: 150px;
  border-radius: 8px;
  object-fit: cover;
`

const FoodDetails = styled.div`
  flex: 1;
  
  h2 {
    color: #2c3e50;
    margin-bottom: 1rem;
  }
`

const NutritionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`

const NutritionItem = styled.div`
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1rem;
  text-align: center;
  
  .value {
    font-size: 1.5rem;
    font-weight: bold;
    color: #28a745;
  }
  
  .label {
    color: #6c757d;
    font-size: 0.9rem;
  }
`

const CarbonScore = styled.div`
  background: #e8f5e9;
  border-left: 4px solid #28a745;
  padding: 1rem;
  border-radius: 0 4px 4px 0;
  margin-top: 1rem;
  
  .score {
    font-size: 1.2rem;
    font-weight: bold;
    color: #28a745;
  }
`

const FoodScanner = () => {
  const [image, setImage] = useState(null)
  const [scanning, setScanning] = useState(false)
  const [scanResult, setScanResult] = useState(null)
  const fileInputRef = useRef(null)
  const imageRef = useRef(null)
  
  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setImage(event.target.result)
      }
      reader.readAsDataURL(file)
    }
  }
  
  const handleDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setImage(event.target.result)
      }
      reader.readAsDataURL(file)
    }
  }
  
  const handleDragOver = (e) => {
    e.preventDefault()
  }
  
  const triggerFileInput = () => {
    fileInputRef.current.click()
  }
  
  const simulateScan = async () => {
    if (!image) return
    
    setScanning(true)
    
    try {
      // Load the BinhQuocNguyen food recognition model
      const model = await loadFoodModel(MODEL_PATHS.BINHQUOCNGUYEN)
      
      // Preprocess the image for the specific model
      const tensor = preprocessImage(imageRef.current)
        
      // Make prediction with the model
      const predictionData = await predictFood(model, tensor)
      
      // Identify the food item
      const identifiedFood = identifyFood(predictionData, FOOD_DATABASE)
      
      // Set the scan result with actual food data
      setScanResult({
        name: identifiedFood.name,
        image: image,
        calories: identifiedFood.calories,
        protein: identifiedFood.protein,
        carbs: identifiedFood.carbs,
        fat: identifiedFood.fat,
        carbonScore: identifiedFood.carbonScore,
        confidence: identifiedFood.confidence
      })
      
      setScanning(false)
    } catch (error) {
      console.error('Error during scanning:', error);
      setScanning(false);
      // Show a more user-friendly error message
      alert(`Unable to analyze the image: ${error.message}. Please make sure it's a clear photo of food and try again.`);
    }
  }
  
  return (
    <ScannerContainer>
      <div className="container">
        <ScannerHeader>
          <h1>AI Food Scanner</h1>
          <p>Upload a photo of your meal or use your camera to instantly get nutritional information and environmental impact data</p>
        </ScannerHeader>
        
        <ScannerArea>
          {!image ? (
            <>
              <UploadArea 
                onDrop={handleDrop} 
                onDragOver={handleDragOver}
                onClick={triggerFileInput}
              >
                <div className="upload-icon">📷</div>
                <h3>Upload a Photo</h3>
                <p>Drag and drop an image here or click to browse</p>
                <p>Supported formats: JPG, PNG</p>
              </UploadArea>
              
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                style={{ display: 'none' }}
              />
              
              <CameraButton onClick={() => alert('Camera functionality would be implemented here')}>
                📷 Use Camera
              </CameraButton>
            </>
          ) : (
            <>
              <PreviewImage 
                src={image} 
                alt="Uploaded food" 
                ref={imageRef}
              />
              <button className="btn btn-outline" onClick={() => setImage(null)}>
                Choose Another Image
              </button>
              <ScanButton 
                onClick={simulateScan} 
                disabled={scanning}
              >
                {scanning ? 'Analyzing...' : 'Analyze Food'}
              </ScanButton>
              
              {scanning && (
                <div style={{ marginTop: '1rem' }}>
                  <LoadingMessage message="Analyzing your food image..." />
                </div>
              )}
            </>
          )}
        </ScannerArea>
        
        {scanResult && (
          <ResultsSection>
            <h2>Analysis Results</h2>
            <FoodInfo>
              <FoodImage src={scanResult.image} alt={scanResult.name} />
              <FoodDetails>
                <h2>{scanResult.name}</h2>
                <p>This meal has been analyzed for its nutritional content and environmental impact.</p>
                {scanResult.confidence && (
                  <div style={{ backgroundColor: '#e8f5e9', padding: '0.5rem', borderRadius: '4px', marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                    <span style={{ marginRight: '0.5rem' }}>🔍</span>
                    <span><strong>Confidence:</strong> {scanResult.confidence}% match</span>
                  </div>
                )}
                <p style={{ fontStyle: 'italic', color: '#6c757d', marginBottom: '1rem' }}>
                  Using AI-powered food recognition technology
                </p>
                
                <NutritionGrid>
                  <NutritionItem>
                    <div className="value">{scanResult.calories}</div>
                    <div className="label">Calories</div>
                  </NutritionItem>
                  <NutritionItem>
                    <div className="value">{scanResult.protein}g</div>
                    <div className="label">Protein</div>
                  </NutritionItem>
                  <NutritionItem>
                    <div className="value">{scanResult.carbs}g</div>
                    <div className="label">Carbs</div>
                  </NutritionItem>
                  <NutritionItem>
                    <div className="value">{scanResult.fat}g</div>
                    <div className="label">Fat</div>
                  </NutritionItem>
                </NutritionGrid>
                
                <CarbonScore>
                  <div>Estimated Carbon Footprint</div>
                  <div className="score">{scanResult.carbonScore} kg CO₂</div>
                  <div>This meal has a moderate environmental impact. Consider plant-based alternatives for lower emissions.</div>
                </CarbonScore>
              </FoodDetails>
            </FoodInfo>
            
            <button className="btn" style={{ marginTop: '1rem' }}>
              Add to Nutrition Tracker
            </button>
          </ResultsSection>
        )}
      </div>
    </ScannerContainer>
  )
}

export default FoodScanner