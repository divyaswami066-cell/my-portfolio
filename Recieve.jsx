import { useContext } from "react";
import UserContext from "./context.jsx";

function Shero() {
  const shinchan = useContext(UserContext);
  return <h1>{shinchan}</h1>;
}

export default Shero;