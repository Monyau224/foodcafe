import React, { useState, useEffect } from 'react';
import { Line, Bar, Pie } from 'react-chartjs-2';

const Report = () => {
  const [sales, setSales] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [reportType, setReportType] = useState('sales');

  useEffect(() => {
    fetch('/api/sales')
     .then(response => response.json())
     .then(data => setSales(data));

    fetch('/api/inventory')
     .then(response => response.json())
     .then(data => setInventory(data));

    fetch('/api/customers')
     .then(response => response.json())
     .then(data => setCustomers(data));
  }, []);

  const handleGenerateReport = (event) => {
    event.preventDefault();
    const reportTypeValue = event.target.reportType.value;
    setReportType(reportTypeValue);
  };

  const salesData = {
    labels: sales.map((s) => s.productName),
    datasets: [{
      label: 'Sales',
      data: sales.map((s) => s.quantity),
      backgroundColor: [
        'rgba(255, 99, 132, 0.2)',
        'rgba(54, 162, 235, 0.2)',
        'rgba(255, 206, 86, 0.2)',
        'rgba(75, 192, 192, 0.2)',
        'rgba(153, 102, 255, 0.2)',
        'rgba(255, 159, 64, 0.2)',
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)',
      ],
      borderWidth: 1,
    }],
  };

  const inventoryData = {
    labels: inventory.map((i) => i.productName),
    datasets: [{
      label: 'Inventory',
      data: inventory.map((i) => i.quantity),
      backgroundColor: [
        'rgba(255, 99, 132, 0.2)',
        'rgba(54, 162, 235, 0.2)',
        'rgba(255, 206, 86, 0.2)',
        'rgba(75, 192, 192, 0.2)',
        'rgba(153, 102, 255, 0.2)',
        'rgba(255, 159, 64, 0.2)',
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)',
      ],
      borderWidth: 1,
    }],
  };

  const customersData = {
    labels: customers.map((c) => c.name),
    datasets: [{
      label: 'Customers',
      data: customers.map((c) => 1),
      backgroundColor: [
        'rgba(255, 99, 132, 0.2)',
        'rgba(54, 162, 235, 0.2)',
        'rgba(255, 206, 86, 0.2)',
        'rgba(75, 192, 192, 0.2)',
        'rgba(153, 102, 255, 0.2)',
        'rgba(255, 159, 64, 0.2)',
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)',
      ],
      borderWidth: 1,
    }],
  };

  const totalRevenue = sales.reduce((acc, current) => acc + current.quantity * current.price, 0);

  return (
    <div>
      <h1>Reporting</h1>
      <form onSubmit={handleGenerateReport}>
        <label>
          Report Type:
          <select name="reportType">
            <option value="sales">Sales</option>
            <option value="inventory">Inventory</option>
            <option value="customers">Customers</option>
          </select>
        </label>
        <button type="submit">Generate Report</button>
      </form>
      {reportType === 'ales' && (
        <div>
          <h2>Sales Report</h2>
          <p>Total Revenue: ${totalRevenue.toFixed(2)}</p>
          <Line data={salesData} options={{ responsive: true, height: 200, width: 500 }} />
          <table style={{ width: '40%', fontSize: '12px' }}>
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((s) => (
                <tr key={s.id}>
                  <td>{s.productName}</td>
                  <td>{s.quantity}</td>
                  <td>${s.price.toFixed(2)}</td>
                  <td>${(s.quantity * s.price).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {reportType === 'inventory' && (
        <div>
          <h2>Inventory Report</h2>
          <Bar data={inventoryData} options={{ responsive: true, height: 200, width: 500 }} />
          <table style={{ width: '40%', fontSize: '12px' }}>
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((i) => (
                <tr key={i.id}>
                  <td>{i.productName}</td>
                  <td>{i.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {reportType === 'customers' && (
        <div>
          <h2>Customer Report</h2>
          <Pie data={customersData} options={{ responsive: true, height: 200, width: 500 }} />
          <table style={{ width: '40%', fontSize: '12px' }}>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Report;