import Link from "next/link";
import Layout from "@/components/Layout";
import PostCard from "@/components/PostCard";
import { withBase } from "@/lib/basePath";
import { getAllPosts, type PostMeta } from "@/lib/posts";

type HomeProps = {
  posts: PostMeta[];
};

export default function HomePage({ posts }: HomeProps) {
  const latest = posts.slice(0, 3);

  return (
    <Layout
      title="Home"
      description="마크다운으로 쓰는 정적 블로그 Quiet Notes"
    >
      <section className="mb-12 rounded-3xl border border-ink-200/80 bg-white/80 px-6 py-10 shadow-sm sm:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
          <img
            src={withBase("/logo.png")}
            alt="Quiet Notes 대표 아이콘"
            width={96}
            height={96}
            className="h-20 w-20 shrink-0 rounded-2xl border border-ink-200/80 bg-ink-900 object-cover shadow-md sm:h-24 sm:w-24"
          />
          <div className="min-w-0 flex-1">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Static Markdown Blog
            </p>
            <h1 className="font-serif text-4xl font-semibold leading-tight text-ink-900 sm:text-5xl">
              생각을 차분히
              <br />
              남겨 두는 공간
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-700/90">
              Markdown으로 글을 쓰고, 빌드하면 GitHub Pages에서 바로 열리는
              정적 블로그입니다. 태그·카테고리·월별로 글을 정리할 수 있어요.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/blog/"
                className="rounded-full bg-ink-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-accent"
              >
                글 보러 가기
              </Link>
              <Link
                href="/about/"
                className="rounded-full border border-ink-200 bg-white px-5 py-2.5 text-sm font-medium text-ink-800 transition hover:border-accent hover:text-accent"
              >
                About
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between">
          <h2 className="font-serif text-2xl font-semibold text-ink-900">
            최근 글
          </h2>
          <Link href="/blog/" className="text-sm text-accent hover:underline">
            전체 보기
          </Link>
        </div>
        <div className="space-y-4">
          {latest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </Layout>
  );
}

export function getStaticProps() {
  return {
    props: {
      posts: getAllPosts(),
    },
  };
}
