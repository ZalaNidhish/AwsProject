import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Find = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/find", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    const { id, name: userName, email, age } = data;

    console.log(userName);
    console.log(email);
    console.log(age);

    alert("User Found successfully!");
    navigate("/");
  };

  return (
    <div className="flex items-center w-full flex-col p-16 gap-8">
      <h1 className="text-5xl font-semibold text-blue-500">Find user</h1>
      <form
        onSubmit={handleSubmit}
        action=""
        method="post"
        className="flex flex-col gap-4 items-center"
      >
        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />
        <button
          type="submit"
          className="bg-blue-500 px-4 py-2 w-fit rounded text-white cursor-pointer"
        >
          Find
        </button>
      </form>
    </div>
  );
};

export default Find;
