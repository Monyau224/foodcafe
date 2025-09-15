import React, { useEffect, useState } from 'react';

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch('http://localhost:3001/products');
      const products = await res.json();
      setAlerts(products.filter(p => p.quantity < 5).map(p => `Low stock: ${p.name}`));
    };
    fetchProducts();
  }, []);

  return (
    <div>
      <h2>Alerts</h2>
      {alerts.length === 0 ? 'No alerts' : <ul>{alerts.map((a, i) => <li key={i}>{a}</li>)}</ul>}
    </div>
  );
};

export default Alerts;
