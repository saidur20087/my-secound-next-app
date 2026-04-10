import FoodCards from "@/components/FoodCards";

const FoodsPage = async ({ searchParams }) => {
    // ১. ডেটা ফেচ করা (Absolute URL ব্যবহার করা ভালো)
    const res = await fetch("http://localhost:3000/foods/data.json");
    const data = await res.json();

    // ২. URL থেকে ক্যাটাগরি পড়া
    const params = await searchParams;
    const selectedCategory = params.category || "All";

    // ৩. ক্যাটাগরি অনুযায়ী ডেটা ফিল্টার করা
    const filteredFoods = selectedCategory === "All" 
        ? data 
        : data.filter(food => food.category === selectedCategory);

    return (
        <div className="p-10">
            <h2 className="text-center font-bold text-4xl text-green-500 mb-8 uppercase">
                {selectedCategory} Menu
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {
                    filteredFoods?.map(food => (
                        <FoodCards key={food.id} food={food} />
                    ))
                }
            </div>
        </div>
    );
};

export default FoodsPage;