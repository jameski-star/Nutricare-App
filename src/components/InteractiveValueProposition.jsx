import React, { useState } from 'react'
import styled, { keyframes } from 'styled-components'
import { Link } from 'react-router-dom'

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`

const pulse = keyframes`
  0% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(40, 167, 69, 0.4);
  }
  70% {
    transform: scale(1.02);
    box-shadow: 0 0 0 10px rgba(40, 167, 69, 0);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(40, 167, 69, 0);
  }
`

const ValueSection = styled.section`
  padding: 5rem 0;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
`

const SectionTitle = styled.h2`
  text-align: center;
  margin-bottom: 3rem;
  color: #2c3e50;
  font-size: 2.5rem;
`

const ValueGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2.5rem;
`

const ValueCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  padding: 2rem;
  text-align: center;
  transition: all 0.3s ease;
  animation: ${slideIn} 0.6s ease-out both;
  animation-delay: ${props => props.delay || 0}s;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
  }
  
  .icon {
    font-size: 3rem;
    color: #28a745;
    margin-bottom: 1.5rem;
  }
  
  h3 {
    margin-bottom: 1rem;
    color: #2c3e50;
    font-size: 1.5rem;
  }
  
  p {
    color: #6c757d;
    line-height: 1.6;
  }
  
  .highlight {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 5px;
    background: linear-gradient(90deg, #28a745, #20c997);
  }
`

const InteractiveDemo = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  padding: 3rem;
  margin: 4rem 0;
  text-align: center;
  
  h3 {
    font-size: 2rem;
    margin-bottom: 2rem;
    color: #2c3e50;
  }
`

const DemoContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
  margin: 2rem 0;
`

const DemoItem = styled.div`
  background: ${props => props.active ? 'linear-gradient(135deg, #28a745, #20c997)' : '#f8f9fa'};
  color: ${props => props.active ? 'white' : '#6c757d'};
  padding: 1.5rem;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 150px;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
  
  h4 {
    margin: 0;
    font-size: 1.2rem;
  }
`

const CTAButton = styled(Link)`
  display: inline-block;
  background: linear-gradient(135deg, #28a745, #20c997);
  color: white;
  font-weight: bold;
  font-size: 1.2rem;
  padding: 1rem 2.5rem;
  border-radius: 50px;
  text-decoration: none;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  animation: ${pulse} 2s infinite;
  margin-top: 2rem;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
    animation: none;
  }
`

const StatsBar = styled.div`
  display: flex;
  justify-content: space-around;
  margin: 2rem 0;
  flex-wrap: wrap;
  gap: 1rem;
`

const StatItem = styled.div`
  text-align: center;
  
  .number {
    font-size: 2rem;
    font-weight: bold;
    color: #28a745;
  }
  
  .label {
    color: #6c757d;
    font-size: 0.9rem;
  }
`

export default function InteractiveValueProposition() {
  const [activeDemo, setActiveDemo] = useState(0)
  
  const valueProps = [
    {
      icon: '📱',
      title: 'AI Food Scanner',
      description: 'Upload a photo of your meal to instantly get nutritional information and carbon footprint data.'
    },
    {
      icon: '🥗',
      title: 'Personalized Diet Planner',
      description: 'Get customized meal plans based on your health goals, dietary restrictions, and local availability.'
    },
    {
      icon: '🗺️',
      title: 'Community Food Sharing Map',
      description: 'Find or share surplus food in your community to reduce waste and support those in need.'
    },
    {
      icon: '🌾',
      title: 'Climate-Smart Farming Support',
      description: 'Access real-time weather alerts, market prices, and drought-resistant farming tips.'
    }
  ]
  
  const demoItems = [
    {
      title: 'Scan Your Meal',
      description: 'Take a photo of your food and get instant nutritional analysis'
    },
    {
      title: 'Track Impact',
      description: 'See the environmental impact of your food choices'
    },
    {
      title: 'Get Recommendations',
      description: 'Receive personalized suggestions for healthier alternatives'
    }
  ]
  
  return (
    <ValueSection>
      <div className="container">
        <SectionTitle>Experience the Power of NutriCare</SectionTitle>
        
        <ValueGrid>
          {valueProps.map((prop, index) => (
            <ValueCard key={index} delay={index * 0.1}>
              <div className="highlight"></div>
              <div className="icon">{prop.icon}</div>
              <h3>{prop.title}</h3>
              <p>{prop.description}</p>
            </ValueCard>
          ))}
        </ValueGrid>
        
        <InteractiveDemo>
          <h3>See How It Works</h3>
          
          <DemoContainer>
            {demoItems.map((item, index) => (
              <DemoItem 
                key={index} 
                active={activeDemo === index}
                onClick={() => setActiveDemo(index)}
              >
                <h4>{item.title}</h4>
              </DemoItem>
            ))}
          </DemoContainer>
          
          <p>{demoItems[activeDemo].description}</p>
          
          <StatsBar>
            <StatItem>
              <div className="number">95%</div>
              <div className="label">Accuracy</div>
            </StatItem>
            <StatItem>
              <div className="number">2s</div>
              <div className="label">Scan Time</div>
            </StatItem>
            <StatItem>
              <div className="number">50+</div>
              <div className="label">Nutrients</div>
            </StatItem>
          </StatsBar>
          
          <CTAButton to="/register">Start Your Journey Today</CTAButton>
        </InteractiveDemo>
      </div>
    </ValueSection>
  )
}