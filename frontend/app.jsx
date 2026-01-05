const { useState, useEffect } = React;

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orderResult, setOrderResult] = useState(null);

  useEffect(() => { fetchProducts(); }, []);

  async function fetchProducts() {
    const res = await fetch('/products');
    const data = await res.json();
    setProducts(data);
  }

  async function addProductDemo() {
    const id = 'p' + Math.floor(Math.random() * 10000);
    const name = 'Product ' + id;
    const priceCents = 1000 + Math.floor(Math.random() * 5000);
    await fetch('/products', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, name, priceCents }) });
    fetchProducts();
  }

  function addToCart(p) {
    setCart((c) => {
      const found = c.find(x => x.productId === p.id);
      if (found) return c.map(x => x.productId === p.id ? { ...x, quantity: x.quantity + 1 } : x);
      return [...c, { productId: p.id, name: p.name, price: p.price, quantity: 1 }];
    });
  }

  async function checkout() {
    const orderId = 'o' + Math.floor(Math.random() * 100000);
    const res = await fetch('/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: orderId, items: cart.map(c => ({ productId: c.productId, quantity: c.quantity })) }) });
    const order = await res.json();
    setOrderResult(order);
    setCart([]);
  }

  async function pay(orderId) {
    const res = await fetch(`/orders/${encodeURIComponent(orderId)}/pay`, { method: 'POST' });
    const data = await res.json();
    setOrderResult(prev => ({ ...prev, payResult: data }));
  }

  async function ship(orderId) {
    const res = await fetch(`/orders/${encodeURIComponent(orderId)}/ship`, { method: 'POST' });
    const data = await res.json();
    setOrderResult(prev => ({ ...prev, shipResult: data }));
  }

  return (
    <div className="container">
      <h1>Simple React E-commerce</h1>
      <div className="row">
        <div className="col">
          <h2>Products <button onClick={addProductDemo}>Add demo product</button></h2>
          <ul>
            {products.map(p => (
              <li key={p.id}>{p.name} — {p.price.amount} {p.price.currency} <button onClick={() => addToCart(p)}>Add</button></li>
            ))}
          </ul>
        </div>

        <div className="col">
          <h2>Cart</h2>
          <ul>
            {cart.map(c => (
              <li key={c.productId}>{c.name} x {c.quantity}</li>
            ))}
          </ul>
          <button onClick={checkout} disabled={cart.length===0}>Checkout</button>
        </div>
      </div>

      <div>
        <h2>Order Result</h2>
        <pre>{orderResult ? JSON.stringify(orderResult, null, 2) : 'No order yet'}</pre>
        {orderResult && (
          <div>
            <button onClick={() => pay(orderResult.id)}>Pay</button>
            <button onClick={() => ship(orderResult.id)}>Ship</button>
          </div>
        )}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
