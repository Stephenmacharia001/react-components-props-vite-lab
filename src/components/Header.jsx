import React from "react";

function Header({name}) {
    return (
        <header>
            <h1>{name}</h1>
        </header>
    );
}

export default Header;
//{name} extracts prop.name directly in the function parameter 
