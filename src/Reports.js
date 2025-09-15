import React, { useState, useEffect } from "react";

const Reports = () => {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:3001/products").then(res => res.json()),
      fetch("http://localhost:3001/sales").then(res => res.json()),
      fetch("http://localhost:3001/customers").then(res => res.json()),
    ]).then(([p, s, c]) => {
      setProducts(p);
      setSales(s);
      setCustomers(c);
    });
  }, []);

  return (
    <div>
      <h2>Reports</h2>
      <p>Total Products: {products.length}</p>
      <p>Total Customers: {customers.length}</p>
      <p>Total Sales: {sales.length}</p>
      <h3>Low Stock Products</h3>
      <ul>
        {products.filter(p => p.quantity < 5).map(p => (
          <li key={p.id}>{p.name} - {p.quantity} left</li>
        ))}
      </ul>
    </div>
  );
};

export default Reports;
