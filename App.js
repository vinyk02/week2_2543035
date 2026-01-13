
import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:3000/products";

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ id: "", name: "", qty: "", price: "" });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    axios.get(API).then(res => setProducts(res.data));
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addProduct = () => {
    axios.post(API, form).then(() => {
      loadProducts();
      setForm({ id: "", name: "", qty: "", price: "" });
    });
  };

  const deleteProduct = id => {
    axios.delete(`${API}/${id}`).then(loadProducts);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Product Management (React + Axios)</h2>

      <input name="id" placeholder="Product ID" value={form.id} onChange={handleChange} />
      <input name="name" placeholder="Product Name" value={form.name} onChange={handleChange} />
      <input name="qty" placeholder="Quantity" value={form.qty} onChange={handleChange} />
      <input name="price" placeholder="Price" value={form.price} onChange={handleChange} />

      <br /><br />
      <button onClick={addProduct}>Add Product</button>

      <table border="1" cellPadding="8" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.qty}</td>
              <td>{p.price}</td>
              <td>
                <button onClick={() => deleteProduct(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
