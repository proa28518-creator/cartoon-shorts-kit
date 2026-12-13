import React from "react";
import { AbsoluteFill } from "remotion";

const ink = "#30251e";
const arabic = "Cairo, 'Noto Sans Arabic', 'Noto Naskh Arabic', Tahoma, sans-serif";

export const WaldRevealFrame: React.FC = () => (
  <AbsoluteFill style={{ background: "#d9c7a2", overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wall" x2="0" y2="1"><stop stopColor="#d4c19c"/><stop offset="1" stopColor="#a88b66"/></linearGradient>
        <linearGradient id="board" x2="0" y2="1"><stop stopColor="#466153"/><stop offset="1" stopColor="#283d35"/></linearGradient>
        <linearGradient id="uniform" x2="0" y2="1"><stop stopColor="#75805c"/><stop offset="1" stopColor="#414d3b"/></linearGradient>
        <linearGradient id="skin" x2="0" y2="1"><stop stopColor="#edbd8d"/><stop offset="1" stopColor="#bd8159"/></linearGradient>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="20"/></filter>
        <pattern id="paper" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M0 45.5H46" stroke="#f1e4c8" strokeOpacity=".06"/><circle cx="8" cy="9" r="1" fill="#fff" fillOpacity=".07"/></pattern>
      </defs>
      {/* Operations room */}
      <path fill="url(#wall)" d="M0 0h1080v1530H0z"/>
      <path fill="#816748" d="M0 1490h1080v430H0z"/>
      <path d="M0 1500h1080" stroke="#ead9b8" strokeWidth="16" opacity=".5"/>
      <path d="M44 0v1490M1035 0v1490" stroke="#765e43" strokeWidth="18" opacity=".24"/>
      {/* Window with returning aircraft */}
      <rect x="748" y="168" width="270" height="320" rx="14" fill="#493b31"/>
      <rect x="766" y="186" width="234" height="284" fill="#9eb3ad"/>
      <path d="M767 388q78-66 135-30t99-22v134H767z" fill="#71847e"/>
      <path d="M883 303l15-4 13-42 8 1 3 42 39 7 4 8-43 2-10 37-7 1-4-37-34-9z" fill="#384943" opacity=".82"/>
      <path d="M814 350l10-3 8-24 6 1 2 25 26 5 2 6-28 1-7 22-5 1-3-23-22-6z" fill="#384943" opacity=".65"/>
      <path d="M880 184v285M765 328h237" stroke="#533f2c" strokeWidth="12"/>
      {/* Main briefing board */}
      <rect x="82" y="176" width="646" height="966" rx="24" fill="#281f19" opacity=".28" filter="url(#shadow)"/>
      <rect x="65" y="154" width="656" height="968" rx="22" fill="#694b32" stroke="#36271d" strokeWidth="13"/>
      <rect x="89" y="178" width="608" height="920" rx="10" fill="url(#board)" stroke="#b49366" strokeWidth="5"/>
      <rect x="89" y="178" width="608" height="920" rx="10" fill="url(#paper)"/>
      <text x="393" y="239" textAnchor="middle" direction="rtl" style={{ fontFamily: arabic, fontWeight: 900, fontSize: 40, fill: "#f0dfb9" }}>لوحة الطائرات العائدة</text>
      <path d="M124 267h538" stroke="#d9c9a8" strokeOpacity=".38" strokeWidth="3"/>
      <text x="393" y="307" textAnchor="middle" direction="rtl" style={{ fontFamily: arabic, fontWeight: 600, fontSize: 25, fill: "#c5d0ba" }}>مواضع الإصابة المسجّلة بعد العودة</text>
      {/* chalk grid */}
      <path d="M133 354H652M133 1034H652M150 340v700M635 340v700" stroke="#d7ddc4" strokeOpacity=".09" strokeWidth="2" strokeDasharray="8 12"/>
      {/* bomber top view */}
      <g fill="#c9c1a8" stroke="#f1e5c9" strokeWidth="7" strokeLinejoin="round">
        <path d="M391 377q17 9 21 42l12 192 177 100q15 9 11 25l-8 29-183-57 9 174 68 50-4 26-83-25-83 25-4-26 68-50 9-174-183 57-8-29q-4-16 11-25l177-100 12-192q4-33 21-42z"/>
        <path d="M391 916l-93 80 9 28 84-23 84 23 9-28z"/>
      </g>
      <path d="M401 446v442M356 711l45 14 45-14" stroke="#647062" strokeWidth="5" opacity=".65"/>
      {/* engine pods: intentionally clean */}
      <g fill="#d8cdb2" stroke="#f8e9c9" strokeWidth="6">
        <ellipse cx="329" cy="626" rx="34" ry="52"/><ellipse cx="473" cy="626" rx="34" ry="52"/>
      </g>
      <g fill="#f0c66f" stroke="#fff0c5" strokeWidth="5">
        <circle cx="329" cy="626" r="13"/><circle cx="473" cy="626" r="13"/>
      </g>
      {/* surviving hit marks concentrated on wing and body */}
      <g fill="#9e3830" stroke="#f0b36f" strokeWidth="3">
        <circle cx="210" cy="682" r="12"/><circle cx="247" cy="721" r="9"/><circle cx="272" cy="657" r="10"/>
        <circle cx="555" cy="682" r="12"/><circle cx="524" cy="730" r="9"/><circle cx="581" cy="645" r="10"/>
        <circle cx="383" cy="830" r="10"/><circle cx="414" cy="850" r="8"/><circle cx="388" cy="488" r="9"/>
      </g>
      <g fill="none" stroke="#e7ad58" strokeWidth="5" strokeDasharray="10 9">
        <circle cx="329" cy="626" r="48"/><circle cx="473" cy="626" r="48"/>
      </g>
      <path d="M495 593q54-63 109-54" fill="none" stroke="#f4cf75" strokeWidth="5"/>
      <rect x="526" y="506" width="128" height="52" rx="16" fill="#d6b568"/>
      <text x="590" y="541" textAnchor="middle" direction="rtl" style={{ fontFamily: arabic, fontWeight: 900, fontSize: 24, fill: ink }}>المحرك؟</text>
      {/* Long pointer ties the analyst's gesture directly to the untouched engine. */}
      <path d="M576 1146L473 626" stroke={ink} strokeWidth="17" strokeLinecap="round"/>
      <path d="M576 1146L473 626" stroke="#c08448" strokeWidth="8" strokeLinecap="round"/>
      <circle cx="473" cy="626" r="12" fill="#f4cf75" stroke={ink} strokeWidth="5"/>
      {/* foreground desk */}
      <path d="M0 1284q270-54 550-14t530-10v222H0z" fill="#64462f" stroke="#3d2b20" strokeWidth="12"/>
      <path d="M72 1322q300-58 559-17t385-13" fill="none" stroke="#ba8b57" strokeWidth="8" opacity=".6"/>
      <path d="M92 1481v165M984 1479v167" stroke="#38271d" strokeWidth="34"/>
      {/* General: round, stern, left foreground */}
      <ellipse cx="287" cy="1381" rx="150" ry="34" fill="#251d18" opacity=".27"/>
      <path d="M170 1375q-14-110 35-154 82-51 164 0 45 45 35 154z" fill="url(#uniform)" stroke={ink} strokeWidth="10"/>
      <path d="M223 1277l64 89 61-89-26-35h-73z" fill="#e6d7b7" stroke={ink} strokeWidth="7"/>
      <path d="M264 1281l22 22 21-22-21-29z" fill="#ad4436" stroke={ink} strokeWidth="5"/>
      <ellipse cx="286" cy="1199" rx="77" ry="92" fill="url(#skin)" stroke={ink} strokeWidth="9"/>
      <path d="M211 1177q4-104 76-107 78 7 75 108-27-37-79-35-41-1-72 34z" fill="#4a3528" stroke={ink} strokeWidth="8"/>
      <path d="M213 1156q72-47 148-4l-5-38q-70-49-139 0z" fill="#596548" stroke={ink} strokeWidth="8"/>
      <path d="M276 1112l10-31 12 31" fill="#d8bd70" stroke={ink} strokeWidth="5"/>
      <path d="M252 1203h22m29 0h22" stroke={ink} strokeWidth="8" strokeLinecap="round"/>
      <path d="M275 1245q14-11 28 0" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round"/>
      {/* General's hand gripping pencil */}
      <path d="M386 1322q44-61 71-70 18-4 22 10-1 16-32 34l-25 55" fill="none" stroke="#b97e58" strokeWidth="27" strokeLinecap="round"/>
      <path d="M446 1275l87-127" stroke="#d74d37" strokeWidth="12" strokeLinecap="round"/>
      <path d="M532 1148l17-23-4 31z" fill="#ead4a0"/>
      {/* Analyst: calm, right foreground */}
      <ellipse cx="770" cy="1382" rx="145" ry="34" fill="#251d18" opacity=".27"/>
      <path d="M650 1376q-8-115 40-158 80-52 157 0 48 46 38 158z" fill="#585f51" stroke={ink} strokeWidth="10"/>
      <path d="M700 1274l68 91 66-91-27-32h-81z" fill="#e8dbc2" stroke={ink} strokeWidth="7"/>
      <path d="M734 1280l34 37 34-37-34-29z" fill="#354238" stroke={ink} strokeWidth="5"/>
      <ellipse cx="769" cy="1196" rx="73" ry="88" fill="url(#skin)" stroke={ink} strokeWidth="9"/>
      <path d="M697 1171q0-91 73-98 68 4 72 91-35-29-73-26-43-2-72 33z" fill="#433329" stroke={ink} strokeWidth="8"/>
      <path d="M718 1196h40m22 0h40" stroke={ink} strokeWidth="7"/>
      <circle cx="739" cy="1197" r="19" fill="none" stroke="#382b23" strokeWidth="6"/><circle cx="790" cy="1197" r="19" fill="none" stroke="#382b23" strokeWidth="6"/>
      <path d="M758 1197h23" stroke="#382b23" strokeWidth="6"/>
      <path d="M751 1244q18 12 37-1" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round"/>
      {/* pointing arm follows gaze to the clean engine */}
      <path d="M671 1334q-78-56-108-150-9-27 9-33 18-1 29 28l55 63" fill="none" stroke="#cc9167" strokeWidth="27" strokeLinecap="round"/>
      <path d="M571 1157l-29-30 39 15z" fill="#cc9167" stroke={ink} strokeWidth="4"/>
      {/* Bottom reveal caption */}
      <rect x="70" y="1654" width="940" height="190" rx="34" fill="#33271f" stroke="#e0b968" strokeWidth="7"/>
      <text x="540" y="1737" textAnchor="middle" direction="rtl" style={{ fontFamily: arabic, fontWeight: 900, fontSize: 42, fill: "#f1d17b" }}>العالِم يشير إلى الموضع الفارغ</text>
      <text x="540" y="1800" textAnchor="middle" direction="rtl" style={{ fontFamily: arabic, fontWeight: 700, fontSize: 31, fill: "#fff2d3" }}>الطائرات العائدة لا تحكي القصة كلها</text>
      <text x="540" y="1880" textAnchor="middle" direction="rtl" style={{ fontFamily: arabic, fontWeight: 600, fontSize: 20, letterSpacing: 1, fill: "#543d2a" }}>مشهد توضيحي مستوحى من أبحاث أبراهام والد · ١٩٤٣</text>
    </svg>
  </AbsoluteFill>
);
