import React from 'react';

const ProductList = ({ products, onEdit, onDelete }) => {
  if (products.length === 0) return <p>No products available.</p>;

  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>Name</th><th>Description</th><th>Category</th><th>Price</th><th>Quantity</th><th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map(p => (
          <tr key={p.id}>
            <td>{p.name}</td>
            <td>{p.description}</td>
            <td>{p.category}</td>
            <td>M{p.price}</td>
            <td>{p.quantity}</td>
            <td>
              <button onClick={() => onEdit(p)}>Edit</button>
              <button onClick={() => onDelete(p.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductList;
