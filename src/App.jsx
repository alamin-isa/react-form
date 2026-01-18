import { useState } from "react";

import "./App.css";
import Uncontrolled from "./component/uncontrolled";
import SignupForm from "./component/SignupForm";
import SignupLoginForm from "./component/Signup-LoginForm";

function App() {
  const [count, setCount] = useState(0);

  return <SignupForm />;
  // return <SignupLoginForm />;
}

export default App;
