import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/logo.png";
import floating from "@/assets/efty-floating.webp";
import studioBg from "@/assets/group-studio.webp";
import puffer from "@/assets/efty-pose-puffer.webp";
import frequency from "@/assets/efty-pose-frequency.webp";
import tracksuit from "@/assets/efty-pose-tracksuit.webp";
import jersey from "@/assets/efty-pose-jersey.webp";
import bomber from "@/assets/efty-pose-bomber.webp";
import flameTee from "@/assets/efty-pose-flame-tee.webp";
import hoodie from "@/assets/efty-pose-hoodie.webp";
import varsityRail from "@/assets/efty-varsity-rail.webp";
import mayhemRail from "@/assets/efty-mayhem-rail.webp";
import statueRail from "@/assets/efty-statue-rail.webp";
import warRail from "@/assets/efty-war-rail.webp";


// Vector trace of the original header logo (logo.png), so hero and footer
// letterforms match the brand mark exactly instead of Montserrat text.
const LOGO_PATHS = [
  "M173.0 71.5C177.1 71.6 182.5 71.5 187.2 72.8C191.8 74.2 197.4 77.3 201.0 79.5C204.5 81.7 206.2 83.8 208.3 86.0C210.4 88.2 211.8 89.8 213.5 92.8C215.2 95.9 217.8 102.0 218.4 104.5C219.0 107.0 218.2 106.5 216.9 107.8C215.6 109.1 220.3 107.0 210.8 112.3C201.4 117.7 168.5 134.8 160.0 139.8C151.5 144.9 159.5 141.9 159.9 142.8C160.3 143.8 160.9 144.6 162.5 145.4C164.1 146.3 167.1 147.4 169.2 147.9C171.2 148.5 173.0 148.7 175.0 148.6C177.0 148.5 178.9 148.3 181.2 147.3C183.5 146.3 186.8 144.8 188.9 142.7C191.0 140.6 192.2 136.7 193.9 134.8C195.5 133.0 195.3 132.2 198.7 131.7C202.0 131.1 210.8 131.4 213.8 131.5C216.9 131.7 216.1 132.0 216.8 132.4C217.6 132.9 218.2 133.4 218.5 134.2C218.7 135.0 219.1 135.1 218.4 137.2C217.8 139.2 216.1 143.4 214.4 146.3C212.8 149.2 210.7 152.2 208.7 154.5C206.6 156.8 205.2 158.3 202.2 160.4C199.1 162.4 194.8 165.4 190.2 166.9C185.6 168.3 178.5 168.8 174.7 169.2C170.9 169.5 170.4 169.3 167.3 168.9C164.3 168.5 160.0 168.2 156.3 166.9C152.7 165.5 148.2 162.7 145.3 160.7C142.4 158.8 141.1 157.3 139.0 155.0C136.9 152.8 134.9 150.5 133.0 147.4C131.1 144.2 128.9 140.3 127.7 136.0C126.5 131.7 125.9 127.0 125.9 121.8C125.9 116.7 126.3 109.7 127.5 105.0C128.7 100.3 131.1 96.7 133.1 93.5C135.1 90.3 137.2 88.0 139.5 85.6C141.8 83.1 144.2 80.9 147.2 78.9C150.1 77.0 154.6 74.9 157.2 73.8C159.7 72.7 159.9 72.7 162.5 72.4C165.1 72.0 168.9 71.4 173.0 71.5ZM171.3 92.0C169.6 92.1 169.5 91.9 167.2 93.0C164.8 94.1 160.1 95.9 157.4 98.5C154.7 101.1 152.1 106.2 150.8 108.7C149.6 111.2 150.0 112.2 150.1 113.5C150.2 114.8 150.8 115.8 151.2 116.3C151.6 116.9 152.0 117.0 152.7 117.0C153.3 117.0 152.7 117.7 155.2 116.4C157.6 115.1 162.3 111.8 167.3 109.1C172.4 106.4 182.2 102.4 185.3 100.5C188.4 98.6 186.2 98.4 186.0 97.5C185.8 96.6 185.4 95.7 184.0 94.9C182.6 94.0 179.4 92.9 177.3 92.4C175.2 91.9 173.0 91.9 171.3 92.0Z",
  "M273.0 42.0C276.0 41.8 277.4 41.9 278.8 42.3C280.2 42.7 281.0 41.7 281.5 44.3C282.0 47.0 282.3 55.2 282.0 58.1C281.7 61.0 281.1 60.8 279.5 61.5C277.9 62.3 274.7 61.9 272.5 62.7C270.3 63.4 267.7 65.1 266.3 66.2C265.0 67.2 264.8 68.0 264.5 69.0C264.2 70.0 264.2 71.1 264.3 72.0C264.5 72.9 264.9 73.8 265.3 74.3C265.8 74.9 265.1 75.3 267.0 75.4C268.9 75.6 274.8 75.0 277.0 75.2C279.2 75.5 279.4 75.8 280.2 76.8C281.0 77.8 281.5 78.7 281.7 81.3C281.9 84.0 281.6 90.4 281.4 92.7C281.1 94.9 280.8 94.3 280.3 94.8C279.8 95.3 280.6 95.7 278.3 96.0C276.1 96.2 269.0 96.0 266.8 96.2C264.6 96.4 265.6 96.7 265.2 97.2C264.7 97.8 264.2 88.8 264.0 99.7C263.8 110.6 264.2 151.6 264.1 162.7C264.0 173.7 263.8 165.1 263.3 165.9C262.9 166.8 262.2 167.3 261.5 167.7C260.8 168.1 262.2 168.2 259.2 168.3C256.2 168.4 246.5 168.4 243.5 168.1C240.5 167.8 241.5 167.3 240.9 166.5C240.3 165.7 240.1 174.2 239.9 163.2C239.8 152.1 240.4 111.1 240.1 100.0C239.8 88.9 239.6 97.6 238.2 96.8C236.8 95.9 233.0 95.5 231.7 94.9C230.3 94.3 230.3 95.6 229.9 93.2C229.5 90.7 229.1 82.7 229.3 80.0C229.6 77.3 230.0 77.9 231.3 77.1C232.6 76.3 235.9 75.7 237.2 75.1C238.5 74.5 238.6 74.2 239.1 73.3C239.7 72.5 240.0 72.1 240.5 70.2C240.9 68.2 240.9 64.3 241.8 61.7C242.8 59.0 244.5 56.4 246.0 54.3C247.5 52.3 248.5 51.0 251.0 49.2C253.5 47.4 257.3 44.7 261.0 43.5C264.7 42.3 270.0 42.2 273.0 42.0Z",
  "M306.8 54.0C309.5 53.9 316.5 53.8 319.2 53.9C321.8 54.0 321.7 54.1 322.7 54.8C323.6 55.6 324.4 56.1 324.7 58.5C325.0 60.9 324.2 66.9 324.4 69.5C324.7 72.1 325.2 73.0 326.2 74.1C327.2 75.2 327.5 75.7 330.3 75.9C333.1 76.2 340.5 75.6 343.0 75.8C345.5 76.0 344.6 76.4 345.2 76.9C345.8 77.5 346.3 76.9 346.7 79.2C347.1 81.6 347.5 88.5 347.5 91.0C347.4 93.5 347.2 93.5 346.3 94.3C345.4 95.2 344.8 95.8 342.2 96.0C339.6 96.2 333.3 95.7 330.8 95.7C328.4 95.8 328.3 96.0 327.3 96.4C326.4 96.8 325.8 97.1 325.3 98.0C324.8 98.9 324.4 94.4 324.4 101.7C324.3 108.9 324.5 134.5 324.9 141.7C325.3 148.8 325.6 143.3 326.7 144.5C327.7 145.6 330.0 147.5 331.3 148.3C332.7 149.1 332.8 149.1 334.8 149.2C336.8 149.4 341.4 148.9 343.3 149.2C345.3 149.5 345.9 150.3 346.6 151.2C347.3 152.1 347.4 152.5 347.5 154.7C347.7 156.8 347.7 162.0 347.4 164.0C347.2 166.0 346.8 166.2 346.2 166.9C345.6 167.6 346.3 167.9 343.8 168.3C341.4 168.6 334.7 169.1 331.3 169.1C328.0 169.1 326.4 168.9 323.8 168.5C321.3 168.1 318.8 168.1 316.0 166.7C313.2 165.3 309.1 162.8 306.8 160.2C304.5 157.5 303.3 154.0 302.3 150.7C301.2 147.3 300.9 148.5 300.7 140.0C300.4 131.5 300.9 107.0 300.6 99.8C300.3 92.7 300.2 97.8 298.9 97.0C297.6 96.2 294.0 95.5 292.7 94.8C291.3 94.2 291.4 95.3 291.0 93.2C290.5 91.1 290.0 84.7 290.1 82.2C290.2 79.6 290.3 79.0 291.6 77.8C292.9 76.6 296.6 75.8 298.0 74.9C299.4 73.9 299.7 73.1 300.2 72.0C300.6 70.9 300.8 70.1 300.8 68.0C300.8 65.9 300.3 61.6 300.4 59.7C300.5 57.7 300.8 57.2 301.2 56.3C301.7 55.5 302.2 55.0 303.2 54.6C304.1 54.2 304.2 54.1 306.8 54.0Z",
  "M371.7 75.5C374.8 75.6 375.1 75.3 376.7 76.4C378.3 77.5 379.8 78.6 381.3 81.8C382.8 85.0 383.4 89.4 385.7 95.5C387.9 101.6 392.9 112.9 394.8 118.4C396.8 123.9 396.6 126.6 397.3 128.7C397.9 130.8 398.3 130.5 398.8 131.0C399.4 131.5 399.7 131.7 400.5 131.7C401.3 131.6 402.7 131.2 403.5 130.5C404.3 129.9 402.5 135.3 405.5 127.7C408.5 120.1 418.0 93.2 421.3 85.0C424.6 76.8 423.8 79.8 425.3 78.2C426.7 76.6 426.8 75.9 430.0 75.5C433.2 75.1 441.5 75.3 444.3 75.5C447.2 75.7 446.6 75.9 447.3 76.5C448.0 77.1 448.5 78.2 448.7 79.2C448.8 80.1 448.9 80.7 448.2 82.2C447.5 83.6 445.2 85.9 444.3 87.8C443.4 89.8 443.6 91.6 442.7 93.7C441.9 95.8 443.2 90.9 439.1 100.3C435.1 109.8 424.7 136.2 418.6 150.3C412.5 164.5 405.8 178.4 402.8 185.3C399.9 192.2 401.7 189.6 400.7 191.8C399.7 194.1 398.0 196.4 397.0 198.8C395.9 201.2 395.3 204.6 394.6 206.2C393.8 207.8 393.6 207.8 392.7 208.4C391.7 209.0 392.1 209.5 389.0 209.7C385.9 210.0 376.8 210.0 373.8 209.9C370.9 209.7 371.8 209.3 371.2 208.7C370.5 208.2 367.2 214.0 370.0 206.7C372.8 199.3 385.1 172.0 388.0 164.5C390.9 157.0 389.2 165.6 387.7 161.8C386.2 158.1 381.1 146.8 379.3 142.0C377.4 137.3 377.7 136.0 376.6 133.3C375.6 130.7 374.1 128.7 373.1 126.2C372.1 123.6 371.6 120.4 370.6 118.0C369.7 115.6 368.6 114.7 367.5 112.0C366.5 109.3 366.2 106.8 364.2 101.7C362.3 96.6 356.9 85.3 355.5 81.3C354.2 77.3 355.5 78.6 355.9 77.7C356.2 76.7 355.2 76.2 357.8 75.8C360.5 75.4 368.5 75.4 371.7 75.5Z",
];

