export async function bookings(Userdata) {
  try {
    const response = await fetch("http://localhost:5000/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Userdata),
    });

    if (!response.ok) {
      const msg = await response.text();
      throw new Error(msg || "Request failed");
    }

    return await response.json();
  } catch (error) {
    console.error("error", error);
    throw new Error(error.message);
  }
}
