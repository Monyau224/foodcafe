import React, { useEffect, useState } from 'react';

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      const [sRes, pRes] = await Promise.all([
        fetch('http://localhost:3001/sales'),
        fetch('http://localhost:3001/products')
      ]);
      setSales(await sRes.json());
      setProducts(await pRes.json());
    };
    fetchData();
  }, [refreshTrigger]);

  const handleAddSale = async () => {
    if (!customerName || !productId || !quantity) return alert('Fill all fields');
    const product = products.find(p => p.id === parseInt(productId));
    if (!product || product.quantity < quantity) return alert('Not enough stock');

    const sale = {
      customer: customerName,
      productId: parseInt(productId),
      productName: product.name,
      quantity: parseInt(quantity),
      date: new Date().toISOString()
    };

    await fetch('http://localhost:3001/sales', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sale)
    });

    await fetch(`http://localhost:3001/products/${product.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...product, quantity: product.quantity - quantity })
    });

    setCustomerName('');
    setProductId('');
    setQuantity('');
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div>
      <h2>Sales</h2>
      <div>
        <input placeholder="Customer Name" value={customerName} onChange={e => setCustomerName(e.target.value)} />
        <select value={productId} onChange={e => setProductId(e.target.value)}>
          <option value="">Select Product</option>
          {products.map(p => <option key={p.id} value={p.id}>{p.name} (Stock: {p.quantity})</option>)}
        </select>
        <input type="number" placeholder="Quantity" value={quantity} onChange={e => setQuantity(e.target.value)} />
        <button onClick={handleAddSale}>Add Sale</button>
      </div>

      <table border="1" cellPadding="8" style={{ width: '100%', marginTop: '20px' }}>
        <thead>
          <tr><th>Customer</th><th>Product</th><th>Quantity</th><th>Date</th></tr>
        </thead>
        <tbody>
          {sales.map(s => (
            <tr key={s.id}>
              <td>{s.customer}</td>
              <td>{s.productName}</td>
              <td>{s.quantity}</td>
              <td>{new Date(s.date).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Sales;
