import React, { useEffect, useState } from 'react'
import BlogItem from './BlogItem'
import axios from 'axios';

const BlogList = () => {
  const [menu, setMenu] = useState("All");
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBlogs = async () => {
    try {
      const response = await axios.get('/api/blog');
      setBlogs(response.data.blogs || []);
    } catch (error) {
      console.error(error);
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <>
      
      <div className='flex justify-center gap-6 my-10'>
        {["All", "Technology", "Startup", "Lifestyle"].map(cat => (
          <button
            key={cat}
            onClick={() => setMenu(cat)}
            className={`py-1 px-4 rounded-sm ${
              menu === cat ? "bg-black text-white" : "border"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      
      <div className='flex flex-wrap justify-around gap-1 gap-y-10 mb-16 xl:mx-24'>
        {loading && <p>Loading blogs...</p>}

        {!loading && blogs.length === 0 && (
          <p>No blogs found</p>
        )}

        {!loading && blogs
          .filter(item => menu === "All" || item.category === menu)
          .map(item => (
            <BlogItem
              key={item._id}
              id={item._id}
              image={item.image}
              title={item.title}
              description={item.description}
              category={item.category}
            />
          ))}
      </div>
    </>
  );
};

export default BlogList;
