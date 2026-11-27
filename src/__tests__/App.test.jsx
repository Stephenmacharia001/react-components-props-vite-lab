import { render, screen } from "@testing-library/react";
import App from "./components/App";
import blogData from "./data/blog";

test("renders blog name, about text and articles from props", () => { render(<App/>);

// verify Header renders blog name 

const headerElement = screen.getByRole("heading", {name: blogData.name});
expect(headerElement).toBeInTheDocument();

//verfy about renders image wth alt text and bio 

const logoImage = screen.getByAltText("blog logo");
expect(logoImage).toHaveAttribute("src", blogData.image);
expect(screen.getByText(blogData.about)).toBeInTheDocument();

//verify ArticleList renders post titles and default data fallback 

expect(screen.getByText("Components101")).toBeInTheDocument();

expect(screen.getByText("January 1, 1970")).toBeInTheDocument();
});