import {Link, useParams} from "react-router-dom";
import posts from "../../constants/data.json"
import {CaretLeft, Clock} from "@phosphor-icons/react";


function BlogPost () {
    const {id} = useParams();
    const {title, readTime, subtitle, author, created, content, comments, shares} = posts.find((post) => {
        return post.id.toString() === id;
    });
    return(
        <div>
            <h1>{title}</h1>
            <h2>{subtitle}</h2>
            <p>Geschreven door {author} op {created}</p>
            <p><Clock size={14} color="#7b7474" /> {readTime} minuten lezen</p>
            <p>{content}</p>
            <p>{comments} reacties - {shares} keer gedeeld</p>
            <Link to="/blogs">
            <CaretLeft color="#38E991" size={22}/> <p>Terug naar de overzicht</p>
            </Link>
        </div>
    )
}
export default BlogPost;