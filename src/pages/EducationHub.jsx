import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useAppContext } from '../contexts/AppContext'

const EducationContainer = styled.div`
  padding: 2rem 0;
`

const EducationHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  h1 {
    color: #2c3e50;
    margin-bottom: 1rem;
  }
  
  p {
    color: #6c757d;
    max-width: 600px;
    margin: 0 auto;
  }
`

const SearchSection = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  margin-bottom: 2rem;
  
  .search-bar {
    display: flex;
    gap: 1rem;
    
    input {
      flex: 1;
      padding: 0.75rem;
      border: 1px solid #ced4da;
      border-radius: 4px;
    }
    
    button {
      padding: 0.75rem 1.5rem;
    }
  }
`

const CategoriesSection = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`

const CategoryButton = styled.button`
  background: ${props => props.active ? '#28a745' : '#f8f9fa'};
  color: ${props => props.active ? 'white' : '#333'};
  border: 1px solid ${props => props.active ? '#28a745' : '#ced4da'};
  border-radius: 4px;
  padding: 0.5rem 1rem;
  cursor: pointer;
  
  &:hover {
    background: ${props => props.active ? '#218838' : '#e9ecef'};
  }
`

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
`

const ContentCard = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`

const CardImage = styled.div`
  height: 150px;
  background: #28a745;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 3rem;
`

const CardContent = styled.div`
  padding: 1.5rem;
  
  h3 {
    color: #2c3e50;
    margin-bottom: 0.5rem;
  }
  
  p {
    color: #6c757d;
    margin-bottom: 1rem;
  }
  
  .meta {
    display: flex;
    justify-content: space-between;
    font-size: 0.9rem;
    color: #6c757d;
  }
`

const EducationHub = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [contentItems, setContentItems] = useState([])
  
  const { educationalContent, fetchEducationalContent } = useAppContext()
  
  // Fetch educational content on component mount
  useEffect(() => {
    fetchEducationalContent()
  }, [fetchEducationalContent])
  
  // Update local state when context data changes
  useEffect(() => {
    setContentItems(educationalContent)
  }, [educationalContent])
  
  const categories = [
    { id: 'all', name: 'All Topics' },
    { id: 'nutrition', name: 'Nutrition Basics' },
    { id: 'sustainability', name: 'Sustainability' },
    { id: 'farming', name: 'Farming Practices' },
    { id: 'recipes', name: 'Recipes' },
    { id: 'sdg', name: 'SDG Impact' }
  ]
  
  const filteredContent = contentItems.filter(item => {
    const matchesSearch = item.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.excerpt?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory
    return matchesSearch && matchesCategory
  })
  
  const handleSearch = (e) => {
    e.preventDefault()
    // In a real app, you might want to fetch search results from the server
    // For now, we'll just filter the existing content
  }
  
  return (
    <EducationContainer>
      <div className="container">
        <EducationHeader>
          <h1>Nutrition Education Hub</h1>
          <p>Learn about nutrition, sustainability, and food security through our curated educational resources</p>
        </EducationHeader>
        
        <SearchSection>
          <form className="search-bar" onSubmit={handleSearch}>
            <input 
              type="text" 
              placeholder="Search articles, tips, and guides..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="btn" type="submit">Search</button>
          </form>
        </SearchSection>
        
        <CategoriesSection>
          {categories.map(category => (
            <CategoryButton 
              key={category.id}
              active={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </CategoryButton>
          ))}
        </CategoriesSection>
        
        <ContentGrid>
          {filteredContent.length > 0 ? (
            filteredContent.map(item => (
              <ContentCard key={item.id}>
                <CardImage>
                  {item.icon || '📚'}
                </CardImage>
                <CardContent>
                  <h3>{item.title || 'Untitled'}</h3>
                  <p>{item.excerpt || 'No description available'}</p>
                  <div className="meta">
                    <span>{item.readTime || 'Unknown'} read</span>
                    <span>{item.date ? new Date(item.date).toLocaleDateString() : 'Unknown date'}</span>
                  </div>
                </CardContent>
              </ContentCard>
            ))
          ) : (
            <p>No educational content available for the selected category.</p>
          )}
        </ContentGrid>
      </div>
    </EducationContainer>
  )
}

export default EducationHub