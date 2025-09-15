import React, { useState } from 'react';

const SalesModule = ({ products, setProducts, onSaleComplete }) => {
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [selectedProductId, setSelectedProductId] = useState('');
  const [quantity, setQuantity] = useState(1);

  const addToCart = () => {
    if (!selectedProductId || quantity < 1) return;

    const product = products.find(p => p.id === parseInt(selectedProductId));
    if (!product) return;

    const existingItem = cart.find(c => c.id === product.id);
    if (existingItem) {
      setCart(cart.map(c => c.id === product.id ? { ...c, qty: c.qty + quantity } : c));
    } else {
      setCart([...cart, { ...product, qty: quantity }]);
    }
    setQuantity(1);
  };

  const removeFromCart = (id) => setCart(cart.filter(c => c.id !== id));

  const handleCheckout = () => {
    if (!customerName) { alert('Enter customer name'); return; }
    if (cart.length === 0) { alert('Cart is empty'); return; }

    // Reduce products stock locally
    const updatedProducts = products.map(prod => {
      const cartItem = cart.find(c => c.id === prod.id);
      if (cartItem) {
        return { ...prod, quantity: prod.quantity - cartItem.qty };
      }
      return prod;
    });
    setProducts(updatedProducts);

    // Update backend
    cart.forEach(item => {
      const newQty = item.quantity - item.qty;
      fetch(`http://localhost:3001/products/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...item, quantity: newQty }),
      }).catch(err => console.error(err));
    });

    // Record the sale
    const sale = {
      customer: customerName,
      items: cart.map(({ id, name, qty, price }) => ({ id, name, qty, price })),
      date: new Date().toISOString(),
    };

    fetch('http://localhost:3001/sales', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sale),
    })
      .then(() => {
        alert('Sale completed!');
        setCart([]);
        setCustomerName('');
        onSaleComplete(); // trigger refresh in App.js
      })
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h2>Sales</h2>
      <div style={{ marginBottom: '10px' }}>
        <label>
          Customer Name: 
          <input type="text" value={customerName} onChange={e => setCustomerName(e.target.value)} />
        </label>
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>
          Select Product: 
          <select value={selectedProductId} onChange={e => setSelectedProductId(e.target.value)}>
            <option value="">--Select--</option>
            {products.map(p => <option key={p.id} value={p.id}>{p.name} (Stock: {p.quantity})</option>)}
          </select>
        </label>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={e => setQuantity(parseInt(e.target.value))}
          style={{ width: '60px', marginLeft: '10px' }}
        />
        <button onClick={addToCart} style={{ marginLeft: '10px' }}>Add to Cart</button>
      </div>

      <h3>Cart</h3>
      {cart.length === 0 ? <p>No items in cart</p> : (
        <table border="1" cellPadding="5" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Subtotal</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cart.map(item => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.qty}</td>
                <td>M{item.price}</td>
                <td>M{item.qty * item.price}</td>
                <td><button onClick={() => removeFromCart(item.id)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div style={{ marginTop: '10px' }}>
        <button onClick={handleCheckout}>Complete Sale</button>
      </div>
    </div>
  );
};

export default SalesModule;
