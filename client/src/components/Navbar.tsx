import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white shadow-lg sticky top-0">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          MyProject
        </h1>

        
        <ul className="hidden  md:flex gap-8 text-lg">

          <Link to="/validation">
            <li className="hover:text-yellow-300 cursor-pointer">
              Validation
            </li>
          </Link>

          <Link to="/users">
            <li className="hover:text-yellow-300 cursor-pointer">
              Users
            </li>
          </Link>

          <Link to="/todo">
            <li className="hover:text-yellow-300 cursor-pointer">
              Todo
            </li>
          </Link>

        </ul>

        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

    
      {open && (
        <div className="md:hidden  text-center bg-blue-700 px-6 py-4 space-y-4">


          <Link to="/validation">
            <p className="p-2 cursor-pointer">Form Validation</p>
          </Link>

          <Link to="/users">
            <p className="p-2 cursor-pointer">Users</p>
          </Link>

          <Link to="/todo">
            <p className="p-2 cursor-pointer">Todo</p>
          </Link>

        </div>
      )}
    </nav>
  );
}

export default Navbar;