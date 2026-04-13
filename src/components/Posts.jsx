'use client';
import { use } from "react";

const Posts = ({ postsPromise }) => {
   
    const posts = use(postsPromise);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map((post) => (
                <div key={post.id} className="card bg-base-100 shadow-xl border p-5">
                    <h2 className="card-title capitalize text-primary">{post.title}</h2>
                    <p>{post.body}</p>
                    <div className="badge badge-secondary mt-2">ID: {post.id}</div>
                </div>
            ))}
        </div>
    );
};

export default Posts;