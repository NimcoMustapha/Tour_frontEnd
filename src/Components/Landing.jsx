import { Link } from "react-router-dom";

function Landing() {
  return (
    <>
      <div className="bg-gray-300 h-screen relative">
        {/* Container */}

        <div className="bg-teal-800 w-120 h-screen ml-260 absolute z-0"> </div>

        {/* image */}

        <img
          src="./geel.jpeg"
          className="absolute w-110 h-110 mt-50 ml-200 
        rounded-2xl shadow-2xl  "
        />
        <div
          className="absolute mt-60 ml-80 font-extrabold text-5xl 
        font-serif text-slate-700"
        >
          <p>Hello, world.</p>
          <p className="pt-3">Adventure awaits </p>
        </div>
        <div className=" absolute mt-90 ml-80 text-sm">
          <p>We travel not to escape life but for life not to escape us</p>
          <p>Live life with no excuses, travel with no regret</p>
        </div>
        <Link to="/Booking">
          <button
            className="absolute mt-117 ml-80 bg-amber-600 px-3 py-3 
        rounded-xl text-white"
          >
            BOOK NOW
          </button>
        </Link>
        <Link to="/Register">
          <button
            className="absolute mt-117 ml-110  px-5 py-3 
        rounded-xl shadow-2xl shadow-gray-900"
          >
            SignUp
          </button>
        </Link>
      </div>
    </>
  );
}
export default Landing;
