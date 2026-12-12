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
// import { useState } from "react";
// function App() {
  
//   const [counter, setCounter] = useState(15);

//   const incrementValue = () => {
//     if (counter < 20) {
//       setCounter(counter + 1);
//       console.log("increased value");
//     }
//   }

//   const decrementValue = () => {
//     if (counter > 0) {
//       setCounter(counter - 1);
//       console.log("decreased value");
//     }
//   }

//   return (
//     <>
//       <h2>Counter value: {counter}</h2>

//       <button onClick={incrementValue}>Increment: {counter}</button>
//       <br/>
//       <br/>
//       <button onClick={decrementValue}>Decrement: {counter}</button>
//       <p>footer: {counter}</p>
//     </>
//   )
// }

// export default App

// ***********************************************************

//React interview question about: State batching and how React processes state updates
// import { useState } from "react";
// function App() {
  
//   const [counter, setCounter] = useState(15);

//   const incrementValue = () => {
//     if (counter < 50) {
//       setCounter(counter + 1);
//       setCounter(counter + 1);
//       setCounter(counter + 1);
//       setCounter(counter + 1);
//       console.log("increased value");
//     }
//   }

//   const decrementValue = () => {
//     if (counter > 0) {
//       setCounter(counter - 1);
//       console.log("decreased value");
//     }
//   }

//   return (
//     <>
//       <h2>Counter value: {counter}</h2>

//       <button onClick={incrementValue}>Increment: {counter}</button>
//       <br/>
//       <br/>
//       <button onClick={decrementValue}>Decrement: {counter}</button>
//       <p>footer: {counter}</p>
//     </>
//   )
// }

// export default App

// ----------------------------------------------------------

// 1. What happens when you click Increment?
// Initially:
// const [counter, setCounter] = useState(15);
// So, counter = 15
// Now look at your increment function:
// const incrementValue = () => {
//   if (counter < 50) {
//     setCounter(counter + 1);
//     setCounter(counter + 1);
//     setCounter(counter + 1);
//     setCounter(counter + 1);
//     console.log("increased value");
//   }
// }

// You might think:
// First call: 15->16
// Second call: 16->17
// Third call: 17->18
// Fourth call: 18->19
// But that is not what happens!

// The important concept is that counter is a snapshot of the state from the current render.

// All four calls use the same value of counter, which is 15.
// Statement	  Calculation	State update requested
// First call	15 + 1	    16
// Second call	15 + 1	    16
// Third call	15 + 1	    16
// Fourth call	15 + 1	    16

// All four calls request that React update the state to 16.

// React batches these updates inside the event handler and processes the resulting state update. Therefore, the final counter value is 16.

// 2. How do you make the counter display 19?
// Use the functional updater form of setCounter.
// const incrementValue = () => {
//   if (counter < 50) {
//     setCounter(prev => prev + 1);
//     setCounter(prev => prev + 1);
//     setCounter(prev => prev + 1);
//     setCounter(prev => prev + 1);
//   }
// }

// Notice the difference:
// setCounter(counter + 1);
// Here, you calculate the next state using the counter value from the current render.

// But:
// setCounter(prev => prev + 1);
// Here, React passes the latest pending state to the updater function.

// Let's dry-run it:
// Updater call	Previous state	New state
// First	        15	            16
// Second	      16	            17
// Third	        17	            18
// Fourth	      18	            19

// React processes these updater functions in sequence, even though it batches the updates into a render.

// ---------------------------------------------------------
// Interviewer: What will happen when you click the Increment button? Will the counter become 19 or 16?

// Your answer:

// "The counter will become 16, not 19.

// This happens because React batches state updates, and the counter variable inside the event handler represents the state snapshot from the current render.

// Since all four setCounter(counter + 1) calls use the same initial value of 15, each call requests an update to 16.

// To increment the counter four times, I would use the functional updater form: setCounter(prev => prev + 1). This ensures each update receives the latest pending state, resulting in a final value of 19.

// This demonstrates the difference between passing a calculated state value and passing an updater function to a React state setter."

// *******************************************************

//Then How do you make the counter display 19?
//Solution:

import { useState } from "react";
function App() {
  
  const [counter, setCounter] = useState(15);

  const incrementValue = () => {
    if (counter < 50) {
      setCounter(prev => prev + 1);
      setCounter(prev => prev + 1);
      setCounter(prev => prev + 1);
      setCounter(prev => prev + 1);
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
