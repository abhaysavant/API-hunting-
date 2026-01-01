import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://recipes-58768-default-rtdb.firebaseio.com/.json')
      .then(response => response.json())
      .then(data => {
        if (data) {
          const recipeList = Object.values(data)
          setRecipes(recipeList)
        }
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) return <div>Loading recipes...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div className="app">
      <h1>Recipes</h1>
      <div className="recipes">
        {recipes.map((recipe, index) => (
          <div key={index} className="recipe-card">
            <h2>{recipe.name || 'Recipe Name'}</h2>
            <p><strong>Cuisine:</strong> {recipe.cuisine || 'Not specified'}</p>
            <p><strong>Difficulty:</strong> {recipe.difficulty || 'Not specified'}</p>
            <p><strong>Cook Time:</strong> {recipe.cookTime || 'Not specified'}</p>
            <p><strong>Calories:</strong> {recipe.calories || 'Not specified'}</p>
            <h3>Ingredients:</h3>
            <ul>
              {recipe.ingredients ? recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>) : <li>No ingredients listed</li>}
            </ul>
            <h3>Instructions:</h3>
            <p>{recipe.instructions || 'No instructions'}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
