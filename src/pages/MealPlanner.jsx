import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useAppContext } from '../contexts/AppContext'

const PlannerContainer = styled.div`
  padding: 2rem 0;
`

const PlannerHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  
  h1 {
    color: #2c3e50;
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
`

const WeekNavigation = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`

const MealPlanGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(1, 1fr);
  }
`

const DayColumn = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 1rem;
  
  h3 {
    text-align: center;
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid #eee;
    color: #2c3e50;
  }
  
  @media (max-width: 768px) {
    h3 {
      text-align: left;
    }
  }
`

const MealCategory = styled.div`
  margin-bottom: 1rem;
  
  h4 {
    font-size: 0.9rem;
    color: #6c757d;
    margin-bottom: 0.5rem;
  }
  
  .meal-item {
    background: #f8f9fa;
    padding: 0.75rem;
    border-radius: 4px;
    margin-bottom: 0.5rem;
    cursor: pointer;
    transition: background-color 0.3s ease;
    
    &:hover {
      background: #e9ecef;
    }
  }
  
  .empty {
    color: #6c757d;
    font-style: italic;
  }
`

const PreferencesSection = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  margin-bottom: 2rem;
`

const PreferenceOptions = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`

const PreferenceOption = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
`

const GenerateButton = styled.button`
  background: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  cursor: pointer;
  display: block;
  margin: 0 auto;
  
  &:hover {
    background: #218838;
  }
  
  &:disabled {
    background: #6c757d;
    cursor: not-allowed;
  }
`

const EditMealForm = styled.form`
  background: #f8f9fa;
  border-radius: 4px;
  padding: 1rem;
  margin-top: 0.5rem;
