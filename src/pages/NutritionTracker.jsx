import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useAppContext } from '../contexts/AppContext'

const TrackerContainer = styled.div`
  padding: 2rem 0;
`

const TrackerHeader = styled.div`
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

const DateNavigation = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`

const StatsOverview = styled.div`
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
    font-size: 0.9rem;
  }
`

const MealSection = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  margin-bottom: 2rem;
`

const MealHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  
  h2 {
    color: #2c3e50;
  }
`

const FoodList = styled.ul`
  list-style: none;
  
  li {
    display: flex;
    justify-content: space-between;
    padding: 0.75rem 0;
    border-bottom: 1px solid #eee;
    
    &:last-child {
      border-bottom: none;
    }
  }
`

const AddFoodButton = styled.button`
  background: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.5rem 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    background: #218838;
  }
`

const MacroChart = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  margin-top: 2rem;
`

const ChartContainer = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
  height: 200px;
  margin-top: 2rem;
  padding: 0 2rem;
`

const Bar = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 60px;
`

const BarFill = styled.div`
  width: 40px;
  background-color: #28a745;
  border-radius: 4px 4px 0 0;
  transition: height 0.5s ease;
`

const BarLabel = styled.div`
  margin-top: 0.5rem;
  font-size: 0.9rem;
  color: #6c757d;
`

const AddFoodForm = styled.form`
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
  margin-top: 1rem;
  
  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    margin-bottom: 1rem;
    
    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }
