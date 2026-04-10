const FoodCards = ({ food }) => { // এখানে নাম দিন 'food'
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm border">
        <figure>
          <img
            src={food?.image} // এখানে 'food' ব্যবহার করুন
            alt={food?.dish_name}
            className="h-48 w-full object-cover"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {food?.dish_name}
            <div className="badge badge-primary">{food?.status}</div>
          </h2>
          <p>Category: {food?.category}</p>
          <div className="card-actions justify-between items-center mt-4">
            <span className="text-xl font-bold text-green-600">${food?.price}</span>
            <div className="badge badge-outline cursor-pointer">Details</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodCards;