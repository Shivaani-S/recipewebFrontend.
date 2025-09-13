console.log("JS is working!");


function searchRecipes() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let recipes = document.querySelectorAll(".recipe-card");

    recipes.forEach(recipe => {
        let title = recipe.querySelector("h3").innerText.toLowerCase();
        if (title.includes(input)) {
            recipe.style.display = "block";  // Show matching recipes
        } else {
            recipe.style.display = "none";   // Hide non-matching recipes
        }
    });
}
