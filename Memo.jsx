import { useState, useMemo } from "react";

function Memo() {
  const [number, setNumber] = useState(2);

  const square = useMemo(() => {
    console.log("Calculating square...");
    return number * number;
  }, [number]);

  return (
    <div>
      <h1>Square: {square}</h1>
      <button onClick={() => setNumber(number + 1)}>Increase Number</button>
    </div>
  );
}

export default Memo;