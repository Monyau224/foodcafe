import React, { useState, useEffect } from 'react';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [editingCustomer, setEditingCustomer] = useState(null);

  useEffect(() => { fetchCustomers(); }, []);

  const fetchCustomers = async () => {
    const res = await fetch('http://localhost:3001/customers');
    setCustomers(await res.json());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { name, email };

    if (editingCustomer) {
      await fetch(`http://localhost:3001/customers/${editingCustomer.id}`, {
        method:'PUT',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      });
    } else {
      await fetch('http://localhost:3001/customers', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      });
    }

    setName('');
    setEmail('');
    setEditingCustomer(null);
    fetchCustomers();
  };

  const handleEdit = (customer) => {
    setEditingCustomer(customer);
    setName(customer.name);
    setEmail(customer.email);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:3001/customers/${id}`, { method:'DELETE' });
    fetchCustomers();
  };

  return (
    <div>
      <h2>Customers</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom:'20px' }}>
        <input required placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input required placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <button type="submit">{editingCustomer ? 'Update' : 'Add'} Customer</button>
        {editingCustomer && <button type="button" onClick={()=>{setEditingCustomer(null);setName('');setEmail('');}}>Cancel</button>}
      </form>

      <table border="1" cellPadding="8" style={{ width:'100%', borderCollapse:'collapse' }}>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>
                <button onClick={()=>handleEdit(c)}>Edit</button>
                <button onClick={()=>handleDelete(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Customers;
