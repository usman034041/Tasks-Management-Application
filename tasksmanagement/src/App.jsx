import { useState } from "react";
import "./App.css";
import Task from "./Components/Task";
import Header from "./Components/Header";

function App() {
  return (
    <>
      <div className="App">
        <Header />
        <Task />
      </div>
    </>
  );
}

export default App;
