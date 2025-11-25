import React, { useState, useEffect } from 'react'
import styled, { keyframes } from 'styled-components'
import { Link } from 'react-router-dom'
import { useAppContext } from '../contexts/AppContext'
import LandingHero from '../components/LandingHero'
import LandingFeatures from '../components/LandingFeatures'
import LandingTestimonials from '../components/LandingTestimonials'
import InteractiveValueProposition from '../components/InteractiveValueProposition'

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

const StatsSection = styled.section`
  padding: 3rem 0;
  background: #f8f9fa;
`

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  text-align: center;
`

const StatCard = styled.div`
  padding: 1.5rem;
  
  .number {
    font-size: 2.5rem;
    font-weight: bold;
    color: #28a745;
    margin-bottom: 0.5rem;
  }
  
  .label {
    color: #6c757d;
    font-size: 1.1rem;
  }
`

const SDGSection = styled.section`
  background-color: #f8f9fa;
  padding: 5rem 0;
`

const SectionTitle = styled.h2`
  text-align: center;
  margin-bottom: 3rem;
  color: #2c3e50;
  font-size: 2.5rem;
`

const SDGGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`

const SDGCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  padding: 2rem;
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
  }
  
  .sdg-number {
    display: inline-block;
    width: 60px;
    height: 60px;
    background-color: #28a745;
    color: white;
    border-radius: 50%;
    line-height: 60px;
    font-weight: bold;
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
  }
  
  h3 {
    margin-bottom: 1rem;
    color: #2c3e50;
  }
  
  p {
    color: #6c757d;
    line-height: 1.6;
  }
`

const CTASection = styled.section`
  padding: 5rem 0;
  text-align: center;
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
  
  h2 {
    font-size: 2.5rem;
    margin-bottom: 1.5rem;
  }
  
  p {
    margin-bottom: 2.5rem;
    max-width: 700px;
    margin-left: auto;
    margin-right: auto;
    font-size: 1.2rem;
    opacity: 0.9;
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
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
    background: #f8f9fa;
  }
`

const SecondaryButton = styled(Link)`
  display: inline-block;
  background: transparent;
  color: white;
  font-weight: bold;
  font-size: 1.2rem;
  padding: 1rem 2.5rem;
  border-radius: 50px;
  text-decoration: none;
  border: 2px solid white;
  transition: all 0.3s ease;
  margin: 0 0.5rem;
  
  &:hover {
    background: white;
    color: #28a745;
    transform: translateY(-3px);
  }
`

const Home = () => {
  const { user } = useAppContext()
  
  return (
    <>
      <LandingHero />
      
      <StatsSection>
        <div className="container">
          <StatsGrid>
            <StatCard>
              <div className="number">500K+</div>
              <div className="label">Active Users</div>
            </StatCard>
            <StatCard>
              <div className="number">2.4M</div>
              <div className="label">Meals Analyzed</div>
            </StatCard>
            <StatCard>
              <div className="number">150+</div>
              <div className="label">Countries</div>
            </StatCard>
            <StatCard>
              <div className="number">12K</div>
              <div className="label">Tons Food Saved</div>
            </StatCard>
          </StatsGrid>
        </div>
      </StatsSection>
      
      <LandingFeatures />
      
      <InteractiveValueProposition />
      
      <LandingTestimonials />
      
      <SDGSection>
        <div className="container">
          <SectionTitle>Supporting Global Sustainability Goals</SectionTitle>
          <SDGGrid>
            <SDGCard>
              <div className="sdg-number">2</div>
              <h3>Zero Hunger</h3>
              <p>Community Food Sharing Map and Market Price Board</p>
            </SDGCard>
            
            <SDGCard>
              <div className="sdg-number">3</div>
              <h3>Good Health</h3>
              <p>Personalized Diet Planner and AI Food Scanner</p>
            </SDGCard>
            
            <SDGCard>
              <div className="sdg-number">12</div>
              <h3>Responsible Consumption</h3>
              <p>Carbon Footprint Calculator and PWA Offline Mode</p>
            </SDGCard>
            
            <SDGCard>
              <div className="sdg-number">13</div>
              <h3>Climate Action</h3>
              <p>Climate-Smart Farming Support and Local Food Suggestions</p>
            </SDGCard>
          </SDGGrid>
        </div>
      </SDGSection>
      
      <CTASection>
        <div className="container">
          <h2>Join the Movement for Better Nutrition & Sustainability</h2>
          <p>Be part of a global community working towards a healthier, more sustainable future</p>
          {user ? (
            <>
              <CTAButton to="/dashboard">View Your Dashboard</CTAButton>
              <SecondaryButton to="/profile">Update Profile</SecondaryButton>
            </>
          ) : (
            <>
              <CTAButton to="/register">Create Your Account</CTAButton>
              <SecondaryButton to="/login">Sign In</SecondaryButton>
            </>
          )}
        </div>
      </CTASection>
    </>
  )
}

export default Home