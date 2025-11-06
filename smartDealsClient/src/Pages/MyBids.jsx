import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../Context/ContextProvider';
import BidCollection from '../Components/BidsCollection/BidCollection';
import MyBid from '../Components/BidsCollection/MyBid';

const MyBids = () => {
  const { user, loading } = use(AuthContext);
  const [bids, setBids] = useState([]);
  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:3000/bids?email=${user.email}`)
        .then(res => res.json())
        .then(data => setBids(data));
    }
  }, [user?.email]);

  return (
    <div className="py-20 cont">
      <h2 className="text-3xl font-bold text-gray-800 mb-5 text-center">
        My Bids
        <span className="text-purple-600"> {bids.length}</span>
      </h2>

      {loading ? (
        <h3 className="text-primary text-center text-xl font-semibold mt-20">
          'Loading...'
        </h3>
      ) : (
        <MyBid bids={bids} setBids={setBids}></MyBid>
      )}
    </div>
  );
};

export default MyBids;
