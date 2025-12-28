sa
import React, { useEffect, useState } from "react";
import { getMealDetails } from "../Services/ApiServices";
import { useNavigate, useParams } from "react-router-dom";
export default function Mealdetails() {
  const [Meal, setMeal] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function getDetails() {
      const Details = await getMealDetails(id);
      setMeal(Details[0]);
    }
    getDetails();
  }, [id]);
  if (!Meal) return null;
  return (
    <>
      <div className="details p-3">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="img">
              <h2 className="font-bold p-3 text-4xl">{Meal.strMeal}</h2>
              <img src={Meal.strMealThumb} alt="***" className="rounded-lg " />
              <div className="flex gap-5 justify-center items-center p-7">
                <button className="px-4 py-2 bg-red-500 text-white font-semibold hover:bg-red-600 transition duration-300 hover:scale-105 rounded-xl">
                  <a href={Meal.strYoutube} target="_blank">
                    Youtube
                  </a>
                </button>
                <button className="px-4 py-2 bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition duration-300 hover:scale-105 rounded-xl">
                  <a href={Meal.strYoutube} target="_blank">
                    Source
                  </a>
                </button>
              </div>
            </div>
            <div className="reciperules lg:mt-10 py-5">
              <p className="font-semibold leading-relaxed tracking-wide">
                {Meal.strInstructions}
              </p>
            </div>
            <div className="ingrediant bg-white rounded-2xl p-4 text-center h-fit">

              <table className="w-full">

                <thead>
                  <tr>
                    <th className="text-xl font-bold pb-3 border-b-2 border-gray-500">
                      Ingredients
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {(() => {
                    const rows = [];
                    for (let i = 1; i <= 20; i++) {
                      const ingredient = Meal[`strIngredient${i}`];
                      const measure = Meal[`strMeasure${i}`];
                      if (!ingredient || ingredient.trim() === "") continue;
                      rows.push(
                        <tr key={i} className="border-b border-gray-300">
                          <td className="py-2 flex justify-between">
                            <span>{ingredient}:</span>
                            <span>{measure}</span>
                          </td>
                        </tr>
                      );
                    }
                    return rows;
                  })()}
                </tbody>

              </table>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}
