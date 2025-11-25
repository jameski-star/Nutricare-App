import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useAppContext } from '../contexts/AppContext'

const MapContainer = styled.div`
  padding: 2rem 0;
`

const MapHeader = styled.div`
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

const FilterSection = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  margin-bottom: 2rem;
`

const FilterOptions = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  
  label {
    font-weight: 500;
    margin-bottom: 0.5rem;
    color: #2c3e50;
  }
`

const MapArea = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  height: 500px;
  position: relative;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    height: 300px;
  }
`

const MapPlaceholder = styled.div`
  width: 100%;
  height: 100%;
  background: #e9ecef;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6c757d;
  border-radius: 8px;
`

const ListingsSection = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
`

const ListingCard = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`

const ListingHeader = styled.div`
  background: #28a745;
  color: white;
  padding: 1rem;
  
  h3 {
    margin: 0;
  }
`

const ListingBody = styled.div`
  padding: 1rem;
  
  .detail {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
    
    .label {
      font-weight: 500;
    }
  }
`

const StatusBadge = styled.span`
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 500;
  
  &.available {
    background: #d4edda;
    color: #155724;
  }
  
  &.claimed {
    background: #f8d7da;
    color: #721c24;
  }
`

const ActionButton = styled.button`
  background: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.5rem 1rem;
  cursor: pointer;
  width: 100%;
  margin-top: 1rem;
  
  &:hover {
    background: #218838;
  }
  
  &:disabled {
    background: #6c757d;
    cursor: not-allowed;
  }
`

const AddListingForm = styled.form`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  margin-bottom: 2rem;
`

