import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useAppContext } from '../contexts/AppContext'

const ProfileContainer = styled.div`
  padding: 2rem 0;
`

const ProfileHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`

const Avatar = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: #28a745;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 3rem;
  font-weight: bold;
`

const ProfileInfo = styled.div`
  flex: 1;
  
  h1 {
    color: #2c3e50;
    margin-bottom: 0.5rem;
  }
  
  .location {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #6c757d;
    margin-bottom: 1rem;
  }
`

const StatsSection = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`

const StatCard = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  text-align: center;
  
  .value {
    font-size: 2rem;
    font-weight: bold;
    color: #28a745;
    margin: 0.5rem 0;
  }
  
  .label {
    color: #6c757d;
  }
`

const Tabs = styled.div`
  display: flex;
  border-bottom: 1px solid #dee2e6;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`

const Tab = styled.button`
  padding: 1rem 2rem;
  background: none;
  border: none;
  cursor: pointer;
  font-weight: ${props => props.active ? 'bold' : 'normal'};
  color: ${props => props.active ? '#28a745' : '#6c757d'};
  border-bottom: ${props => props.active ? '3px solid #28a745' : 'none'};
  
  &:hover {
    color: #28a745;
  }
  
  @media (max-width: 768px) {
    text-align: left;
  }
`

const TabContent = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 2rem;
`

const FormSection = styled.div`
  margin-bottom: 1.5rem;
  
  h3 {
    color: #2c3e50;
    margin-bottom: 1rem;
  }
`

const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
`

const SuccessMessage = styled.div`
  color: #155724;
  background-color: #d4edda;
  border: 1px solid #c3e6cb;
  border-radius: 4px;
  padding: 0.75rem;
  margin-bottom: 1rem;
`

