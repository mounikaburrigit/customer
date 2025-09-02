import React, { useEffect, useState } from "react";

export default function CustomerList({ setSelectedCustomer }) {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/customers")
      .then((res) => res.json())
      .then((data) => setCustomers(data.data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2 className="font-semibold">Customers</h2>
      <ul>
        {customers.map((c) => (
          <li
            key={c.id}
            className="cursor-pointer hover:text-blue-500"
            onClick={() => setSelectedCustomer(c)}
          >
            {c.first_name} {c.last_name} ({c.phone_number})
          </li>
        ))}
      </ul>
    </div>
  );
}
