import { useEffect, useState } from "react";
import {
  getCategories,
  getMeals,
  getMealsByCategory,
} from "../Services/ApiServices";
import { Link } from "react-router-dom";

export default function Homepage() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [Meals, setMeals] = useState([]);
  const [Lodding, setLodding] = useState(true);

  useEffect(() => {
    async function recieveCate() {
      const Cates = await getCategories();
      setCategories(Cates);
    }
    recieveCate();
    async function recieveMeals() {
      setLodding(true);
      if (selectedCategory === "All") {
        const meals = await getMeals();
        setMeals(meals);
      } else {
        const meals = await getMealsByCategory(selectedCategory);
        setMeals(meals);
      }
      setLodding(false);
    }
    recieveMeals();
  }, [selectedCategory]);

  return (
    <>
      <div className="container pt-5">
        <div>
          <h2 className="text-4xl font-bold bg-linear-to-r from-amber-900 via-amber-600 to-amber-100 bg-clip-text text-transparent">
            Learn, Cook, Eat Your Food
          </h2>
        </div>
        <div className="flex flex-wrap gap-4 my-10">
          <button
            className={`py-2 px-5 rounded-3xl font-semibold border ${
              selectedCategory === "All"
                ? "bg-black text-white"
                : "bg-gray-200 text-gray-500 border-gray-300 hover:bg-gray-50 hover:text-gray-700"
            }`}
            onClick={() => setSelectedCategory("All")}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.idCategory}
              className={`py-2 px-5 rounded-3xl duration-300 font-semibold border ${
                selectedCategory === category.strCategory
                  ? "bg-black text-white"
                  : "bg-gray-200 text-gray-500 border-gray-300 hover:bg-gray-50 hover:text-gray-700"
              }`}
              onClick={() => setSelectedCategory(category.strCategory)}
            >
              {category.strCategory}
            </button>
          ))}
        </div>
      </div>
      <div className="container">
        {Lodding && (
          <div className="flex justify-center items-center h-[300px]">
            <div className="size-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-x-8 gap-y-20 py-10">
          {Meals.map((meal) => (
            <div
              key={meal.idMeal}
              className="card flex flex-col justify-center items-center rounded-2xl group hover:scale-105 hover:shadow-2xl duration-400 bg-white px-3 pb-3"
            >
              <img
                className="rounded-full duration-400 group-hover:rotate-360 size-full px-4 -translate-y-10"
                src={meal.strMealThumb}
                alt={meal.strMeal}
              />
              <h2 className="font-bold text-xl text-center">{meal.strMeal}</h2>
              <div className="flex gap-2 text-emerald-600 text-center py-2">
                {meal.strArea && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 0 1-1.161.886l-.143.048a1.107 1.107 0 0 0-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 0 1-1.652.928l-.679-.906a1.125 1.125 0 0 0-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 0 0-8.862 12.872M12.75 3.031a9 9 0 0 1 6.69 14.036m0 0-.177-.529A2.25 2.25 0 0 0 17.128 15H16.5l-.324-.324a1.453 1.453 0 0 0-2.328.377l-.036.073a1.586 1.586 0 0 1-.982.816l-.99.282c-.55.157-.894.702-.8 1.267l.073.438c.08.474.49.821.97.821.846 0 1.598.542 1.865 1.345l.215.643m5.276-3.67a9.012 9.012 0 0 1-5.276 3.67m0 0a9 9 0 0 1-10.275-4.835M15.75 9c0 .896-.393 1.7-1.016 2.25"
                    />
                  </svg>
                )}
                {meal.strArea && <p>{meal.strArea}</p>}
              </div>
              <Link to={`/recipe/${meal.idMeal}`}>
                <button className="px-4 py-2 bg-emerald-500 text-white rounded-3xl">
                  View recipe
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
