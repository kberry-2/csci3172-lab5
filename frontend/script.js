//Get elements from the page
const ingredientsInput = document.getElementById("ingredients");
const dietSelect = document.getElementById("diet");
const searchBtn = document.getElementById("searchBtn");
const statusDiv = document.getElementById("status");
const resultsDiv = document.getElementById("results");

//Function to show status messages
function setStatus(message, isError) {
  statusDiv.textContent = message;

  if (isError) {
    statusDiv.style.color = "red";
  } else {
    statusDiv.style.color = "green";
  }
}

//Display recipes
function renderRecipes(recipes) {
  resultsDiv.innerHTML = "";

  for (let i = 0; i < recipes.length; i++) {
    const recipe = recipes[i];
    const card = document.createElement("div");
    card.className = "recipe-card";

    let ingredientList = "";

    for (let j = 0; j < recipe.ingredients.length && j < 8; j++) {
      ingredientList += "<li>" + recipe.ingredients[j].original + "</li>";
    }

    //Basic recipe info
    card.innerHTML = `
      <h2>${recipe.title}</h2>
      <img src="${recipe.image}" alt="Photo of ${recipe.title}">
      <p>Ready in: ${recipe.readyInMinutes || "N/A"} minutes</p>
      <p>Vegetarian: ${recipe.vegetarian ? "Yes" : "No"}</p>
      <p>Vegan: ${recipe.vegan ? "Yes" : "No"}</p>
      <p>Gluten Free: ${recipe.glutenFree ? "Yes" : "No"}</p>

      <h3>Ingredients</h3>
      <ul>${ingredientList}</ul>

      <p>
        <a href="${recipe.sourceUrl}" target="_blank">
          View Full Recipe
        </a>
      </p>
    `;

    resultsDiv.appendChild(card);
  }
}

async function searchRecipes() {
  const ingredients = ingredientsInput.value.trim();
  const diet = dietSelect.value;

  //Input validation
  if (!ingredients) {
    setStatus("Please enter at least one ingredient.", true);
    resultsDiv.innerHTML = "";
    return;
  }

  try {

    setStatus("Searching for recipes...");
    resultsDiv.innerHTML = "";

    //Call backend API
    const response = await fetch(
      "/api/recipes?ingredients=" + encodeURIComponent(ingredients) +
      "&diet=" + encodeURIComponent(diet)
    );

    const data = await response.json();
    if (data.error) {
      setStatus(data.error, true);
      return;
    }

    //Show results
    renderRecipes(data.recipes);
    setStatus("Found " + data.recipes.length + " recipe(s).");
  } catch (err) {
    setStatus("Could not fetch recipes.", true);
  }
}
searchBtn.addEventListener("click", searchRecipes);