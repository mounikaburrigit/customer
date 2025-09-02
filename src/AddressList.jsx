import React, { useEffect, useState } from "react";

export default function AddressList({ customerId }) {
  const [addresses, setAddresses] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/customers/${customerId}/addresses`)
      .then((res) => res.json())
      .then((data) => setAddresses(data.data))
      .catch(console.error);
  }, [customerId]);

  return (
    <ul>
      {addresses.map((a) => (
        <li key={a.id}>
          {a.address_details}, {a.city}, {a.state}, {a.pin_code}
        </li>
      ))}
    </ul>
  );
}
