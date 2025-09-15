import React, { useEffect, useState } from 'react';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState('');

  const fetchCustomers = async () => {
    const res = await fetch('http://localhost:3001/customers');
    setCustomers(await res.json());
  };

  useEffect(() => { fetchCustomers(); }, []);

  const handleAddCustomer = async () => {
    if (!name) return;
    await fetch('http://localhost:3001/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });
    setName('');
    fetchCustomers();
  };

  return (
    <div>
      <h2>Customers</h2>
      <input placeholder="Customer name" value={name} onChange={e => setName(e.target.value)} />
      <button onClick={handleAddCustomer}>Add</button>
      <ul>
        {customers.map(c => <li key={c.id}>{c.name}</li>)}
      </ul>
    </div>
  );
};

export default Customers;
