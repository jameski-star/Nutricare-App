import React, { useState } from 'react'
import styled, { keyframes } from 'styled-components'

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

const FeaturesSection = styled.section`
  padding: 5rem 0;
`

const SectionTitle = styled.h2`
  text-align: center;
  margin-bottom: 3rem;
  color: #2c3e50;
  font-size: 2.5rem;
`

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2.5rem;
`

const FeatureCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  padding: 2.5rem;
  text-align: center;
  transition: all 0.3s ease;
  animation: ${fadeIn} 0.6s ease-out both;
  animation-delay: ${props => props.delay || 0}s;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
  }
  
  .icon {
    font-size: 3.5rem;
    color: #28a745;
    margin-bottom: 1.5rem;
  }
  
  h3 {
    margin-bottom: 1.2rem;
    color: #2c3e50;
    font-size: 1.5rem;
  }
  
  p {
    color: #6c757d;
    line-height: 1.6;
  }
`

export default function LandingFeatures() {
  const features = [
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
    },
    {
      icon: '🌍',
      title: 'Sustainable Choices Tracker',
      description: 'Track the environmental impact of your food choices and discover more sustainable alternatives.'
    },
    {
      icon: '📚',
      title: 'Nutrition Education Hub',
      description: 'Learn about nutrition, food security, and sustainable practices through our educational resources.'
    }
  ]
  
  return (
    <FeaturesSection>
      <div className="container">
        <SectionTitle>Powerful Features for a Healthier Future</SectionTitle>
        <FeaturesGrid>
          {features.map((feature, index) => (
            <FeatureCard key={index} delay={index * 0.1}>
              <div className="icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </div>
    </FeaturesSection>
  )
}