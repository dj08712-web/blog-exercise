import Link from "next/link";
import type { GetStaticPaths, GetStaticProps } from "next";
import Layout from "@/components/Layout";
import { getPostBySlug, getPostSlugs, type Post } from "@/lib/posts";

type PostPageProps = {
  post: Post;
};

export default function PostPage({ post }: PostPageProps) {
  return (
    <Layout title={post.title} description={post.description}>
      <article className="rounded-3xl border border-ink-200/80 bg-white/80 px-6 py-10 shadow-sm sm:px-10">
        <Link
          href="/blog/"
          className="text-sm font-medium text-accent hover:underline"
        >
          ← Blog
        </Link>

        <header className="mt-4 border-b border-ink-100 pb-8">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-ink-700/80">
            <time dateTime={post.date}>{post.date}</time>
            <span aria-hidden>·</span>
            <Link
              href={`/blog/?category=${encodeURIComponent(post.category)}`}
              className="rounded-full bg-accent-soft px-2.5 py-0.5 font-medium text-accent"
            >
              {post.category}
            </Link>
            <span aria-hidden>·</span>
            <span>
              {post.year}.{post.month}
            </span>
          </div>
          <h1 className="font-serif text-4xl font-semibold leading-tight text-ink-900">
            {post.title}
          </h1>
          {post.tags.length > 0 ? (
            <ul className="mt-5 flex flex-wrap gap-2">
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
        </header>

        <div
          className="prose-blog mt-8"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </article>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const slugs = getPostSlugs();
  return {
    paths: slugs.map((slug) => ({
      params: { slug: slug.split("/") },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<PostPageProps> = async ({
  params,
}) => {
  const parts = params?.slug;
  const slug = Array.isArray(parts) ? parts.join("/") : "";
  const post = await getPostBySlug(slug);

  if (!post) {
    return { notFound: true };
  }

  return { props: { post } };
};
