import Layout from "@/components/Layout";
import { withBase } from "@/lib/basePath";

export default function AboutPage() {
  return (
    <Layout title="About" description="Quiet Notes 소개">
      <article className="rounded-3xl border border-ink-200/80 bg-white/80 px-6 py-10 shadow-sm sm:px-10">
        <div className="mb-6 flex items-center gap-4">
          <img
            src={withBase("/logo.png")}
            alt="Quiet Notes 대표 아이콘"
            width={56}
            height={56}
            className="h-14 w-14 rounded-2xl border border-ink-200/80 bg-ink-900 object-cover shadow-sm"
          />
          <h1 className="font-serif text-4xl font-semibold text-ink-900">About</h1>
        </div>
        <div className="prose-blog mt-8">
          <p>
            <strong>Quiet Notes</strong>는 Markdown 파일로 글을 작성하고,
            Next.js로 정적 페이지를 빌드한 뒤 GitHub Pages에 올리는 연습용
            블로그입니다.
          </p>
          <h2>이렇게 관리해요</h2>
          <ul>
            <li>
              글 파일: <code>posts/YYYY/MM/파일명.md</code> (월별 폴더)
            </li>
            <li>
              frontmatter에 <code>title</code>, <code>date</code>,{" "}
              <code>category</code>, <code>tags</code> 작성
            </li>
            <li>
              <code>npm run build</code> → <code>out/</code> 폴더가 GitHub Pages
              배포본
            </li>
          </ul>
          <h2>메뉴</h2>
          <p>Home · About · Blog — 상단에서 이동할 수 있습니다.</p>
        </div>
      </article>
    </Layout>
  );
}
