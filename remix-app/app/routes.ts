import { type RouteConfig, index, route } from "@react-router/dev/routes";


export default [
  index("routes/home.tsx"),

  route("/blog", "routes/Blog.jsx"),

  route("/blog/:slug", "routes/Blog.$slug.jsx")
] satisfies RouteConfig;
