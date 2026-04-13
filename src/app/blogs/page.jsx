import BlogsCards from "@/components/BlogsCards";

const getdata = async () => {
   
    const res = await fetch("https://dev.to/api/articles?per_page=10"); 
    if (!res.ok) throw new Error("Failed to fetch posts");
    return res.json();
};

const BlogsPage = async () => {
    const blogs = await getdata(); 

    return (
        <div className="p-10">
            <h2 className="text-3xl font-bold mb-6 text-center">Latest Blogs</h2>
            {/* ফেচ করা ডেটা 'blogs' প্রপ হিসেবে পাঠানো হলো */}
            <BlogsCards blogs={blogs} />
        </div>
    );
};

export default BlogsPage;