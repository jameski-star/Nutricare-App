import React, { useState, useEffect } from 'react'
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

const TestimonialSection = styled.section`
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  color: white;
  padding: 5rem 0;
  text-align: center;
`

const SectionTitle = styled.h2`
  text-align: center;
  margin-bottom: 3rem;
  font-size: 2.5rem;
  animation: ${fadeIn} 1s ease-out;
`

const TestimonialCard = styled.div`
  max-width: 700px;
  margin: 0 auto;
  padding: 2rem;
  animation: ${slideIn} 0.5s ease-out;
  transition: opacity 0.3s ease;
  
  .quote {
    font-size: 1.4rem;
    font-style: italic;
    margin-bottom: 2rem;
    line-height: 1.6;
  }
  
  .author {
    font-weight: bold;
    font-size: 1.2rem;
  }
  
  .role {
    font-size: 1rem;
    opacity: 0.8;
  }
`

const TestimonialDots = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 2rem;
  animation: ${fadeIn} 1s ease-out 0.3s both;
`

const Dot = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${props => props.active ? 'white' : 'rgba(255, 255, 255, 0.5)'};
  cursor: pointer;
  transition: background 0.3s ease;
`

export default function LandingTestimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  
  const testimonials = [
    {
      quote: "NutriCare helped me lose 20 pounds and understand the environmental impact of my food choices. It's a game-changer!",
      author: "Sarah Johnson",
      role: "Nutrition Enthusiast"
    },
    {
      quote: "As a farmer, the climate-smart features have helped me adapt to changing weather patterns and maximize my yields.",
      author: "Michael Chen",
      role: "Small-Scale Farmer"
    },
    {
      quote: "The food sharing map connected me with surplus food from local restaurants, helping our food bank serve 30% more families.",
      author: "David Rodriguez",
      role: "Community Outreach Coordinator"
    }
  ]
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [testimonials.length])
  
  const handleDotClick = (index) => {
    setCurrentTestimonial(index)
  }
  
  return (
    <TestimonialSection>
      <div className="container">
        <SectionTitle>What Our Users Say</SectionTitle>
        <TestimonialCard key={currentTestimonial}>
          <div className="quote">"{testimonials[currentTestimonial].quote}"</div>
          <div className="author">{testimonials[currentTestimonial].author}</div>
          <div className="role">{testimonials[currentTestimonial].role}</div>
        </TestimonialCard>
        <TestimonialDots>
          {testimonials.map((_, index) => (
            <Dot 
              key={index} 
              active={index === currentTestimonial} 
              onClick={() => handleDotClick(index)}
            />
          ))}
        </TestimonialDots>
      </div>
    </TestimonialSection>
  )
}