`

const MealPlanner = () => {
  const [weekOffset, setWeekOffset] = useState(0)
  const [editingMeal, setEditingMeal] = useState(null)
  const [editValue, setEditValue] = useState('')
  const [mealPlan, setMealPlan] = useState(null)
  const [loading, setLoading] = useState(false)
  
  const { user, fetchWeeklyMealPlan, saveMealPlan } = useAppContext()
  
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  
  const dietaryPreferences = [
    { id: 'vegetarian', label: 'Vegetarian' },
    { id: 'vegan', label: 'Vegan' },
    { id: 'gluten-free', label: 'Gluten Free' },
    { id: 'dairy-free', label: 'Dairy Free' },
    { id: 'low-carb', label: 'Low Carb' },
    { id: 'high-protein', label: 'High Protein' }
  ]
  
  const healthGoals = [
    { id: 'weight-loss', label: 'Weight Loss' },
    { id: 'muscle-gain', label: 'Muscle Gain' },
    { id: 'maintain', label: 'Maintain Weight' },
    { id: 'improve-digestion', label: 'Improve Digestion' }
  ]
  
  const getWeekDates = (offset) => {
    const startDate = new Date()
    startDate.setDate(startDate.getDate() + offset * 7 - startDate.getDay() + 1) // Start from Monday
    
    return Array.from({ length: 7 }).map((_, i) => {
      const date = new Date(startDate)
      date.setDate(startDate.getDate() + i)
      return date
    })
  }
  
  // Fetch meal plan when user or week changes
  useEffect(() => {
    if (user) {
      const weekDates = getWeekDates(weekOffset)
      const weekStartDate = weekDates[0]
      fetchWeeklyMealPlan(weekStartDate)
    }
  }, [user, weekOffset, fetchWeeklyMealPlan])
  
  // Update local state when context data changes
  useEffect(() => {
    setMealPlan(mealPlanData)
  }, [mealPlanData])
  
  const handleEditMeal = (day, mealType) => {
    const currentMeal = mealPlan?.meals[day][mealType] || ''
    setEditingMeal({ day, mealType })
    setEditValue(currentMeal)
  }
  
  const handleSaveMeal = async (e) => {
    e.preventDefault()
    
    if (!editingMeal || !mealPlan) return
    
    const { day, mealType } = editingMeal
    
    // Update meal plan data
    const updatedMeals = {
      ...mealPlan.meals,
      [day]: {
        ...mealPlan.meals[day],
        [mealType]: editValue
      }
    }
    
    const updatedMealPlan = {
      ...mealPlan,
      meals: updatedMeals
    }
    
    // Save to database
    setLoading(true)
    try {
      const response = await saveMealPlan(updatedMealPlan)
      
      if (response.success) {
        setMealPlan(updatedMealPlan)
        setEditingMeal(null)
        setEditValue('')
      } else {
        alert('Failed to save meal: ' + response.error)
      }
    } catch (error) {
      console.error('Error saving meal:', error)
      alert('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }
  
  const handleGeneratePlan = async () => {
    if (!user || !mealPlan) return
    
    setLoading(true)
    
    // In a real app, this would call an AI service to generate a meal plan
    // For now, we'll just save the current plan (which might be empty)
    try {
      const response = await saveMealPlan(mealPlan)
      
      if (response.success) {
        alert('Meal plan generated and saved!')
      } else {
        alert('Failed to generate meal plan: ' + response.error)
      }
    } catch (error) {
      console.error('Error generating meal plan:', error)
      alert('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }
  
  const weekDates = getWeekDates(weekOffset)
  
  // Default meal plan structure
  const defaultMeals = {
    Monday: { breakfast: '', lunch: '', dinner: '', snack: '' },
    Tuesday: { breakfast: '', lunch: '', dinner: '', snack: '' },
    Wednesday: { breakfast: '', lunch: '', dinner: '', snack: '' },
    Thursday: { breakfast: '', lunch: '', dinner: '', snack: '' },
    Friday: { breakfast: '', lunch: '', dinner: '', snack: '' },
    Saturday: { breakfast: '', lunch: '', dinner: '', snack: '' },
    Sunday: { breakfast: '', lunch: '', dinner: '', snack: '' }
  }
  
  // Get meals data
  const meals = mealPlan?.meals || defaultMeals
  
  return (
    <PlannerContainer>
      <div className="container">
        <PlannerHeader>
          <h1>Weekly Meal Planner</h1>
          <WeekNavigation>
            <button className="btn btn-outline" onClick={() => setWeekOffset(weekOffset - 1)}>← Previous Week</button>
            <span>Week of {weekDates[0]?.toLocaleDateString() || ''} - {weekDates[6]?.toLocaleDateString() || ''}</span>
            <button className="btn btn-outline" onClick={() => setWeekOffset(weekOffset + 1)}>Next Week →</button>
          </WeekNavigation>
        </PlannerHeader>
        
        <PreferencesSection>
          <h2>Your Preferences</h2>
          <p>Customize your meal plan based on your dietary needs and health goals</p>
          
          <h3>Dietary Preferences</h3>
          <PreferenceOptions>
            {dietaryPreferences.map(pref => (
              <PreferenceOption key={pref.id}>
                <input type="checkbox" id={pref.id} />
                <span>{pref.label}</span>
              </PreferenceOption>
            ))}
          </PreferenceOptions>
          
          <h3>Health Goals</h3>
          <PreferenceOptions>
            {healthGoals.map(goal => (
              <PreferenceOption key={goal.id}>
                <input type="checkbox" id={goal.id} />
                <span>{goal.label}</span>
              </PreferenceOption>
            ))}
          </PreferenceOptions>
          
          <GenerateButton 
            onClick={handleGeneratePlan} 
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Generate Meal Plan'}
          </GenerateButton>
        </PreferencesSection>
        
        <MealPlanGrid>
          {daysOfWeek.map((day, index) => (
            <DayColumn key={day}>
              <h3>{day}<br /><small>{weekDates[index]?.toLocaleDateString() || ''}</small></h3>
              <MealCategory>
                <h4>Breakfast</h4>
                {editingMeal?.day === day && editingMeal?.mealType === 'breakfast' ? (
                  <EditMealForm onSubmit={handleSaveMeal}>
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      placeholder="Enter meal idea"
                      required
                    />
                    <button type="submit" className="btn" style={{ marginTop: '0.5rem' }}>Save</button>
                    <button 
                      type="button" 
                      className="btn btn-outline" 
                      style={{ marginTop: '0.5rem', marginLeft: '0.5rem' }}
                      onClick={() => setEditingMeal(null)}
                    >
                      Cancel
                    </button>
                  </EditMealForm>
                ) : (
                  <div 
                    className={`meal-item ${!meals[day]?.breakfast ? 'empty' : ''}`}
                    onClick={() => handleEditMeal(day, 'breakfast')}
                  >
                    {meals[day]?.breakfast || 'Add breakfast idea'}
                  </div>
                )}
              </MealCategory>
              <MealCategory>
                <h4>Lunch</h4>
                {editingMeal?.day === day && editingMeal?.mealType === 'lunch' ? (
                  <EditMealForm onSubmit={handleSaveMeal}>
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      placeholder="Enter meal idea"
                      required
                    />
                    <button type="submit" className="btn" style={{ marginTop: '0.5rem' }}>Save</button>
                    <button 
                      type="button" 
                      className="btn btn-outline" 
                      style={{ marginTop: '0.5rem', marginLeft: '0.5rem' }}
                      onClick={() => setEditingMeal(null)}
                    >
                      Cancel
                    </button>
                  </EditMealForm>
                ) : (
                  <div 
                    className={`meal-item ${!meals[day]?.lunch ? 'empty' : ''}`}
                    onClick={() => handleEditMeal(day, 'lunch')}
                  >
                    {meals[day]?.lunch || 'Add lunch idea'}
                  </div>
                )}
              </MealCategory>
              <MealCategory>
                <h4>Dinner</h4>
                {editingMeal?.day === day && editingMeal?.mealType === 'dinner' ? (
                  <EditMealForm onSubmit={handleSaveMeal}>
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      placeholder="Enter meal idea"
                      required
                    />
                    <button type="submit" className="btn" style={{ marginTop: '0.5rem' }}>Save</button>
                    <button 
                      type="button" 
                      className="btn btn-outline" 
                      style={{ marginTop: '0.5rem', marginLeft: '0.5rem' }}
                      onClick={() => setEditingMeal(null)}
                    >
                      Cancel
                    </button>
                  </EditMealForm>
                ) : (
                  <div 
                    className={`meal-item ${!meals[day]?.dinner ? 'empty' : ''}`}
                    onClick={() => handleEditMeal(day, 'dinner')}
                  >
                    {meals[day]?.dinner || 'Add dinner idea'}
                  </div>
                )}
              </MealCategory>
              <MealCategory>
                <h4>Snack</h4>
                {editingMeal?.day === day && editingMeal?.mealType === 'snack' ? (
                  <EditMealForm onSubmit={handleSaveMeal}>
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      placeholder="Enter snack idea"
                      required
                    />
                    <button type="submit" className="btn" style={{ marginTop: '0.5rem' }}>Save</button>
                    <button 
                      type="button" 
                      className="btn btn-outline" 
                      style={{ marginTop: '0.5rem', marginLeft: '0.5rem' }}
                      onClick={() => setEditingMeal(null)}
                    >
                      Cancel
                    </button>
                  </EditMealForm>
                ) : (
                  <div 
                    className={`meal-item ${!meals[day]?.snack ? 'empty' : ''}`}
                    onClick={() => handleEditMeal(day, 'snack')}
                  >
                    {meals[day]?.snack || 'Add snack idea'}
                  </div>
                )}
              </MealCategory>
            </DayColumn>
          ))}
        </MealPlanGrid>
      </div>
    </PlannerContainer>
  )
}

export default MealPlanner