// 会則の原本は winc1980/law リポジトリの JSON で管理されている。
// main へのマージで施行されるため、HP は原本を直接取得して表示する。
// 形式: https://github.com/winc1980/law/blob/main/schema/document.schema.json

export const CONSTITUTION_SOURCE_URL =
  "https://github.com/winc1980/law/blob/main/data/constitution.json";
const CONSTITUTION_RAW_URL =
  "https://raw.githubusercontent.com/winc1980/law/main/data/constitution.json";

/** 原本の再取得間隔（秒）。改正の施行から最大でこの時間で HP に反映される。 */
export const CONSTITUTION_REVALIDATE_SECONDS = 3600;

export type LawItem = { uuid?: string; text: string };
export type LawParagraph = { uuid?: string; text: string; items?: LawItem[] };
export type LawArticle = {
  uuid?: string;
  anchor?: string;
  name: string;
  caption?: string;
  paragraphs: LawParagraph[];
};
export type LawChapter = {
  uuid?: string;
  anchor?: string;
  name: string;
  title: string;
  articles: LawArticle[];
};
export type LawProvision = { uuid?: string; title: string; articles: LawArticle[] };
export type LawStructuredBody = {
  preamble?: string;
  articles?: LawArticle[];
  chapters?: LawChapter[];
  supplementaryProvisions?: LawProvision[];
};
export type LawDocument = {
  id: string;
  title: string;
  kind: string;
  status: "active" | "repealed";
  body: string | LawStructuredBody;
};

export async function getConstitution(): Promise<LawDocument> {
  const res = await fetch(CONSTITUTION_RAW_URL, {
    next: { revalidate: CONSTITUTION_REVALIDATE_SECONDS },
  });
  // 取得に失敗したらビルドを止める。古い会則や空の会則を黙って公開しないため。
  // ISR の再検証で失敗した場合は、Next.js が直前に生成したページを配信し続ける。
  if (!res.ok) {
    throw new Error(`会則の取得に失敗しました: ${res.status} ${CONSTITUTION_RAW_URL}`);
  }
  return (await res.json()) as LawDocument;
}

const KANJI_DIGITS = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];

/** 号番号用の漢数字（1〜99）。 */
export function toKanjiNumber(n: number): string {
  if (n < 10) return KANJI_DIGITS[n];
  const tens = Math.floor(n / 10);
  return `${tens === 1 ? "" : KANJI_DIGITS[tens]}十${KANJI_DIGITS[n % 10]}`;
}
