import React from "react";
import ReactDOM from "react-dom/client"
// const element = React.createElement(
//   "div",
//   {},
//   React.createElement("h1", {}, "Hello Coder Army"),
//   React.createElement("h2", {}, "This is the unordered list"),
//   React.createElement(
//     "ul",
//     {},
//     React.createElement("li", {}, "HTML"),
//     React.createElement("li", {}, "CSS"),
//     React.createElement("li", {}, "JavaScript"),
//     React.createElement("li", {}, "Git"),
//     React.createElement("li", {}, "TypeScript")
//   )
// );

// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(element);


const element = React.createElement(
  "h1",
  { key: "heading", id: "first", style: { backgroundColor: "green" } },
  "Hello Coder Army"
);

const element2 = React.createElement(
  "h2",
  { key: "subheading" },
  "this is the unorder list"
);

// jsx

const age=10;

const element3=(
    <>

    <h1>"Hello day03 of react,learnt about,parcel,npx,babel,jsx" {age}</h1>
    <h1>"Hello day03 of react,learnt about,parcel,npx,babel,jsx" {age}</h1>
    
    
    </>

         

)

const div1 = React.createElement("div", {}, [element, element2]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(element3);




