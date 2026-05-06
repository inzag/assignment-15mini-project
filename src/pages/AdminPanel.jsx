import { useState } from "react";

function AdminPanel() {
  const [name,setName]=useState("");
  const [price,setPrice]=useState("");
  const [stock,setStock]=useState("");

  const addProduct=()=>{
    const products =
      JSON.parse(localStorage.getItem("products")) || [];

    const newProduct = {
      id: Date.now(),
      name,
      price:Number(price),
      stock:Number(stock)
    };

    products.push(newProduct);

    localStorage.setItem("products", JSON.stringify(products));

    alert("Product Added");

    setName("");
    setPrice("");
    setStock("");
  };

  return (
    <div className="container">
      <h2>Admin Panel</h2>

      <input placeholder="Product Name"
        value={name}
        onChange={(e)=>setName(e.target.value)} />

      <input placeholder="Price"
        value={price}
        onChange={(e)=>setPrice(e.target.value)} />

      <input placeholder="Stock"
        value={stock}
        onChange={(e)=>setStock(e.target.value)} />

      <button onClick={addProduct}>
        Add Product
      </button>
    </div>
  );
}

export default AdminPanel;