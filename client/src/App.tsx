import FormValidation from "./components/FormValidation";
import FetchUsers from "./components/FetchUsers";
import TodoApp from "./components/TodoApp";
import Navbar from "./components/Navbar";
import { Route,Routes } from "react-router-dom";
function App() {
  return (
    <div>
      <Navbar/>

       <Routes>

        

        <Route
          path="/validation"
          element={<FormValidation/>}
        />

        <Route
          path="/users"
          element={<FetchUsers />}
        />

        <Route
          path="/todo"
          element={<TodoApp />}
        />

      </Routes>
    </div>
  );
}

export default App;