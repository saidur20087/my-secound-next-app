const ToDosPage = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos');
    const todos = await res.json();

    return (
        <div className="p-10">
            <h2 className="text-2xl font-bold mb-5">To-Dos: {todos.length}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {
                
                    todos.map((todo) => (
                        <div key={todo.id} className="border p-4 rounded-lg shadow-sm bg-gray-50">
                            <p className="font-semibold">{todo.title}</p>
                            <span className={todo.completed ? "text-green-500" : "text-red-500"}>
                                {todo.completed ? "✅ Completed" : "❌ Pending"}
                            </span>
                           
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default ToDosPage;