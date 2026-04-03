import React from "react";

function Reviews() {
  const reviews = [
    {
      id: 1,
      name: "Asha",
      rating: 5,
      comment: "Amazing product! Totally worth it.",
    },
    {
      id: 2,
      name: "Rahul",
      rating: 4,
      comment: "Good quality, but price is little high.",
    },
    {
      id: 3,
      name: "Priya",
      rating: 5,
      comment: "Loved it! Will buy again.",
    },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      
      <h1 className="text-2xl font-bold mb-6 text-center">
        Customer Reviews
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {reviews.map((item) => (
          <div
            key={item.id}
            className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
          >
           
            <h2 className="font-semibold text-lg">{item.name}</h2>

            <div className="text-yellow-500 mb-2">
              {"⭐".repeat(item.rating)}
            </div>

            <p className="text-gray-600">{item.comment}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Reviews;