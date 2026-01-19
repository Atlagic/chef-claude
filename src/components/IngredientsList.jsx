export default function IngredientsList(props) {
    const ingredientsList = props.ingredients.map((ingredient) => {
        return ( <li key={ingredient}>{ingredient}</li> )
    })

    return (
        <section>
            <h2>Ingredients on hand:</h2>
            <ul className="ingredients-list" aria-live="polite">
                { ingredientsList }
            </ul>
            { props.ingredients.length > 3 &&
                <div className="get-recipe-container">
                    <div ref={props.ref} >
                        <h3>Ready for a recipe?</h3>
                        <p>Generate a recipe from your list of ingredients.</p>
                    </div>
                    <div className="">
                        <button
                            onClick={ props.getRecipe }
                            disabled={ props.isDisabled }
                        >
                            Get a recipe
                        </button>
                        { props.isDisabled &&
                            <p> Add more ingredients or start over</p>
                        }
                    </div>
                </div>
            }
        </section>
    )
}

// if you want to get rid of the eslint error:
// import { forwardRef } from 'react';
//
// const IngredientsList = forwardRef(({ ingredients, getRecipe, isDisabled }, ref) => {
//     const ingredientsList = ingredients.map((ingredient) => {
//         return ( <li key={ingredient}>{ingredient}</li> )
//     })
//
//     return (
//         <section>
//             <h2>Ingredients on hand:</h2>
//             <ul className="ingredients-list" aria-live="polite">
//                 { ingredientsList }
//             </ul>
//             { ingredients.length > 3 &&
//                 <div className="get-recipe-container">
//                     <div ref={ref} >
//                         <h3>Ready for a recipe?</h3>
//                         <p>Generate a recipe from your list of ingredients.</p>
//                     </div>
//                     <div className="">
//                         <button
//                             onClick={ getRecipe }
//                             disabled={ isDisabled }
//                         >
//                             Get a recipe
//                         </button>
//                         { isDisabled &&
//                             <p> Add more ingredients or start over</p>
//                         }
//                     </div>
//                 </div>
//             }
//         </section>
//     )
// });
//
// export default IngredientsList;
