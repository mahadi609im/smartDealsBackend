import React, { Suspense } from 'react';
import LatestProducts from '../Components/LatestProducts/LatestProducts';

const Home = () => {
  const latestPrPromise = fetch('http://localhost:3000/latestProduct').then(
    res => res.json()
  );
  return (
    <div className="w-full">
      <section className="bg-[#E0F8F5] min-h-[60vh] h-full w-full flex justify-center items-center text-white">
        <h2 className="text-center text-2xl font-semibold text-slate-600">
          Banner
        </h2>
      </section>

      <section className="py-20 cont">
        <Suspense fallback={<h3>loading...</h3>}>
          <LatestProducts latestPrPromise={latestPrPromise}></LatestProducts>
        </Suspense>
      </section>
    </div>
  );
};

export default Home;
