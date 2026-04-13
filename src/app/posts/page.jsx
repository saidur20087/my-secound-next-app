'use client';
import Posts from "@/components/Posts";
import { Suspense } from "react";


const getPosts = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!res.ok) throw new Error("Failed to fetch posts");
    return res.json();
};


const postsPromise = getPosts();

const PostsPage = () => {
    return (
        <div className="p-10">
            <h1 className="text-2xl font-bold mb-5">All Posts</h1>
            <Suspense fallback={<h2 className="text-3xl">Loading....</h2>}>
                
                <Posts postsPromise={postsPromise} />
            </Suspense>
        </div>
    );
};

export default PostsPage;