const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
`

const FoodSharingMap = () => {
  const [listings, setListings] = useState([])
  const [filters, setFilters] = useState({
    type: 'all',
    status: 'available',
    distance: 'all'
  })
  const [showAddForm, setShowAddForm] = useState(false)
  const [newListing, setNewListing] = useState({
    title: '',
    type: 'vegetables',
    quantity: '',
    expiry: '24',
    location: ''
  })
  
  const { user, foodListings, fetchFoodListings, addFoodListing, claimFoodListing } = useAppContext()
  
  // Fetch food listings on component mount
  useEffect(() => {
    fetchFoodListings()
  }, [fetchFoodListings])
  
  // Update local state when context data changes
  useEffect(() => {
    setListings(foodListings)
  }, [foodListings])
  
  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }))
  }
  
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setNewListing(prev => ({
      ...prev,
      [name]: value
    }))
  }
  
  const handleSubmitListing = async (e) => {
    e.preventDefault()
    
    try {
      const listingData = {
        ...newListing,
        quantity: parseFloat(newListing.quantity) || 0,
        expiryTime: new Date(Date.now() + parseInt(newListing.expiry) * 60 * 60 * 1000),
        status: 'available'
      }
      
      const response = await addFoodListing(listingData)
      
      if (response.success) {
        // Reset form
        setNewListing({
          title: '',
          type: 'vegetables',
          quantity: '',
          expiry: '24',
          location: ''
        })
        setShowAddForm(false)
        // Refresh listings
        fetchFoodListings()
      } else {
        alert('Failed to add listing: ' + response.error)
      }
    } catch (error) {
      console.error('Error adding listing:', error)
      alert('An unexpected error occurred. Please try again.')
    }
  }
  
  const handleClaimListing = async (listingId) => {
    try {
      const response = await claimFoodListing(listingId)
      
      if (response.success) {
        // Refresh listings
        fetchFoodListings()
      } else {
        alert('Failed to claim listing: ' + response.error)
      }
    } catch (error) {
      console.error('Error claiming listing:', error)
      alert('An unexpected error occurred. Please try again.')
    }
  }
  
  const filteredListings = listings.filter(listing => {
    if (filters.status !== 'all' && listing.status !== filters.status) return false
    if (filters.type !== 'all' && listing.type !== filters.type) return false
    return true
  })
  
  return (
    <MapContainer>
      <div className="container">
        <MapHeader>
          <h1>Community Food Sharing Map</h1>
          {user && (
            <button className="btn" onClick={() => setShowAddForm(!showAddForm)}>
              {showAddForm ? 'Cancel' : '+ Share Surplus Food'}
            </button>
          )}
        </MapHeader>
        
        {showAddForm && (
          <AddListingForm onSubmit={handleSubmitListing}>
            <h2>Share Surplus Food</h2>
            <FormRow>
              <div className="form-group">
                <label htmlFor="title">Food Item</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={newListing.title}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="type">Food Type</label>
                <select
                  id="type"
                  name="type"
                  value={newListing.type}
                  onChange={handleInputChange}
                >
                  <option value="vegetables">Vegetables</option>
                  <option value="fruits">Fruits</option>
                  <option value="bakery">Bakery</option>
                  <option value="dairy">Dairy</option>
                  <option value="canned">Canned Goods</option>
                  <option value="prepared">Prepared Meals</option>
                </select>
              </div>
            </FormRow>
            
            <FormRow>
              <div className="form-group">
                <label htmlFor="quantity">Quantity (kg)</label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  value={newListing.quantity}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="expiry">Expiry (hours)</label>
                <select
                  id="expiry"
                  name="expiry"
                  value={newListing.expiry}
                  onChange={handleInputChange}
                >
                  <option value="2">2 hours</option>
                  <option value="4">4 hours</option>
                  <option value="8">8 hours</option>
                  <option value="24">24 hours</option>
                  <option value="48">48 hours</option>
                </select>
              </div>
            </FormRow>
            
            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                type="text"
                id="location"
                name="location"
                value={newListing.location}
                onChange={handleInputChange}
                placeholder="e.g., Downtown Market, Main Street"
                required
              />
            </div>
            
            <button type="submit" className="btn">Share Food</button>
          </AddListingForm>
        )}
        
        <FilterSection>
          <h2>Filter Listings</h2>
          <FilterOptions>
            <FilterGroup>
              <label>Food Type</label>
              <select 
                value={filters.type} 
                onChange={(e) => handleFilterChange('type', e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="vegetables">Vegetables</option>
                <option value="fruits">Fruits</option>
                <option value="bakery">Bakery</option>
                <option value="dairy">Dairy</option>
                <option value="canned">Canned Goods</option>
                <option value="prepared">Prepared Meals</option>
              </select>
            </FilterGroup>
            
            <FilterGroup>
              <label>Status</label>
              <select 
                value={filters.status} 
                onChange={(e) => handleFilterChange('status', e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="available">Available</option>
                <option value="claimed">Claimed</option>
              </select>
            </FilterGroup>
            
            <FilterGroup>
              <label>Distance</label>
              <select 
                value={filters.distance} 
                onChange={(e) => handleFilterChange('distance', e.target.value)}
              >
                <option value="all">Any Distance</option>
                <option value="1">Within 1 km</option>
                <option value="5">Within 5 km</option>
                <option value="10">Within 10 km</option>
              </select>
            </FilterGroup>
          </FilterOptions>
        </FilterSection>
        
        <MapArea>
          <MapPlaceholder>
            <div>
              <h3>Interactive Google Map</h3>
              <p>Real-time food sharing locations would be displayed here</p>
            </div>
          </MapPlaceholder>
        </MapArea>
        
        <h2>Available Listings Near You</h2>
        <ListingsSection>
          {filteredListings.map(listing => (
            <ListingCard key={listing.id}>
              <ListingHeader>
                <h3>{listing.title}</h3>
              </ListingHeader>
              <ListingBody>
                <div className="detail">
                  <span className="label">Donor:</span>
                  <span>{listing.donorName || 'Anonymous'}</span>
                </div>
                <div className="detail">
                  <span className="label">Type:</span>
                  <span>{listing.type}</span>
                </div>
                <div className="detail">
                  <span className="label">Quantity:</span>
                  <span>{listing.quantity} kg</span>
                </div>
                <div className="detail">
                  <span className="label">Expiry:</span>
                  <span>
                    {listing.expiryTime 
                      ? new Date(listing.expiryTime).toLocaleString() 
                      : 'Not specified'}
                  </span>
                </div>
                <div className="detail">
                  <span className="label">Location:</span>
                  <span>{listing.location || 'Not specified'}</span>
                </div>
                <div className="detail">
                  <span className="label">Status:</span>
                  <StatusBadge className={listing.status}>
                    {listing.status?.charAt(0).toUpperCase() + (listing.status?.slice(1) || '')}
                  </StatusBadge>
                </div>
                {listing.status === 'available' ? (
                  <ActionButton onClick={() => handleClaimListing(listing.id)}>
                    Claim This Donation
                  </ActionButton>
                ) : (
                  <ActionButton disabled>
                    Already Claimed
                  </ActionButton>
                )}
              </ListingBody>
            </ListingCard>
          ))}
          
          {filteredListings.length === 0 && (
            <p>No food listings match your current filters.</p>
          )}
        </ListingsSection>
      </div>
    </MapContainer>
  )
}

export default FoodSharingMap