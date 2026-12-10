// ******* Creating CustomReact Version 1 ***********
// function customRender(reactElement, container) {
//     const domElement = document.createElement(reactElement.type);
//     domElement.innerHTML = reactElement.children;
//     domElement.setAttribute('href', reactElement.props.href);
//     domElement.setAttribute('target', reactElement.props.target);
//     container.appendChild(domElement);
// }

// //Now we will see how React looks under the hood 
// const reactElement = {
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     children: 'Click me to visit Google'
// }

// const mainContainer = document.querySelector('#root');

// customRender(reactElement, mainContainer)


// ******* Creating CustomReact Version 2 ***********
function customRender(reactElement, container) {
    const domElement = document.createElement(reactElement.type);
    domElement.innerHTML = reactElement.children;
    for (const prop in reactElement.props) {
        if (prop === 'children') continue;
        domElement.setAttribute(prop, reactElement.props[prop]);
    }
    container.appendChild(domElement);
}

//Now we will see how React looks under the hood 
const reactElement = {
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    children: 'Click me to visit Google'
}

const mainContainer = document.querySelector('#root');

customRender(reactElement, mainContainer)

// ********************************************************
// // Notes:
// // reactElement
// // This is JS object that describes the HTML element we want to create.
// // For eg, it might describe:
// // 1. Which HTML element to create(a, h1, p, etc)
// // 2. Which properties to add (href, target, etc)
// // 3. What content should appear inside it.

// container
// This is the HTML element where we want to insert our newly created element.
// In our example, the container will be:
// <div id="root"></div>

// Creating an HTML element
// const domElement = document.createElement(reactElement.type);
// document
// document represents the current webpage's HTML document.
// JavaScript uses it to interact with the webpage.

// createElement()
// This is a built-in JS DOM method that creates a new HTML element.
// Eg:
// document.createElement('h1');
// This creates an HTML element equivalent to:
// <h1></h1>
// It does not automatically add this element to the webpage. It only creates the element in memory.

// Now look at our original code:
// document.createElement(reactElement.type);
// Remember, reactElement is an object, and its type property tells us which HTML element to create.

// reactElement.type = 'a';
// document.createElement('a');
// The newly created element is stored in:
// const domElement
// At this point, we have an empty anchor element:
// <a></a>

// Line 2: Adding content inside the element
// domElement.innerHTML = reactElement.children;
// innerHTML is a property that lets us read or change the HTML content inside an element.
// For example:
// const heading = document.createElement('h1');
// heading.innerHTML = 'Hello World';
// Now the element looks like this:
// <h1>Hello World</h1>

// In our original code:
// domElement.innerHTML = reactElement.children;
// We are taking the children property from our JavaScript object and inserting it inside the newly created HTML element.

// Our object contains:
// children: 'Click me to visit Google'
// So now the element looks like:
// <a>Click me to visit Google</a>
// Notice that we are not writing the text directly inside customRender(). Instead, we are getting the text dynamically from the object.

// Line 3: Adding the href attribute
// domElement.setAttribute('href', reactElement.props.href);
// setAttribute() is a DOM method used to add an HTML attribute to an element.
// syntax:
// element.setAttribute('attributeName', 'attributeValue');
// for eg:
// const link = document.createElement('a');
// link.setAttribute('href', 'https://google.com');
// This produces:
// <a href="https://google.com"></a>

// Now let's understand our original line:
// domElement.setAttribute('href', reactElement.props.href);
// Here:
// - 'href' is the attribute name.
// - reactElement.props.href provides the attribute value.

// Our object contains:
// props: {
//     href: 'https://google.com',
//     target: '_blank'
// }
// Thus:
// reactElement.props.href
// returns
// 'https://google.com'

// So the resulting HTML element becomes:
// <a href="https://google.com">Click me to visit Google</a>

// Line 4: Adding the target attribute
// domElement.setAttribute('target', reactElement.props.target);
// The target attribute specifies where the linked page should open.
// Our object contains:
// target: '_blank'
// _blank means open the link in a new browsing context, usually a new tab.
// <a href="https://google.com" target="_blank">
//     Click me to visit Google
// </a>

// //Imp Line
// Line 5: Adding the element to the webpage
// container.appendChild(domElement);

// appendChild() is a DOM method that inserts an element inside another element, as its child.

// For eg:
// const parent = document.querySelector('#root');
// const heading = document.createElement('h1');
// heading.innerHTML = 'Hello World';
// parent.appendChild(heading);

// The result in the webpage is:

// <div id="root">
//     <h1>Hello</h1>
// </div>

// In our original code:
// - container represents <div id="root"></div>.
// - domElement represents the anchor element we created earlier.
// container.appendChild(domElement);
// inserts the anchor element inside the root div.

// 3. Understanding the reactElement object
// const reactElement = {
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     children: 'Click me to visit Google'
// };

// This is simply a regular JavaScript object.
// It has three properties
// Think of this object as instructions for creating an HTML element.
// It doesn't create the actual HTML element by itself. The customRender() function reads this object and creates the element.

// 4. Getting the root element
// const mainContainer = document.querySelector('#root');
// Let's understand this.
// document.querySelector() is a DOM method that selects an HTML element using a CSS selector.

// eg: 
// document.querySelector('#root');
// Here, #root means select the element whose ID is root.

// Our HTML file contains:
// <div id="root"></div>
// Therefore, mainContainer now references that div.

// 5. Calling the customRender function

// customRender(reactElement, mainContainer);
// This calls our function and passes two arguments:
// reactElement: The JS object describing the element 
// mainContainer: The root div where we want to insert the element 

// Inside the function:
// function customRender(reactElement, container)
// The arguments are received as:
// - reactElement receives the object.
// - container receives the root div.

// The function then creates an anchor, inserts its text, adds its attributes, and appends it to the root.