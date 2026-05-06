import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../redux/cartSlice";

function UserPanel() {
  const dispatch = useDispatch();
  const cart = useSelector((state)=>state.cart);

  const products =
    JSON.parse(localStorage.getItem("products")) || [];

  const total = cart.reduce(
    (sum,item)=>sum + item.price * item.quantity,0
  );

  return (
    <div className="container">
      <h2>User Panel</h2>

      <h3>Products</h3>

      {products.map((p)=>(
        <div key={p.id} className="card">
          <h4>{p.name}</h4>
          <p>Price: ₹{p.price}</p>
          <p>Stock: {p.stock}</p>

          <button onClick={()=>dispatch(addToCart(p))}>
            Add to Cart
          </button>
        </div>
      ))}

      <h3>Cart</h3>

      {cart.map((item)=>(
        <div key={item.id} className="card">
          <h4>{item.name}</h4>
          <p>Qty: {item.quantity}</p>
          <p>₹{item.price * item.quantity}</p>

          <button
            onClick={()=>dispatch(removeFromCart(item.id))}
          >
            Remove
          </button>
        </div>
      ))}

      <h2>Total: ₹{total}</h2>
    </div>
  );
}

export default UserPanel;