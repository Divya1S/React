//Problem:
// function App() {
  
//   let counter = 15;

//   const incrementValue = () => {
//     console.log("clicked", counter);
//     counter = counter + 1;
//   }

//   return (
//     <>
//       <h2>Counter value: {counter}</h2>

//       <button onClick={incrementValue}>Increment: {counter}</button>
//       <br/>
//       <br/>
//       <button>Decrement</button>
//       <p>footer: {counter}</p>
//     </>
//   )
// }

// export default App

// *********************************************************
import { useState } from "react";
function App() {
  
  let [counter, setCounter] = useState(15);

  const incrementValue = () => {
    if (counter < 20) {
      setCounter(counter + 1);
      console.log("increased value");
    }
  }

  const decrementValue = () => {
    if (counter > 0) {
      setCounter(counter - 1);
      console.log("decreased value");
    }
  }

  return (
    <>
      <h2>Counter value: {counter}</h2>

      <button onClick={incrementValue}>Increment: {counter}</button>
      <br/>
      <br/>
      <button onClick={decrementValue}>Decrement: {counter}</button>
      <p>footer: {counter}</p>
    </>
  )
}

export default App