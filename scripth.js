const searchBtn = document.getElementById("searchBtn");
const ingredientInput = document.getElementById("ingredientInput");
const recipesContainer = document.getElementById("recipes");

// ⚡ Replace with your own API key from Spoonacular
const API_KEY = "YOUR_SPOONACULAR_API_KEY";

searchBtn.addEventListener("click", () => {
  const ingredients = ingredientInput.value.trim();

  if (!ingredients) {
    alert("Please enter some ingredients!");
    return;
  }

  fetchRecipes(ingredients);
});

async function fetchRecipes(ingredients) {
  recipesContainer.innerHTML = "<p>Loading recipes...</p>";

  try {
    const response = await fetch(
      `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredients}&number=10&apiKey=${API_KEY}`
    );

    const data = await response.json();
    displayRecipes(data);
  } catch (error) {
    console.error(error);
    recipesContainer.innerHTML = "<p>Something went wrong. Please try again.</p>";
  }
}

function displayRecipes(recipes) {
  if (recipes.length === 0) {
    recipesContainer.innerHTML = "<p>No recipes found. Try different ingredients.</p>";
    return;
  }

  recipesContainer.innerHTML = "";

  recipes.forEach(recipe => {
    const recipeCard = document.createElement("div");
    recipeCard.classList.add("recipe-card");

    recipeCard.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.title}">
      <div class="recipe-content">
        <h3>${recipe.title}</h3>
        <a href="https://spoonacular.com/recipes/${recipe.title.replace(/ /g, "-")}-${recipe.id}" target="_blank">
          View Recipe
        </a>
      </div>
    `;

    recipesContainer.appendChild(recipeCard);
  });
}
