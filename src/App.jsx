import styles from "./App.module.css";
import Display from "./components/Display";
import ButtonContainer from "./components/ButtonContainer";
import { useState } from "react";

function App() {
  let [calVal, setCalVal] = useState("");
  const onButtonClick = (event) => {
    let buttonValue = event.target.innerText;

    if (buttonValue === "C") setCalVal("");
    else if (buttonValue === "=") {
      // /../ JS Regural Expression and ^checks  start
      if (/^[+\-*/]/.test(calVal)) {
        setCalVal("Invalid Operation");
        return;
      }
      try {
        let result = eval(calVal);
        if (!Number.isFinite(result)) {
          setCalVal("Invalid Operation");
          return;
        }
        setCalVal(result);
      } catch (error) {
        setCalVal("Invalid Operation");
      }
    } else {
      setCalVal(calVal + buttonValue);
    }
  };

  return (
    <div className={styles.calculator}>
      <Display value={calVal} />
      <ButtonContainer onButtonClick={(event) => onButtonClick(event)} />
    </div>
  );
}

export default App;
