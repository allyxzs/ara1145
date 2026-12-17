import { demo } from "./core.ts";
export function grafico(): string {
  const d = demo(); const W=760,H=340,bw=72;
  const bars = d.days.map((day,i)=>{
    const h=Math.round(day.score/100*220), x=60+i*96, y=280-h;
    return `<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="10" fill="${day.score>=70?"#3fe0c0":"#ffb454"}"/><text x="${x+bw/2}" y="${y-8}" text-anchor="middle" font-size="15" fill="#eef6f5">${day.score}</text><text x="${x+bw/2}" y="305" text-anchor="middle" font-size="12" fill="#9fb8b2">${day.date.slice(5)}</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" rx="18" fill="#0a1e28"/><text x="32" y="40" font-family="sans-serif" font-size="21" font-weight="bold" fill="#eef6f5">ARA 1145 · Daily routine score (demo week)</text><line x1="40" y1="280" x2="720" y2="280" stroke="#33565f"/>${bars}</svg>\n`;
}
