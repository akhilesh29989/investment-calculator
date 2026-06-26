import Header from "./components/Header";
import React, { useState } from "react";
import UserInput from "./components/UserInput";
import Results from "./components/Results";

function App() {

  const[userInput, setUserInput] = useState({
        initialInvestment:10000,
        annualInvestment :1200,
        expectedReturn :6,
        duration:10
    })

    const inputisValid = userInput.duration >=1

    function handleChange(inputIdentifier, newValue){
         setUserInput((prevUserInput) => {
               return {
                ...prevUserInput,
                [inputIdentifier]: +newValue
               }
         })
    }

  return (
    <>
    <Header />
    <UserInput userInput={userInput} onChange={handleChange}/>
     {!inputisValid && <p id="result">Duration input must be greater then 0</p>}
    {inputisValid && <Results input={userInput}  />}
    </>
    
  )
}

export default App
