import { useState, useRef, useEffect } from "react";
import CloudeRecipe from "./CloudeRecipe.jsx";
import IngredientsList from "./IngredientsList.jsx";
import LoadingSpinner from "./LoadingSpinner.jsx";
import { getRecipeFromChefClaude } from '../ai.js'

export default function MainContent() {
    const [ingredients, setIngredients] = useState(
        ["chicken", "all the main spices", "corn", "heavy cream", "pasta"]
    )
    const [recipeIngredientsCount, setRecipeIngredientsCount] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [recipe, setRecipe] = useState('');
    const recipeSection = useRef(null);

    useEffect(() => {
        if( recipe !== '' && recipeSection.current !== null ) { // or ( recipe && recipeSection )
            recipeSection.current.scrollIntoView({
                behavior: 'smooth'
            });
        }
    }, [recipe])

    // old way, using onSubmit={addIngredient}
    // function addIngredient(event) {
    //     event.preventDefault(); // so we don't get name => ingredient in url
    //     const formData = new FormData(event.currentTarget);
    //     const newIngredient = formData.get('ingredient');
    //
    //     setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    // }

    function addIngredient(formData) {
        // const data = Object.fromEntries(formData) // getting all inputs from form in form of an object
        // const newIngredient = data.ingredient;
        const newIngredient = formData.get('ingredient');

        const ingredientsArray = newIngredient
            .split(',')
            .map(item => item.trim())
            .filter(item => item.length > 0);

        setIngredients(prevIngredients => {

            const newUniqueIngredients = ingredientsArray.filter(
                ingredient => !prevIngredients.includes(ingredient)
            );

            return [...prevIngredients, ...newUniqueIngredients];
        });
    }

    async function getRecipe() {
        setIsLoading(true);
        try {
            const recipe = await getRecipeFromChefClaude(ingredients);
            setRecipe(recipe);
            setRecipeIngredientsCount(ingredients.length);
        } catch (error) {
            console.error('Error getting recipe:', error);
        } finally {
            setIsLoading(false);
        }
    }

    function startOver() {
        setIngredients([]);
        setRecipe(null);
        setRecipeIngredientsCount(0);
    }

    return (
        <main>
            <form action={addIngredient} className="add-ingredient-form">
                <input
                    type="text"
                    placeholder="add at least 4 ingredients ( either one by one, or multiple separated by comma )"
                    aria-label="Add ingredient"
                    name="ingredient"
                />
                <button>Add ingredient</button>
            </form>

            { ingredients.length > 0 &&
                <IngredientsList
                    ref={ recipeSection }
                    ingredients={ ingredients }
                    getRecipe={ getRecipe }
                    isDisabled={ ingredients.length === recipeIngredientsCount }
                />
            }

            { isLoading && (
                <LoadingSpinner />
            )}

            { !isLoading && recipe &&
                <CloudeRecipe
                    recipe = { recipe }
                    startOver = { startOver }
                />
            }

        </main>
    )
}
//TODO add posibility to remove ingredient
//TODO add favicon
