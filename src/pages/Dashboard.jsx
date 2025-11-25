import React, { useEffect, useState } from 'react'
import styled, { keyframes } from 'styled-components'
import { Link } from 'react-router-dom'
import { useAppContext } from '../contexts/AppContext'
import CarbonTrackerCard from '../components/CarbonTrackerCard'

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

const pulse = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
`

const DashboardContainer = styled.div`
  padding: 2rem 0;
`

const DashboardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  animation: ${fadeIn} 0.8s ease-out;
  
  h1 {
    color: #2c3e50;
    font-size: 2rem;
  }
  
  .date {
    color: #6c757d;
    font-size: 1.1rem;
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
`

const GreetingCard = styled.div`
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 8px 20px rgba(40, 167, 69, 0.2);
  animation: ${fadeIn} 1s ease-out;
  
  h2 {
    font-size: 1.8rem;
    margin-bottom: 0.5rem;
  }
  
  p {
    font-size: 1.1rem;
    opacity: 0.9;
    margin-bottom: 1.5rem;
  }
`

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`

const StatCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  padding: 1.5rem;
  transition: all 0.3s ease;
  animation: ${fadeIn} 0.6s ease-out both;
  animation-delay: ${props => props.delay || '0s'};
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
  }
  
  .title {
    color: #6c757d;
    margin-bottom: 0.5rem;
    font-weight: 500;
  }
  
  .value {
    font-size: 2rem;
    font-weight: bold;
    color: #28a745;
    margin-bottom: 0.5rem;
  }
  
  .trend {
    color: #28a745;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 0.3rem;
  }
  
  .progress-bar {
    height: 8px;
    background: #e9ecef;
    border-radius: 4px;
    margin-top: 1rem;
    overflow: hidden;
  }
  
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #28a745, #20c997);
    border-radius: 4px;
    width: ${props => props.progress || 0}%;
    transition: width 1s ease;
  }
`

const Section = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  padding: 1.5rem;
  margin-bottom: 2rem;
  animation: ${fadeIn} 0.8s ease-out;
`

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  
  h2 {
    color: #2c3e50;
    font-size: 1.5rem;
  }
  
  a {
    color: #28a745;
    text-decoration: none;
    font-weight: 500;
    
    &:hover {
      text-decoration: underline;
    }
  }
`

const QuickActions = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
`

const ActionCard = styled(Link)`
  background: #f8f9fa;
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  display: block;
  animation: ${fadeIn} 0.6s ease-out both;
  animation-delay: ${props => props.delay || '0s'};
  
  &:hover {
    background: #e9ecef;
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
    
    .icon {
      animation: ${pulse} 0.5s ease;
    }
  }
  
  .icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: #28a745;
  }
  
  h3 {
    color: #2c3e50;
    margin-bottom: 0.5rem;
    font-size: 1.2rem;
  }
  
  p {
    color: #6c757d;
    font-size: 0.9rem;
  }
`

const MotivationCard = styled.div`
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  color: white;
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  text-align: center;
  animation: ${fadeIn} 1s ease-out;
  
  h3 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
  }
  
  p {
    font-size: 1.1rem;
    opacity: 0.9;
    margin-bottom: 1.5rem;
  }
`

const AchievementBadge = styled.div`
  display: inline-block;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50px;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  margin-top: 1rem;
