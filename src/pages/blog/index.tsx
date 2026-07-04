import { useMemo } from "react";
import { useRouter } from "next/router";
import Layout from "@/components/Layout";
import PostCard from "@/components/PostCard";
import FilterBar from "@/components/FilterBar";
import {
  getAllCategories,
  getAllPosts,
  getAllTags,
  getMonthGroups,
  type PostMeta,
} from "@/lib/posts";

type BlogIndexProps = {
  posts: PostMeta[];
  categories: string[];
  tags: string[];
  months: { year: string; month: string; count: number }[];
};

export default function BlogIndexPage({
  posts,
  categories,
  tags,
  months,
}: BlogIndexProps) {
  const router = useRouter();
  const category =
    typeof router.query.category === "string" ? router.query.category : undefined;
  const tag = typeof router.query.tag === "string" ? router.query.tag : undefined;
  const month =
    typeof router.query.month === "string" ? router.query.month : undefined;

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      if (category && post.category !== category) return false;
      if (tag && !post.tags.includes(tag)) return false;
      if (month) {
        const [year, mon] = month.split("/");
        if (post.year !== year || post.month !== mon) return false;
      }
      return true;
    });
  }, [posts, category, tag, month]);

  const filterLabel = category
    ? `카테고리: ${category}`
    : tag
      ? `태그: #${tag}`
      : month
        ? `월별: ${month.replace("/", ".")}`
        : "전체 글";

  return (
    <Layout title="Blog" description="블로그 글 목록">
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-semibold text-ink-900">Blog</h1>
        <p className="mt-2 text-ink-700/90">{filterLabel}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <FilterBar
          categories={categories}
          tags={tags}
          months={months}
          activeCategory={category}
          activeTag={tag}
          activeMonth={month}
        />

        <div className="space-y-4">
          {filtered.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-ink-200 bg-white/60 p-8 text-center text-ink-700">
              해당하는 글이 없습니다.
            </p>
          ) : (
            filtered.map((post) => <PostCard key={post.slug} post={post} />)
          )}
        </div>
      </div>
    </Layout>
  );
}

export function getStaticProps() {
  return {
    props: {
      posts: getAllPosts(),
      categories: getAllCategories(),
      tags: getAllTags(),
      months: getMonthGroups(),
    },
  };
}
