// React Notes: Using {} for Variables in JSX
// In React, curly braces {} are used inside JSX to write JavaScript expressions.

// They allow us to bring JavaScript values and calculations into our HTML-like JSX code.
// 1. Using a variable inside JSX
// Your code:

// function App() {
//     const username = "Divya Rajput";
  
//     return (
//       <>
//         <Chai />
//         <h1>Practicing React | {username}</h1>
//         <p>Test Para</p>
//       </>
//     );
//   }
  
// export default App;

//   How {username} works:
//   1. const username = "Divya Rajput" creates a JavaScript variable.
//   2. {username} tells React to evaluate the JavaScript variable.
//   3. React displays the variable's value inside the <h1> element.

// Output:
// Practicing React | Divya Rajput
// Test Para

// 2. Different ways to use {}
// A. Display a variable

// const name = "Divya";

// return <h1>Hello {name}</h1>;

// Output: Hello Divya

// B. Perform calculations

// const a = 10;
// const b = 20;

// return <h1>Sum: {a + b}</h1>;

// Output: Sum: 30

// C. Use JavaScript expressions
// const isLoggedIn = true;

// return <h1>{isLoggedIn ? "Welcome Back!" : "Please Login"}</h1>;

// Output: Welcome Back!

// D. Call a JavaScript function
// function greet() {
//     return "Hello Divya";
//   }
  
// return <h1>{greet()}</h1>;

// E. Display an array using map()
// const fruits = ["Apple", "Mango", "Banana"];

// return (
//   <ul>
//     {fruits.map((fruit) => (
//       <li key={fruit}>{fruit}</li>
//     ))}
//   </ul>
// );

// React displays all three fruits as list items.

function Curly() {
    const fruits = ["Apple", "Mango", "Banana"];
  
    return (
      <ul>
        {fruits.map((fruit) => (
            <li key={fruit}>{fruit}</li>
        ))}
      </ul>
    );
  }
  
export default Curly;

// 3. Important rules to remember
// {} : Used to embed JavaScript expressions inside JSX.
// {username} : Displays the value stored in a variable.
// {a + b} : Evaluates a calculation.
// {greet()} : Calls a JavaScript function.
// {condition ? A : B} : Displays content based on a condition.

// Important: You can write JavaScript expressions inside JSX, but not regular JavaScript statements such as if, for, or const declarations directly.

// For example:
// // Correct
// <h1>{10 + 20}</h1>

// // Incorrect
// <h1>{const x = 10}</h1>