`

const NutritionTracker = () => {
  const [date, setDate] = useState(new Date())
  const [showAddForm, setShowAddForm] = useState(false)
  const [selectedMealType, setSelectedMealType] = useState('breakfast')
  const [newFoodItem, setNewFoodItem] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: ''
  })
  
  const { user, dailyNutrition, fetchDailyNutrition, saveNutritionLog } = useAppContext()
  
  useEffect(() => {
    if (user) {
      fetchDailyNutrition(date)
    }
  }, [user, date, fetchDailyNutrition])
  
  const handlePrevDay = () => {
    const newDate = new Date(date)
    newDate.setDate(newDate.getDate() - 1)
    setDate(newDate)
  }
  
  const handleNextDay = () => {
    const newDate = new Date(date)
    newDate.setDate(newDate.getDate() + 1)
    setDate(newDate)
  }
  
  const handleAddFoodClick = (mealType) => {
    setSelectedMealType(mealType)
    setShowAddForm(true)
  }
  
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setNewFoodItem({
      ...newFoodItem,
      [name]: value
    })
  }
  
  const handleAddFood = async (e) => {
    e.preventDefault()
    
    // Create a new food item
    const foodItem = {
      id: Date.now(), // Simple ID generation
      ...newFoodItem,
      calories: parseFloat(newFoodItem.calories) || 0,
      protein: parseFloat(newFoodItem.protein) || 0,
      carbs: parseFloat(newFoodItem.carbs) || 0,
      fat: parseFloat(newFoodItem.fat) || 0
    }
    
    // Get current nutrition data or create new
    const currentNutrition = dailyNutrition || {
      userId: user.id,
      date: date,
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      meals: {
        breakfast: [],
        lunch: [],
        dinner: [],
        snacks: []
      }
    }
    
    // Add food item to the selected meal type
    const updatedMeals = {
      ...currentNutrition.meals,
      [selectedMealType]: [
        ...(currentNutrition.meals[selectedMealType] || []),
        foodItem
      ]
    }
    
    // Update totals
    const updatedNutrition = {
      ...currentNutrition,
      meals: updatedMeals,
      calories: currentNutrition.calories + foodItem.calories,
      protein: currentNutrition.protein + foodItem.protein,
      carbs: currentNutrition.carbs + foodItem.carbs,
      fat: currentNutrition.fat + foodItem.fat
    }
    
    // Save to database
    const response = await saveNutritionLog(updatedNutrition)
    
    if (response.success) {
      // Reset form
      setNewFoodItem({
        name: '',
        calories: '',
        protein: '',
        carbs: '',
        fat: ''
      })
      setShowAddForm(false)
    } else {
      alert('Failed to add food item: ' + response.error)
    }
  }
  
  // Calculate macro goals (these would typically come from user profile)
  const macroGoals = {
    calories: 2200,
    protein: 120,
    carbs: 250,
    fat: 70
  }
  
  const calculatePercentage = (current, goal) => {
    return Math.min(100, Math.round((current / goal) * 100))
  }
  
  // Get meals data
  const meals = dailyNutrition?.meals || {
    breakfast: [],
    lunch: [],
    dinner: [],
    snacks: []
  }
  
  // Get nutrition stats
  const nutritionStats = {
    calories: dailyNutrition?.calories || 0,
    protein: dailyNutrition?.protein || 0,
    carbs: dailyNutrition?.carbs || 0,
    fat: dailyNutrition?.fat || 0
  }
  
  return (
    <TrackerContainer>
      <div className="container">
        <TrackerHeader>
          <h1>Nutrition Tracker</h1>
          <DateNavigation>
            <button className="btn btn-outline" onClick={handlePrevDay}>← Previous Day</button>
            <span>{date.toDateString()}</span>
            <button className="btn btn-outline" onClick={handleNextDay}>Next Day →</button>
          </DateNavigation>
        </TrackerHeader>
        
        <StatsOverview>
          <StatCard>
            <div className="value">{nutritionStats.calories}</div>
            <div className="label">Calories / {macroGoals.calories}</div>
          </StatCard>
          <StatCard>
            <div className="value">{nutritionStats.protein}g</div>
            <div className="label">Protein / {macroGoals.protein}g</div>
          </StatCard>
          <StatCard>
            <div className="value">{nutritionStats.carbs}g</div>
            <div className="label">Carbs / {macroGoals.carbs}g</div>
          </StatCard>
          <StatCard>
            <div className="value">{nutritionStats.fat}g</div>
            <div className="label">Fat / {macroGoals.fat}g</div>
          </StatCard>
        </StatsOverview>
        
        <MealSection>
          <MealHeader>
            <h2>Breakfast</h2>
            <AddFoodButton onClick={() => handleAddFoodClick('breakfast')}>
              + Add Food
            </AddFoodButton>
          </MealHeader>
          {showAddForm && selectedMealType === 'breakfast' && (
            <AddFoodForm onSubmit={handleAddFood}>
              <div className="form-row">
                <div className="form-group">
                  <label>Food Name</label>
                  <input
                    type="text"
                    name="name"
                    value={newFoodItem.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Calories</label>
                  <input
                    type="number"
                    name="calories"
                    value={newFoodItem.calories}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Protein (g)</label>
                  <input
                    type="number"
                    name="protein"
                    value={newFoodItem.protein}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Carbs (g)</label>
                  <input
                    type="number"
                    name="carbs"
                    value={newFoodItem.carbs}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Fat (g)</label>
                  <input
                    type="number"
                    name="fat"
                    value={newFoodItem.fat}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <button type="submit" className="btn">Add Food Item</button>
              <button type="button" className="btn btn-outline" onClick={() => setShowAddForm(false)} style={{ marginLeft: '1rem' }}>
                Cancel
              </button>
            </AddFoodForm>
          )}
          <FoodList>
            {meals.breakfast.map(food => (
              <li key={food.id}>
                <span>{food.name}</span>
                <span>{food.calories} cal</span>
              </li>
            ))}
            {meals.breakfast.length === 0 && <li>No foods logged yet</li>}
          </FoodList>
        </MealSection>
        
        <MealSection>
          <MealHeader>
            <h2>Lunch</h2>
            <AddFoodButton onClick={() => handleAddFoodClick('lunch')}>
              + Add Food
            </AddFoodButton>
          </MealHeader>
          {showAddForm && selectedMealType === 'lunch' && (
            <AddFoodForm onSubmit={handleAddFood}>
              <div className="form-row">
                <div className="form-group">
                  <label>Food Name</label>
                  <input
                    type="text"
                    name="name"
                    value={newFoodItem.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Calories</label>
                  <input
                    type="number"
                    name="calories"
                    value={newFoodItem.calories}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Protein (g)</label>
                  <input
                    type="number"
                    name="protein"
                    value={newFoodItem.protein}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Carbs (g)</label>
                  <input
                    type="number"
                    name="carbs"
                    value={newFoodItem.carbs}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Fat (g)</label>
                  <input
                    type="number"
                    name="fat"
                    value={newFoodItem.fat}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <button type="submit" className="btn">Add Food Item</button>
              <button type="button" className="btn btn-outline" onClick={() => setShowAddForm(false)} style={{ marginLeft: '1rem' }}>
                Cancel
              </button>
            </AddFoodForm>
          )}
          <FoodList>
            {meals.lunch.map(food => (
              <li key={food.id}>
                <span>{food.name}</span>
                <span>{food.calories} cal</span>
              </li>
            ))}
            {meals.lunch.length === 0 && <li>No foods logged yet</li>}
          </FoodList>
        </MealSection>
        
        <MealSection>
          <MealHeader>
            <h2>Dinner</h2>
            <AddFoodButton onClick={() => handleAddFoodClick('dinner')}>
              + Add Food
            </AddFoodButton>
          </MealHeader>
          {showAddForm && selectedMealType === 'dinner' && (
            <AddFoodForm onSubmit={handleAddFood}>
              <div className="form-row">
                <div className="form-group">
                  <label>Food Name</label>
                  <input
                    type="text"
                    name="name"
                    value={newFoodItem.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Calories</label>
                  <input
                    type="number"
                    name="calories"
                    value={newFoodItem.calories}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Protein (g)</label>
                  <input
                    type="number"
                    name="protein"
                    value={newFoodItem.protein}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Carbs (g)</label>
                  <input
                    type="number"
                    name="carbs"
                    value={newFoodItem.carbs}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Fat (g)</label>
                  <input
                    type="number"
                    name="fat"
                    value={newFoodItem.fat}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <button type="submit" className="btn">Add Food Item</button>
              <button type="button" className="btn btn-outline" onClick={() => setShowAddForm(false)} style={{ marginLeft: '1rem' }}>
                Cancel
              </button>
            </AddFoodForm>
          )}
          <FoodList>
            {meals.dinner.map(food => (
              <li key={food.id}>
                <span>{food.name}</span>
                <span>{food.calories} cal</span>
              </li>
            ))}
            {meals.dinner.length === 0 && <li>No foods logged yet</li>}
          </FoodList>
        </MealSection>
        
        <MealSection>
          <MealHeader>
            <h2>Snacks</h2>
            <AddFoodButton onClick={() => handleAddFoodClick('snacks')}>
              + Add Food
            </AddFoodButton>
          </MealHeader>
          {showAddForm && selectedMealType === 'snacks' && (
            <AddFoodForm onSubmit={handleAddFood}>
              <div className="form-row">
                <div className="form-group">
                  <label>Food Name</label>
                  <input
                    type="text"
                    name="name"
                    value={newFoodItem.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Calories</label>
                  <input
                    type="number"
                    name="calories"
                    value={newFoodItem.calories}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Protein (g)</label>
                  <input
                    type="number"
                    name="protein"
                    value={newFoodItem.protein}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Carbs (g)</label>
                  <input
                    type="number"
                    name="carbs"
                    value={newFoodItem.carbs}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Fat (g)</label>
                  <input
                    type="number"
                    name="fat"
                    value={newFoodItem.fat}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <button type="submit" className="btn">Add Food Item</button>
              <button type="button" className="btn btn-outline" onClick={() => setShowAddForm(false)} style={{ marginLeft: '1rem' }}>
                Cancel
              </button>
            </AddFoodForm>
          )}
          <FoodList>
            {meals.snacks.map(food => (
              <li key={food.id}>
                <span>{food.name}</span>
                <span>{food.calories} cal</span>
              </li>
            ))}
            {meals.snacks.length === 0 && <li>No foods logged yet</li>}
          </FoodList>
        </MealSection>
        
        <MacroChart>
          <h2>Nutrition Progress</h2>
          <ChartContainer>
            <Bar>
              <BarFill style={{ height: `${calculatePercentage(nutritionStats.calories, macroGoals.calories)}%` }} />
              <BarLabel>Calories</BarLabel>
            </Bar>
            <Bar>
              <BarFill style={{ height: `${calculatePercentage(nutritionStats.protein, macroGoals.protein)}%` }} />
              <BarLabel>Protein</BarLabel>
            </Bar>
            <Bar>
              <BarFill style={{ height: `${calculatePercentage(nutritionStats.carbs, macroGoals.carbs)}%` }} />
              <BarLabel>Carbs</BarLabel>
            </Bar>
            <Bar>
              <BarFill style={{ height: `${calculatePercentage(nutritionStats.fat, macroGoals.fat)}%` }} />
              <BarLabel>Fat</BarLabel>
            </Bar>
          </ChartContainer>
        </MacroChart>
      </div>
    </TrackerContainer>
  )
}

export default NutritionTracker