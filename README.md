# Remix Application:

## Overview
This project is a small blog application built using React Router v7. It demonstrates:
- Client‑side routing
- Dynamic routes
- URL parameters
- Component‑based route registration
- A simple blog list and individual blog post pages
The app includes two main routes:
- /blog – displays a list of posts
- /blog/:slug – displays a single post based on the URL slug
This project was built using the React Router SPA template, which uses routes.ts to manually register routes.

## Features
### Home Page
Located at /, rendered from:
app/routes/home.tsx


### Blog List Page (/blog)
Displays a list of posts with links to each individual post.
File:
app/routes/Blog.jsx

### Dynamic Blog Post Page (/blog/:slug)
Uses useParams() to read the slug from the URL and display the matching post.
File:
app/routes/Blog.$slug.jsx


### Manual Route Registration
All routes are registered in:
app/routes.ts



## Technologies Used
- React Router v7
- Vite
- JavaScript (ESM)
- React 18


##  Running the Project
1. Install dependencies
  `npm install`


2. Start the dev server
   `npm run dev`


3. Visit the app
  `http://localhost:5173/`




