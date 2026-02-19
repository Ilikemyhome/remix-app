import { useLoaderData } from "react-router";

export async function loader() {
  return [
    { slug: "first-post", title: "My First React Router Post" },
    { slug: "second-post", title: "Another Amazing Post" }
  ];
}

export default function Blog() {
  const posts = useLoaderData();

  return (
    <main style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>Blog</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.slug}>
            <a href={`/blog/${post.slug}`}>{post.title}</a>
          </li>
        ))}
      </ul>
    </main>
  );
}
