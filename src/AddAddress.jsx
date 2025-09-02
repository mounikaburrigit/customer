import React, { useState } from "react";

export default function AddAddress({ customerId }) {
  const [address_details, setAddressDetails] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pin_code, setPinCode] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:5000/api/customers/${customerId}/addresses`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ address_details, city, state, pin_code }),
    });
    if (res.ok) {
      setAddressDetails("");
      setCity("");
      setState("");
      setPinCode("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        placeholder="Address"
        value={address_details}
        onChange={(e) => setAddressDetails(e.target.value)}
        className="border p-1 mr-2"
      />
      <input
        type="text"
        placeholder="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="border p-1 mr-2"
      />
      <input
        type="text"
        placeholder="State"
        value={state}
        onChange={(e) => setState(e.target.value)}
        className="border p-1 mr-2"
      />
      <input
        type="text"
        placeholder="Pin Code"
        value={pin_code}
        onChange={(e) => setPinCode(e.target.value)}
        className="border p-1 mr-2"
      />
      <button type="submit" className="bg-green-500 text-white p-1">Add Address</button>
    </form>
  );
}