function LogoWord() {
  return (
    <svg className="logo-word" viewBox="118 34 340 184" aria-hidden="true" focusable="false">
      {LOGO_PATHS.map((d, i) => (
        <path key={i} className="logo-letter" style={{ ["--i" as string]: i }} d={d} />
      ))}
    </svg>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EFTY, Hefty on style" },
      { name: "description", content: "EFTY streetwear. Oversized puffers, jerseys, tracksuits and heavy graphic tees." },
      { property: "og:title", content: "EFTY, Hefty on style" },
      { property: "og:description", content: "Oversized streetwear with real weight. Hefty on style." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://eftyconcept.vercel.app/og.jpg" },
      { name: "twitter:image", content: "https://eftyconcept.vercel.app/og.jpg" },
    ],
  }),
  component: Index,
});

const S = ["S", "M", "L", "XL"];
type Piece = { id: string; name: string; price: number };
type P = { id: string; name: string; display?: string; price: number; note: string; img: string; tint?: string; split?: number; maskTop?: string; maskBottom?: string; top?: Piece; bottom?: Piece };
const SEQUENCE: P[] = [
  { id: "puffer", name: "Hefty Puffer", display: "PUFFER", price: 220, note: "Tonal pattern. Tiny red hit. All volume.", img: puffer, tint: "#3a3a36", split: 52, maskTop: "polygon(0 0,100% 0,100% 47%,86% 54%,68% 52%,50% 53%,32% 52%,14% 54%,0 47%)", maskBottom: "polygon(0 47%,14% 54%,32% 52%,50% 53%,68% 52%,86% 54%,100% 47%,100% 100%,0 100%)",
    top: { id: "puffer-jacket", name: "Hefty Puffer Jacket", price: 160 }, bottom: { id: "puffer-trousers", name: "Hefty Wide Trousers", price: 60 } },
  { id: "frequency", name: "Frequency Motion", display: "FREQUENCY", price: 150, note: "Frequency motion print, tee and shorts.", img: frequency, tint: "#33373b", split: 54, maskTop: "polygon(0 0,100% 0,100% 42%,84% 50%,70% 54%,50% 55%,30% 54%,16% 50%,0 42%)", maskBottom: "polygon(0 42%,16% 50%,30% 54%,50% 55%,70% 54%,84% 50%,100% 42%,100% 100%,0 100%)",
    top: { id: "frequency-tee", name: "Frequency Motion Tee", price: 85 }, bottom: { id: "frequency-shorts", name: "Frequency Motion Shorts", price: 65 } },
  { id: "tracksuit", name: "Renegade Tracksuit", display: "TRACKSUIT", price: 180, note: "Black on black, white piping down every seam.", img: tracksuit, tint: "#2e3532", split: 50, maskTop: "polygon(0 0,100% 0,100% 44%,85% 51%,66% 50%,50% 51%,34% 50%,15% 51%,0 44%)", maskBottom: "polygon(0 44%,15% 51%,34% 50%,50% 51%,66% 50%,85% 51%,100% 44%,100% 100%,0 100%)",
    top: { id: "tracksuit-jacket", name: "Renegade Tracksuit Jacket", price: 110 }, bottom: { id: "tracksuit-pants", name: "Renegade Tracksuit Pants", price: 70 } },
  { id: "jersey", name: "Renegade 29", display: "JERSEY", price: 120, note: "Heavy mesh, big number, tan boots energy.", img: jersey, tint: "#3b332c", split: 56, maskTop: "polygon(0 0,100% 0,100% 46%,82% 54%,64% 56%,50% 57%,36% 56%,18% 54%,0 46%)", maskBottom: "polygon(0 46%,18% 54%,36% 56%,50% 57%,64% 56%,82% 54%,100% 46%,100% 100%,0 100%)",
    top: { id: "jersey-top", name: "Renegade 29 Jersey", price: 75 }, bottom: { id: "jersey-trousers", name: "Renegade Wide Trousers", price: 45 } },
  { id: "bomber", name: "Leather Bomber", display: "BOMBER", price: 320, note: "Leather over hoodie, cargo underneath. The heavy one.", img: bomber, tint: "#38302c", split: 53, maskTop: "polygon(0 0,100% 0,100% 46%,84% 54%,66% 52%,50% 54%,34% 52%,16% 54%,0 46%)", maskBottom: "polygon(0 46%,16% 54%,34% 52%,50% 54%,66% 52%,84% 54%,100% 46%,100% 100%,0 100%)",
    top: { id: "bomber-jacket", name: "Leather Bomber", price: 240 }, bottom: { id: "bomber-cargo", name: "Cargo Trousers", price: 80 } },
  { id: "flame", name: "Chrome Flame", display: "FLAME", price: 85, note: "Chrome flames over black. Boxy and heavy.", img: flameTee, tint: "#34343a", split: 55, maskTop: "polygon(0 0,100% 0,100% 45%,83% 53%,65% 55%,50% 56%,35% 55%,17% 53%,0 45%)", maskBottom: "polygon(0 45%,17% 53%,35% 55%,50% 56%,65% 55%,83% 53%,100% 45%,100% 100%,0 100%)",
    top: { id: "flame-tee", name: "Chrome Flame Tee", price: 55 }, bottom: { id: "flame-trousers", name: "Flame Wide Trousers", price: 30 } },
  { id: "hoodie", name: "Washed Hoodie Set", display: "HOODIE", price: 150, note: "Washed grey hoodie, cargo shorts, backwards cap.", img: hoodie, tint: "#36383a", split: 64, maskTop: "polygon(0 0,100% 0,100% 52%,86% 63%,68% 60%,50% 62%,32% 60%,14% 63%,0 52%)", maskBottom: "polygon(0 52%,14% 63%,32% 60%,50% 62%,68% 60%,86% 63%,100% 52%,100% 100%,0 100%)",
    top: { id: "hoodie-top", name: "Washed Hoodie", price: 95 }, bottom: { id: "hoodie-shorts", name: "Cargo Shorts", price: 55 } },
];
// Crew shot order left to right, puffer centre where the hero lands.
// Seven figures, puffer truly centre, hoodie crouch far right.
// Natural room staging, not a uniform row: varied depth, size and
// spacing like the reference. y is vh above the front floor line,
// s is base scale, z is depth order. Puffer centre front, bomber
// leaning by the right wall, hoodie crouch front right.
const GROUP = [
  { i: 5, x: -3.2, y: -4.8, s: 0.7, z: 2, dim: 0.62, o: 0.8 },
  { i: 1, x: -2.02, y: -1.5, s: 0.9, z: 6, dim: 0.86, o: 0.96 },
  { i: 3, x: -0.98, y: -3.9, s: 0.78, z: 3, dim: 0.7, o: 0.86 },
  { i: 0, x: 0, y: 0, s: 1.02, z: 9, dim: 1, o: 1 },
  { i: 2, x: 1.08, y: -3.7, s: 0.8, z: 3, dim: 0.72, o: 0.88 },
  { i: 4, x: 2.42, y: -1.15, s: 0.94, z: 6, dim: 0.88, o: 0.96 },
  { i: 6, x: 3.28, y: 0.9, s: 0.92, z: 8, dim: 0.94, o: 0.98 },
];
const RAIL: P[] = [
  { id: "varsity", name: "Frequency U Varsity", price: 320, note: "", img: varsityRail },
  { id: "mayhem", name: "Absolute Mayhem", price: 110, note: "", img: mayhemRail },
  { id: "statue", name: "Per Aspera Statue Tee", price: 90, note: "", img: statueRail },
  { id: "war", name: "War Barbed Tee", price: 95, note: "", img: warRail },
];
const PIECES: P[] = SEQUENCE.flatMap((o) => [o.top, o.bottom].filter(Boolean).map((pc) => ({ ...pc!, note: "", img: o.img })));
const ALL = [...SEQUENCE, ...PIECES, ...RAIL];
const rs = (n: number) => "$" + n.toLocaleString("en-US");
type Line = { id: string; size: string; qty: number };

