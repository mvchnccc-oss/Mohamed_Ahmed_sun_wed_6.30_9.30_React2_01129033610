import axios from "axios";
// apper win i tab all (Done)
export async function getMeals() {
    const res = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/search.php?s="
    );
    return res.data.meals;
}
// display category tabs and get category name (Done)
export async function getCategories() {
    const res = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
    );
    return res.data.categories;
}
// print recipes by category (Done)
export async function getMealsByCategory(category) {
    const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
    return res.data.meals;
}
// light box details (progress)
export async function getMealDetails(id) {
    const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    return res.data.meals;
}
