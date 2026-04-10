import { use } from "react";


const Posts = ({ postsPromise }) => {
    const posts  = use (postsPromise)
    return (
        <div>
            <h2 className="text-4xl">Posts: {posts.length}</h2>
            <postsPage></postsPage>

        </div>
    );
};

export default Posts;