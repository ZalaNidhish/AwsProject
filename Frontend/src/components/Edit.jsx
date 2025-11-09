import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const Edit = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [age, setage] = useState("");

  useEffect(() => {
    setname(location.state.name);
    setemail(location.state.email);
    setage(location.state.age);
  }, [name, email, age]);

  const [formData, setFormData] = useState({
    id: location.state.id,
    name: "",
    email: "",
    age: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/edit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    alert("User Edited successfully!");
    navigate("/");
  };
  return (
    <div className="flex items-center w-full flex-col p-16 gap-8">
      <h1 className="text-5xl font-semibold text-blue-500">Edit user</h1>
      <form
        onSubmit={handleSubmit}
        action=""
        method="post"
        className="flex flex-col gap-4 items-center"
      >
        <input
          type="text"
          name="name"
          defaultValue={name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="email"
          defaultValue={email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="age"
          defaultValue={age}
          onChange={handleChange}
        />
        <button
          type="submit"
          className="bg-blue-500 px-4 py-2 w-fit rounded text-white cursor-pointer"
        >
          Edit
        </button>
      </form>
    </div>
  );
};

export default Edit;
