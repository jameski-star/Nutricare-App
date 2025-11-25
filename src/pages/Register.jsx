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

const RegisterContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  padding: 2rem 0;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4edf5 100%);
`

const RegisterWrapper = styled.div`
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

const RegisterFormSection = styled.div`
  padding: 3rem;
  display: flex;
  align-items: center;
  
  @media (max-width: 992px) {
    padding: 2rem;
  }
`

const RegisterForm = styled.form`
  width: 100%;
  max-width: 500px;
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
  
  input, select {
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
    
    &:not(:placeholder-shown):valid {
      border-color: #28a745;
    }
  }
`

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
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

const CheckboxGroup = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
  
  input[type="checkbox"] {
    width: auto;
    margin-right: 0.75rem;
  }
  
  label {
    margin-bottom: 0;
    cursor: pointer;
  }
`

const ProgressBar = styled.div`
  height: 6px;
  background: #e9ecef;
  border-radius: 3px;
  margin-bottom: 2rem;
  overflow: hidden;
`

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #28a745, #20c997);
  width: ${props => props.progress}%;
  transition: width 0.5s ease;
`

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    location: '',
    isFarmer: false,
    healthGoals: 'maintain'
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  
  const { register } = useAppContext()
  const navigate = useNavigate()
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }
  
  const validateStep = (currentStep) => {
    switch (currentStep) {
      case 1:
        if (!formData.firstName || !formData.lastName) {
          setError('Please enter your first and last name')
          return false
        }
        if (!formData.email) {
          setError('Please enter your email address')
          return false
        }
        if (!/\S+@\S+\.\S+/.test(formData.email)) {
          setError('Please enter a valid email address')
          return false
        }
        break
      case 2:
        if (!formData.password) {
          setError('Please enter a password')
          return false
        }
        if (formData.password.length < 6) {
          setError('Password must be at least 6 characters long')
          return false
        }
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match!')
          return false
        }
        break
      case 3:
        if (!formData.location) {
          setError('Please enter your location')
          return false
        }
        break
      default:
        break
    }
    return true
  }
  
  const nextStep = () => {
    if (validateStep(step)) {
      setError('')
      setStep(step + 1)
    }
  }
  
  const prevStep = () => {
    setError('')
    setStep(step - 1)
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateStep(step)) {
      return
    }
    
    setLoading(true)
    setError('')
    setSuccess('')
    
    try {
      const userData = {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        password: formData.password,
        location: formData.location,
        isFarmer: formData.isFarmer,
        healthGoals: formData.healthGoals
      }
      
      const response = await register(userData)
      
      if (response.success) {
        setSuccess('Account created successfully! Redirecting to dashboard...')
        setTimeout(() => {
          navigate('/dashboard')
        }, 2000)
      } else {
        setError(response.error || 'Registration failed')
      }
    } catch (error) {
      setError('An unexpected error occurred. Please try again.')
      console.error('Registration error:', error)
    } finally {
      setLoading(false)
    }
  }
  
  const getProgress = () => {
    return (step / 3) * 100
  }
  
  return (
    <RegisterContainer>
      <RegisterWrapper>
        <WelcomeSection>
          <WelcomeContent>
            <h1>Join NutriCare Community</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>
              Transform your relationship with food and contribute to a sustainable future
            </p>
            
            <BenefitsList>
              <BenefitItem delay="0.1s">
                <div className="icon">🍎</div>
                <div>
                  <h3>AI-Powered Nutrition</h3>
                  <p>Get personalized insights from our food scanner</p>
                </div>
              </BenefitItem>
              <BenefitItem delay="0.2s">
                <div className="icon">🌍</div>
                <div>
                  <h3>Sustainable Choices</h3>
                  <p>Track environmental impact of your meals</p>
                </div>
              </BenefitItem>
              <BenefitItem delay="0.3s">
                <div className="icon">🤝</div>
                <div>
                  <h3>Community Support</h3>
                  <p>Share and find food in your area</p>
                </div>
              </BenefitItem>
              <BenefitItem delay="0.4s">
                <div className="icon">📈</div>
                <div>
                  <h3>Personalized Plans</h3>
                  <p>Custom meal plans based on your goals</p>
                </div>
              </BenefitItem>
            </BenefitsList>
          </WelcomeContent>
        </WelcomeSection>
        
        <RegisterFormSection>
          <RegisterForm onSubmit={handleSubmit}>
            <FormHeader>
              <h1>Create Your Account</h1>
              <p>Start your journey to better nutrition today</p>
            </FormHeader>
            
            <ProgressBar>
              <ProgressFill progress={getProgress()} />
            </ProgressBar>
            
            {error && <ErrorMessage>{error}</ErrorMessage>}
            {success && <SuccessMessage>{success}</SuccessMessage>}
            
            {step === 1 && (
              <>
                <SocialLogin>
                  <SocialButton>
                    <span>📱</span> Google
                  </SocialButton>
                  <SocialButton>
                    <span>📱</span> Facebook
                  </SocialButton>
                </SocialLogin>
                
                <Divider>
                  <span>or sign up with email</span>
                </Divider>
                
                <FormRow>
                  <FormGroup>
                    <label htmlFor="firstName">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="John"
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <label htmlFor="lastName">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                      required
                    />
                  </FormGroup>
                </FormRow>
                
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
                
                <button 
                  type="button" 
                  className="btn" 
                  style={{ width: '100%', backgroundColor: '#28a745' }}
                  onClick={nextStep}
                >
                  Continue
                </button>
              </>
            )}
            
            {step === 2 && (
              <>
                <FormRow>
                  <FormGroup>
                    <label htmlFor="password">Password</label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="At least 6 characters"
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm your password"
                      required
                    />
                  </FormGroup>
                </FormRow>
                
                <FormGroup>
                  <label htmlFor="healthGoals">Health Goals</label>
                  <select
                    id="healthGoals"
                    name="healthGoals"
                    value={formData.healthGoals}
                    onChange={handleChange}
                  >
                    <option value="maintain">Maintain Current Weight</option>
                    <option value="lose">Lose Weight</option>
                    <option value="gain">Gain Weight</option>
                    <option value="muscle">Build Muscle</option>
                    <option value="healthy">Improve Overall Health</option>
                  </select>
                </FormGroup>
                
                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                  <button 
                    type="button" 
                    className="btn btn-outline" 
                    onClick={prevStep}
                    style={{ flex: 1 }}
                  >
                    Back
                  </button>
                  <button 
                    type="button" 
                    className="btn" 
                    style={{ flex: 1, backgroundColor: '#28a745' }}
                    onClick={nextStep}
                  >
                    Continue
                  </button>
                </div>
              </>
            )}
            
            {step === 3 && (
              <>
                <FormGroup>
                  <label htmlFor="location">Location</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City, Country"
                    required
                  />
                </FormGroup>
                
                <CheckboxGroup>
                  <label>
                    <input
                      type="checkbox"
                      name="isFarmer"
                      checked={formData.isFarmer}
                      onChange={handleChange}
                    /> I am a farmer
                  </label>
                </CheckboxGroup>
                
                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                  <button 
                    type="button" 
                    className="btn btn-outline" 
                    onClick={prevStep}
                    style={{ flex: 1 }}
                  >
                    Back
                  </button>
                  <button 
                    type="submit" 
                    className="btn" 
                    style={{ flex: 1, backgroundColor: '#28a745' }}
                    disabled={loading}
                  >
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </button>
                </div>
              </>
            )}
            
            <FormFooter>
              <p>
                Already have an account? <Link to="/login">Sign in</Link>
              </p>
            </FormFooter>
          </RegisterForm>
        </RegisterFormSection>
      </RegisterWrapper>
    </RegisterContainer>
  )
}

export default Register