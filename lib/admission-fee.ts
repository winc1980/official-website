// 入会費（会則第二十七条）。
// 第1項: 執行部が決定して告示した金額（＝このサイトでの表示が告示を兼ねる）
// 第3項: 10月1日から翌年3月31日までの間に入会する者は、その2分の1（1円未満切り捨て）
// 会則第二十八条第2項により、入会年度の年会費は入会費の支払いで代わる。

/** 執行部が告示した入会費（円）。 */
export const ADMISSION_FEE = 5000;

/** 秋入会の入会費（円）。第二十七条第3項：半額、1円未満切り捨て。 */
export const AUTUMN_ADMISSION_FEE = Math.floor(ADMISSION_FEE / 2);

/**
 * `now` が秋入会の割引期間（10月1日〜翌年3月31日）に含まれるかを返す。
 *
 * 会則の日付は日本時間で読むのが自然だが、`Date#getMonth()` は閲覧者の
 * ブラウザのタイムゾーンで月を返す点に注意。
 */
export function isAutumnAdmissionPeriod(now: Date): boolean {
  // Intl の月は 1 始まり（getMonth() と違い 10月 = 10）
  const month = Number(
    new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", month: "numeric" }).format(now),
  );
  return month >= 10 || month <= 3;
}