function Index() {
  const [cart, setCart] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"cart" | "concept">("cart");
  const [outfit, setOutfit] = useState(0);
  const [landed, setLanded] = useState(false);
  const [sizeFor, setSizeFor] = useState<P | null>(null);
  const [showChart, setShowChart] = useState(false);
  const [navSolid, setNavSolid] = useState(false);
  const [changes, setChanges] = useState(0);
  const [pieceHover, setPieceHover] = useState<"top" | "bottom" | null>(null);
  const touchRef = useRef<{ x: number; y: number } | null>(null);
  const [railIn, setRailIn] = useState(false);
  const sizeRectRef = useRef<DOMRect | null>(null);
  const sizeSrcRef = useRef<HTMLImageElement | null>(null);
  const sizeCropRef = useRef<{ split: number; piece: "top" | "bottom" } | null>(null);
  const cartRef = useRef<HTMLButtonElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const railBoxRef = useRef<HTMLElement>(null);
  const tagRef = useRef<HTMLElement>(null);
  const dragRef = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const railScrollRef = useRef<{ left: number; t: number }>({ left: 0, t: 0 });
  const swingElsRef = useRef<(HTMLDivElement | null)[]>([]);
  const swingStateRef = useRef(RAIL.map(() => ({ a: 0, v: 0, dragX: 0 })));
  const railPointerRef = useRef<{ x: number; t: number }>({ x: 0, t: 0 });
  const hoverLockRef = useRef(0);
  const hoverTimerRef = useRef(0);
  const tagHoverRef = useRef(false);
  const garmentDragRef = useRef<{ i: number; x: number; moved: boolean; lastX: number; lastT: number; vel: number } | null>(null);
  const hwRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mqRef = useRef<HTMLDivElement>(null);
  const mastRef = useRef<HTMLHeadingElement>(null);
  const mastFRef = useRef<HTMLHeadingElement>(null);
    const floatRef = useRef<HTMLImageElement>(null);
  const stateRef = useRef({ outfit: 0, landed: false, navSolid: false });

  useEffect(() => {
    let raf = 0;
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
    const update = (now: number = performance.now()) => {
      raf = 0;
      const hw = hwRef.current;
      if (!hw) return;
      const H = window.innerHeight;
      const p = clamp(-hw.getBoundingClientRect().top / Math.max(1, hw.offsetHeight - H));
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Fall owns most of the track: it starts almost at once and
      // the dropping itself, not idle waiting, fills the scroll.
      const fallRaw = seg(p, 0.04, 0.62);
      const fall = reduced ? fallRaw : Math.pow(fallRaw, 1.35);
      // Idle float at rest, layered like PULSE and ZERO. Slow bob
      // with a slight sway, fading out as the fall begins so the
      // handover into the drop has no jump.
      const idleAmp = reduced ? 0 : 1 - seg(p, 0.02, 0.14);
      const idlePhase = (now / 5200) * Math.PI * 2;
      const idleS = Math.sin(idlePhase);
      const idleBob = idleS * 12 * idleAmp;
      const idleSway = Math.sin(idlePhase + 1.3) * 0.7 * idleAmp;
      // Short pose crossfade at matched size and feet, no pop.
      const swap = seg(p, 0.605, 0.645);
      const crew = seg(p, 0.65, 0.8);
      const isLanded = p > 0.67;
      const impact = reduced ? 0 : Math.sin(seg(p, 0.61, 0.73) * Math.PI);
      const landSquash = 1 - impact * 0.055;
      if (stateRef.current.landed !== isLanded) { stateRef.current.landed = isLanded; setLanded(isLanded); }
      if (p < 0.65 && stateRef.current.outfit !== 0) { stateRef.current.outfit = 0; setOutfit(0); setChanges(0); }
      const pastStudio = hw.getBoundingClientRect().bottom < H * 0.55;
      if (stateRef.current.navSolid !== pastStudio) { stateRef.current.navSolid = pastStudio; setNavSolid(pastStudio); }
      if (mqRef.current) {
        const y = -26 + fall * 26;
        const rot = reduced ? 0 : -5 * (1 - fall);
        const sc = 0.96 + fall * 0.04;
        const shake = impact * Math.sin(p * 340) * 2.2;
        mqRef.current.style.transform = `translate(calc(-50% + ${shake.toFixed(1)}px), ${y}%) rotate(${rot}deg) scale(${sc * (1 + impact * 0.03)}, ${sc * landSquash})`;
      }
      if (floatRef.current) {
        floatRef.current.style.opacity = String(1 - swap);
        // Grow through the fall to the landed puffer's exact figure
        // height, anchored at the feet, so landing has no size pop.
        // Landed figure is 1.456x the falling canvas figure on
        // desktop, 1.49x on mobile where the group scale differs.
        const landScale = window.innerWidth <= 800 ? 1.49 : 1.456;
        const fs = 1.06 + fall * (landScale - 1.06);
        floatRef.current.style.transformOrigin = `50% ${(62 + fall * 32.6).toFixed(1)}%`;
        // Lift the falling figure itself so its feet meet the
        // landed floor line exactly at the crossfade.
        const lift = (window.innerWidth <= 800 ? 1.1 : 1.55) * fall;
        floatRef.current.style.transform = reduced ? "none" : `translateY(calc(${-lift.toFixed(2)}vh + ${idleBob.toFixed(2)}px)) rotate(${(-9 * (1 - fall) + idleSway).toFixed(2)}deg) scale(${fs.toFixed(3)})`;
      }
      const heroOut = seg(p, 0.04, 0.38);
      if (mastRef.current) {
        mastRef.current.style.opacity = String(1 - heroOut);
        mastRef.current.style.transform = `translateY(${-heroOut * 8}vh)`;
      }
      if (mastFRef.current) {
        mastFRef.current.style.opacity = String(Math.sin(Math.min(1, seg(p, 0.04, 0.58)) * Math.PI) * 0.9);
        mastFRef.current.style.transform = `translateY(${-heroOut * 8}vh)`;
      }
      const rb = railBoxRef.current;
      if (rb) {
        const rr = rb.getBoundingClientRect();
        rb.style.setProperty("--rail-p", String(clamp((H * 1.02 - rr.top) / (H * 0.6))));
      }
      const tg = tagRef.current;
      if (tg) {
        const r = tg.getBoundingClientRect();
        const q = clamp((H - r.top) / (H + r.height));
        tg.style.setProperty("--p", String(q));
      }
      if (cartRef.current) {
        const el = cartRef.current;
        const w = el.offsetWidth || 110;
        const pad = window.innerWidth <= 800 ? 20 : 56;
        const t = reduced ? (p > 0.69 ? 1 : 0) : seg(p, 0.59, 0.8);
        const ease = t * t * (3 - 2 * t);
        const x = window.innerWidth - pad - w;
        const y = 14 + ease * (H - 56 - 24 - 14);
        el.style.transform = `translate(${x}px, ${y}px)`;
        el.dataset["home"] = t > 0.5 ? "corner" : "header";
      }
      if (stageRef.current) {
        const st = stageRef.current.style;
        st.setProperty("--bone", String(seg(p, 0.38, 0.62)));
        st.setProperty("--shadow", String(Math.max(0.08, 0.2 + fall * 0.8 + idleS * 0.07 * idleAmp)));
        st.setProperty("--idle-glow", String(-idleS * 0.18 * idleAmp));
        st.setProperty("--info", String(seg(p, 0.65, 0.77)));
        st.setProperty("--hero-ui", String(1 - seg(p, 0.04, 0.16)));
        st.setProperty("--swap", String(swap));
        st.setProperty("--crew", String(crew));
        st.setProperty("--fall", String(fall));
        st.setProperty("--impact", String(impact));
      }
      if (p < 0.18 && !reduced && !raf) raf = requestAnimationFrame(update);
    };
    const onS = () => { if (!raf) raf = requestAnimationFrame(update); };
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    update();
    window.addEventListener("scroll", onS, { passive: true });
    window.addEventListener("resize", onS);
    return () => { window.removeEventListener("scroll", onS); window.removeEventListener("resize", onS); if (raf) cancelAnimationFrame(raf); };
  }, []);

  const go = (dir: number) => {
    setOutfit((o) => {
      const pos = GROUP.findIndex((g) => g.i === o);
      const n = GROUP[(pos + dir + GROUP.length) % GROUP.length]!.i;
      stateRef.current.outfit = n;
      return n;
    });
    setChanges((c) => c + 1);
  };
  // Slot canvases overlap, so route a tap to the figure whose centre is
  // nearest the tap instead of whichever transparent canvas is on top.
  const slotClick = (e: React.MouseEvent, own: number) => {
    if (e.detail === 0) { select(own); return; }
    const slots = document.querySelectorAll<HTMLElement>(".slot");
    let best = own;
    let bestDist = Infinity;
    slots.forEach((el, pos) => {
      const r = el.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      if (d < bestDist) { bestDist = d; best = GROUP[pos]!.i; }
    });
    select(best);
  };
  const select = (i: number) => {
    if (i === outfit) return;
    setPieceHover(null);
    stateRef.current.outfit = i;
    setOutfit(i);
    setChanges((c) => c + 1);
  };
  useEffect(() => {
    if (!landed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [landed]);

  useEffect(() => {
    const el = railBoxRef.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => { if (es[0]!.isIntersecting) { setRailIn(true); io.disconnect(); } }, { threshold: 0.18 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Hanger pendulum physics: cursor brushes garments aside, neighbours
  // bump, drag pulls with lag and swings back on release.
  useEffect(() => {
    if (!railIn) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(32, now - last) / 16.7;
      last = now;
      const st = swingStateRef.current;
      st.forEach((g, i) => {
        const drag = garmentDragRef.current;
        if (drag && drag.i === i) {
          g.a += (Math.max(-16, Math.min(16, g.dragX * 0.09)) - g.a) * 0.18 * dt;
          g.v = 0;
        } else {
          const neighbour = ((st[i - 1]?.a ?? g.a) + (st[i + 1]?.a ?? g.a) - 2 * g.a) * 0.0016;
          g.v += (-0.011 * g.a - 0.028 * g.v + neighbour) * dt;
          g.a += g.v * dt;
          g.dragX *= Math.pow(0.86, dt);
        }
        const el = swingElsRef.current[i];
        if (el) {
          el.style.transform = `rotate(${g.a.toFixed(2)}deg) translateX(${g.dragX.toFixed(1)}px)`;
          el.style.setProperty("--sway", String(g.a));
        }
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [railIn]);

  const count = cart.reduce((a, l) => a + l.qty, 0);
  const total = cart.reduce((sum, l) => sum + (ALL.find((x) => x.id === l.id)?.price || 0) * l.qty, 0);
  const addLine = (p: P, s: string) => {
    setCart((c) => {
      const f = c.find((l) => l.id === p.id && l.size === s);
      return f ? c.map((l) => (l === f ? { ...l, qty: l.qty + 1 } : l)) : [...c, { id: p.id, size: s, qty: 1 }];
    });
    setStep("cart");
  };
  // Fast near straight fall into the bag, PULSE squash on landing.
  const landCart = () => {
    const target = cartRef.current;
    if (!target) return;
    // Literal PULSE fly-to-cart land(): transform scale squash,
    // same keyframes, offsets, duration and easing. The travel
    // translate is composed in so the bag stays in its home.
    const home = target.style.transform || "translate(0px, 0px)";
    target.animate(
      [
        { transform: `${home} scale(1, 1)` },
        { transform: `${home} scale(1.14, .82)`, offset: .3 },
        { transform: `${home} scale(.94, 1.08)`, offset: .56 },
        { transform: `${home} scale(1.03, .98)`, offset: .8 },
        { transform: `${home} scale(1, 1)` },
      ],
      { duration: 480, easing: "ease-out" },
    );
    const badge = target.querySelector<HTMLElement>(".bag-count");
    if (badge) {
      badge.animate(
        [
          { transform: "scale(.3)" },
          { transform: "scale(1.4)", offset: .55 },
          { transform: "scale(1)" },
        ],
        { duration: 400, easing: "cubic-bezier(.2,1.4,.36,1)" },
      );
    }
  };
  const addWithFly = (p: P, s: string) => {
    hoverLockRef.current = Date.now() + 1500;
    const rect = sizeRectRef.current;
    const source = sizeSrcRef.current;
    const cartEl = cartRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!rect || !cartEl || reduced) { addLine(p, s); landCart(); return; }
    const to = cartEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = to.left + to.width / 2 - cx;
    const dy = to.top + to.height / 2 - cy;
    const ghostW = 300;
    const ghostH = 340;
    const ghost = document.createElement("canvas");
    ghost.width = ghostW;
    ghost.height = ghostH;
    const ctx = ghost.getContext("2d");
    if (ctx) {
      // Clean product chip, like a folded item tag. No severed
      // figure halves flying to the bag.
      const r = 34;
      ctx.beginPath();
      ctx.roundRect(6, 6, ghostW - 12, ghostH - 12, r);
      const chipBg = ctx.createRadialGradient(ghostW / 2, ghostH * 0.42, 30, ghostW / 2, ghostH / 2, ghostW * 0.75);
      chipBg.addColorStop(0, "#262622");
      chipBg.addColorStop(1, "#0a0a0a");
      ctx.fillStyle = chipBg;
      ctx.fill();
      ctx.save();
      ctx.clip();
      if (source && source.complete && source.naturalWidth > 0) {
        const crop = sizeCropRef.current;
        if (crop) {
          const splitY = (source.naturalHeight * crop.split) / 100;
          const sx = source.naturalWidth * 0.16;
          const sw = source.naturalWidth * 0.68;
          const sy = crop.piece === "top" ? source.naturalHeight * 0.2 : splitY;
          const sh = crop.piece === "top" ? splitY - sy : source.naturalHeight * 0.92 - sy;
          ctx.drawImage(source, sx, sy, sw, sh, 18, 14, ghostW - 36, ghostH - 28);
        } else {
          ctx.drawImage(source, 18, 14, ghostW - 36, ghostH - 28);
        }
      }
      ctx.restore();
      ctx.beginPath();
      ctx.roundRect(6, 6, ghostW - 12, ghostH - 12, r);
      ctx.strokeStyle = "rgba(242,243,237,.28)";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ghost.className = "fly-img fly-chip";
    Object.assign(ghost.style, {
      position: "fixed",
      left: `${cx - ghostW / 2}px`,
      top: `${cy - ghostH / 2}px`,
      width: `${ghostW}px`,
      height: `${ghostH}px`,
      zIndex: "80",
      pointerEvents: "none",
      transformOrigin: "50% 58%",
      willChange: "transform, opacity",
      filter: "drop-shadow(0 22px 30px rgba(0,0,0,.38))",
    });
    document.body.appendChild(ghost);
    const startScale = rect.width / ghostW;
    const endScale = 46 / ghostW;
    const lift = Math.min(36, Math.max(14, Math.abs(dx) * .06));
    const steps = 28;
    const frames: Keyframe[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = dx * (t * t * (3 - 2 * t) * .2 + t * .8);
      const arc = Math.sin(Math.PI * t);
      const y = dy * Math.pow(t, 1.65) - lift * arc * (1 - t);
      const scale = startScale * Math.pow(endScale / startScale, Math.pow(t, 1.25));
      const tip = Math.max(0, (t - .62) / .38);
      const rotate = 10 - 4 * Math.sin(Math.PI * Math.min(t * 1.15, 1)) - 18 * tip * tip;
      frames.push({
        transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${rotate.toFixed(1)}deg)`,
        opacity: t > .94 ? String(1 - (t - .94) / .06) : "1",
        offset: t,
      });
    }
    ghost.animate(frames, { duration: 600, easing: "linear", fill: "forwards" })
      .finished.then(() => { ghost.remove(); addLine(p, s); landCart(); })
      .catch(() => { ghost.remove(); addLine(p, s); landCart(); });
  };
  const openSize = (p: P, source: HTMLElement | null) => {
    const tag = source?.closest(".rail-item")?.querySelector(".rail-plus-tag");
    sizeRectRef.current = tag ? tag.getBoundingClientRect() : source ? source.getBoundingClientRect() : null;
    setShowChart(false);
    sizeSrcRef.current = source instanceof HTMLImageElement ? source : null;
    sizeCropRef.current = null;
    setSizeFor(p);
  };
  const openPiece = (o: P, which: "top" | "bottom", slotEl: HTMLElement | null) => {
    const pc = which === "top" ? o.top : o.bottom;
    if (!pc || !slotEl) return;
    const img = slotEl.querySelector("img");
    const r = slotEl.getBoundingClientRect();
    const split = o.split ?? 52;
    const tag = slotEl.querySelector(".piece-tag.on");
    sizeRectRef.current = tag ? tag.getBoundingClientRect() : which === "top"
      ? new DOMRect(r.left, r.top, r.width, (r.height * split) / 100)
      : new DOMRect(r.left, r.top + (r.height * split) / 100, r.width, r.height * (1 - split / 100));
    setShowChart(false);
    sizeSrcRef.current = img;
    sizeCropRef.current = { split, piece: which };
    setSizeFor({ ...pc, note: "", img: o.img });
  };
  const qty = (l: Line, d: number) => setCart((c) => c.flatMap((x) => (x === l ? (x.qty + d > 0 ? [{ ...x, qty: x.qty + d }] : []) : [x])));
  const cur = SEQUENCE[outfit]!;
  const activePos = GROUP.findIndex((g) => g.i === outfit);
  const groupShift = Math.max(-4.5, Math.min(4.5, -GROUP[activePos]!.x * 1.35));

  return (
    <div id="top">
      <nav className={"nav" + (navSolid ? " solid" : "")}>
        <a className="logo" href="#top"><img src={logo} alt="efty" /></a>
      </nav>
      <button ref={cartRef} type="button" className="bag travel" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`}>
        <svg viewBox="0 0 24 24" aria-hidden><path d="M6 8h12l-1 12H7L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
        <span className="bag-count">{count}</span>
      </button>

      <div className="hw" id="collection" ref={hwRef}>
        <div
          className={"hs" + (landed ? " landed" : "")}
          ref={stageRef}
          onTouchStart={(e) => { const t = e.touches[0]!; touchRef.current = { x: t.clientX, y: t.clientY }; }}
          onTouchEnd={(e) => {
            const start = touchRef.current;
            touchRef.current = null;
            if (!start || !landed) return;
            const t = e.changedTouches[0]!;
            const dx = t.clientX - start.x;
            const dy = t.clientY - start.y;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
          }}
        >
          <h1 className="sr-only">EFTY, Hefty on style</h1>
          <div className="studio" aria-hidden style={{ backgroundImage: `url(${studioBg})` }} />
          <div className="studio-tint" aria-hidden style={{ backgroundColor: cur.tint }} />
          <div className="studio-wall" aria-hidden /><div className="studio-floor" aria-hidden />
          <div className="studio-light" aria-hidden style={{ ["--light-x" as string]: `calc(50% + (${groupShift} * var(--shift-k) + var(--group-scale) * ${GROUP[activePos]!.x} * var(--gap-vw)) * 1vw)` }} />
          <div className="studio-title" aria-hidden key={cur.id}>{(cur.display ?? cur.name).split("").map((c, i) => <span key={i} style={{ ["--i" as string]: i }}>{c === " " ? "\u00a0" : c}</span>)}</div>
          <div className="glow" aria-hidden />
          <div className="studio-vignette" aria-hidden />
          <h2 className="mast" ref={mastRef} aria-hidden>
            <LogoWord />
          </h2>
          <div
            className="mq"
            ref={mqRef}
            onPointerMove={(e) => {
              if (!landed || e.pointerType !== "mouse" || sizeFor || open || Date.now() < hoverLockRef.current) return;
              // Tag and plus are a safe zone: travelling to them must
              // never activate the next figure.
              if (tagHoverRef.current || (e.target as HTMLElement).closest(".piece-tag")) return;
              const slots = document.querySelectorAll<HTMLElement>(".slot");
              let best = -1;
              let bestDist = Infinity;
              slots.forEach((el, pos) => {
                const r = el.getBoundingClientRect();
                const d = Math.abs(e.clientX - (r.left + r.width / 2));
                if (d < bestDist) { bestDist = d; best = GROUP[pos]!.i; }
              });
              const activeEl0 = slots[GROUP.findIndex((g) => g.i === stateRef.current.outfit)];
              const ar = activeEl0?.getBoundingClientRect();
              const activeDist = ar ? Math.abs(e.clientX - (ar.left + ar.width / 2)) : Infinity;
              const margin = pieceHover ? 70 : 24;
              if (best >= 0 && bestDist < window.innerWidth * 0.09) {
                if (best === stateRef.current.outfit) {
                  window.clearTimeout(hoverTimerRef.current);
                  const r = ar;
                  const split = SEQUENCE[best]!.split ?? 52;
                  if (r && e.clientY > r.top && e.clientY < r.bottom) {
                    setPieceHover(e.clientY < r.top + (r.height * split) / 100 ? "top" : "bottom");
                  }
                } else if (bestDist < activeDist - margin) {
                  window.clearTimeout(hoverTimerRef.current);
                  if (!tagHoverRef.current) select(best);
                }
              }
            }}
          >
            <div className="mq-shadow" aria-hidden /><div className="land-ring" aria-hidden />
            <img ref={floatRef} className="mq-img mq-float" src={floating} alt="Black faceless mannequin floating in the Hefty Puffer Jacket" width={900} height={1080} fetchPriority="high" />
            <div className="group" style={{ ["--shift" as string]: groupShift }}>
            {GROUP.map((g, pos) => {
              const o = SEQUENCE[g.i]!;
              const dist = Math.abs(pos - activePos);
              const isActive = dist === 0;
              const y = g.y + (isActive ? 1.4 : 0);
              const scale = g.s * (isActive ? 1.56 : 0.93);
              const part = isActive ? 0 : pos < activePos ? -0.17 : 0.17;
              const split = o.split ?? 52;
              return (
                <div
                  key={o.id}
                  role="button"
                  data-id={o.id}
                  className={"slot" + (isActive ? " active" : "") + (pieceHover && isActive ? " piece-" + pieceHover : "")}
                  style={{
                    ["--x" as string]: g.x + part,
                    ["--y" as string]: y,
                    ["--s" as string]: scale,
                    ["--o" as string]: isActive ? 1 : g.o,
                    ["--dim" as string]: isActive ? 1 : g.dim,
                    ["--split" as string]: split,
                    ["--mask-top" as string]: o.maskTop,
                    ["--mask-bottom" as string]: o.maskBottom,
                    zIndex: isActive ? 30 : g.z,
                  }}
                  onClick={(e) => { if (!isActive) slotClick(e, g.i); }}
                  onFocus={() => { if (landed) select(g.i); }}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(g.i); } }}
                  aria-label={!isActive ? `View ${o.name}` : o.name}
                  aria-pressed={isActive}
                  tabIndex={landed ? 0 : -1}
                >
                  <span className="slot-shadow" aria-hidden />
                  <span className="slot-inner fan" style={{ ["--fan" as string]: Math.abs(pos - 3), ["--dir" as string]: pos === 3 ? 0 : Math.sign(pos - 3) }}>
                    <img className="mq-img piece-img piece-top-img" src={o.img} alt="" aria-hidden width={720} height={1080} draggable={false} />
                    <img
                      className="mq-img piece-img piece-bottom-img"
                      src={o.img}
                      alt={isActive ? `Black faceless mannequin wearing ${o.name}` : ""}
                      width={720}
                      height={1080}
                      draggable={false}
                    />
                  </span>
                  {isActive && landed && (["top", "bottom"] as const).map((which) => {
                    const pc = which === "top" ? o.top : o.bottom;
                    if (!pc) return null;
                    return (
                      <span key={which} className={"piece-zone zone-" + which}>
                        <button
                          type="button"
                          className="piece-hit"
                          aria-label={`Add ${pc.name}, ${rs(pc.price)}, to cart`}
                          onMouseEnter={() => setPieceHover(which)}
                          onFocus={() => setPieceHover(which)}
                          onBlur={() => setPieceHover((h) => (h === which ? null : h))}
                          onClick={(e) => { e.stopPropagation(); openPiece(o, which, e.currentTarget.closest(".slot")); }}
                        />
                        <span className={"piece-tag tag-" + which + (pieceHover === which ? " on" : "")} onMouseEnter={() => { tagHoverRef.current = true; window.clearTimeout(hoverTimerRef.current); }} onMouseLeave={() => { tagHoverRef.current = false; }}>
                          <span className="piece-tag-text">{pc.name} {rs(pc.price)}</span>
                          <button
                            type="button"
                            className="piece-plus"
                            aria-label={`Add ${pc.name} to cart`}
                            onMouseEnter={() => setPieceHover(which)}
                            onClick={(e) => { e.stopPropagation(); openPiece(o, which, e.currentTarget.closest(".slot")); }}
                          >+</button>
                        </span>
                      </span>
                    );
                  })}
                </div>
              );
            })}
            </div>
          </div>
          <h2 className="mast front" ref={mastFRef} aria-hidden>
            <LogoWord />
          </h2>
          <button type="button" className="arrow left" aria-label="Previous outfit" onClick={() => go(-1)} tabIndex={landed ? 0 : -1}>
            <svg viewBox="0 0 24 24" aria-hidden><path d="M15 4 7 12l8 8" /></svg>
          </button>
          <button type="button" className="arrow right" aria-label="Next outfit" onClick={() => go(1)} tabIndex={landed ? 0 : -1}>
            <svg viewBox="0 0 24 24" aria-hidden><path d="m9 4 8 8-8 8" /></svg>
          </button>
          <div className="grain" aria-hidden />
          <div className={"mq-info" + (landed ? " landed" : "")} aria-live="polite">
            <div className="mq-info-block" key={cur.id}>
              <h3 className="sr-only">{cur.name}</h3>
              <div className="mq-buy-row">
                <span className="price">{rs(cur.price)}</span>
              </div>
            </div>
          </div>
          <div className={"dots studio-dots" + (landed ? " landed" : "")} role="group" aria-label="Choose outfit">
            {SEQUENCE.map((o, i) => (
              <button key={o.id} type="button" className={i === outfit ? "on" : ""} aria-label={`View ${o.name}`} aria-pressed={i === outfit} onClick={() => select(i)} tabIndex={landed ? 0 : -1} />
            ))}
          </div>
          <div className="rule" aria-hidden />
          <div className="cue up">Scroll ↓</div>
        </div>
      </div>

      <section className="hefty" ref={tagRef} aria-label="Hefty on style">
        <h2>{["Hefty", "on", "style."].map((w, i) => <span key={w} style={{ ["--i" as string]: i }}>{w}</span>)}</h2>
      </section>

      <section className={"rail" + (railIn ? " in" : "")} id="new-drops" ref={railBoxRef}>
        <h2 className="rail-title" aria-label="New Drops">{"NEW DROPS".split("").map((c, i) => (
          <span className="rail-letter-mask" key={i} aria-hidden><span className="rail-letter" style={{ ["--i" as string]: i }}>{c === " " ? "\u00a0" : c}</span></span>
        ))}</h2>
        <p className="rail-sub">Made for the new generations</p>
        <div className="rail-room" aria-hidden><span className="rail-wall-l" /><span className="rail-wall-r" /><span className="rail-floor" /></div>
        <div className="rail-line" aria-hidden />
        <div
          className="rail-grid"
          ref={railRef}
          onScroll={() => {
            const el = railRef.current;
            if (!el) return;
            const now = performance.now();
            const prev = railScrollRef.current;
            const v = (el.scrollLeft - prev.left) / Math.max(1, now - prev.t);
            railScrollRef.current = { left: el.scrollLeft, t: now };
            el.style.setProperty("--swing", `${Math.max(-7, Math.min(7, -v * 5))}deg`);
            el.style.setProperty("--rail-x", `${el.scrollLeft}px`);
            window.clearTimeout((el as unknown as { _st?: number })._st);
            (el as unknown as { _st?: number })._st = window.setTimeout(() => el.style.setProperty("--swing", "0deg"), 140);
          }}
          onPointerDown={(e) => {
            const el = railRef.current;
            if (!el || e.pointerType === "touch") return;
            dragRef.current = { x: e.clientX, left: el.scrollLeft, moved: false };
          }}
          onPointerMove={(e) => {
            const el = railRef.current;
            if (!el) return;
            if (e.pointerType === "mouse" && !garmentDragRef.current) {
              const now = performance.now();
              const prev = railPointerRef.current;
              const vx = (e.clientX - prev.x) / Math.max(1, now - prev.t);
              railPointerRef.current = { x: e.clientX, t: now };
              swingElsRef.current.forEach((item, i) => {
                if (!item) return;
                const r = item.getBoundingClientRect();
                const cx = r.left + r.width / 2;
                const dist = Math.abs(e.clientX - cx);
                const near = Math.max(0, 1 - dist / (r.width * 0.95));
                if (near > 0 && e.clientY > r.top && e.clientY < r.bottom) {
                  swingStateRef.current[i]!.v = Math.max(-0.32, Math.min(0.32, swingStateRef.current[i]!.v + vx * near * 0.16 + Math.sign(e.clientX - cx || 1) * near * 0.006));
                }
              });
            }
            const d = dragRef.current;
            if (!d) return;
            const dx = e.clientX - d.x;
            if (Math.abs(dx) > 6) d.moved = true;
            if (d.moved) el.scrollLeft = d.left - dx;
          }}
          onPointerUp={() => { window.setTimeout(() => { dragRef.current = null; }, 50); }}
          onClickCapture={(e) => { if (dragRef.current?.moved) { e.preventDefault(); e.stopPropagation(); } }}
        >
          {RAIL.map((p, i) => (
            <div
              className="rail-item"
              key={p.id}
              style={{ ["--d" as string]: `${i * 0.12}s`, ["--par" as string]: i % 2 ? 1 : -1, zIndex: RAIL.length - i }}
              onPointerDown={(e) => {
                if (e.pointerType !== "mouse") return;
                garmentDragRef.current = { i, x: e.clientX, moved: false, lastX: e.clientX, lastT: performance.now(), vel: 0 };
              }}
              onPointerMove={(e) => {
                const d = garmentDragRef.current;
                if (!d || d.i !== i) return;
                const now = performance.now();
                d.vel = (e.clientX - d.lastX) / Math.max(1, now - d.lastT);
                d.lastX = e.clientX;
                d.lastT = now;
                const dx = e.clientX - d.x;
                if (Math.abs(dx) > 7) d.moved = true;
                swingStateRef.current[i]!.dragX = Math.max(-90, Math.min(90, dx * 0.72));
              }}
              onPointerUp={() => {
                const d = garmentDragRef.current;
                if (d && d.i === i) {
                  swingStateRef.current[i]!.v += Math.max(-1.4, Math.min(1.4, d.vel * 0.9));
                  window.setTimeout(() => { if (garmentDragRef.current === d) garmentDragRef.current = null; }, 60);
                }
              }}
              onClickCapture={(e) => { if (garmentDragRef.current?.moved) { e.preventDefault(); e.stopPropagation(); } }}
            >
              <div className="rail-drop">
                <div className="rail-swing" ref={(el) => { swingElsRef.current[i] = el; }}>
                  <span className="rail-hook" aria-hidden />
                  <button type="button" className="rail-garment" aria-label={`Add ${p.name} to cart`} onClick={(e) => openSize(p, e.currentTarget.querySelector("img"))}>
                    <img src={p.img} alt={p.name} loading="lazy" width={800} height={1100} draggable={false} />
                  </button>
                  <span className="rail-plus-tag">
                    <span>{p.name} {rs(p.price)}</span>
                    <button type="button" className="piece-plus" aria-label={`Add ${p.name} to cart`} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => openSize(p, e.currentTarget.closest(".rail-item")?.querySelector("img") ?? null)}>+</button>
                  </span>
                  <div className="rail-shadow" aria-hidden />
                </div>
              </div>
              <h3>{p.name}</h3>
              <div className="rail-buy">
                <span className="price">{rs(p.price)}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer>
        <nav className="ft-top" aria-label="Footer">
          <a href="#top">Back to top</a>
        </nav>
        <div className="ft">
          <div>
            <a className="logo" href="#top"><img src={logo} alt="efty" /></a>
            <p className="tagf">Hefty on style. Concept clothing store.</p>
          </div>
        </div>
        <div className="big" aria-hidden><LogoWord /></div>
        <div className="fb"><span>© 2026 EFTY. All rights reserved.</span><span>Concept clothing store</span></div>
      </footer>

      {sizeFor && (
        <>
          <div className="ov on" onClick={() => setSizeFor(null)} />
          <div className="size-sheet" role="dialog" aria-modal="true" aria-label={`Choose a size for ${sizeFor.name}`}>
            {!showChart ? (
              <>
                <p className="size-name">{sizeFor.name} {rs(sizeFor.price)}</p>
                <div className="size-sheet-row">
                  {S.map((s) => (
                    <button key={s} type="button" onClick={() => { const p = sizeFor; setSizeFor(null); addWithFly(p, s); }}>{s}</button>
                  ))}
                </div>
                <div className="size-links">
                  <button type="button" onClick={() => setShowChart(true)}>Size chart</button>
                  <button type="button" onClick={() => setSizeFor(null)}>Cancel</button>
                </div>
              </>
            ) : (
              <>
                <div className="size-head">
                  <p>Size chart</p>
                </div>
                <table className="size-chart">
                  <thead><tr><th>Size</th><th>Chest</th><th>Waist</th><th>Length</th></tr></thead>
                  <tbody>
                    {[
                      ["S", "46 in / 117 cm", "30 in / 76 cm", "28 in / 71 cm"],
                      ["M", "48 in / 122 cm", "32 in / 81 cm", "29 in / 74 cm"],
                      ["L", "50 in / 127 cm", "34 in / 86 cm", "30 in / 76 cm"],
                      ["XL", "52 in / 132 cm", "36 in / 91 cm", "31 in / 79 cm"],
                    ].map((row) => (
                      <tr key={row[0]}>{row.map((cell, i) => i === 0 ? <th key={cell}>{cell}</th> : <td key={cell}>{cell}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
                <p className="size-chart-note">Oversized fit. Size down for a regular fit.</p>
                <div className="size-links">
                  <button type="button" onClick={() => setShowChart(false)}>Back to sizes</button>
                  <button type="button" onClick={() => setSizeFor(null)}>Cancel</button>
                </div>
              </>
            )}
          </div>
        </>
      )}
      <div className={"ov" + (open ? " on" : "")} onClick={() => setOpen(false)} />
      <aside className={"dr" + (open ? " on" : "")} role="dialog" aria-modal="true" aria-label="Shopping cart" aria-hidden={!open}>
        <div className="drh">
          <span className="up">{step === "cart" ? "Your bag" : "Checkout"}</span>
          <button className="up" type="button" aria-label="Close cart" onClick={() => setOpen(false)}>Close</button>
        </div>
        {step === "cart" && (
          <>
            <div className="dri">
              {cart.length === 0 && (<div className="bag-empty"><span aria-hidden>efty</span><p>Your bag is empty.</p><button type="button" onClick={() => setOpen(false)}>Keep looking</button></div>)}
              {cart.map((l) => {
                const p = ALL.find((x) => x.id === l.id);
                if (!p) return null;
                return (
                  <div className="li" key={l.id + l.size}>
                    <img src={p.img} alt={p.name} />
                    <div>
                      <div className="li-name">{p.name}</div>
                      <div className="dim" style={{ fontSize: 13 }}>Size {l.size}</div>
                      <div className="qty"><button aria-label={`Remove one ${p.name}`} onClick={() => qty(l, -1)}>−</button>{l.qty}<button aria-label={`Add one ${p.name}`} onClick={() => qty(l, 1)}>+</button></div>
                    </div>
                    <div className="pr">{rs(p.price * l.qty)}</div>
                  </div>
                );
              })}
            </div>
            {cart.length > 0 && (
              <div className="drf">
                <div className="tot"><span>Subtotal</span><span>{rs(total)}</span></div>
                <p className="concept-note">Concept clothing store.</p>
                <button className="btn or up" onClick={() => setStep("concept")}>Continue to checkout</button>
              </div>
            )}
          </>
        )}
        {step === "concept" && (
          <div className="dri concept-panel">
            <p className="concept-panel-line">Concept clothing store. Checkout is not live.</p>
            <button className="btn or up" type="button" onClick={() => setStep("cart")}>Back to bag</button>
          </div>
        )}
      </aside>
    </div>
  );
}
