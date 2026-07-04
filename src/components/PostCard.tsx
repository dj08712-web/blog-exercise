import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

type PostCardProps = {
  post: PostMeta;
};

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="group rounded-2xl border border-ink-200/80 bg-white/80 p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-ink-700/80">
        <time dateTime={post.date}>{post.date}</time>
        <span aria-hidden>·</span>
        <Link
          href={`/blog/?category=${encodeURIComponent(post.category)}`}
          className="rounded-full bg-accent-soft px-2.5 py-0.5 font-medium text-accent"
        >
          {post.category}
        </Link>
      </div>
      <h2 className="font-serif text-2xl font-semibold text-ink-900 group-hover:text-accent">
        <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
      </h2>
      {post.description ? (
        <p className="mt-3 text-ink-700/90 leading-relaxed">{post.description}</p>
      ) : null}
      {post.tags.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li key={tag}>
              <Link
                href={`/blog/?tag=${encodeURIComponent(tag)}`}
                className="rounded-full border border-ink-200 px-2.5 py-0.5 text-xs text-ink-700 hover:border-accent hover:text-accent"
              >
                #{tag}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
