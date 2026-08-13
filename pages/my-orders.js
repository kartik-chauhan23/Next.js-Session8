import Layout from '../components/Layout';
import { getRecentOrders } from '../lib/mockApi';

export async function getServerSideProps() {
  const orders = await getRecentOrders();
  return { props: { orders } };
}

export default function MyOrders({ orders }) {
  return (
    <Layout title="My Orders" subtitle="Server-Side Rendering with getServerSideProps.">
      <section className="section-heading"><span className="pill accent">SSR</span><h2>Recent food orders</h2><p>This list is generated on every request, simulating a live food-delivery dashboard.</p></section>
      <section className="orders-list">
        {orders.map((order) => (
          <article className="order-card" key={order.id}>
            <div className="order-icon">🍽️</div>
            <div className="order-main"><span className="muted">{order.id} • {new Date(order.orderedAt).toLocaleDateString()}</span><h3>{order.restaurant}</h3><p>{order.item}</p></div>
            <div className="order-side"><strong>₹{order.amount}</strong><span className={`status ${order.status.toLowerCase().replaceAll(' ', '-')}`}>{order.status}</span></div>
          </article>
        ))}
      </section>
    </Layout>
  );
}
