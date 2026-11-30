"use client";

import { useEffect, useState } from "react";
import { Leaf } from "lucide-react";
import {
  ADMISSION_FEE,
  AUTUMN_ADMISSION_FEE,
  isAutumnAdmissionPeriod,
} from "@/lib/admission-fee";

const yen = (n: number) => n.toLocaleString("ja-JP");

/**
 * 秋入会（10月1日〜翌年3月31日）の入会費半額を案内するカード。
 * ページは静的に生成されるため、期間の判定は閲覧時にブラウザで行う。
 * サーバー側では何も描画しない（ビルド日の判定結果が固定されるのを防ぐ）。
 */
export function AutumnDiscountCard() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(isAutumnAdmissionPeriod(new Date()));
  }, []);

  if (!show) return null;

  return (
    <aside
      aria-label="秋入会の入会費割引"
      className="flex gap-4 border-2 border-secondary bg-secondary/5 p-4 lg:p-6"
    >
      <Leaf className="shrink-0 text-secondary mt-1" size={24} />
      <div className="flex flex-col gap-2">
        <p className="font-bold text-secondary">秋入会は入会費が半額です</p>
        <p className="flex flex-wrap items-baseline gap-x-3">
          <span className="font-mono line-through opacity-50">
            {yen(ADMISSION_FEE)}円
          </span>
          <span aria-hidden>→</span>
          <span className="text-3xl font-light font-mono">
            {yen(AUTUMN_ADMISSION_FEE)}
            <span className="text-base ml-1">円</span>
          </span>
        </p>
        <p className="text-sm leading-7">
          10月1日から翌年3月31日までの間に入会する方の入会費は、通常の半額です（会則第二十七条第3項）。上の金額ではなく、こちらの金額を振り込んでください。
        </p>
      </div>
    </aside>
  );
}
