import type { LawArticle, LawDocument } from "@/lib/constitution";
import { toKanjiNumber } from "@/lib/constitution";

function Article({ article }: { article: LawArticle }) {
  return (
    <article id={article.anchor ? `rule-${article.anchor}` : undefined} className="scroll-mt-24">
      {article.caption ? (
        <h4 className="font-bold">（{article.caption}）</h4>
      ) : null}
      <div className="flex flex-col gap-1">
        {article.paragraphs.map((p, i) => (
          <div key={p.uuid ?? i}>
            {/* 第1項は条名に続けて書き、第2項以降に項番号を付ける */}
            <p className="whitespace-pre-line pl-[1em] -indent-[1em]">
              <span className="font-bold mr-[1em]">{i === 0 ? article.name : i + 1}</span>
              {p.text}
            </p>
            {p.items?.length ? (
              <ol className="flex flex-col gap-1 mt-1 pl-[1em]">
                {p.items.map((item, j) => (
                  <li key={item.uuid ?? j} className="whitespace-pre-line pl-[2em] -indent-[2em]">
                    <span className="inline-block w-[2em] indent-0">{toKanjiNumber(j + 1)}</span>
                    {item.text}
                  </li>
                ))}
              </ol>
            ) : null}
          </div>
        ))}
      </div>
    </article>
  );
}

function Articles({ articles }: { articles: LawArticle[] }) {
  return (
    <div className="flex flex-col gap-5">
      {articles.map((a, i) => (
        <Article key={a.uuid ?? i} article={a} />
      ))}
    </div>
  );
}

/** law リポジトリの原本 JSON を条文の体裁で表示する。 */
export function Constitution({ doc }: { doc: LawDocument }) {
  const { body } = doc;
  return (
    <div className="flex flex-col gap-8 p-4 lg:p-8 text-sm lg:text-base leading-7">
      <h3 className="text-xl lg:text-2xl font-bold text-center">{doc.title}</h3>
      {typeof body === "string" ? (
        <p className="whitespace-pre-line">{body}</p>
      ) : (
        <>
          {body.preamble ? <p className="whitespace-pre-line">{body.preamble}</p> : null}
          {body.articles ? <Articles articles={body.articles} /> : null}
          {body.chapters?.map((c, i) => (
            <section
              key={c.uuid ?? i}
              id={c.anchor ? `rule-${c.anchor}` : undefined}
              className="flex flex-col gap-5 scroll-mt-24"
            >
              <h3 className="text-lg font-bold border-b border-foreground/10 pb-1">
                {c.name}　{c.title}
              </h3>
              <Articles articles={c.articles} />
            </section>
          ))}
          {body.supplementaryProvisions?.map((s, i) => (
            <section key={s.uuid ?? i} className="flex flex-col gap-5">
              <h3 className="text-lg font-bold border-b border-foreground/10 pb-1">{s.title}</h3>
              <Articles articles={s.articles} />
            </section>
          ))}
        </>
      )}
    </div>
  );
}
