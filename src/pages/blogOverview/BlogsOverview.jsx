import React from "react";
import posts from "../../constants/data.json"
import {Link} from "react-router-dom";


function BlogsOverview() {
    console.log(posts);
    return (
        <>
            <div className="blogs-container">
                <h3>Bekijk alle {posts.length} posts op het platform</h3>
                {posts.map((post) => (
                    <div key={post.id} className="blogs-overview" >
                        <p>
                            <Link to={`/blogs/${post.id}`}><strong>{post.title}</strong> </Link>
                            ({post.author})

                        </p>
                        <p>
                            {post.comments} reacties - {post.shares} keer gedeeld
                        </p>
                    </div>
                ))}
            </div>
        </>
    );
}

export default BlogsOverview;