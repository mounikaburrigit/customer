import React, { useState } from "react";
import CustomerList from "./CustomerList.jsx";
import AddCustomer from "./AddCustomer.jsx";
import AddressList from "./AddressList.jsx";
import AddAddress from "./AddAddress.jsx";

export default function App() {
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Customer Management</h1>

      <AddCustomer onAdd={() => setSelectedCustomer(null)} />

      <CustomerList setSelectedCustomer={setSelectedCustomer} />

      {selectedCustomer && (
        <>
          <h2 className="mt-6 font-semibold">
            Addresses for {selectedCustomer.first_name} {selectedCustomer.last_name}
          </h2>
          <AddAddress customerId={selectedCustomer.id} />
          <AddressList customerId={selectedCustomer.id} />
        </>
      )}
    </div>
  );
}
