import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className=" shadow-lg flex items-center 
      justify-around py-3 px-32 fixed top-0 left-0 w-full z-50"
    >
      <Link to="/" className="font-semibold  text-2xl  text-slate-700 ">
        Travel
      </Link>

      <div className="flex items-center gap-5 text-black">
        <Link
          to="/"
          className="py-1 px-3 text-lg font-bold text-slate-700 
        hover:text-sky-300 rounded-2xl hover:bg-slate-700
        transition duration-300 ml-30"
        >
          Home
        </Link>
        <Link
          to="/landing"
          className="py-1 px-3 text-lg font-bold text-slate-700 
        hover:text-sky-300 rounded-2xl hover:bg-slate-700
        transition duration-300"
        >
          Booking
        </Link>
        <Link
          to="/landing"
          className="py-1 px-3 text-lg font-bold text-slate-700 
        hover:text-sky-300 rounded-2xl hover:bg-slate-700
        transition duration-300"
        >
          About
        </Link>
        <Link
          to="/landing"
          className="py-1 px-3 text-lg font-bold text-slate-700 
        hover:text-sky-300 rounded-2xl hover:bg-slate-700
        transition duration-300"
        >
          About
        </Link>
      </div>
      <div>
        <Link
          to="/landing"
          className="py-1 px-3 text-lg font-bold text-white 
        hover:text-sky-300 rounded-2xl hover:bg-slate-700
        transition duration-300 ml-40"
        >
          Login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
