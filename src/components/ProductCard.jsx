import { Link } from 'react-router-dom';
import Rating from './Rating';
import ProductImage from './ProductImage';

export default function ProductCard({ product: p }) {
  return (
    <Link to={`/product/${p.id}`} className="card">
      <div className="card-img"><ProductImage src={p.thumbnail} alt={p.title} loading="lazy" /></div>
      <div className="card-body">
        <h3 title={p.title}>{p.title}</h3>
        <div className="price-line">
          <span className="price">${p.price}</span> <Rating value={p.rating} />
        </div>
      </div>
    </Link>
  );
}
