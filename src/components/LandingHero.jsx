import React, { useState, useEffect } from 'react'
import styled, { keyframes } from 'styled-components'
import { Link } from 'react-router-dom'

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

const float = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
`

const HeroSection = styled.section`
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
  padding: 6rem 0;
  text-align: center;
  position: relative;
  overflow: hidden;
`

const FloatingElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`

const FloatingElement = styled.div`
  position: absolute;
  font-size: 2rem;
  opacity: 0.2;
  animation: ${float} 4s ease-in-out infinite;
  
  &:nth-child(1) {
    top: 20%;
    left: 10%;
    animation-delay: 0s;
  }
  
  &:nth-child(2) {
    top: 60%;
    left: 5%;
    animation-delay: 1s;
  }
  
  &:nth-child(3) {
    top: 30%;
    right: 10%;
    animation-delay: 2s;
  }
  
  &:nth-child(4) {
    top: 70%;
    right: 15%;
    animation-delay: 0.5s;
  }
`

const HeroContent = styled.div`
  max-width: 900px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
  
  h1 {
    font-size: 3.5rem;
    margin-bottom: 1.5rem;
    font-weight: 800;
    animation: ${fadeIn} 1s ease-out;
  }
  
  p {
    font-size: 1.4rem;
    margin-bottom: 2.5rem;
    opacity: 0.9;
    animation: ${fadeIn} 1s ease-out 0.3s both;
  }
`

const CTAButton = styled(Link)`
  display: inline-block;
  background: white;
  color: #28a745;
  font-weight: bold;
  font-size: 1.2rem;
  padding: 1rem 2.5rem;
  border-radius: 50px;
  text-decoration: none;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  margin: 0 0.5rem;
  animation: ${fadeIn} 1s ease-out 0.6s both;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
    background: #f8f9fa;
  }
`

const HeroFeatures = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 3rem;
  flex-wrap: wrap;
  animation: ${fadeIn} 1s ease-out 0.9s both;
  
  .feature {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1.1rem;
  }
`

export default function LandingHero() {
  return (
    <HeroSection>
      <FloatingElements>
        <FloatingElement>🍎</FloatingElement>
        <FloatingElement>🥦</FloatingElement>
        <FloatingElement>🐟</FloatingElement>
        <FloatingElement>🌾</FloatingElement>
      </FloatingElements>
      <div className="container">
        <HeroContent>
          <h1>Transform Your Relationship with Food</h1>
          <p>
            NutriCare empowers you with AI-powered nutrition insights while supporting 
            global food security and sustainability
          </p>
          <div>
            <CTAButton to="/register">Start Your Journey</CTAButton>
            <CTAButton to="/login" style={{ background: 'transparent', color: 'white', border: '2px solid white' }}>
              Sign In
            </CTAButton>
          </div>
          <HeroFeatures>
            <div className="feature">📱 AI Food Scanner</div>
            <div className="feature">🌍 Sustainable Choices</div>
            <div className="feature">🤝 Community Support</div>
          </HeroFeatures>
        </HeroContent>
      </div>
    </HeroSection>
  )
}