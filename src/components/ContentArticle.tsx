import { pageCopy } from "@/lib/site";

type Article = (typeof pageCopy)[string];

export function ContentArticle({ article }: { article: Article }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 md:px-6 md:py-20">
      <h1 className="text-4xl font-bold tracking-tight text-brand">{article.title}</h1>
      <p className="mt-6 text-lg leading-relaxed text-muted">{article.intro}</p>
      <div className="mt-10 space-y-10">
        {article.sections.map((sec) => (
          <section key={sec.heading}>
            <h2 className="text-xl font-semibold text-brand">{sec.heading}</h2>
            <p className="mt-3 leading-relaxed text-muted">{sec.text}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
