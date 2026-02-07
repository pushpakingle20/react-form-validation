import { Routes, Route } from "react-router-dom";
import Form from "./Form";
import Result from "./Result";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Form />} />
      <Route path="/result" element={<Result />} />
    </Routes>
  );
}

export default App;
