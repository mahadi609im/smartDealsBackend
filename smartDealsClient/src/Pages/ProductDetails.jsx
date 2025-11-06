import React, { Suspense, use, useEffect, useRef, useState } from 'react';
import { useLoaderData, Link } from 'react-router';
import { AuthContext } from '../Context/ContextProvider';
import BidCollection from '../Components/BidsCollection/BidCollection';
import Swal from 'sweetalert2';

const ProductDetails = () => {
  const product = useLoaderData();
  const {
    _id: productId,
    title,
    price_min,
    price_max,
    category,
    condition,
    usage,
    description,
    seller_name,
    email,
    location,
    seller_contact,
    status,
    created_at,
  } = product || {};

  const bidRef = useRef(null);

  const handleBidModal = () => {
    bidRef.current.showModal();
  };

  const handleBid = e => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const price = e.target.price.value;

    const newBid = {
      product: productId,
      buyer_name: name,
      buyer_email: email,
      bid_price: price,
      status: 'pending',
    };

    fetch('http://localhost:3000/bids', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify(newBid),
    })
      .then(res => res.json())
      .then(data => {
        if (data.insertedId) {
          bidRef.current.close();
          Swal.fire({
            position: 'center-center',
            icon: 'success',
            title: 'Your bid has been placed',
            showConfirmButton: false,
            timer: 1500,
          });

          newBid._id = data.insertedId;
          const newBids = [...bids, newBid];
          const sortNewBids = newBids.sort((a, b) => b.bid_price - a.bid_price);
          setBids(sortNewBids);
        }
      });
  };

  const [bids, setBids] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3000/products/bids/${productId}`)
      .then(res => res.json())
      .then(data => {
        setBids(data);
      });
  }, [productId]);

  const { user } = use(AuthContext);

  return (
    <div className="w-full mx-auto p-6">
      {/* Back Button */}
      <Link
        to="/allProducts"
        className="text-sm text-gray-500 hover:text-gray-800 flex items-center mb-4"
      >
        ← Back To Products
      </Link>

      <div className="grid md:grid-cols-2 gap-8 bg-white shadow-sm rounded-2xl p-6">
        {/* Image Section */}
        <div className="w-full rounded-xl flex items-center justify-center overflow-hidden">
          <div>
            <img
              src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
              alt={title}
              className="object-cover w-full h-full rounded-lg"
            />

            {/* Description Section */}
            <div className="bg-white shadow-sm rounded-2xl p-6">
              <h4 className="text-gray-700 font-semibold mb-2">
                Product Description
              </h4>
              <p className="text-sm text-gray-600 mb-2">
                <span className="font-semibold">Condition:</span> {condition}
              </p>
              <p className="text-sm text-gray-600 mb-2">
                <span className="font-semibold">Usage:</span> {usage}
              </p>
              <p className="text-gray-600 leading-relaxed">{description}</p>
            </div>
          </div>
        </div>

        {/* Product Info Section */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">{title}</h2>
          <span className="inline-block bg-purple-100 text-purple-600 text-xs font-medium px-2 py-1 rounded-md mb-4">
            {category}
          </span>

          <p className="text-green-600 text-xl font-semibold mb-3">
            ৳{price_min} - {price_max}
            <span className="text-gray-500 text-sm ml-1">
              Price starts from
            </span>
          </p>

          {/* Product Details */}
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <h4 className="text-gray-700 font-semibold mb-1">
              Product Details
            </h4>
            <p className="text-sm text-gray-500">ID: {productId}</p>
            <p className="text-sm text-gray-500">
              Posted: {new Date(created_at).toLocaleDateString()}
            </p>
          </div>

          {/* Seller Information */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="text-gray-700 font-semibold mb-3">
              Seller Information
            </h4>
            <div className="flex items-center gap-3 mb-2">
              <img
                src="https://i.ibb.co.com/fYKWFPpG/avater.jpg"
                alt={seller_name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-medium text-gray-800">{seller_name}</p>
                <p className="text-sm text-gray-500">{email}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              Location: <span className="font-medium">{location}</span>
            </p>
            <p className="text-sm text-gray-600">
              Contact: <span className="font-medium">{seller_contact}</span>
            </p>
            <p className="text-sm text-gray-600 mt-1">
              Status:{' '}
              <span
                className={`font-semibold ${
                  status === 'sold' ? 'text-red-500' : 'text-green-600'
                }`}
              >
                {status === 'sold' ? 'Sold Out' : 'Available'}
              </span>
            </p>
          </div>

          {/* Buy Button */}
          <button
            onClick={handleBidModal}
            className="w-full mt-5 bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-lg transition"
          >
            I Want Buy This Product
          </button>
          <dialog ref={bidRef} className="modal modal-bottom sm:modal-middle">
            <div className="modal-box bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-center mb-5 text-gray-800">
                Give Seller Your Offered Price
              </h3>

              <form onSubmit={handleBid} className="space-y-4">
                {/* Buyer Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your name"
                    required
                    name="name"
                    defaultValue={user?.displayName}
                    disabled={true}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-400 placeholder-gray-400 focus:outline-none bg-gray-100 cursor-not-allowed"
                  />
                  <input
                    type="email"
                    placeholder="Your email"
                    name="email"
                    defaultValue={user?.email}
                    disabled={true}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-400 placeholder-gray-400 focus:outline-none bg-gray-100 cursor-not-allowed"
                  />
                </div>

                {/* Offer Price */}
                <input
                  type="number"
                  placeholder="Place your price"
                  name="price"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => bidRef.current.close()}
                    className="px-4 py-2 rounded-lg text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-700 transition"
                  >
                    Submit Bid
                  </button>
                </div>
              </form>
            </div>
          </dialog>
        </div>
      </div>

      <div className="py-20">
        <h2 className="text-2xl font-semibold text-gray-800 mb-5">
          Bids For This Product:{' '}
          <span className="text-purple-600">{bids.length}</span>
        </h2>
        <BidCollection bids={bids}></BidCollection>
      </div>
    </div>
  );
};

export default ProductDetails;
