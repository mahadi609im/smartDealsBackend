import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../Context/ContextProvider';

const Registration = () => {
  const { googleSignIn, createUser } = use(AuthContext);

  const handleGoogleSignIn = () => {
    googleSignIn()
      .then(result => {
        const user = result.user;
        const newUser = {
          name: user.displayName,
          email: user.email,
          photo: user.photoURL,
        };

        fetch('http://localhost:3000/users', {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
          },
          body: JSON.stringify(newUser),
        });
      })
      .catch(error => {
        console.log(error);
      });
  };

  const handleCreateUser = e => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    createUser(email, password)
      .then(result => {
        result.user;
      })
      .catch(error => console.log(error));
  };

  return (
    <div className="card bg-white w-full max-w-sm shrink-0 shadow-lg">
      <div className="text-center pt-6 space-y-3">
        <h2 className="text-3xl font-bold text-slate-950">Registration Now!</h2>
        <p className="text-slate-700 font-normal">
          Already have an account?{' '}
          <Link to={'/login'} className="link-hover">
            Login Now
          </Link>
        </p>
      </div>
      <form onSubmit={handleCreateUser} className="card-body">
        <fieldset className="fieldset">
          <label className="label">Name</label>
          <input type="text" className="input" placeholder="Enter your Name" />

          <label className="label">Photo URL</label>
          <input
            type="text"
            className="input"
            placeholder="Enter your Photo url"
          />
          <label className="label">Email</label>
          <input
            type="email"
            className="input"
            name="email"
            placeholder="Enter your Email"
          />
          <label className="label">Password</label>
          <input
            type="password"
            className="input"
            name="password"
            placeholder="Enter your Password"
          />
          <div>
            <a className="link link-hover">Forgot password?</a>
          </div>
          <button className="btn btn-neutral mt-4">Registration</button>
        </fieldset>
        <div className="divider">OR</div>
        {/* Google */}
        <button
          onClick={handleGoogleSignIn}
          className="btn bg-white text-black border-[#e5e5e5]"
        >
          <svg
            aria-label="Google logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path
                fill="#34a853"
                d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
              ></path>
              <path
                fill="#4285f4"
                d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
              ></path>
              <path
                fill="#fbbc02"
                d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
              ></path>
              <path
                fill="#ea4335"
                d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
              ></path>
            </g>
          </svg>
          SignIn with Google
        </button>
      </form>
    </div>
  );
};

export default Registration;
