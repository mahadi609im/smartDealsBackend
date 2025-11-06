import React, { use } from 'react';
import ProductCard from '../ProductCard/ProductCard';

const LatestProducts = ({ latestPrPromise }) => {
  const latestProduct = use(latestPrPromise);

  return (
    <div>
      <h2 className="text-center font-bold text-3xl mb-10">
        Recent <span className="text-primary">Products</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {latestProduct.map(product => (
          <ProductCard key={product._id} product={product}></ProductCard>
        ))}
      </div>
    </div>
  );
};

export default LatestProducts;
