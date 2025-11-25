import React from 'react'
import styled from 'styled-components'
import { Link } from 'react-router-dom'

const FooterContainer = styled.footer`
  background-color: #2c3e50;
  color: white;
  padding: 2rem 0 1rem;
  margin-top: auto;
`

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`

const FooterSection = styled.div`
  h3 {
    font-size: 1.2rem;
    margin-bottom: 1rem;
    color: #28a745;
  }
  
  ul {
    list-style: none;
  }
  
  li {
    margin-bottom: 0.5rem;
  }
  
  a {
    color: #bdc3c7;
    
    &:hover {
      color: #28a745;
    }
  }
`

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  
  a {
    color: white;
    font-size: 1.2rem;
    
    &:hover {
      color: #28a745;
    }
  }
`

const Copyright = styled.div`
  text-align: center;
  padding-top: 1rem;
  border-top: 1px solid #34495e;
  color: #bdc3c7;
  font-size: 0.9rem;
`

const Footer = () => {
  return (
    <FooterContainer>
      <div className="container">
        <FooterContent>
          <FooterSection>
            <h3>NutriCare</h3>
            <p>Democratizing nutritional health and supporting systemic resilience across the food value chain.</p>
            <SocialLinks>
              <a href="#" aria-label="Facebook">📱</a>
              <a href="#" aria-label="Twitter">📱</a>
              <a href="#" aria-label="Instagram">📱</a>
            </SocialLinks>
          </FooterSection>
          
          <FooterSection>
            <h3>Features</h3>
            <ul>
              <li><Link to="/tracker">Nutrition Tracker</Link></li>
              <li><Link to="/meal-planner">Meal Planner</Link></li>
              <li><Link to="/scanner">Food Scanner</Link></li>
              <li><Link to="/map">Food Sharing Map</Link></li>
            </ul>
          </FooterSection>
          
          <FooterSection>
            <h3>Resources</h3>
            <ul>
              <li><Link to="/education">Nutrition Education</Link></li>
              <li><Link to="/climate-tips">Climate Tips</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/research">Research</Link></li>
            </ul>
          </FooterSection>
          
          <FooterSection>
            <h3>Organization</h3>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/sdg">SDG Impact</Link></li>
              <li><Link to="/partners">Partners</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </FooterSection>
        </FooterContent>
        
        <Copyright>
          <p>&copy; {new Date().getFullYear()} NutriCare. All rights reserved.</p>
          <p>Supporting SDGs 2, 3, 12, and 13</p>
        </Copyright>
      </div>
    </FooterContainer>
  )
}

export default Footer