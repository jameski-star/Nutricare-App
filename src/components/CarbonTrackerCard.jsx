import React from 'react'
import styled from 'styled-components'

const CarbonCard = styled.div`
  padding: 1.5rem;
  border-radius: 0.75rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border-left: 4px solid ${props => props.isHigh ? '#e74c3c' : '#28a745'};
  background-color: ${props => props.isHigh ? '#fdf2f2' : '#f0f9f4'};
  
  h2 {
    font-size: 1.125rem;
    font-weight: 600;
    color: #4a5568;
    margin: 0 0 0.5rem 0;
  }
  
  .score {
    font-size: 1.875rem;
    font-weight: 700;
    margin: 0.5rem 0;
    color: ${props => props.isHigh ? '#c53030' : '#2f855a'};
  }
  
  .description {
    font-size: 0.875rem;
    color: #718096;
    margin: 0.25rem 0;
  }
  
  button {
    margin-top: 0.75rem;
    font-size: 0.875rem;
    font-weight: 500;
    color: #4299e1;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    
    &:hover {
      text-decoration: underline;
    }
  }
`

const CarbonTrackerCard = ({ carbonScore }) => {
  const isHigh = carbonScore > 2.0

  return (
    <CarbonCard isHigh={isHigh}>
      <h2>Daily Carbon Footprint</h2>
      <div className="score">
        {carbonScore.toFixed(2)} kg CO₂
      </div>
      <p className="description">
        {isHigh ? 'High Impact. Try a local, plant-based meal today!' : 'Great choice! Keep up the low-carbon diet.'}
      </p>
      <button>
        See Local Swaps →
      </button>
    </CarbonCard>
  )
}

export default CarbonTrackerCard