import React from "react";
import { Switch, Route, Redirect } from "react-router-dom";
import Home from "./Components/Home";

// Totul e acum pe o singură pagină. Adresele vechi rămân valide
// și duc la secțiunea potrivită, ca să nu se piardă linkuri din Google.
const App = () => {
  return (
    <Switch>
      <Route exact path="/" component={Home} />
      <Redirect exact from="/services" to={{ pathname: "/", hash: "#produse" }} />
      <Redirect exact from="/about" to="/" />
      <Redirect exact from="/contact" to={{ pathname: "/", hash: "#contact" }} />
      <Redirect to="/" />
    </Switch>
  );
};

export default App;
