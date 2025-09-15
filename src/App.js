import React, { useState, useEffect } from 'react';
import './App.css';

// Import components
import Dashboard from './Dashboard';
import ProductForm from './ProductForm';
import ProductList from './ProductList';
import SalesModule from './SalesModule';
import LowStockAlert from './LowStockAlert';
import Customer from './Customer';
import Reports from './Reports';

const App = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [editProduct, setEditProduct] = useState(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [productsVersion, setProductsVersion] = useState(0);
  const [products, setProducts] = useState([]);

  // Navigation
  const handleNavigation = (page) => {
    setCurrentPage(page);
    setEditProduct(null);
    setShowProductForm(false);
  };

  // Add/Edit Product
  const handleAddProduct = () => {
    setEditProduct(null);
    setShowProductForm(true);
  };

  const handleEditProduct = (product) => {
    setEditProduct(product);
    setShowProductForm(true);
  };

  const handleSaveProduct = (productData) => {
    if (editProduct) {
      fetch(`http://localhost:3001/products/${editProduct.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData),
      })
        .then(() => {
          alert('Product updated!');
          setShowProductForm(false);
          setProductsVersion(prev => prev + 1);
        })
        .catch(err => console.error(err));
    } else {
      fetch('http://localhost:3001/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData),
      })
        .then(() => {
          alert('Product added!');
          setShowProductForm(false);
          setProductsVersion(prev => prev + 1);
        })
        .catch(err => console.error(err));
    }
  };

  const handleDeleteProduct = (productId) => {
    fetch(`http://localhost:3001/products/${productId}`, { method: 'DELETE' })
      .then(() => {
        alert('Product deleted!');
        setProductsVersion(prev => prev + 1);
      })
      .catch(err => console.error(err));
  };

  // Fetch products
  useEffect(() => {
    fetch('http://localhost:3001/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, [productsVersion]);

  // Render page
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard products={products} />;
      case 'products':
        if (showProductForm) {
          return (
            <ProductForm
              initialData={editProduct}
              onSave={handleSaveProduct}
              onCancel={() => setShowProductForm(false)}
            />
          );
        } else {
          return (
            <>
              <button onClick={handleAddProduct}>Add Product</button>
              <ProductList
                key={productsVersion}
                products={products}
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
              />
            </>
          );
        }
      case 'sales':
        return (
          <SalesModule
            products={products}
            setProducts={setProducts}
            onSaleComplete={() => setProductsVersion(prev => prev + 1)}
          />
        );
      case 'alerts':
        return <LowStockAlert products={products} />;
      case 'customers':
        return <Customer />;
      case 'reports':
        return <Reports />;
      default:
        return <Dashboard products={products} />;
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside style={{ width: '200px', background: '#d35400', color: 'white', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {['dashboard','products','sales','alerts','customers','reports'].map(menu =>
          <button
            key={menu}
            onClick={() => handleNavigation(menu)}
            style={{ padding: '10px', backgroundColor: currentPage === menu ? '#f39c12' : '#e67e22', color:'white', border:'none', borderRadius:'5px', cursor:'pointer', textAlign:'left' }}
          >{menu.charAt(0).toUpperCase() + menu.slice(1)}</button>
        )}
      </aside>

      {/* Main Content */}
      <main style={{ flex:1, padding:'20px' }}>
        <h1>Wings Cafe Inventory Management</h1>
        {renderPage()}
      </main>
    </div>
  );
};

export default App;
