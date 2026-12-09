// Shimmer block; size via inline style or class
export const Bone = ({ w, h, className = '' }) => (
  <span className={`skeleton ${className}`} style={{ width: w, height: h }} aria-hidden="true" />
);

export const CardSkeleton = () => (
  <div className="card card-skeleton" aria-hidden="true">
    <div className="card-img"><Bone w="100%" h="100%" /></div>
    <div className="card-body">
      <Bone w="75%" h="1rem" />
      <div className="price-line"><Bone w="3.5rem" h="1.1rem" /><Bone w="5.5rem" h=".8rem" /></div>
    </div>
  </div>
);

export const GridSkeleton = ({ count = 8 }) => (
  <div className="grid" role="status" aria-label="Loading products">
    {Array.from({ length: count }, (_, i) => <CardSkeleton key={i} />)}
  </div>
);

export const ListSkeleton = ({ rows = 6 }) => (
  <ul className="check-list" role="status" aria-label="Loading options">
    {Array.from({ length: rows }, (_, i) => (
      <li key={i}><Bone w="16px" h="16px" /><Bone w={`${45 + ((i * 17) % 40)}%`} h=".75rem" /></li>
    ))}
  </ul>
);

export const DetailSkeleton = ({ back }) => (
  <div className="detail-body" role="status" aria-label="Loading product">
    <div className="gallery">
      {back}
      <Bone className="main-img" />
      <div className="pagination"><Bone w="5.5rem" h="2rem" /><Bone w="2rem" h="2rem" /><Bone w="2rem" h="2rem" /><Bone w="4rem" h="2rem" /></div>
    </div>
    <div className="info">
      <Bone w="70%" h="1.8rem" className="title-bone" />
      <div className="price-line big"><Bone w="5rem" h="1.5rem" /><Bone w="7rem" h=".9rem" /></div>
      <Bone w="40%" h=".9rem" className="line" />
      <Bone w="50%" h=".9rem" className="line" />
      <h3><Bone w="7rem" h="1rem" /></h3>
      <Bone w="100%" h=".9rem" className="line" />
      <Bone w="95%" h=".9rem" className="line" />
      <Bone w="60%" h=".9rem" className="line" />
      <h3><Bone w="5rem" h="1rem" /></h3>
      {[0, 1, 2].map((i) => (
        <div className="review" key={i}><Bone w="9rem" h=".9rem" className="line" /><Bone w="80%" h=".8rem" className="line" /></div>
      ))}
    </div>
  </div>
);
