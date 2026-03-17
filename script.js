// script.js
// Recipe Data
const recipes = [
    {
        name: "Pancakes",
        category: "Breakfast",
        ingredients: ["bread", "milk", "egg"],
        instructions: "Mix ingredients and cook on pan.",
        image: "https://tse3.mm.bing.net/th/id/OIP.CFqJa8AUhqq_-ys5DGrT4wAAAA?pid=ImgDet&w=168&h=119&c=7&dpr=1.5&o=7&rm=3"
    },
    {
        name: "Chicken Sandwich",
        category: "Lunch",
        ingredients: ["bread", "chicken", "mayonnaise"],
        instructions: "Put chicken between bread slices.",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349"
    },
    {
        name: "Chocolate Cake",
        category: "Dessert",
        ingredients: ["flour", "cocoa", "sugar"],
        instructions: "Mix ingredients and bake in oven.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
    }
];
let favorites = [];
// Load favorites on page load
window.onload = function () {
    const data = JSON.parse(localStorage.getItem("favorites")) || [];
    favorites = data;
    favorites.forEach(displayFavorite);
};
// SEARCH FUNCTION
function searchRecipe() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const message = document.getElementById("message");
    const container = document.getElementById("recipeContainer");
    container.innerHTML = "";
    message.innerText = "";
    const checked = document.querySelectorAll(".catCheck:checked");
    const selected = Array.from(checked).map(cb => cb.value);
    if (input === "" && selected.length === 0) {
        message.innerText = "Please enter ingredient or select category";
        return;
    }
    const results = recipes.filter(recipe => {
        const ingredientMatch = input === "" || recipe.ingredients.some(i => i.includes(input));
        const categoryMatch = selected.length === 0 || selected.includes(recipe.category);
        return ingredientMatch && categoryMatch;
    });
    if (results.length === 0) {
        container.innerHTML = "<p>No recipes found</p>";
        return;
    }
    results.forEach(displayRecipe);
}
// DISPLAY RECIPE CARD
function displayRecipe(recipe) {
    const container = document.getElementById("recipeContainer");
    const card = document.createElement("div");
    card.className = "recipeCard";
    card.innerHTML = `
        <img src="${recipe.image}" onerror="this.src='https://via.placeholder.com/250'">
        <h3>${recipe.name}</h3>
        <p><b>Category:</b> ${recipe.category}</p>
        <p><b>Ingredients:</b> ${recipe.ingredients.join(", ")}</p>
        <button onclick="toggleInstructions(this)">View Instructions</button>
        <div class="instructions">${recipe.instructions}</div>
        <button onclick="addFavorite('${recipe.name}')">Add to Favorites</button>
    `;
    container.appendChild(card);
}
// TOGGLE INSTRUCTIONS
function toggleInstructions(button) {
    const instructions = button.parentNode.querySelector(".instructions");
    instructions.style.display = instructions.style.display === "block" ? "none" : "block";
}
// ADD TO FAVORITES
function addFavorite(name) {
    const recipe = recipes.find(r => r.name === name);
    if (favorites.some(f => f.name === name)) {
        alert("Already added!");
        return;
    }
    favorites.push(recipe);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    displayFavorite(recipe);
}
// DISPLAY FAVORITE CARD
function displayFavorite(recipe) {
    const container = document.getElementById("favoriteContainer");
    const card = document.createElement("div");
    card.className = "recipeCard";
    card.innerHTML = `
        <img src="${recipe.image}" onerror="this.src='https://via.placeholder.com/250'">
        <h3>${recipe.name}</h3>
        <button onclick="removeFavorite(this)">Remove</button>
    `;
    container.appendChild(card);
}
// REMOVE FROM FAVORITES
function removeFavorite(button) {
    const card = button.parentNode;
    const name = card.querySelector("h3").innerText;
    favorites = favorites.filter(f => f.name !== name);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    card.remove();
}