import React from "react"
function Article ({title, date = "January 1, 1970", preview}) {
    return (
        <article>
            <h3>{title}</h3>
            <small>{date}</small>
            <p>{preview}</p>
        </article>
    );
}

export default Article;

//fallback date : if apost in blog .jsis missing "date = januari 1 1970 " ....it automatcally fills it 
