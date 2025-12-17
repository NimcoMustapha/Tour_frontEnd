import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="h-screen bg-[url('/bg.jpeg')] bg-cover bg-center flex items-center justify-center">
      <Link to="/Landing">
        <button className="bg-gray-500 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition">
          Explore the World With Us
        </button>
      </Link>
    </div>
  );
}

export default Home;