`

const Dashboard = () => {
  const { user, dailyNutrition, fetchDailyNutrition } = useAppContext()
  const [motivationalQuote, setMotivationalQuote] = useState('')
  
  useEffect(() => {
    fetchDailyNutrition(new Date())
    
    // Set a motivational quote
    const quotes = [
      "Your body is your most priceless possession. Take care of it.",
      "Small changes today lead to big results tomorrow.",
      "Every meal is an opportunity to nourish your body.",
      "You are what you eat, so don't be fast, cheap, easy, or fake.",
      "Take care of your body. It's the only place you have to live."
    ]
    setMotivationalQuote(quotes[Math.floor(Math.random() * quotes.length)])
  }, [fetchDailyNutrition])
  
  // Calculate stats from real data
  const stats = {
    calories: dailyNutrition?.calories || 0,
    water: 6, // This would come from user input
    exercise: 45, // This would come from user input
    sleep: 7.5 // This would come from user input
  }
  
  const weeklyProgress = {
    calories: dailyNutrition ? Math.min(100, Math.round((dailyNutrition.calories / 2200) * 100)) : 0,
    protein: dailyNutrition ? Math.min(100, Math.round((dailyNutrition.protein / 120) * 100)) : 0,
    carbs: dailyNutrition ? Math.min(100, Math.round((dailyNutrition.carbs / 250) * 100)) : 0,
    fat: dailyNutrition ? Math.min(100, Math.round((dailyNutrition.fat / 70) * 100)) : 0
  }
  
  const getCurrentTimeOfDay = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'morning'
    if (hour < 18) return 'afternoon'
    return 'evening'
  }
  
  const getTimeGreeting = () => {
    const time = getCurrentTimeOfDay()
    switch (time) {
      case 'morning': return 'Good morning'
      case 'afternoon': return 'Good afternoon'
      case 'evening': return 'Good evening'
      default: return 'Hello'
    }
  }
  
  return (
    <DashboardContainer>
      <div className="container">
        <DashboardHeader>
          <h1>{getTimeGreeting()}, {user?.name || 'User'}!</h1>
          <div className="date">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </DashboardHeader>
        
        <GreetingCard>
          <h2>Ready for a healthier day?</h2>
          <p>You've made great progress this week. Keep going!</p>
          <AchievementBadge>🌱 7-Day Streak</AchievementBadge>
        </GreetingCard>
        
        <MotivationCard>
          <h3>Daily Inspiration</h3>
          <p>"{motivationalQuote}"</p>
          <button className="btn" style={{ backgroundColor: 'white', color: '#6a11cb' }}>
            New Quote
          </button>
        </MotivationCard>
        
        <StatsGrid>
          <StatCard delay="0.1s" progress={weeklyProgress.calories}>
            <div className="title">Calories Consumed</div>
            <div className="value">{stats.calories}</div>
            <div className="trend">🎯 2,200 cal goal</div>
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
          </StatCard>
          
          <StatCard delay="0.2s" progress={80}>
            <div className="title">Water Intake</div>
            <div className="value">{stats.water} glasses</div>
            <div className="trend">💧 8 glasses goal</div>
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
          </StatCard>
          
          <StatCard delay="0.3s" progress={60}>
            <div className="title">Exercise</div>
            <div className="value">{stats.exercise} min</div>
            <div className="trend">🏃 30 min goal</div>
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
          </StatCard>
          
          <StatCard delay="0.4s" progress={90}>
            <div className="title">Sleep</div>
            <div className="value">{stats.sleep} hrs</div>
            <div className="trend">😴 8 hrs goal</div>
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
          </StatCard>
        </StatsGrid>
        
        <Section>
          <SectionHeader>
            <h2>Sustainable Choices Tracker</h2>
            <Link to="/tracker">View Details</Link>
          </SectionHeader>
          <CarbonTrackerCard carbonScore={2.4} />
        </Section>
        
        <Section>
          <SectionHeader>
            <h2>Today's Nutrition Progress</h2>
            <Link to="/tracker">View Full Report</Link>
          </SectionHeader>
          <StatsGrid>
            <StatCard delay="0.1s" progress={weeklyProgress.calories}>
              <div className="title">Calories</div>
              <div className="value">{weeklyProgress.calories}%</div>
              <div className="trend">of daily goal</div>
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
            </StatCard>
            
            <StatCard delay="0.2s" progress={weeklyProgress.protein}>
              <div className="title">Protein</div>
              <div className="value">{weeklyProgress.protein}%</div>
              <div className="trend">of daily goal</div>
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
            </StatCard>
            
            <StatCard delay="0.3s" progress={weeklyProgress.carbs}>
              <div className="title">Carbs</div>
              <div className="value">{weeklyProgress.carbs}%</div>
              <div className="trend">of daily goal</div>
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
            </StatCard>
            
            <StatCard delay="0.4s" progress={weeklyProgress.fat}>
              <div className="title">Fat</div>
              <div className="value">{weeklyProgress.fat}%</div>
              <div className="trend">of daily goal</div>
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
            </StatCard>
          </StatsGrid>
        </Section>
        
        <Section>
          <SectionHeader>
            <h2>Quick Actions</h2>
          </SectionHeader>
          <QuickActions>
            <ActionCard to="/scanner" delay="0.1s">
              <div className="icon">📷</div>
              <h3>Scan Food</h3>
              <p>Get nutrition info instantly</p>
            </ActionCard>
            
            <ActionCard to="/tracker" delay="0.2s">
              <div className="icon">📝</div>
              <h3>Log Meal</h3>
              <p>Manually add food items</p>
            </ActionCard>
            
            <ActionCard to="/map" delay="0.3s">
              <div className="icon">🗺️</div>
              <h3>Find Food</h3>
              <p>Locate shared meals nearby</p>
            </ActionCard>
            
            <ActionCard to="/education" delay="0.4s">
              <div className="icon">📚</div>
              <h3>Learn</h3>
              <p>Read nutrition tips</p>
            </ActionCard>
          </QuickActions>
        </Section>
      </div>
    </DashboardContainer>
  )
}

export default Dashboard