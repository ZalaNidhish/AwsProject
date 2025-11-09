import { useEffect, useState } from "react";
import React from "react";
import { Link } from "react-router-dom";

function Allusers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="p-16 flex items-center flex-col gap-16">
      <h1 className="text-5xl font-semibold text-blue-500 text-center">
        All users
      </h1>
      <table align="center">
        <tbody>
          <tr>
            <th className="w-40">Name</th>
            <th className="w-40">Email</th>
            <th className="w-40">Age</th>
          </tr>
          {users.map((u) => (
            <tr key={u.id}>
              <th>{u.name}</th>
              <th>{u.email}</th>
              <th>{u.age}</th>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center gap-8">
        <Link to="/Adduser">
          <button className="bg-blue-500 px-4 py-2 rounded text-white cursor-pointer">
            add
          </button>
        </Link>
        <Link to="/findedit">
          <button className="bg-blue-500 px-4 py-2 rounded text-white cursor-pointer">
            edit
          </button>
        </Link>
        <Link to="/Deleteuser">
          <button className="bg-blue-500 px-4 py-2 rounded text-white cursor-pointer">
            delete
          </button>
        </Link>
        <Link to="/Finduser">
          <button className="bg-blue-500 px-4 py-2 rounded text-white cursor-pointer">
            find
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Allusers;
