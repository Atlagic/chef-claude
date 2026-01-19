import ReactMarkdown from 'react-markdown'
export default function CloudeRecipe(props) {

    return (
        <section>
            <h2>Chef Claude Recommends:</h2>
            <article className="suggested-recipe-container" aria-live="polite">
                <ReactMarkdown>
                    { props.recipe }
                </ReactMarkdown>
                <button onClick={props.startOver} className="start-over-btn">
                    Start Over
                </button>
            </article>
        </section>
    )
}