const Profile = () => {
  const [activeTab, setActiveTab] = useState('profile')
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    location: '',
    age: '',
    gender: '',
    occupation: '',
    isFarmer: false,
    dietGoal: '',
    activityLevel: ''
  })
  const [success, setSuccess] = useState('')
  
  const { user, updateUserProfile } = useAppContext()
  
  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        email: user.email || '',
        location: user.location || '',
        age: user.age || '',
        gender: user.gender || '',
        occupation: user.occupation || '',
        isFarmer: user.isFarmer || false,
        dietGoal: user.dietGoal || '',
        activityLevel: user.activityLevel || ''
      })
    }
  }, [user])
  
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setProfileData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setSuccess('')
    
    try {
      // Remove email from update data as it shouldn't be changed here
      const { email, ...updateData } = profileData
      
      const response = await updateUserProfile(updateData)
      
      if (response.success) {
        setSuccess('Profile updated successfully!')
        // Clear success message after 3 seconds
        setTimeout(() => setSuccess(''), 3000)
      } else {
        alert('Failed to update profile: ' + response.error)
      }
    } catch (error) {
      console.error('Profile update error:', error)
      alert('An unexpected error occurred. Please try again.')
    }
  }
  
  if (!user) {
    return (
      <ProfileContainer>
        <div className="container">
          <h1>Please log in to view your profile</h1>
        </div>
      </ProfileContainer>
    )
  }
  
  return (
    <ProfileContainer>
      <div className="container">
        <ProfileHeader>
          <Avatar>{user.name?.charAt(0) || 'U'}</Avatar>
          <ProfileInfo>
            <h1>{user.name}</h1>
            <div className="location">📍 {profileData.location || 'Location not set'}</div>
            <p>{profileData.isFarmer ? 'Farmer & Community Health Worker' : profileData.occupation || 'Occupation not set'}</p>
          </ProfileInfo>
        </ProfileHeader>
        
        <StatsSection>
          <StatCard>
            <div className="value">128</div>
            <div className="label">Meals Logged</div>
          </StatCard>
          <StatCard>
            <div className="value">15.7kg</div>
            <div className="label">Carbon Saved</div>
          </StatCard>
          <StatCard>
            <div className="value">5</div>
            <div className="label">Donations Made</div>
          </StatCard>
          <StatCard>
            <div className="value">24</div>
            <div className="label">Lessons Completed</div>
          </StatCard>
        </StatsSection>
        
        <Tabs>
          <Tab 
            active={activeTab === 'profile'} 
            onClick={() => setActiveTab('profile')}
          >
            Profile Information
          </Tab>
          <Tab 
            active={activeTab === 'goals'} 
            onClick={() => setActiveTab('goals')}
          >
            Health Goals
          </Tab>
          <Tab 
            active={activeTab === 'preferences'} 
            onClick={() => setActiveTab('preferences')}
          >
            Preferences
          </Tab>
        </Tabs>
        
        <TabContent>
          {success && <SuccessMessage>{success}</SuccessMessage>}
          
          {activeTab === 'profile' && (
            <form onSubmit={handleSubmit}>
              <FormSection>
                <h3>Personal Information</h3>
                <FormRow>
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={profileData.name}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleInputChange}
                      disabled
                    />
                    <small>Email cannot be changed</small>
                  </div>
                </FormRow>
                
                <FormRow>
                  <div className="form-group">
                    <label htmlFor="location">Location</label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={profileData.location}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="age">Age</label>
                    <input
                      type="number"
                      id="age"
                      name="age"
                      value={profileData.age}
                      onChange={handleInputChange}
                    />
                  </div>
                </FormRow>
                
                <FormRow>
                  <div className="form-group">
                    <label htmlFor="gender">Gender</label>
                    <select
                      id="gender"
                      name="gender"
                      value={profileData.gender}
                      onChange={handleInputChange}
                    >
                      <option value="">Select Gender</option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Other">Other</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="occupation">Occupation</label>
                    <input
                      type="text"
                      id="occupation"
                      name="occupation"
                      value={profileData.occupation}
                      onChange={handleInputChange}
                    />
                  </div>
                </FormRow>
                
                <div className="form-group">
                  <label>
                    <input
                      type="checkbox"
                      name="isFarmer"
                      checked={profileData.isFarmer}
                      onChange={handleInputChange}
                    /> I am a farmer
                  </label>
                </div>
              </FormSection>
              
              <button type="submit" className="btn">Save Changes</button>
            </form>
          )}
          
          {activeTab === 'goals' && (
            <form onSubmit={handleSubmit}>
              <FormSection>
                <h3>Health & Nutrition Goals</h3>
                <FormRow>
                  <div className="form-group">
                    <label htmlFor="dietGoal">Dietary Goal</label>
                    <select
                      id="dietGoal"
                      name="dietGoal"
                      value={profileData.dietGoal}
                      onChange={handleInputChange}
                    >
                      <option value="">Select Goal</option>
                      <option value="Weight loss">Weight loss</option>
                      <option value="Maintain weight">Maintain weight</option>
                      <option value="Muscle gain">Muscle gain</option>
                      <option value="Improve digestion">Improve digestion</option>
                      <option value="Manage diabetes">Manage diabetes</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="activityLevel">Activity Level</label>
                    <select
                      id="activityLevel"
                      name="activityLevel"
                      value={profileData.activityLevel}
                      onChange={handleInputChange}
                    >
                      <option value="">Select Activity Level</option>
                      <option value="Sedentary">Sedentary</option>
                      <option value="Lightly active">Lightly active</option>
                      <option value="Moderately active">Moderately active</option>
                      <option value="Very active">Very active</option>
                      <option value="Extremely active">Extremely active</option>
                    </select>
                  </div>
                </FormRow>
                
                <div className="form-group">
                  <label htmlFor="allergies">Food Allergies or Restrictions</label>
                  <textarea
                    id="allergies"
                    name="allergies"
                    rows="3"
                    placeholder="List any food allergies, intolerances, or dietary restrictions"
                  ></textarea>
                </div>
              </FormSection>
              
              <button type="submit" className="btn">Save Goals</button>
            </form>
          )}
          
          {activeTab === 'preferences' && (
            <form onSubmit={handleSubmit}>
              <FormSection>
                <h3>Application Preferences</h3>
                <div className="form-group">
                  <label>
                    <input type="checkbox" /> Enable notifications
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    <input type="checkbox" /> Receive weekly nutrition tips
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    <input type="checkbox" /> Receive farming alerts (for farmers)
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    <input type="checkbox" /> Enable offline mode
                  </label>
                </div>
                
                <h3>Privacy Settings</h3>
                <div className="form-group">
                  <label>
                    <input type="checkbox" /> Share my nutrition data anonymously for research
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    <input type="checkbox" /> Allow NGOs to see my food sharing donations
                  </label>
                </div>
              </FormSection>
              
              <button type="submit" className="btn">Save Preferences</button>
            </form>
          )}
        </TabContent>
      </div>
    </ProfileContainer>
  )
}

export default Profile