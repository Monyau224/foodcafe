import React, { useState } from 'react';
import ProductForm from './ProductForm';
import ProductList from './ProductList';

const Products = () => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleSave = () => {
    setRefreshTrigger(prev => prev + 1);
    setShowForm(false);
    setEditingProduct(null);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:3001/products/${id}`, { method: 'DELETE' });
      setRefreshTrigger(prev => prev + 1);
    } catch (err) { console.error(err); }
  };

  return (
    <div>
      {showForm ? (
        <ProductForm product={editingProduct} onSave={handleSave} onCancel={() => { setShowForm(false); setEditingProduct(null); }} />
      ) : (
        <>
          <button onClick={() => setShowForm(true)} style={{ marginBottom:'10px' }}>Add Product</button>
          <ProductList onEdit={handleEdit} onDelete={handleDelete} refreshTrigger={refreshTrigger} />
        </>
      )}
    </div>
  );
};

export default Products;
