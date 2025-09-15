import React from 'react';

const Navigation = ({ currentPage, setCurrentPage, pages }) => {
  return (
    <nav style={{ marginBottom: '20px' }}>
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => setCurrentPage(page)}
          style={{
            marginRight: '10px',
            padding: '8px 16px',
            backgroundColor: currentPage === page ? '#007bff' : '#f0f0f0',
            color: currentPage === page ? 'white' : 'black',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
        >
          {/* Capitalize first letter for labels */}
          {page.charAt(0).toUpperCase() + page.slice(1)}
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
