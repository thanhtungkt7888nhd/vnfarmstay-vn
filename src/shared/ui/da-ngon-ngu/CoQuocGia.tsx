/**
 * Cờ quốc gia vẽ SVG tại chỗ (skill /da-ngon-ngu): không tải ảnh ngoài, không phụ thuộc phông emoji của máy khách
 * (Windows không hiện emoji cờ). Mọi cờ đặt trong khung 3:2, cờ khác tỉ lệ được cắt giữa.
 */
import { useId, type ReactNode } from "react";
import type { MaCo } from "@/lib/ngon-ngu";

function sao(cx: number, cy: number, r: number, xoay = 0): string {
  const diem: string[] = [];
  for (let i = 0; i < 10; i++) {
    const g = ((-90 + xoay + i * 36) * Math.PI) / 180;
    const rr = i % 2 ? r * 0.382 : r;
    diem.push(
      `${(cx + rr * Math.cos(g)).toFixed(2)},${(cy + rr * Math.sin(g)).toFixed(2)}`
    );
  }
  return diem.join(" ");
}

const ngang = (mau: string[], cao: number[] = mau.map(() => 1)) => {
  const tong = cao.reduce((a, b) => a + b, 0);
  let y = 0;
  return mau.map((m, i) => {
    const h = (cao[i] / tong) * 20;
    const el = (
      <rect key={i} x={0} y={y} width={30} height={h + 0.05} fill={m} />
    );
    y += h;
    return el;
  });
};
const doc = (mau: string[]) =>
  mau.map((m, i) => (
    <rect key={i} x={i * 10} y={0} width={10.05} height={20} fill={m} />
  ));

function QueTrigram({
  goc,
  mau,
}: {
  goc: number;
  mau: [boolean, boolean, boolean];
}) {
  return (
    <g transform={`translate(18 12) rotate(${goc})`}>
      {mau.map((lien, i) => {
        const y = -9 - i * 1.5 - 1;
        return lien ? (
          <rect key={i} x={-3} y={y} width={6} height={1} />
        ) : (
          <g key={i}>
            <rect x={-3} y={y} width={2.75} height={1} />
            <rect x={0.25} y={y} width={2.75} height={1} />
          </g>
        );
      })}
    </g>
  );
}

