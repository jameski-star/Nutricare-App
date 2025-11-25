import React, { useState } from 'react'
import styled, { keyframes } from 'styled-components'
import { Link, useNavigate } from 'react-router-dom'
import { useAppContext } from '../contexts/AppContext'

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
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`

const LoginContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  padding: 2rem 0;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4edf5 100%);
`

const LoginWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  max-width: 1200px;
  width: 100%;
  background: white;
  border-radius: 20px;
  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  
  @media (max-width: 992px) {
    grid-template-columns: 1fr;
    gap: 0;
  }
`

const WelcomeSection = styled.div`
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
  padding: 4rem 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  
  @media (max-width: 992px) {
    padding: 2rem;
  }
`

const WelcomeContent = styled.div`
  animation: ${fadeIn} 1s ease-out;
`

const BenefitsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 2rem 0;
`

const BenefitItem = styled.li`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
  animation: ${slideIn} 0.5s ease-out both;
  animation-delay: ${props => props.delay || '0s'};
  
  .icon {
    font-size: 1.5rem;
    margin-right: 1rem;
    background: rgba(255, 255, 255, 0.2);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`

const LoginFormSection = styled.div`
  padding: 3rem;
  display: flex;
  align-items: center;
  
  @media (max-width: 992px) {
    padding: 2rem;
  }
`

const LoginForm = styled.form`
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  animation: ${fadeIn} 0.8s ease-out;
`

const FormHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  h1 {
    color: #2c3e50;
    margin-bottom: 0.5rem;
    font-size: 2rem;
  }
  
  p {
    color: #6c757d;
    font-size: 1.1rem;
  }
`

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    color: #495057;
    font-weight: 500;
  }
  
  input {
    width: 100%;
    padding: 0.75rem 1rem;
    border: 2px solid #e9ecef;
    border-radius: 8px;
    font-size: 1rem;
    transition: all 0.3s ease;
    
    &:focus {
      border-color: #28a745;
      box-shadow: 0 0 0 3px rgba(40, 167, 69, 0.1);
      outline: none;
    }
  }
`

const FormFooter = styled.div`
  text-align: center;
  margin-top: 2rem;
  color: #6c757d;
  
  a {
    color: #28a745;
    font-weight: 500;
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
`

const Divider = styled.div`
  display: flex;
  align-items: center;
  margin: 1.5rem 0;
  
  &::before,
  &::after {
    content: '';
    flex: 1;
    border-bottom: 1px solid #dee2e6;
  }
  
  span {
    padding: 0 1rem;
    color: #6c757d;
    font-size: 0.9rem;
  }
`

const SocialLogin = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
`

const SocialButton = styled.button`
  flex: 1;
  padding: 0.75rem;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  background: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    background: #f8f9fa;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
`

const ErrorMessage = styled.div`
  color: #dc3545;
  background-color: #f8d7da;
  border: 1px solid #f5c6cb;
  border-radius: 8px;
  padding: 0.75rem;
  margin-bottom: 1rem;
  animation: ${fadeIn} 0.3s ease-out;
`

const SuccessMessage = styled.div`
  color: #155724;
  background-color: #d4edda;
  border: 1px solid #c3e6cb;
  border-radius: 8px;
  padding: 0.75rem;
  margin-bottom: 1rem;
  animation: ${fadeIn} 0.3s ease-out;
`

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  
  const { login } = useAppContext()
  const navigate = useNavigate()
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    
    try {
      const response = await login(formData.email, formData.password)
      
      if (response.success) {
        setSuccess('Login successful! Redirecting to dashboard...')
        setTimeout(() => {
          navigate('/dashboard')
        }, 1500)
      } else {
        setError(response.error || 'Login failed')
      }
    } catch (error) {
      setError('An unexpected error occurred. Please try again.')
      console.error('Login error:', error)
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <LoginContainer>
      <LoginWrapper>
        <WelcomeSection>
          <WelcomeContent>
            <h1>Welcome Back to NutriCare</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>
              Continue your journey to better nutrition and sustainability
            </p>
            
            <BenefitsList>
              <BenefitItem delay="0.1s">
                <div className="icon">📱</div>
                <div>
                  <h3>AI Food Scanner</h3>
                  <p>Analyze your meals instantly</p>
                </div>
              </BenefitItem>
              <BenefitItem delay="0.2s">
                <div className="icon">🥗</div>
                <div>
                  <h3>Personalized Plans</h3>
                  <p>Custom meal recommendations</p>
                </div>
              </BenefitItem>
              <BenefitItem delay="0.3s">
                <div className="icon">🗺️</div>
                <div>
                  <h3>Community Sharing</h3>
                  <p>Connect with others in your area</p>
                </div>
              </BenefitItem>
              <BenefitItem delay="0.4s">
                <div className="icon">📊</div>
                <div>
                  <h3>Progress Tracking</h3>
                  <p>Monitor your health goals</p>
                </div>
              </BenefitItem>
            </BenefitsList>
          </WelcomeContent>
        </WelcomeSection>
        
        <LoginFormSection>
          <LoginForm onSubmit={handleSubmit}>
            <FormHeader>
              <h1>Sign In</h1>
              <p>Access your NutriCare account</p>
            </FormHeader>
            
            {error && <ErrorMessage>{error}</ErrorMessage>}
            {success && <SuccessMessage>{success}</SuccessMessage>}
            
            <SocialLogin>
              <SocialButton>
                <span>📱</span> Google
              </SocialButton>
              <SocialButton>
                <span>📱</span> Facebook
              </SocialButton>
            </SocialLogin>
            
            <Divider>
              <span>or sign in with email</span>
            </Divider>
            
            <FormGroup>
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john.doe@example.com"
                required
              />
            </FormGroup>
            
            <FormGroup>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </FormGroup>
            
            <button 
              type="submit" 
              className="btn" 
              style={{ width: '100%', backgroundColor: '#28a745' }}
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
            
            <FormFooter>
              <p>
                <Link to="/forgot-password">Forgot your password?</Link>
              </p>
              <p>
                Don't have an account? <Link to="/register">Sign up</Link>
              </p>
            </FormFooter>
          </LoginForm>
        </LoginFormSection>
      </LoginWrapper>
    </LoginContainer>
  )
}

export default Login