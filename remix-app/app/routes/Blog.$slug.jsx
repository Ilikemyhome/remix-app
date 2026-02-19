import { useParams } from "react-router";

export default function BlogPost() {
  const { slug } = useParams();

  const posts = {
    "first-post": {
      title: "My First React Router Post",
      content: "This is the content of the first post."
    },
    "second-post": {
      title: "Another Amazing Post",
      content: "This is the content of the second post."
    }
  };

  const post = posts[slug];

  if (!post) {
    return (
      <main style={{ padding: "40px", fontFamily: "sans-serif" }}>
        <h1>Post not found</h1>
      </main>
    );
  }

  return (
    <main style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </main>
  );
}