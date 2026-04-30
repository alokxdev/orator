import BlogCard from "./BlogCard";

export default function BlogList({ posts }) {
  return (
    /* max-w-2xl is good, but we add space between the cards using gap-6 */
    <div className="max-w-2xl mx-auto flex flex-col gap-6">
      {posts.map((post) => (
        <BlogCard key={post._id} post={post} />
      ))}
    </div>
  );
}
