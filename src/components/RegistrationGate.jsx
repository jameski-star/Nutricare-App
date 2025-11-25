import React, { useState, useEffect } from 'react'
import styled, { keyframes } from 'styled-components'
import { Link } from 'react-router-dom'

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`

const slideIn = keyframes`
  from {
    transform: translateY(50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`

const GateOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  animation: ${fadeIn} 0.5s ease-out;
`

const GateContent = styled.div`
  background: white;
  border-radius: 12px;
  padding: 3rem;
  text-align: center;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  animation: ${slideIn} 0.5s ease-out 0.2s both;
`

const GateTitle = styled.h2`
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-size: 2rem;
`

const GateDescription = styled.p`
  color: #6c757d;
  margin-bottom: 2rem;
  line-height: 1.6;
  font-size: 1.1rem;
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
  margin: 0 0.5rem;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  }
`

const SecondaryButton = styled(Link)`
  display: inline-block;
  background: transparent;
  color: #6c757d;
  font-weight: bold;
  font-size: 1.2rem;
  padding: 1rem 2.5rem;
  border-radius: 50px;
  text-decoration: none;
  border: 2px solid #6c757d;
  transition: all 0.3s ease;
  margin: 0 0.5rem;
  
  &:hover {
    background: #f8f9fa;
    transform: translateY(-3px);
  }
`

const BenefitsList = styled.ul`
  text-align: left;
  margin: 2rem 0;
  padding-left: 1.5rem;
`

const BenefitItem = styled.li`
  margin-bottom: 1rem;
  color: #2c3e50;
  
  &:before {
    content: "✓";
    color: #28a745;
    font-weight: bold;
    margin-right: 0.5rem;
  }
`

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #6c757d;
  
  &:hover {
    color: #2c3e50;
  }
`

export default function RegistrationGate({ onClose }) {
  const handleClose = (e) => {
    // Prevent closing when clicking on the content
    if (e.target === e.currentTarget) {
      onClose && onClose()
    }
  }
  
  return (
    <GateOverlay onClick={handleClose}>
      <GateContent>
        <CloseButton onClick={onClose}>×</CloseButton>
        <GateTitle>Join NutriCare Today</GateTitle>
        <GateDescription>
          Unlock the full potential of our AI-powered nutrition platform. 
          Register now to access personalized meal plans, food scanning, 
          and community features that help you make better food choices 
          for your health and the planet.
        </GateDescription>
        
        <BenefitsList>
          <BenefitItem>Personalized nutrition recommendations</BenefitItem>
          <BenefitItem>AI-powered food analysis and scanning</BenefitItem>
          <BenefitItem>Environmental impact tracking</BenefitItem>
          <BenefitItem>Community food sharing network</BenefitItem>
          <BenefitItem>Climate-smart farming support</BenefitItem>
        </BenefitsList>
        
        <div>
          <CTAButton to="/register">Create Account</CTAButton>
          <SecondaryButton to="/login">Sign In</SecondaryButton>
        </div>
      </GateContent>
    </GateOverlay>
  )
}