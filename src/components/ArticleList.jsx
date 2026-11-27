// Lopps through the posts array and renders an <articl/> for ach item .

//post array : [post 1, Post 2, Post 3].... all  <article/>
import React from "react"
import Article from "./Article";

function ArticleList({posts}) {
    const articleCards = posts.map((posts) => (
        <Article
        key={posts.id}
        title={posts.title}
        date={posts.date}
        preview={posts.preview}
        />
    ));
    return <main>{articleCards}</main>
}

export default ArticleList;

//Key Prop  : key={post.id} is required by the React on the outtermost  element inside  a .map () loop .