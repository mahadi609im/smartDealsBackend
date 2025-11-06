import Swal from 'sweetalert2';

const MyBid = ({ bids, setBids }) => {
  const handleRemove = id => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then(result => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/bids/${id}`, {
          method: 'DELETE',
        })
          .then(res => res.json())
          .then(() => {
            const remainingBids = bids.filter(bid => bid._id !== id);
            setBids(remainingBids);
          });
      }
    });
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <div className="overflow-x-auto">
        {bids.length ? (
          <table className="table w-full text-left ">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="py-3 px-4">SL No</th>
                <th className="py-3 px-4">Seller</th>
                <th className="py-3 px-4">Bid Price</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {bids.map((bid, index) => (
                <tr key={bid._id} className="hover:bg-gray-50">
                  {/* SL No */}
                  <td className="py-3 px-4">{index + 1}</td>

                  {/* Seller */}
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gray-200">
                        <img
                          className="w-full h-full object-cover rounded-full"
                          src="https://i.ibb.co.com/fYKWFPpG/avater.jpg"
                          alt=""
                        />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">
                          {bid.buyer_name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {bid.buyer_email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Bid Price */}
                  <td className="py-3 px-4 font-semibold text-gray-700">
                    ${bid.bid_price}
                  </td>

                  {/* Actions */}
                  <td className="py-3 px-4 text-center space-x-3">
                    <button
                      onClick={() => handleRemove(bid._id)}
                      className="px-4 py-1.5 border border-red-500 text-red-500 rounded-md hover:bg-red-50 transition"
                    >
                      Remove Bid
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="py-10 flex justify-center items-center">
            <h3 className="text-slate-400 text-lg font-medium">No Bids here</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBid;
