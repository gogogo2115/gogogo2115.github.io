"use client";

import { useState } from "react";

const LIMIT = 100; // ponytail: 상위 200개만 렌더, 사진은 고유색이 수십만 개라 전부 그리면 멈춤

const getColors = async (file: File) => {
  const bmp = await createImageBitmap(file);
  const ctx = new OffscreenCanvas(bmp.width, bmp.height).getContext("2d")!;
  ctx.drawImage(bmp, 0, 0);
  const { data } = ctx.getImageData(0, 0, bmp.width, bmp.height);

  const counts = new Map<string, number>();
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] === 0) continue; // 완전 투명 제외
    const hex = "#" + [data[i], data[i + 1], data[i + 2]].map((v) => v.toString(16).padStart(2, "0")).join("");
    counts.set(hex, (counts.get(hex) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1]);
};

export default function ImageColorPage() {
  const [colors, setColors] = useState<[string, number][]>([]);

  return (
    <main className="p-4">
      <input
        type="file"
        accept="image/*"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (f) setColors(await getColors(f));
        }}
      />
      {colors.length > 0 && (
        <p className="my-2">
          고유 색상 {colors.length.toLocaleString()}개 (상위 {Math.min(LIMIT, colors.length)}개 표시)
        </p>
      )}
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(7rem,1fr))] gap-2">
        {colors.slice(0, LIMIT).map(([hex, n]) => (
          <li key={hex} className="text-xs">
            <div className="h-10 rounded border" style={{ background: hex }} />
            {hex} · {n.toLocaleString()}
          </li>
        ))}
      </ul>
    </main>
  );
}
