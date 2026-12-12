import { useState } from "react"

function App() {

  const [color, setColor] = useState("olive");

  return (
    <>
      <div className="w-full h-screen duration-200"
       style={{backgroundColor: color}}
      ></div>

      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          <button onClick={()=>setColor("red")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "red"}}>Red</button>
          <button onClick={()=>setColor("blue")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "blue"}}>Blue</button>
          <button onClick={()=>setColor("green")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "green"}}>Green</button>
          <button onClick={()=>setColor("hotpink")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "hotpink"}}>Pink</button>
          <button onClick={()=>setColor("orange")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "orange"}}>Orange</button>
          <button onClick={()=>setColor("brown")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "brown"}}>Brown</button>
        </div>
      </div>
    </>
  )
}

export default App

// What it does: onClick is a React event handler prop. You give it a function, and React runs that function when the button is clicked.
{/* <button onClick={() => setColor("red")}>Red</button> */}
// Why we used it: each button has to change the background, so each click updates the color state.

// What happens on a click

// 1.You click Red, and React runs () => setColor("red").
// 2.setColor asks React to update color and re-render App.
// 3. On that render, color is "red", so style={{backgroundColor: color}} makes the background red.
// 4. duration-200 makes the change fade over 200ms.

// Why we need the arrow function???
// onClick={() => setColor("red")} : Correct way, runs only on click

//onClick={setColor("red")} : Wrong way, runs during every render, causing a "Too many re-renders" error

// onClick={setColor} : 	Wrong way, runs on click, but color becomes the event object, not a colour name

// Rule: onClick needs a function, not the result of calling one. If a function needs no arguments, you can pass it directly, like onClick={handleClick}.

// Other important points
// Why useState: changing a normal variable doesn't make React re-render, so the screen wouldn't update.

// Timing: color doesn't change on the line right after setColor("red"). The new value arrives on the next render.

// Double braces in style={{ }}: the outer pair means "JavaScript here", and the inner pair is the object. CSS names become camelCase, like backgroundColor.

// Suggested changes
// 1. Use .map(): your six buttons differ only by colour, so you can use list rendering again. Put the array above function App():


// const colors = ["red", "blue", "green", "pink", "orange", "brown"];
// Then replace lines 15-20 with:


// {colors.map((c) => (
//   <button
//     key={c}
//     onClick={() => setColor(c)}
//     className="outline-none px-4 py-1 rounded-full text-white shadow-lg capitalize"
//     style={{ backgroundColor: c }}
//   >
//     {c}
//   </button>
// ))}
// Adding a new colour then means adding one word to the array.

// 2. Remove outline-none: it hides the outline that shows keyboard users which button is selected.

// 3. Check the Pink button: white text on pink is hard to read, so a darker shade like "hotpink" or "deeppink" would work better.

// Notes:
// Built Background Changer with useState and onClick, added notes on event handlers

// - Stored the background colour in state and applied it with inline style
// - Added six colour buttons that update the state on click
// - Fixed the button bar at the bottom centre using Tailwind
// - Added notes on why onClick needs an arrow function