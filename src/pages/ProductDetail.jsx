import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { api, NOT_FOUND } from '../api';
import { useFetch } from '../hooks/useFetch';
import Rating from '../components/Rating';
import ProductImage from '../components/ProductImage';
import Pagination from '../components/Pagination';
import { ErrorBox, Empty } from '../components/Status';
import { DetailSkeleton } from '../components/Skeleton';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { data: p, loading, error, retry } = useFetch(() => api.product(id), [id]);
  const [img, setImg] = useState(1);

  // New product: first image, top of page
  useEffect(() => {
    setImg(1);
    window.scrollTo(0, 0);
  }, [id]);

  // Go back to keep filters; home on direct visit
  const goBack = () => (location.key !== 'default' ? navigate(-1) : navigate('/'));
  const back = <button className="btn back" onClick={goBack}>← Back</button>;

  if (loading) return <div className="detail"><DetailSkeleton back={back} /></div>;
  if (error === NOT_FOUND || (!error && !p?.title)) {
    return <div className="detail">{back}<Empty>Product not found. <Link to="/">Browse products</Link></Empty></div>;
  }
  if (error) return <div className="detail">{back}<ErrorBox message={error} onRetry={retry} /></div>;

  const images = (p.images?.length ? p.images : [p.thumbnail]).filter(Boolean);

  return (
    <div className="detail">
      <div className="detail-body">
        <div className="gallery">
          {back}
          <ProductImage
            key={`${id}-${img}`}
            className="main-img"
            src={images[img - 1] ?? images[0]}
            alt={`${p.title} – image ${img}`}
          />
          <Pagination page={img} total={images.length} onChange={setImg} />
        </div>

        <div className="info">
          <h1>{p.title}</h1>
          <div className="price-line big">
            <span className="price">${p.price}</span> <Rating value={p.rating} />
          </div>
          <p className="meta"><b>Brand:</b> {p.brand ?? '—'}</p>
          <p className="meta"><b>Category:</b> <span className="capitalize">{(p.category ?? '—').replace(/-/g, ' ')}</span></p>

          <h3>Description</h3>
          <p>{p.description}</p>

          {p.reviews?.length > 0 && (
            <>
              <h3>Reviews</h3>
              {p.reviews.map((r, i) => (
                <div className="review" key={i}>
                  <div><b>{r.reviewerName}</b> <Rating value={r.rating} /></div>
                  <p>{r.comment}</p>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
