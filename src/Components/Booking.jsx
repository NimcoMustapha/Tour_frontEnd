import { useState } from "react";
import { bookings } from "../Lip/User";

function Booking() {
  const [formdata, setFormdata] = useState({
    name: "",
    email: "",
    departure: "",
    arrival: "",
    address: "",
    phone: "",
    people: "",
    type: "",
  });

  function Handlechange(e) {
    setFormdata((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function Handlesubmit(e) {
    e.preventDefault();
    try {
      const result = await bookings(formdata);
      console.log("booking saved", result);
      setFormdata({
        name: "",
        email: "",
        departure: "",
        arrival: "",
        address: "",
        phone: "",
        people: "",
        type: "",
      });
    } catch (err) {
      console.error("error saving booking", err);
    }
  }

  return (
    <>
      <div
        className="bg-[url('/sae.jpeg')] bg-cover bg-center 
      relative h-screen"
      >
        <div className=" absolute bg-slate-400 mt-40 ml-100 w-170 h-130 opacity-75 rounded-xl ">
          <form className="relative px-8 " onSubmit={Handlesubmit}>
            {/* name section */}
            <div className="absolute top-6  ">
              <h1 className="font-bold">Name</h1>
              <input
                name="name"
                type="text"
                placeholder="your Name"
                className=" mt-3 h-9 w-70 p-3 outline-solid
                 rounded-xl outline-gray-800"
                onChange={Handlechange}
              ></input>
            </div>
            {/* email section */}
            <div className=" absolute left-90  top-4">
              <h1 className="font-bold">Email</h1>
              <input
                name="email"
                type="text"
                placeholder="your Email"
                className="mt-5 h-9 w-70 p-3 outline-solid
                 rounded-xl outline-gray-800"
                onChange={Handlechange}
              ></input>
            </div>
            <div className="absolute top-28 ">
              <h1 className="font-bold">Departure Date</h1>
              <input
                name="departure"
                type="date"
                className="mt-7 h-9 w-70 p-3 outline-solid
                 rounded-xl outline-gray-800"
                onChange={Handlechange}
              ></input>
            </div>
            <div className=" absolute left-90  top-28">
              <h1 className="font-bold">Arrival Date</h1>
              <input
                name="arrival"
                type="date"
                className="mt-7 h-9 w-70 p-3 outline-solid
                 rounded-xl outline-gray-800"
                onChange={Handlechange}
              ></input>
            </div>

            {/* Arival */}
            <div className=" absolute top-55 ">
              <h1 className="font-bold">Address</h1>
              <input
                name="address"
                type="text"
                className="mt-8 h-9 w-70 p-3 outline-solid
                 rounded-xl outline-gray-800"
                onChange={Handlechange}
              ></input>
            </div>
            <div className=" absolute left-90  top-55">
              <h1 className="font-bold">Phone Number</h1>
              <input
                name="phone"
                type="number"
                className="mt-8 h-9 w-70 p-3 outline-solid
                 rounded-xl outline-gray-800"
                onChange={Handlechange}
              ></input>
            </div>
            {/* NO poeple */}
            <div className="absolute top-90 ">
              <h1 className="font-bold">NO of People</h1>
              <input
                name="people"
                type="number"
                className="mt-3 h-9 w-70 p-3 outline-solid
                 rounded-xl outline-gray-800"
                onChange={Handlechange}
              ></input>
            </div>
            <div className=" absolute left-90  top-90">
              <h1 className="font-bold">Type</h1>
              <select
                name="type"
                className="mt-3 h-9 w-70 px-3  outline-solid
                 rounded-xl outline-gray-800"
                onChange={Handlechange}
              >
                <option> Select Option</option>
                <option> Kids </option>
                <option> teenage </option>
                <option> Adults </option>
              </select>
            </div>
            <div>
              <button
                type="submit"
                className=" absolute mt-115 ml-60 h-9 w-30 px-3 outline-solid
                 rounded-xl outline-gray-800 hover:bg-gray-900 transition"
              >
                Add
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
export default Booking;
