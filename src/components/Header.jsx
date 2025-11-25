import React, { useState } from 'react'
import styled from 'styled-components'
import { Link, useNavigate } from 'react-router-dom'
import { useAppContext } from '../contexts/AppContext'

const HeaderContainer = styled.header`
  background-color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 1000;
`

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

const Logo = styled(Link)`
  font-size: 1.8rem;
  font-weight: 800;
  color: #28a745;
  text-decoration: none;
  
  &:hover {
    color: #218838;
    transform: scale(1.05);
    transition: all 0.3s ease;
  }
`

const NavLinks = styled.ul`
  display: flex;
  list-style: none;
  
  li {
    margin-left: 1.5rem;
  }
  
  a {
    color: #333;
    font-weight: 500;
    text-decoration: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    transition: all 0.3s ease;
    
    &:hover {
      color: #28a745;
      background-color: rgba(40, 167, 69, 0.1);
    }
  }
`

const AuthButtons = styled.div`
  display: flex;
  gap: 1rem;
`

const UserMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #28a745, #20c997);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.1);
  }
`

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #333;
  
  @media (max-width: 768px) {
    display: block;
  }
`

const MobileMenu = styled.div`
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 1rem;
  z-index: 100;
  
  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'block' : 'none'};
  }
`

const Legend = styled.div`
  font-size: 0.8rem;
  color: #6c757d;
  text-align: center;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid #eee;
`

const MobileNavLinks = styled.ul`
  display: flex;
  flex-direction: column;
  list-style: none;
  
  li {
    margin: 0.5rem 0;
  }
  
  a {
    display: block;
    padding: 0.75rem;
    color: #333;
    text-decoration: none;
    border-radius: 4px;
    
    &:hover {
      background-color: rgba(40, 167, 69, 0.1);
      color: #28a745;
    }
  }
`

const Header = () => {
  const { user, logout } = useAppContext()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  const handleLogout = async () => {
    try {
      await logout()
      navigate('/')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }
  
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }
  
  return (
    <HeaderContainer>
      <div className="container">
        <Nav>
          <Logo to="/">NutriCare</Logo>
          
          <MobileMenuButton onClick={toggleMobileMenu}>
            ☰
          </MobileMenuButton>
          
          {user ? (
            <>
              <NavLinks>
                <li><Link to="/dashboard">Dashboard</Link></li>
                <li><Link to="/tracker">Nutrition Tracker *</Link></li>
                <li><Link to="/meal-planner">Meal Planner *</Link></li>
                <li><Link to="/scanner">Food Scanner *</Link></li>
                <li><Link to="/map">Food Sharing Map *</Link></li>
                <li><Link to="/education">Education *</Link></li>
              </NavLinks>
              <UserMenu>
                <Avatar>{user.name?.charAt(0) || user.email?.charAt(0) || 'U'}</Avatar>
                <button className="btn btn-outline" onClick={handleLogout}>Logout</button>
              </UserMenu>
            </>
          ) : (
            <>
              <div>
                <NavLinks>
                  <li><Link to="/">Home</Link></li>
                  <li><Link to="/tracker">Nutrition Tracker *</Link></li>
                  <li><Link to="/meal-planner">Meal Planner *</Link></li>
                  <li><Link to="/scanner">Food Scanner *</Link></li>
                  <li><Link to="/map">Food Sharing Map *</Link></li>
                  <li><Link to="/education">Education *</Link></li>
                </NavLinks>
                <Legend>* Requires registration</Legend>
              </div>
              <AuthButtons>
                <Link to="/login" className="btn btn-outline">Log In</Link>
                <Link to="/register" className="btn">Sign Up</Link>
              </AuthButtons>
            </>
          )}
        </Nav>
        
        <MobileMenu isOpen={mobileMenuOpen}>
          {user ? (
            <MobileNavLinks>
              <li><Link to="/dashboard" onClick={toggleMobileMenu}>Dashboard</Link></li>
              <li><Link to="/tracker" onClick={toggleMobileMenu}>Nutrition Tracker *</Link></li>
              <li><Link to="/meal-planner" onClick={toggleMobileMenu}>Meal Planner *</Link></li>
              <li><Link to="/scanner" onClick={toggleMobileMenu}>Food Scanner *</Link></li>
              <li><Link to="/map" onClick={toggleMobileMenu}>Food Sharing Map *</Link></li>
              <li><Link to="/education" onClick={toggleMobileMenu}>Education *</Link></li>
              <li><button className="btn btn-block" onClick={() => { handleLogout(); toggleMobileMenu(); }}>Logout</button></li>
            </MobileNavLinks>
          ) : (
            <div>
              <MobileNavLinks>
                <li><Link to="/" onClick={toggleMobileMenu}>Home</Link></li>
                <li><Link to="/tracker" onClick={toggleMobileMenu}>Nutrition Tracker *</Link></li>
                <li><Link to="/meal-planner" onClick={toggleMobileMenu}>Meal Planner *</Link></li>
                <li><Link to="/scanner" onClick={toggleMobileMenu}>Food Scanner *</Link></li>
                <li><Link to="/map" onClick={toggleMobileMenu}>Food Sharing Map *</Link></li>
                <li><Link to="/education" onClick={toggleMobileMenu}>Education *</Link></li>
                <li><Link to="/login" className="btn btn-block" onClick={toggleMobileMenu}>Log In</Link></li>
                <li><Link to="/register" className="btn btn-block" onClick={toggleMobileMenu}>Sign Up</Link></li>
              </MobileNavLinks>
              <Legend>* Requires registration</Legend>
            </div>
          )}
        </MobileMenu>
      </div>
    </HeaderContainer>
  )
}

export default Header