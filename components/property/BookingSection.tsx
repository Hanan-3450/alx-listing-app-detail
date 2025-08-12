import { useState } from "react";

const BookingSection: React.FC<{ price: number }> = ({ price }) => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const calcTotal = () => {
    if (!checkIn || !checkOut) return 0;
    const days =
      (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
      (1000 * 3600 * 24);
    return days > 0 ? days * price : 0;
  };

  return (
    <div className="bg-white p-6 shadow-md rounded-lg sticky top-20">
      <h3 className="text-xl font-semibold">${price}/night</h3>

      <div className="mt-4">
        <label>Check-in</label>
        <input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="border p-2 w-full mt-1 rounded"
        />
      </div>

      <div className="mt-4">
        <label>Check-out</label>
        <input
          type="date"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="border p-2 w-full mt-1 rounded"
        />
      </div>

      <div className="mt-4">
        <p>
          Total: <strong>${calcTotal()}</strong>
        </p>
      </div>

      <button className="mt-4 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-md w-full">
        Reserve now
      </button>
    </div>
  );
};

export default BookingSection;
