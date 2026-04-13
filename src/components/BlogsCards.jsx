import Image from "next/image";

const BlogsCards = ({ blogs }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {blogs?.map((blog) => (
        <div key={blog.id} className="card bg-base-100 shadow-xl border">
          <figure>
            <Image
              src={blog.cover_image }
              alt={blog.title}
              width={400} 
              height={200}
              className="h-48 w-full object-cover"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title text-sm lg:text-base line-clamp-2">
              {blog.title}
            </h2>
            <p className="text-xs text-gray-500 line-clamp-3">
              {blog.description}
            </p>
            <div className="card-actions justify-end mt-4">
              <a
                href={blog.url}
                target="_blank"
                className="btn btn-primary btn-sm"
              >
                Read More
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BlogsCards;
