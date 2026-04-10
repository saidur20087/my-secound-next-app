import Link from 'next/link';

const HeaderPage = () => {

  const categories = ["All", "Salad", "Pizza", "Asian", "Dessert", "Main Dish"];

  return (
    <nav className="flex justify-center gap-4 p-6 bg-white shadow-md mb-5">
      {categories.map((cat) => (
        <Link 
          key={cat} 
          href={`/foods?category=${cat}`} 
          className="px-4 py-2 rounded-full border border-green-500 text-green-600 hover:bg-green-500 hover:text-white transition-all font-medium"
        >
          {cat}
        </Link>
      ))}
    </nav>
  );
};

export default HeaderPage; 