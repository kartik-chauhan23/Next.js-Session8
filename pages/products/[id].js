import Link from 'next/link';
import Layout from '../../components/Layout';
import { products } from '../../data/products';

export async function getStaticPaths() {
  return {
    paths: products.map((product) => ({ params: { id: product.id } })),
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const product = products.find((item) => item.id === params.id);
  return { props: { product } };
}

export default function ProductDetails({ product }) {
  return (
    <Layout title="Product Details" subtitle="Dynamic route generated with getStaticPaths + getStaticProps.">
      <article className="product-detail">
        <img src={product.image} alt={product.name} />
        <div className="product-copy"><span className="pill">{product.category}</span><h2>{product.name}</h2><div className="rating">★ {product.rating} / 5</div><p>{product.description}</p><strong className="price">₹{product.price.toLocaleString('en-IN')}</strong><div><Link href="/products/FK101">← Back to products</Link></div></div>
      </article>
    </Layout>
  );
}