function NoiDung({ co, id }: { co: MaCo; id: string }) {
  switch (co) {
    case "vn":
      return (
        <>
          <rect width={30} height={20} fill="#DA251D" />
          <polygon points={sao(15, 10, 6)} fill="#FFFF00" />
        </>
      );
    case "gb":
      return (
        <svg
          viewBox="0 0 60 30"
          width={30}
          height={20}
          preserveAspectRatio="xMidYMid slice"
        >
          <clipPath id={`${id}t`}>
            <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
          </clipPath>
          <rect width={60} height={30} fill="#012169" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth={6} />
          <path
            d="M0,0 L60,30 M60,0 L0,30"
            clipPath={`url(#${id}t)`}
            stroke="#C8102E"
            strokeWidth={4}
          />
          <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth={10} />
          <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth={6} />
        </svg>
      );
    case "us": {
      const soc = Array.from({ length: 13 }, (_, i) => (
        <rect
          key={i}
          x={0}
          y={(i * 20) / 13}
          width={30}
          height={20 / 13 + 0.05}
          fill={i % 2 ? "#fff" : "#B22234"}
        />
      ));
      const sao50: ReactNode[] = [];
      for (let h = 0; h < 9; h++)
        for (let c = 0; c < (h % 2 ? 5 : 6); c++) {
          sao50.push(
            <circle
              key={`${h}-${c}`}
              cx={1 + c * 2 + (h % 2 ? 1 : 0)}
              cy={0.6 + h * 1.2}
              r={0.32}
              fill="#fff"
            />
          );
        }
      return (
        <>
          {soc}
          <rect width={12} height={(20 * 7) / 13} fill="#3C3B6E" />
          {sao50}
        </>
      );
    }
    case "cn": {
      const nho: [number, number][] = [
        [10, 2],
        [12, 4],
        [12, 7],
        [10, 9],
      ];
      return (
        <>
          <rect width={30} height={20} fill="#EE1C25" />
          <polygon points={sao(5, 5, 3)} fill="#FFFF00" />
          {nho.map(([x, y]) => {
            const xoay = (Math.atan2(5 - y, 5 - x) * 180) / Math.PI + 90;
            return (
              <polygon
                key={`${x}${y}`}
                points={sao(x, y, 1, xoay)}
                fill="#FFFF00"
              />
            );
          })}
        </>
      );
    }
    case "kr":
      return (
        <svg
          viewBox="0 0 36 24"
          width={30}
          height={20}
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width={36} height={24} fill="#fff" />
          <g transform="rotate(33.69 18 12)">
            <circle cx={18} cy={12} r={6} fill="#0047A0" />
            <path
              d="M12,12 a6,6 0 0,1 12,0 a3,3 0 0,1 -6,0 a3,3 0 0,0 -6,0 z"
              fill="#CD2E3A"
            />
          </g>
          <g fill="#000">
            <QueTrigram goc={-56.31} mau={[true, true, true]} />
            <QueTrigram goc={56.31} mau={[false, true, false]} />
            <QueTrigram goc={-123.69} mau={[true, false, true]} />
            <QueTrigram goc={123.69} mau={[false, false, false]} />
          </g>
        </svg>
      );
    case "jp":
      return (
        <>
          <rect width={30} height={20} fill="#fff" />
          <circle cx={15} cy={10} r={6} fill="#BC002D" />
        </>
      );
    case "th":
      return (
        <>
          {ngang(
            ["#A51931", "#F4F5F8", "#2D2A4A", "#F4F5F8", "#A51931"],
            [1, 1, 2, 1, 1]
          )}
        </>
      );
    case "la":
      return (
        <>
          {ngang(["#CE1126", "#002868", "#CE1126"], [1, 2, 1])}
          <circle cx={15} cy={10} r={4} fill="#fff" />
        </>
      );
    case "kh":
      return (
        <>
          {ngang(["#032EA1", "#E00025", "#032EA1"], [1, 2, 1])}
          <path
            d="M8,13.5 h14 v-1 h-1 v-2 l-1,-1.5 l-1,1.5 v1 h-2.5 v-2.5 l-1.5,-3 l-1.5,3 v2.5 h-2.5 v-1 l-1,-1.5 l-1,1.5 v2 h-1 z"
            fill="#fff"
          />
        </>
      );
    case "id":
      return <>{ngang(["#CE1126", "#fff"])}</>;
    case "fr":
      return <>{doc(["#002654", "#fff", "#CE1126"])}</>;
    case "de":
      return <>{ngang(["#000", "#DD0000", "#FFCE00"])}</>;
    case "ru":
      return <>{ngang(["#fff", "#0039A6", "#D52B1E"])}</>;
    case "es":
      return <>{ngang(["#AA151B", "#F1BF00", "#AA151B"], [1, 2, 1])}</>;
    case "it":
      return <>{doc(["#009246", "#fff", "#CE2B37"])}</>;
    case "pt":
      return (
        <>
          <rect width={30} height={20} fill="#FF0000" />
          <rect width={12} height={20} fill="#006600" />
          <circle cx={12} cy={10} r={3.6} fill="#FFCC00" />
          <rect
            x={10.6}
            y={8.2}
            width={2.8}
            height={3.4}
            rx={0.6}
            fill="#fff"
            stroke="#FF0000"
            strokeWidth={0.5}
          />
        </>
      );
    case "br":
      return (
        <>
          <rect width={30} height={20} fill="#009C3B" />
          <polygon points="3,10 15,2.4 27,10 15,17.6" fill="#FFDF00" />
          <circle cx={15} cy={10} r={4.9} fill="#002776" />
          <path
            d="M10.3,9.2 Q15,7.6 19.8,10.6"
            stroke="#fff"
            strokeWidth={0.7}
            fill="none"
          />
        </>
      );
    case "nl":
      return <>{ngang(["#AE1C28", "#fff", "#21468B"])}</>;
    case "pl":
      return <>{ngang(["#fff", "#DC143C"])}</>;
    case "ua":
      return <>{ngang(["#0057B7", "#FFD700"])}</>;
    case "cz":
      return (
        <>
          {ngang(["#fff", "#D7141A"])}
          <polygon points="0,0 15,10 0,20" fill="#11457E" />
        </>
      );
    case "hu":
      return <>{ngang(["#CD2A3E", "#fff", "#436F4D"])}</>;
    case "ro":
      return <>{doc(["#002B7F", "#FCD116", "#CE1126"])}</>;
    case "gr": {
      const soc = Array.from({ length: 9 }, (_, i) => (
        <rect
          key={i}
          x={0}
          y={(i * 20) / 9}
          width={30}
          height={20 / 9 + 0.05}
          fill={i % 2 ? "#fff" : "#0D5EAF"}
        />
      ));
      return (
        <>
          {soc}
          <rect width={11.11} height={11.11} fill="#0D5EAF" />
          <rect x={4.44} y={0} width={2.22} height={11.11} fill="#fff" />
          <rect x={0} y={4.44} width={11.11} height={2.22} fill="#fff" />
        </>
      );
    }
    case "se":
      return (
        <>
          <rect width={30} height={20} fill="#006AA7" />
          <rect x={9.4} width={3.75} height={20} fill="#FECC02" />
          <rect y={8} width={30} height={4} fill="#FECC02" />
        </>
      );
    case "no":
      return (
        <>
          <rect width={30} height={20} fill="#BA0C2F" />
          <rect x={8.18} width={5.46} height={20} fill="#fff" />
          <rect y={7.5} width={30} height={5} fill="#fff" />
          <rect x={9.55} width={2.72} height={20} fill="#00205B" />
          <rect y={8.75} width={30} height={2.5} fill="#00205B" />
        </>
      );
    case "dk":
      return (
        <>
          <rect width={30} height={20} fill="#C8102E" />
          <rect x={9.73} width={3.24} height={20} fill="#fff" />
          <rect y={8.57} width={30} height={2.86} fill="#fff" />
        </>
      );
    case "fi":
      return (
        <>
          <rect width={30} height={20} fill="#fff" />
          <rect x={8.33} width={5} height={20} fill="#002F6C" />
          <rect y={7.27} width={30} height={5.46} fill="#002F6C" />
        </>
      );
    case "tr":
      return (
        <>
          <rect width={30} height={20} fill="#E30A17" />
          <circle cx={11} cy={10} r={5} fill="#fff" />
          <circle cx={12.25} cy={10} r={4} fill="#E30A17" />
          <polygon points={sao(16.6, 10, 2.2, -90)} fill="#fff" />
        </>
      );
    case "ae":
      return (
        <>
          {ngang(["#00732F", "#fff", "#000"])}
          <rect width={7.5} height={20} fill="#FF0000" />
        </>
      );
    case "in":
      return (
        <>
          {ngang(["#FF9933", "#fff", "#138808"])}
          <circle
            cx={15}
            cy={10}
            r={2.6}
            fill="none"
            stroke="#000080"
            strokeWidth={0.5}
          />
          <circle cx={15} cy={10} r={0.6} fill="#000080" />
        </>
      );
    case "bd":
      return (
        <>
          <rect width={30} height={20} fill="#006A4E" />
          <circle cx={13.5} cy={10} r={6} fill="#F42A41" />
        </>
      );
    case "my": {
      const soc = Array.from({ length: 14 }, (_, i) => (
        <rect
          key={i}
          x={0}
          y={(i * 20) / 14}
          width={30}
          height={20 / 14 + 0.05}
          fill={i % 2 ? "#fff" : "#CC0001"}
        />
      ));
      return (
        <>
          {soc}
          <rect width={15} height={11.43} fill="#010066" />
          <circle cx={5.6} cy={5.7} r={3.6} fill="#FFCC00" />
          <circle cx={6.5} cy={5.7} r={3} fill="#010066" />
          <polygon points={sao(10.4, 5.7, 2.2)} fill="#FFCC00" />
        </>
      );
    }
    case "ph":
      return (
        <>
          {ngang(["#0038A8", "#CE1126"])}
          <polygon points="0,0 17.32,10 0,20" fill="#fff" />
          <circle cx={5.4} cy={10} r={1.9} fill="#FCD116" />
          {[
            [1.7, 2.6],
            [1.7, 17.4],
            [14.4, 10],
          ].map(([x, y]) => (
            <polygon key={`${x}${y}`} points={sao(x, y, 0.9)} fill="#FCD116" />
          ))}
        </>
      );
    case "mm":
      return (
        <>
          {ngang(["#FECB00", "#34B233", "#EA2839"])}
          <polygon points={sao(15, 10.6, 6.2)} fill="#fff" />
        </>
      );
  }
}

/** Một lá cờ, rộng `rong` px (cao = 2/3). Trang trí thuần: chữ tên ngôn ngữ luôn đi kèm ở nút. */
export function CoQuocGia({ co, rong = 22 }: { co: MaCo; rong?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 30 20"
      width={rong}
      height={Math.round((rong * 2) / 3)}
      aria-hidden="true"
      focusable="false"
      className="cnn-co"
      data-co={co}
    >
      <NoiDung co={co} id={id} />
    </svg>
  );
}
