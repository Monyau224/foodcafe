import React, { useEffect, useState } from 'react';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [lowStock, setLowStock] = useState([]);

  // Fetch products, sales, customers
  useEffect(() => {
    const fetchData = async () => {
      const [pRes, sRes, cRes] = await Promise.all([
        fetch('http://localhost:3001/products'),
        fetch('http://localhost:3001/sales'),
        fetch('http://localhost:3001/customers')
      ]);

      const pData = await pRes.json();
      const sData = await sRes.json();
      const cData = await cRes.json();

      setProducts(pData);
      setSales(sData);
      setCustomers(cData);

      // Low stock alert
      setLowStock(pData.filter(p => p.quantity < 5));
    };

    fetchData();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <div style={{ padding: '10px', background: '#f1c40f', borderRadius: '6px' }}>
          <h3>Total Products</h3>
          <p>{products.length}</p>
        </div>
        <div style={{ padding: '10px', background: '#2ecc71', borderRadius: '6px' }}>
          <h3>Total Sales</h3>
          <p>{sales.length}</p>
        </div>
        <div style={{ padding: '10px', background: '#3498db', borderRadius: '6px' }}>
          <h3>Total Customers</h3>
          <p>{customers.length}</p>
        </div>
        <div style={{ padding: '10px', background: '#e74c3c', borderRadius: '6px' }}>
          <h3>Low Stock</h3>
          <p>{lowStock.length}</p>
        </div>
      </div>

      {lowStock.length > 0 && (
        <div style={{ background: '#fceabb', padding: '10px', borderRadius: '6px' }}>
          <h3>Low Stock Alerts</h3>
          <ul>
            {lowStock.map(p => (
              <li key={p.id}>{p.name} - Only {p.quantity} left!</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
