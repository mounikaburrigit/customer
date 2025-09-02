import React, { useState } from "react";

export default function AddCustomer({ onAdd }) {
  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [phone_number, setPhone] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/customers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ first_name, last_name, phone_number }),
    });
    if (res.ok) {
      setFirstName("");
      setLastName("");
      setPhone("");
      onAdd();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        placeholder="First Name"
        value={first_name}
        onChange={(e) => setFirstName(e.target.value)}
        className="border p-1 mr-2"
      />
      <input
        type="text"
        placeholder="Last Name"
        value={last_name}
        onChange={(e) => setLastName(e.target.value)}
        className="border p-1 mr-2"
      />
      <input
        type="text"
        placeholder="Phone"
        value={phone_number}
        onChange={(e) => setPhone(e.target.value)}
        className="border p-1 mr-2"
      />
      <button type="submit" className="bg-blue-500 text-white p-1">Add</button>
    </form>
  );
}
