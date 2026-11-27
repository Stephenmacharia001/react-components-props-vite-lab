import  React from "react";
function About({ image = "https://placeholder.com", about}) {
    return (
        <aside>
            <img src={image} alt="blog logo" />
            <p>{about}</p>
        </aside>
    );
}

export default About;
//Default prop //image = "https://placeholder.com"acts as a fallback if no image URL is passed down 

//Accessibilty alt="blog logo" ensures dscreen readers can describe the image
