import React from 'react';
import { Link } from 'react-router';

const ProductCard = ({ product }) => {
  const { _id, title, status, description, category, condition, price_max } =
    product;
  return (
    <div className="card bg-base-100 shadow-sm">
      <figure>
        <img
          src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          {title}
          <div className="badge badge-secondary">{status}</div>
        </h2>
        <p>{description}</p>
        <p className="text-primary font-medium text-lg">${price_max}</p>
        <div className="card-actions justify-end">
          <div className="badge badge-outline">{category}</div>
          <div className="badge badge-outline">{condition}</div>
        </div>
        <Link
          to={`proudctDetails/${_id}`}
          className="btn btn-primary btn-outline mt-4"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
