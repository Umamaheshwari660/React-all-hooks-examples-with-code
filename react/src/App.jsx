// 1.Usestate

// import React, { useState } from "react";

// function Counter() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <h2>Count: {count}</h2>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
    
//     </div>
//   );
// }

// export default Counter; 


// 2.Useeffect

// import React, { useState, useEffect } from "react";

// function Message() {
//   const [message, setMessage] = useState("Hello!");

//   useEffect(() => {
//     console.log("Message updated:", message);
//   }, [message]);

//   return (
//     <div>
//       <input value={message} onChange={(e) => setMessage(e.target.value)} />
//       <p>{message}</p>
//     </div>
//   );
// }

// export default Message; 



// 3.useContext
// import React, { createContext, useContext } from "react";

// const ThemeContext = createContext("light");

// function DisplayTheme() {
//   const theme = useContext(ThemeContext);
//   return <h2>Current Theme: {theme}</h2>;
// }

// function App() {
//   return (
//     <ThemeContext.Provider value="dark">
//       <DisplayTheme />
//     </ThemeContext.Provider>
//   );
// }

// export default App;




// 4.custom hook

// <!-- To make it a Custom Hook Example, do this 👇 -->
// <!-- Step 1: Create a file named useCounter.js -->
// import { useState } from "react";

// function useCounter(initialValue = 0) {
//   const [count, setCount] = useState(initialValue);

//   const handleIncre = () => setCount(count + 10);
//   const handleDecre = () => setCount(count - 10);
//   const handleReset = () => setCount(0);

//   return { count, handleIncre, handleDecre, handleReset };
// }

// export default useCounter;

// <!-- Step 2: Use it inside your App.js -->
// import React from "react";
// import useCounter from "./useCounter";

// const App = () => {
//   const { count, handleIncre, handleDecre, handleReset } = useCounter(0);

//   return (
//     <div>
//       <h1>COUNTER APP WITH CUSTOM HOOK</h1>
//       <h2>{count}</h2>
//       <button onClick={handleIncre}>+</button>
//       <button onClick={handleDecre}>-</button>
//       <button onClick={handleReset}>Reset</button>
//     </div>
//   );
// };

// export default App;

//  5.useRef
// import React, { useRef } from "react";

// function InputFocus() {
//   const inputRef = useRef();

//   const focusInput = () => {
//     inputRef.current.focus();
//   };

//   return (
//     <div>
//       <input ref={inputRef} type="text" placeholder="Click the button to focus" />
//       <button onClick={focusInput}>Focus Input</button>
//     </div>
//   );
// }

// export default InputFocus;


//  6.useReducer
// import React, { useReducer } from "react";

// function CounterReducer() {
//   const reducer = (state, action) => {
//     if (action === "add") return state + 1;
//     if (action === "sub") return state - 1;
//     return state;
//   };

//   const [count, dispatch] = useReducer(reducer, 0);

//   return (
//     <div>
//       <h2>{count}</h2>
//       <button onClick={() => dispatch("add")}>+</button>
//       <button onClick={() => dispatch("sub")}>-</button>
//     </div>
//   );
// }

// export default CounterReducer;



//  7.useMemo

// import React, { useState, useMemo } from "react";

// function ExpensiveCalculation() {
//   const [num, setNum] = useState(0);

//   const double = useMemo(() => {
//     console.log("Calculating...");
//     return num * 2;
//   }, [num]);

//   return (
//     <div>
//       <h2>Number: {num}</h2>
//       <h2>Double: {double}</h2>
//       <button onClick={() => setNum(num + 1)}>Increase</button>
//     </div>
//   );
// }

// export default ExpensiveCalculation;

//  8.useCallback
// import React, { useState, useCallback } from "react";

// function App() {
//   const [count, setCount] = useState(0);


//   const handleIncrement = useCallback(() => {
//     setCount((prev) => prev + 1);
//   }, []); 

//   return (
//     <div>
//       <h2>Count: {count}</h2>
//       <button onClick={handleIncrement}>Increase</button>
//     </div>
//   );
// }

// export default App;
