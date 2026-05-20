/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

function FetchUsers() {
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = async () => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    const data = await response.json();

    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-center mb-10 text-blue-700">
        Users List
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white p-5 rounded-2xl shadow-lg hover:scale-105 transition"
          >
            <h2 className="text-xl font-bold">{user.name}</h2>

            <p className="text-gray-600">{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FetchUsers;