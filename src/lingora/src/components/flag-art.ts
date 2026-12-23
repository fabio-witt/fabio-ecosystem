// Flag artwork for GrammarBay, drawn as small SVGs. Emoji flags render as plain
// letters on Windows, look different on every platform and do not exist for
// most regional and minority languages.
export const countryFlags: Record<string, string> = {
  id: '<svg viewBox="0 0 3 2"><path fill="#fff" d="M0 0h3v2H0z"/><path fill="#CE1126" d="M0 0h3v1H0z"/></svg>',
  nl: '<svg viewBox="0 0 9 6"><path fill="#21468B" d="M0 0h9v6H0z"/><path fill="#fff" d="M0 0h9v4H0z"/><path fill="#AE1C28" d="M0 0h9v2H0z"/></svg>',
  ua: '<svg viewBox="0 0 3 2"><path fill="#FFD700" d="M0 0h3v2H0z"/><path fill="#0057B7" d="M0 0h3v1H0z"/></svg>',
  jp: '<svg viewBox="0 0 3 2"><path fill="#fff" d="M0 0h3v2H0z"/><circle cx="1.5" cy="1" r=".6" fill="#BC002D"/></svg>',
  cn: '<svg viewBox="0 0 30 20"><path fill="#EE1C25" d="M0 0h30v20H0z"/><polygon fill="#FFFF00" points="5.000,2.000 5.674,4.073 7.853,4.073 6.090,5.354 6.763,7.427 5.000,6.146 3.237,7.427 3.910,5.354 2.147,4.073 4.326,4.073"/><polygon fill="#FFFF00" points="9.143,2.514 9.619,1.966 9.246,1.343 9.914,1.628 10.391,1.080 10.328,1.803 10.996,2.088 10.288,2.251 10.224,2.975 9.851,2.352"/><polygon fill="#FFFF00" points="11.010,4.141 11.662,3.821 11.560,3.102 12.065,3.624 12.718,3.304 12.378,3.946 12.884,4.467 12.168,4.343 11.829,4.985 11.726,4.266"/><polygon fill="#FFFF00" points="11.038,6.725 11.765,6.699 11.964,6.001 12.213,6.683 12.939,6.657 12.367,7.105 12.616,7.787 12.014,7.382 11.442,7.830 11.641,7.131"/><polygon fill="#FFFF00" points="9.219,8.375 9.899,8.632 10.353,8.064 10.319,8.790 10.999,9.046 10.298,9.239 10.265,9.964 9.865,9.357 9.165,9.550 9.618,8.982"/></svg>',
  tr: '<svg viewBox="0 0 30 20"><path fill="#E30A17" d="M0 0h30v20H0z"/><circle cx="11.25" cy="10" r="5" fill="#fff"/><circle cx="12.5" cy="10" r="4" fill="#E30A17"/><polygon fill="#fff" points="14.700,10.000 16.427,9.439 16.427,7.622 17.495,9.092 19.223,8.531 18.155,10.000 19.223,11.469 17.495,10.908 16.427,12.378 16.427,10.561"/></svg>',
  kr: '<svg viewBox="0 0 3 2"><path fill="#fff" d="M0 0h3v2H0z"/><g transform="rotate(33.69 1.5 1)"><circle cx="1.5" cy="1" r=".5" fill="#0047A0"/><path fill="#CD2E3A" d="M1 1a.5 .5 0 0 1 1 0a.25 .25 0 0 1-.5 0a.25 .25 0 0 0-.5 0z"/></g><g transform="translate(0.72 0.48) rotate(-56.31)" fill="#000"><rect x="-.125" y="-0.115" width=".25" height=".06"/><rect x="-.125" y="-0.030" width=".25" height=".06"/><rect x="-.125" y="0.055" width=".25" height=".06"/></g><g transform="translate(2.28 1.52) rotate(-56.31)" fill="#000"><rect x="-.125" y="-0.115" width=".11" height=".06"/><rect x=".015" y="-0.115" width=".11" height=".06"/><rect x="-.125" y="-0.030" width=".11" height=".06"/><rect x=".015" y="-0.030" width=".11" height=".06"/><rect x="-.125" y="0.055" width=".11" height=".06"/><rect x=".015" y="0.055" width=".11" height=".06"/></g><g transform="translate(2.28 0.48) rotate(56.31)" fill="#000"><rect x="-.125" y="-0.115" width=".11" height=".06"/><rect x=".015" y="-0.115" width=".11" height=".06"/><rect x="-.125" y="-0.030" width=".25" height=".06"/><rect x="-.125" y="0.055" width=".11" height=".06"/><rect x=".015" y="0.055" width=".11" height=".06"/></g><g transform="translate(0.72 1.52) rotate(56.31)" fill="#000"><rect x="-.125" y="-0.115" width=".25" height=".06"/><rect x="-.125" y="-0.030" width=".11" height=".06"/><rect x=".015" y="-0.030" width=".11" height=".06"/><rect x="-.125" y="0.055" width=".25" height=".06"/></g></svg>',
  sa: '<svg viewBox="0 0 3 2"><path fill="#006C35" d="M0 0h3v2H0z"/><g fill="#fff"><path d="M.75 1.42h1.35l.12.05-.12.05H.75z"/><rect x=".72" y="1.38" width=".05" height=".13"/><path d="M.8 .55h.06v.45H.8zM1 .6h.05v.4H1zM1.18 .5h.05v.5h-.05zM1.38 .62h.05v.38h-.05zM1.56 .55h.05v.45h-.05zM1.76 .6h.05v.4h-.05zM1.95 .5h.06v.5h-.06zM2.12 .62h.05v.38h-.05z"/><path d="M.8 .98h1.37v.05H.8z"/></g></svg>',
  de: '<svg viewBox="0 0 5 3"><path fill="#000" d="M0 0h5v1H0z"/><path fill="#D00" d="M0 1h5v1H0z"/><path fill="#FFCE00" d="M0 2h5v1H0z"/></svg>',
  at: '<svg viewBox="0 0 3 2"><path fill="#ED2939" d="M0 0h3v2H0z"/><path fill="#fff" d="M0 .667h3v.666H0z"/></svg>',
  ch: '<svg viewBox="0 0 32 32"><path fill="#D52B1E" d="M0 0h32v32H0z"/><path fill="#fff" d="M13 6h6v7h7v6h-7v7h-6v-7H6v-6h7z"/></svg>',
  gb: '<svg viewBox="0 0 60 30"><clipPath id="gbs"><path d="M0 0v30h60V0z"/></clipPath><clipPath id="gbt"><path d="M30 15h30v15zv15H0zH0V0zV0h60z"/></clipPath><g clip-path="url(#gbs)"><path fill="#012169" d="M0 0v30h60V0z"/><path stroke="#fff" stroke-width="6" d="m0 0 60 30m0-30L0 30"/><path stroke="#C8102E" stroke-width="4" d="m0 0 60 30m0-30L0 30" clip-path="url(#gbt)"/><path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#C8102E" stroke-width="6" d="M30 0v30M0 15h60"/></g></svg>',
  ie: '<svg viewBox="0 0 3 2"><path fill="#169B62" d="M0 0h1v2H0z"/><path fill="#fff" d="M1 0h1v2H1z"/><path fill="#FF883E" d="M2 0h1v2H2z"/></svg>',
  ru: '<svg viewBox="0 0 3 2"><path fill="#fff" d="M0 0h3v2H0z"/><path fill="#0039A6" d="M0 .667h3v.666H0z"/><path fill="#D52B1E" d="M0 1.333h3V2H0z"/></svg>',
  pl: '<svg viewBox="0 0 8 5"><path fill="#fff" d="M0 0h8v2.5H0z"/><path fill="#DC143C" d="M0 2.5h8V5H0z"/></svg>',
  es: '<svg viewBox="0 0 3 2"><path fill="#AA151B" d="M0 0h3v2H0z"/><path fill="#F1BF00" d="M0 .5h3v1H0z"/></svg>',
  it: '<svg viewBox="0 0 3 2"><path fill="#009246" d="M0 0h1v2H0z"/><path fill="#fff" d="M1 0h1v2H1z"/><path fill="#CE2B37" d="M2 0h1v2H2z"/></svg>',
  fr: '<svg viewBox="0 0 3 2"><path fill="#002395" d="M0 0h1v2H0z"/><path fill="#fff" d="M1 0h1v2H1z"/><path fill="#ED2939" d="M2 0h1v2H2z"/></svg>',
  hr: '<svg viewBox="0 0 1200 600"><clipPath id="hrs"><path d="M530 165h140v100c0 46-32 78-70 90-38-12-70-44-70-90z"/></clipPath><path fill="#FF0000" d="M0 0h1200v200H0z"/><path fill="#fff" d="M0 200h1200v200H0z"/><path fill="#171796" d="M0 400h1200v200H0z"/><path fill="#fff" d="M530 165h140v100c0 46-32 78-70 90-38-12-70-44-70-90z"/><g clip-path="url(#hrs)"><path fill="#FF0000" d="M530 165h28v28h-28z"/><path fill="#FF0000" d="M586 165h28v28h-28z"/><path fill="#FF0000" d="M642 165h28v28h-28z"/><path fill="#FF0000" d="M558 193h28v28h-28z"/><path fill="#FF0000" d="M614 193h28v28h-28z"/><path fill="#FF0000" d="M530 221h28v28h-28z"/><path fill="#FF0000" d="M586 221h28v28h-28z"/><path fill="#FF0000" d="M642 221h28v28h-28z"/><path fill="#FF0000" d="M558 249h28v28h-28z"/><path fill="#FF0000" d="M614 249h28v28h-28z"/><path fill="#FF0000" d="M530 277h28v28h-28z"/><path fill="#FF0000" d="M586 277h28v28h-28z"/><path fill="#FF0000" d="M642 277h28v28h-28z"/><path fill="#FF0000" d="M558 305h28v28h-28z"/><path fill="#FF0000" d="M614 305h28v28h-28z"/><path fill="#FF0000" d="M530 333h28v28h-28z"/><path fill="#FF0000" d="M586 333h28v28h-28z"/><path fill="#FF0000" d="M642 333h28v28h-28z"/></g><path fill="none" stroke="#171796" stroke-width="6" d="M530 165h140v100c0 46-32 78-70 90-38-12-70-44-70-90z"/></svg>',
  no: '<svg viewBox="0 0 22 16"><path fill="#BA0C2F" d="M0 0h22v16H0z"/><path fill="#fff" d="M6 0h4v16H6zM0 6h22v4H0z"/><path fill="#00205B" d="M7 0h2v16H7zM0 7h22v2H0z"/></svg>',
  pt: '<svg viewBox="0 0 3 2"><path fill="#046A38" d="M0 0h1.2v2H0z"/><path fill="#DA291C" d="M1.2 0H3v2H1.2z"/><circle cx="1.2" cy="1" r=".35" fill="#FFCD00"/></svg>',
};

// Regions and languages without an emoji flag, keyed by course flagId.
export const regionFlags: Record<string, string> = {
  // Greece: nine blue and white stripes with a white cross in the corner.
  gr: '<svg viewBox="0 0 27 18"><path fill="#0D5EAF" d="M0 0h27v18H0z"/><path fill="#fff" d="M0 2h27v2H0zM0 6h27v2H0zM0 10h27v2H0zM0 14h27v2H0z"/><path fill="#0D5EAF" d="M0 0h10v10H0z"/><path fill="#fff" d="M4 0h2v10H4zM0 4h10v2H0z"/></svg>',
  // Sweden: yellow Nordic cross on blue.
  dk: '<svg viewBox="0 0 37 28"><path fill="#C8102E" d="M0 0h37v28H0z"/><path fill="#FFFFFF" d="M12 0h4v28h-4zM0 12h37v4H0z"/></svg>',
  ro: '<svg viewBox="0 0 3 2"><path fill="#002B7F" d="M0 0h1v2H0z"/><path fill="#FCD116" d="M1 0h1v2H1z"/><path fill="#CE1126" d="M2 0h1v2H2z"/></svg>',
  fi: '<svg viewBox="0 0 18 11"><path fill="#FFFFFF" d="M0 0h18v11H0z"/><path fill="#002F6C" d="M5 0h3v11H5zM0 4h18v3H0z"/></svg>',
  hu: '<svg viewBox="0 0 3 2"><path fill="#CE2939" d="M0 0h3v.667H0z"/><path fill="#FFFFFF" d="M0 .667h3v.666H0z"/><path fill="#477050" d="M0 1.333h3V2H0z"/></svg>',
  vn: '<svg viewBox="0 0 30 20"><path fill="#DA251D" d="M0 0h30v20H0z"/><path fill="#FFFF00" d="M15 4l1.76 5.42h5.7l-4.61 3.35 1.76 5.42L15 14.84l-4.61 3.35 1.76-5.42-4.61-3.35h5.7z"/></svg>',
  bg: '<svg viewBox="0 0 5 3"><path fill="#FFFFFF" d="M0 0h5v1H0z"/><path fill="#00966E" d="M0 1h5v1H0z"/><path fill="#D62612" d="M0 2h5v1H0z"/></svg>',
  tz: '<svg viewBox="0 0 72 48"><path fill="#1EB53A" d="M0 48V0h72z"/><path fill="#00A3DD" d="M72 0v48H0z"/><path stroke="#FCD116" stroke-width="19" d="M0 48L72 0"/><path stroke="#000000" stroke-width="12" d="M0 48L72 0"/></svg>',
  il: '<svg viewBox="0 0 220 160"><path fill="#FFFFFF" d="M0 0h220v160H0z"/><path fill="#0038B8" d="M0 15h220v25H0zM0 120h220v25H0z"/><path fill="none" stroke="#0038B8" stroke-width="5.5" d="M110 52l24 41.5H86zM110 107.5l-24-41.5h48z"/></svg>',
  in: '<svg viewBox="0 0 225 150"><path fill="#FF9933" d="M0 0h225v50H0z"/><path fill="#FFFFFF" d="M0 50h225v50H0z"/><path fill="#138808" d="M0 100h225v50H0z"/><circle cx="112.5" cy="75" r="20" fill="none" stroke="#000080" stroke-width="3"/><circle cx="112.5" cy="75" r="3.5" fill="#000080"/></svg>',
  ee: '<svg viewBox="0 0 33 21"><path fill="#0072CE" d="M0 0h33v7H0z"/><path fill="#000000" d="M0 7h33v7H0z"/><path fill="#FFFFFF" d="M0 14h33v7H0z"/></svg>',
  th: '<svg viewBox="0 0 9 6"><path fill="#A51931" d="M0 0h9v6H0z"/><path fill="#F4F5F8" d="M0 1h9v4H0z"/><path fill="#2D2A4A" d="M0 2h9v2H0z"/></svg>',
  ph: '<svg viewBox="0 0 180 90"><path fill="#0038A8" d="M0 0h180v45H0z"/><path fill="#CE1126" d="M0 45h180v45H0z"/><path fill="#FFFFFF" d="M0 0l77.94 45L0 90z"/><circle cx="26" cy="45" r="9" fill="#FCD116"/></svg>',
  is: '<svg viewBox="0 0 25 18"><path fill="#02529C" d="M0 0h25v18H0z"/><path fill="#FFFFFF" d="M7 0h4v18H7zM0 7h25v4H0z"/><path fill="#DC1E35" d="M8 0h2v18H8zM0 8h25v2H0z"/></svg>',
  ir: '<svg viewBox="0 0 630 360"><path fill="#239F40" d="M0 0h630v120H0z"/><path fill="#FFFFFF" d="M0 120h630v120H0z"/><path fill="#DA0000" d="M0 240h630v120H0z"/><circle cx="315" cy="180" r="38" fill="none" stroke="#DA0000" stroke-width="10"/></svg>',
  lt: '<svg viewBox="0 0 5 3"><path fill="#FDB913" d="M0 0h5v1H0z"/><path fill="#006A44" d="M0 1h5v1H0z"/><path fill="#C1272D" d="M0 2h5v1H0z"/></svg>',
  si: '<svg viewBox="0 0 3 2"><path fill="#FFFFFF" d="M0 0h3v.667H0z"/><path fill="#003DA5" d="M0 .667h3v.666H0z"/><path fill="#ED1C24" d="M0 1.333h3V2H0z"/></svg>',
  lv: '<svg viewBox="0 0 20 10"><path fill="#9E3039" d="M0 0h20v10H0z"/><path fill="#FFFFFF" d="M0 4h20v2H0z"/></svg>',
  al: '<svg viewBox="0 0 980 700"><path fill="#E41E20" d="M0 0h980v700H0z"/><path fill="#000000" d="M490 160l60 80 90-40-40 110 80 60-110 20 30 110-110-60-110 60 30-110-110-20 80-60-40-110 90 40z"/></svg>',
  pk: '<svg viewBox="0 0 900 600"><path fill="#FFFFFF" d="M0 0h225v600H0z"/><path fill="#01411C" d="M225 0h675v600H225z"/><circle cx="590" cy="300" r="150" fill="#FFFFFF"/><circle cx="630" cy="260" r="140" fill="#01411C"/></svg>',
  mk: '<svg viewBox="0 0 20 10"><path fill="#D20000" d="M0 0h20v10H0z"/><path fill="#FFE600" d="M0 0h3L10 4.5 17 0h3v1.5L11.5 5 20 8.5V10h-3l-7-4.5L3 10H0V8.5L8.5 5 0 1.5z"/><circle cx="10" cy="5" r="2" fill="#FFE600" stroke="#D20000" stroke-width=".4"/></svg>',
  my: '<svg viewBox="0 0 28 14"><path fill="#CC0001" d="M0 0h28v14H0z"/><path fill="#FFFFFF" d="M0 1h28v1H0zM0 3h28v1H0zM0 5h28v1H0zM0 7h28v1H0zM0 9h28v1H0zM0 11h28v1H0zM0 13h28v1H0z"/><path fill="#010066" d="M0 0h14v8H0z"/><circle cx="5.5" cy="4" r="2.6" fill="#FC0"/><circle cx="6.3" cy="4" r="2.2" fill="#010066"/><circle cx="10" cy="4" r="1.3" fill="#FC0"/></svg>',
  bd: '<svg viewBox="0 0 10 6"><path fill="#006A4E" d="M0 0h10v6H0z"/><circle cx="4.5" cy="3" r="2" fill="#F42A41"/></svg>',
  ge: '<svg viewBox="0 0 30 20"><path fill="#FFFFFF" d="M0 0h30v20H0z"/><path fill="#FF0000" d="M13 0h4v20h-4zM0 8h30v4H0z"/><path fill="#FF0000" d="M6 3h1v1.5h1.5v1H7V7H6V5.5H4.5v-1H6zM23 3h1v1.5h1.5v1H24V7h-1V5.5h-1.5v-1H23zM6 13h1v1.5h1.5v1H7V17H6v-1.5H4.5v-1H6zM23 13h1v1.5h1.5v1H24V17h-1v-1.5h-1.5v-1H23z"/></svg>',
  am: '<svg viewBox="0 0 3 2"><path fill="#D90012" d="M0 0h3v.667H0z"/><path fill="#0033A0" d="M0 .667h3v.666H0z"/><path fill="#F2A800" d="M0 1.333h3V2H0z"/></svg>',
  az: '<svg viewBox="0 0 3 1.5"><path fill="#00B5E2" d="M0 0h3v.5H0z"/><path fill="#EF3340" d="M0 .5h3v.5H0z"/><path fill="#509E2F" d="M0 1h3v.5H0z"/><circle cx="1.45" cy=".75" r=".18" fill="#FFFFFF"/><circle cx="1.49" cy=".75" r=".15" fill="#EF3340"/></svg>',
  kz: '<svg viewBox="0 0 20 10"><path fill="#00AFCA" d="M0 0h20v10H0z"/><circle cx="10" cy="4.5" r="2" fill="#FEC50C"/><path fill="#FEC50C" d="M7 7.5h6l-1 .7H8z"/></svg>',
  uz: '<svg viewBox="0 0 500 250"><path fill="#1EB53A" d="M0 0h500v250H0z"/><path fill="#0099B5" d="M0 0h500v125H0z"/><path fill="#CE1126" d="M0 80h500v90H0z"/><path fill="#FFFFFF" d="M0 84h500v82H0z"/><circle cx="70" cy="40" r="30" fill="#FFFFFF"/><circle cx="80" cy="40" r="30" fill="#0099B5"/></svg>',
  eo: '<svg viewBox="0 0 600 400"><path fill="#009900" d="M0 0h600v400H0z"/><path fill="#FFFFFF" d="M0 0h200v200H0z"/><path fill="#009900" d="M100 30l20.6 63.5h66.8l-54 39.2 20.6 63.5L100 157l-54 39.2 20.6-63.5-54-39.2h66.8z"/></svg>',
  mn: '<svg viewBox="0 0 30 15"><path fill="#C4272F" d="M0 0h30v15H0z"/><path fill="#015197" d="M10 0h10v15H10z"/><circle cx="5" cy="5" r="1.6" fill="#F9CF02"/><path fill="#F9CF02" d="M3.6 7.5h2.8v4.5H3.6z"/></svg>',
  et: '<svg viewBox="0 0 30 15"><path fill="#DA121A" d="M0 0h30v15H0z"/><path fill="#FCDD09" d="M0 0h30v10H0z"/><path fill="#078930" d="M0 0h30v5H0z"/><circle cx="15" cy="7.5" r="3.4" fill="#0F47AF"/><path fill="none" stroke="#FCDD09" stroke-width=".5" d="M15 5l1.5 4.6-3.9-2.8h4.8l-3.9 2.8z"/></svg>',
  kg: '<svg viewBox="0 0 30 18"><path fill="#E8112D" d="M0 0h30v18H0z"/><circle cx="15" cy="9" r="5" fill="#FFEF00"/><circle cx="15" cy="9" r="2.8" fill="#E8112D"/><circle cx="15" cy="9" r="2.2" fill="#FFEF00"/></svg>',
  tj: '<svg viewBox="0 0 28 14"><path fill="#006600" d="M0 0h28v14H0z"/><path fill="#FFFFFF" d="M0 0h28v10H0z"/><path fill="#CC0000" d="M0 0h28v4H0z"/><path fill="#F8C300" d="M12 8.2h4l-.4-1.4-1 .6-.6-1.2-.6 1.2-1-.6z"/></svg>',
  np: '<svg viewBox="0 0 20 24"><path fill="#003893" d="M1 1v22h18L8 12h10z"/><path fill="#DC143C" d="M2.6 2.8v18.6h13.2L5.4 11.4h9.4z"/><circle cx="6" cy="9.5" r="1.4" fill="#FFFFFF"/><circle cx="6" cy="17" r="1.8" fill="#FFFFFF"/></svg>',
  ng: '<svg viewBox="0 0 6 3"><path fill="#008751" d="M0 0h6v3H0z"/><path fill="#FFFFFF" d="M2 0h2v3H2z"/></svg>',
  glg: '<svg viewBox="0 0 30 20"><path fill="#FFFFFF" d="M0 0h30v20H0z"/><path fill="#0099CC" d="M0 0h4l26 17.3V20h-4L0 2.7z"/></svg>',
  mt: '<svg viewBox="0 0 30 20"><path fill="#CF142B" d="M0 0h30v20H0z"/><path fill="#FFFFFF" d="M0 0h15v20H0z"/><path fill="#A0A0A0" d="M3 2.5h1.4v1.4h1.4v1.4H4.4v1.4H3V5.3H1.6V3.9H3z"/></svg>',
  za: '<svg viewBox="0 0 30 20"><path fill="#DE3831" d="M0 0h30v10H0z"/><path fill="#002395" d="M0 10h30v10H0z"/><path fill="#FFFFFF" d="M0 0l12 8h18v4H12L0 20z"/><path fill="#007A4D" d="M0 1.2L11 8.7h19v2.6H11L0 18.8z"/><path fill="#FFB612" d="M0 3.6L8 10 0 16.4z"/><path fill="#000000" d="M0 4.8L6.5 10 0 15.2z"/></svg>',
  lu: '<svg viewBox="0 0 30 18"><path fill="#00A1DE" d="M0 0h30v18H0z"/><path fill="#FFFFFF" d="M0 0h30v12H0z"/><path fill="#EF3340" d="M0 0h30v6H0z"/></svg>',
  by: '<svg viewBox="0 0 30 15"><path fill="#4AA657" d="M0 0h30v15H0z"/><path fill="#C8313E" d="M0 0h30v10H0z"/><path fill="#FFFFFF" d="M0 0h3.3v15H0z"/><path fill="#C8313E" d="M1.65 1l1 1.5-1 1.5-1-1.5zM1.65 5.5l1 1.5-1 1.5-1-1.5zM1.65 10l1 1.5-1 1.5-1-1.5z"/></svg>',
  fry: '<svg viewBox="0 0 30 20"><path fill="#FFFFFF" d="M0 0h30v20H0z"/><path fill="#0055A4" d="M0 0l5 2.9 25 0v2.8H5L0 2.9zM0 5.7l5 2.9h25v2.8H5L0 8.6zM0 11.4l5 2.9h25v2.8H5L0 14.3z"/><path fill="#D50000" d="M8 2.6c1 .6 1 1.4 0 2 1-.6 2-.6 3 0-1-.6-1-1.4 0-2-1 .6-2 .6-3 0z"/></svg>',
  fo: '<svg viewBox="0 0 22 16"><path fill="#FFFFFF" d="M0 0h22v16H0z"/><path fill="#005EB8" d="M6 0h4v6h12v4H10v6H6v-6H0V6h6z"/><path fill="#EF303E" d="M7 0h2v7h13v2H9v7H7V9H0V7h7z"/></svg>',
  so: '<svg viewBox="0 0 30 20"><path fill="#4189DD" d="M0 0h30v20H0z"/><path fill="#FFFFFF" d="M15 5l1.2 3.6H20l-3 2.2 1.1 3.6L15 12.2l-3.1 2.2 1.1-3.6-3-2.2h3.8z"/></svg>',
  mg: '<svg viewBox="0 0 30 20"><path fill="#007E3A" d="M0 0h30v20H0z"/><path fill="#FC3D32" d="M0 0h30v10H0z"/><path fill="#FFFFFF" d="M0 0h10v20H0z"/></svg>',
  rw: '<svg viewBox="0 0 30 20"><path fill="#20603D" d="M0 0h30v20H0z"/><path fill="#FAD201" d="M0 0h30v15H0z"/><path fill="#00A1DE" d="M0 0h30v10H0z"/><circle cx="24" cy="5" r="2.2" fill="#E5BE01"/></svg>',
  ls: '<svg viewBox="0 0 30 20"><path fill="#009543" d="M0 0h30v20H0z"/><path fill="#FFFFFF" d="M0 0h30v13.3H0z"/><path fill="#00209F" d="M0 0h30v6H0z"/><path fill="#000000" d="M13 12l2-3 2 3z"/></svg>',
  zw: '<svg viewBox="0 0 28 14"><path fill="#006400" d="M0 0h28v14H0z"/><path fill="#FFD200" d="M0 2h28v10H0z"/><path fill="#D40000" d="M0 4h28v6H0z"/><path fill="#000000" d="M0 6h28v2H0z"/><path fill="#FFFFFF" stroke="#000" stroke-width=".3" d="M0 0l9 7-9 7z"/></svg>',
  bw: '<svg viewBox="0 0 36 24"><path fill="#75AADB" d="M0 0h36v24H0z"/><path fill="#FFFFFF" d="M0 9h36v6H0z"/><path fill="#000000" d="M0 10h36v4H0z"/></svg>',
  sen: '<svg viewBox="0 0 30 20"><path fill="#E31B23" d="M0 0h30v20H0z"/><path fill="#FDEF42" d="M0 0h20v20H0z"/><path fill="#00853F" d="M0 0h10v20H0zM15 7l.9 2.8h2.9l-2.4 1.7.9 2.8-2.3-1.7-2.3 1.7.9-2.8-2.4-1.7h2.9z"/></svg>',
  ht: '<svg viewBox="0 0 30 18"><path fill="#D21034" d="M0 0h30v18H0z"/><path fill="#00209F" d="M0 0h30v9H0z"/><path fill="#FFFFFF" d="M11.5 6h7v6h-7z"/><path fill="#016A16" d="M14.6 7h.8v3.5h-.8z"/></svg>',
  ws: '<svg viewBox="0 0 30 15"><path fill="#CE1126" d="M0 0h30v15H0z"/><path fill="#002B7F" d="M0 0h15v7.5H0z"/><g fill="#FFFFFF"><circle cx="7.5" cy="1.7" r=".7"/><circle cx="10" cy="3.3" r=".7"/><circle cx="9" cy="5.8" r=".7"/><circle cx="5.8" cy="5.8" r=".7"/><circle cx="7.6" cy="4.3" r=".4"/></g></svg>',
  cd: '<svg viewBox="0 0 32 24"><path fill="#007FFF" d="M0 0h32v24H0z"/><path fill="#F7D618" d="M0 19.2L25.6 0H32v4.8L6.4 24H0z"/><path fill="#CE1021" d="M0 21.6L28.8 0H32v2.4L3.2 24H0z"/><path fill="#F7D618" d="M5 2l1.2 3.6H10l-3 2.2 1.1 3.6L5 9.2l-3.1 2.2L3 7.8 0 5.6h3.8z"/></svg>',
  gh: '<svg viewBox="0 0 30 20"><path fill="#006B3F" d="M0 0h30v20H0z"/><path fill="#FCD116" d="M0 0h30v13.3H0z"/><path fill="#CE1126" d="M0 0h30v6.7H0z"/><path fill="#000000" d="M15 7.2l.8 2.4h2.5l-2 1.5.8 2.4-2.1-1.5-2.1 1.5.8-2.4-2-1.5h2.5z"/></svg>',
  pg: '<svg viewBox="0 0 30 22.5"><path fill="#000000" d="M0 0h30v22.5H0z"/><path fill="#CE1126" d="M0 0h30L30 22.5z"/><g fill="#FFFFFF"><circle cx="6" cy="11" r=".8"/><circle cx="8.5" cy="14" r=".8"/><circle cx="6" cy="18" r=".8"/><circle cx="3.5" cy="14" r=".8"/></g><path fill="#FCD116" d="M19 5c2 0 3 1.5 4 3-1.5-.5-3-.5-4 .5z"/></svg>',
  fj: '<svg viewBox="0 0 30 15"><path fill="#68BFE5" d="M0 0h30v15H0z"/><path fill="#002868" d="M0 0h15v7.5H0z"/><path stroke="#FFFFFF" stroke-width="1.4" d="M7.5 0v7.5M0 3.75h15"/><path stroke="#C8102E" stroke-width=".8" d="M7.5 0v7.5M0 3.75h15"/><path fill="#FFFFFF" stroke="#C8102E" stroke-width=".3" d="M19 4h5v4c0 2-2.5 3-2.5 3S19 10 19 8z"/></svg>',
  ml: '<svg viewBox="0 0 30 20"><path fill="#CE1126" d="M0 0h30v20H0z"/><path fill="#FCD116" d="M0 0h20v20H0z"/><path fill="#14B53A" d="M0 0h10v20H0z"/></svg>',
  tog: '<svg viewBox="0 0 30 15"><path fill="#C10000" d="M0 0h30v15H0z"/><path fill="#FFFFFF" d="M0 0h12v7.5H0z"/><path fill="#C10000" d="M5.2 1.2h1.6v1.6h1.6v1.6H6.8v1.6H5.2V4.4H3.6V2.8h1.6z"/></svg>',
  mw: '<svg viewBox="0 0 30 20"><path fill="#339E35" d="M0 0h30v20H0z"/><path fill="#CE1126" d="M0 0h30v13.3H0z"/><path fill="#000000" d="M0 0h30v6.7H0z"/><path fill="#CE1126" d="M11 6.7a4 4 0 0 1 8 0z"/></svg>',
  ug: '<svg viewBox="0 0 30 20"><path fill="#000000" d="M0 0h30v20H0z"/><path fill="#FCDC04" d="M0 3.33h30v3.33H0zM0 13.33h30v3.33H0z"/><path fill="#D90000" d="M0 6.67h30V10H0zM0 16.67h30V20H0z"/><circle cx="15" cy="10" r="3" fill="#FFFFFF"/></svg>',
  tls: '<svg viewBox="0 0 30 15"><path fill="#DC241F" d="M0 0h30v15H0z"/><path fill="#FFC726" d="M0 0l15 7.5L0 15z"/><path fill="#000000" d="M0 0l10 7.5L0 15z"/><path fill="#FFFFFF" d="M3.5 7.5l2.6-1.1-.2 2.8z"/></svg>',
  bi: '<svg viewBox="0 0 30 18"><path fill="#CE1126" d="M0 0h30v18H0z"/><path fill="#1EB53A" d="M0 0l15 9L0 18zM30 0L15 9l15 9z"/><path stroke="#FFFFFF" stroke-width="2" d="M0 0l30 18M30 0L0 18"/><circle cx="15" cy="9" r="4.5" fill="#FFFFFF"/><circle cx="15" cy="7.6" r=".8" fill="#CE1126"/><circle cx="13.6" cy="10" r=".8" fill="#CE1126"/><circle cx="16.4" cy="10" r=".8" fill="#CE1126"/></svg>',
  tgo: '<svg viewBox="0 0 30 18.5"><path fill="#006A4E" d="M0 0h30v18.5H0z"/><path fill="#FFCE00" d="M0 3.7h30v3.7H0zM0 11.1h30v3.7H0z"/><path fill="#D21034" d="M0 0h11.1v11.1H0z"/><path fill="#FFFFFF" d="M5.55 2.3l.9 2.8h2.9l-2.4 1.7.9 2.8-2.3-1.7-2.3 1.7.9-2.8-2.4-1.7h2.9z"/></svg>',
  tat: '<svg viewBox="0 0 30 20"><path fill="#E53137" d="M0 0h30v20H0z"/><path fill="#FFFFFF" d="M0 0h30v11H0z"/><path fill="#00A651" d="M0 0h30v9H0z"/></svg>',
  lad: '<svg viewBox="0 0 30 20"><path fill="#1F3A6B" d="M0 0h30v20H0z"/><circle cx="15" cy="11" r="5" fill="#C8102E"/><path fill="#F2B705" d="M13 5.5h4l-.8 1.8h-2.4z"/><path fill="#2E7D32" d="M15 6.5c1.5-1.5 3-1.5 4-1-1 1-2.5 1.5-4 1z"/></svg>',
  tm: '<svg viewBox="0 0 30 20"><path fill="#00843D" d="M0 0h30v20H0z"/><path fill="#D22630" d="M4 0h5v20H4z"/><circle cx="17" cy="5" r="2.2" fill="#FFFFFF"/><circle cx="17.9" cy="5" r="1.9" fill="#00843D"/></svg>',
  bak: '<svg viewBox="0 0 30 20"><path fill="#00AF66" d="M0 0h30v20H0z"/><path fill="#FFFFFF" d="M0 0h30v13.3H0z"/><path fill="#0066B3" d="M0 0h30v6.7H0z"/><circle cx="15" cy="10" r="2.2" fill="#FFD200"/></svg>',
  kmr: '<svg viewBox="0 0 30 20"><path fill="#F4F1E8" d="M0 0h30v20H0z"/><circle cx="15" cy="10" r="4" fill="#F2B705"/><g stroke="#F2B705" stroke-width="1"><path d="M15 2.5v2.5M15 15v2.5M7.5 10H10M20 10h2.5M9.7 4.7l1.8 1.8M18.5 13.5l1.8 1.8M9.7 15.3l1.8-1.8M18.5 6.5l1.8-1.8"/></g></svg>',
  sic: '<svg viewBox="0 0 30 20"><path fill="#FCDD09" d="M30 0v20H0z"/><path fill="#D21034" d="M0 0h30L0 20z"/><circle cx="15" cy="10" r="3" fill="#F5C6A5"/><path fill="none" stroke="#8B5A2B" stroke-width=".6" d="M12 10l-3-3M18 10l3 3M15 13l-1 4"/></svg>',
  ven: '<svg viewBox="0 0 30 20"><path fill="#C8102E" d="M0 0h30v20H0z"/><path fill="#F2B705" d="M11 6c2-2 6-2 8 0l-1 1c1 2 0 5-3 6-3-1-4-4-3-6z"/><path fill="#F2B705" d="M8 8c1-2 3-2 4-1-1 1-2 2-4 1zM22 8c-1-2-3-2-4-1 1 1 2 2 4 1z"/></svg>',
  sz: '<svg viewBox="0 0 30 20"><path fill="#3E5EB9" d="M0 0h30v20H0z"/><path fill="#FFD900" d="M0 4.5h30v11H0z"/><path fill="#B10C0C" d="M0 5.5h30v9H0z"/><ellipse cx="15" cy="10" rx="6" ry="3.2" fill="#FFFFFF"/><path fill="#000000" d="M15 6.8a6 3.2 0 0 1 0 6.4z"/></svg>',
  kh: '<svg viewBox="0 0 30 20"><path fill="#032EA1" d="M0 0h30v20H0z"/><path fill="#E00025" d="M0 5h30v10H0z"/><path fill="#FFFFFF" d="M10 13.5h10v-1h-1v-2h-1v-1.5h-1V7.5l-1-1.5-1 1.5V9h-1v1.5h-1v2h-1v1h-1z"/></svg>',
  mm: '<svg viewBox="0 0 30 20"><path fill="#EA2839" d="M0 0h30v20H0z"/><path fill="#34B233" d="M0 0h30v13.3H0z"/><path fill="#FECB00" d="M0 0h30v6.7H0z"/><path fill="#FFFFFF" d="M15 3.5l1.9 5.6h5.9l-4.8 3.5 1.8 5.6L15 14.7l-4.8 3.5 1.8-5.6-4.8-3.5h5.9z"/></svg>',
  lao: '<svg viewBox="0 0 30 20"><path fill="#CE1126" d="M0 0h30v20H0z"/><path fill="#002868" d="M0 5h30v10H0z"/><circle cx="15" cy="10" r="4" fill="#FFFFFF"/></svg>',
  lk: '<svg viewBox="0 0 30 15"><path fill="#FFBE29" d="M0 0h30v15H0z"/><path fill="#00534E" d="M1 1h3.5v13H1z"/><path fill="#EB7400" d="M4.5 1H8v13H4.5z"/><path fill="#8D153A" d="M9 1h20v13H9z"/><path fill="#FFBE29" d="M15 5h8v1l-2 1 1 2h-2l-1 2h-2l1-2-2-1-1 1z"/></svg>',
  cw: '<svg viewBox="0 0 54 36"><path fill="#002B7F" d="M0 0h54v36H0z"/><path fill="#F9E814" d="M0 24h54v4.5H0z"/><path fill="#FFFFFF" d="M9 3l.9 2.7h2.8l-2.3 1.7.9 2.7L9 8.4 6.7 10.1l.9-2.7-2.3-1.7h2.8zM15 9l.6 1.8h1.9l-1.5 1.1.6 1.8-1.6-1.1-1.5 1.1.6-1.8-1.5-1.1h1.9z"/></svg>',
  vut: '<svg viewBox="0 0 60 36"><path fill="#D21034" d="M0 0h60v18H0z"/><path fill="#009543" d="M0 18h60v18H0z"/><path fill="#000" d="M0 0l27 18L0 36z"/><path fill="none" stroke="#FDCE12" stroke-width="3" d="M0 2l24 16L0 34M24 18h36"/><circle cx="9" cy="18" r="4" fill="none" stroke="#FDCE12" stroke-width="1.5"/></svg>',
  sct: '<svg viewBox="0 0 30 20"><path fill="#0065BD" d="M0 0h30v20H0z"/><path stroke="#FFFFFF" stroke-width="3" d="M0 0l30 20M30 0L0 20"/></svg>',
  tok: '<svg viewBox="0 0 30 20"><path fill="#F6F1E3" d="M0 0h30v20H0z"/><path fill="none" stroke="#2E2E2E" stroke-width="2" stroke-linecap="round" d="M10 7v3a5 5 0 0 0 10 0V7"/></svg>',
  pf: '<svg viewBox="0 0 30 20"><path fill="#CE1126" d="M0 0h30v20H0z"/><path fill="#FFFFFF" d="M0 5h30v10H0z"/><circle cx="15" cy="10" r="3.2" fill="#FFCE00"/><path fill="#083D9C" d="M11.8 10.6h6.4v1.2h-6.4z"/><path fill="#CE1126" d="M13 9.4h4l-.6 1.2h-2.8z"/></svg>',
  bo: '<svg viewBox="0 0 30 20"><path fill="#D52B1E" d="M0 0h30v6.67H0z"/><path fill="#F9E300" d="M0 6.67h30v6.66H0z"/><path fill="#007934" d="M0 13.33h30V20H0z"/></svg>',
  ina: '<svg viewBox="0 0 30 20"><path fill="#1E4E9C" d="M0 0h30v20H0z"/><circle cx="15" cy="10" r="6" fill="none" stroke="#FFFFFF" stroke-width="1.2"/><path fill="none" stroke="#FFFFFF" stroke-width="1" d="M9 10h12M15 4v12M15 4c-4 3-4 9 0 12M15 4c4 3 4 9 0 12"/></svg>',
  gum: '<svg viewBox="0 0 30 20"><path fill="#C62139" d="M0 0h30v20H0z"/><path fill="#00297B" d="M1 1h28v18H1z"/><path fill="#C62139" d="M15 5l4 5-4 5-4-5z"/><path fill="#6FBEE5" d="M15 6.3l3 3.7-3 3.7-3-3.7z"/></svg>',
  pdt: '<svg viewBox="0 0 30 20"><path fill="#F3E7C4" d="M0 0h30v20H0z"/><path fill="none" stroke="#8A6A2F" stroke-width="1.2" stroke-linecap="round" d="M15 17V5M15 8l-3-2M15 8l3-2M15 11l-3-2M15 11l3-2M15 14l-3-2M15 14l3-2"/></svg>',
  pus: '<svg viewBox="0 0 30 20"><path fill="#E9E2D0" d="M0 0h30v20H0z"/><path fill="#6B7F5C" d="M0 20l9-11 5 6 5-8 11 13z"/><path fill="#FFFFFF" d="M19 7l2.2 3.2-2.2-.9-2 1.2z"/></svg>',
  uig: '<svg viewBox="0 0 30 20"><path fill="#F4EBD9" d="M0 0h30v20H0z"/><path fill="#C9A227" d="M0 15h30v5H0z"/><circle cx="15" cy="8" r="3.5" fill="#3E8EBF"/></svg>',
  hmn: '<svg viewBox="0 0 30 20"><path fill="#1D2B53" d="M0 0h30v20H0z"/><path fill="none" stroke="#E8C547" stroke-width="1.4" d="M15 4l6 6-6 6-6-6z M15 7l3 3-3 3-3-3z"/></svg>',
  sur: '<svg viewBox="0 0 30 20"><path fill="#377E3F" d="M0 0h30v20H0z"/><path fill="#FFFFFF" d="M0 4h30v12H0z"/><path fill="#B40A2D" d="M0 5.6h30v8.8H0z"/><path fill="#ECC81D" d="M15 6.5l1 3.1h3.2l-2.6 1.9 1 3.1-2.6-1.9-2.6 1.9 1-3.1-2.6-1.9H14z"/></svg>',
  mu: '<svg viewBox="0 0 30 20"><path fill="#EA2839" d="M0 0h30v5H0z"/><path fill="#1A206D" d="M0 5h30v5H0z"/><path fill="#FFD500" d="M0 10h30v5H0z"/><path fill="#00A551" d="M0 15h30v5H0z"/></svg>',
  sle: '<svg viewBox="0 0 30 20"><path fill="#1EB53A" d="M0 0h30v6.67H0z"/><path fill="#FFFFFF" d="M0 6.67h30v6.66H0z"/><path fill="#0072C6" d="M0 13.33h30V20H0z"/></svg>',
  cv: '<svg viewBox="0 0 30 20"><path fill="#003893" d="M0 0h30v20H0z"/><path fill="#FFFFFF" d="M0 10h30v4H0z"/><path fill="#CF2027" d="M0 11.33h30v1.34H0z"/><circle cx="11" cy="12" r="4" fill="none" stroke="#F7D116" stroke-width="0.8" stroke-dasharray="0.8 1.7"/></svg>',
  yue: '<svg viewBox="0 0 30 20"><path fill="#F6EFE2" d="M0 0h30v20H0z"/><circle cx="15" cy="10" r="5.5" fill="none" stroke="#B3282D" stroke-width="1.4"/><path fill="#B3282D" d="M12 8.2h6v1.2h-6zM12 10.6h6v1.2h-6z"/></svg>',
  rom: '<svg viewBox="0 0 30 20"><path fill="#2D6EB5" d="M0 0h30v10H0z"/><path fill="#3A9A3F" d="M0 10h30v10H0z"/><circle cx="15" cy="10" r="4.2" fill="none" stroke="#D7262E" stroke-width="0.9"/><path stroke="#D7262E" stroke-width="0.6" d="M15 5.8v8.4M10.8 10h8.4M12 7l6 6M18 7l-6 6"/></svg>',
  syc: '<svg viewBox="0 0 30 20"><path fill="#007A3D" d="M0 20L30 20 30 13.33z"/><path fill="#FFFFFF" d="M0 20L30 13.33 30 6.67z"/><path fill="#D62828" d="M0 20L30 6.67 30 0 20 0z"/><path fill="#FCD856" d="M0 20L20 0 10 0z"/><path fill="#003F87" d="M0 20L10 0 0 0z"/></svg>',
  jm: '<svg viewBox="0 0 30 15"><path fill="#009B3A" d="M0 0h30v15H0z"/><path fill="#000" d="M0 0l15 7.5L0 15zM30 0L15 7.5 30 15z"/><path stroke="#FED100" stroke-width="2" d="M0 0l30 15M30 0L0 15"/></svg>',
  hwc: '<svg viewBox="0 0 30 20"><path fill="#2B6CB0" d="M0 0h30v20H0z"/><path fill="#F2C94C" d="M15 5a5 5 0 1 0 0.01 0z"/><path fill="#2F855A" d="M0 14c5-3 10-3 15 0s10 3 15 0v6H0z"/></svg>',
  nan: '<svg viewBox="0 0 30 20"><path fill="#F3EEE4" d="M0 0h30v20H0z"/><path fill="#2E7D5B" d="M15 3c3 3 3 11 0 14c-3-3-3-11 0-14z"/><path fill="none" stroke="#2E7D5B" stroke-width="0.8" d="M9 10h12"/></svg>',
  ido: '<svg viewBox="0 0 30 20"><path fill="#2F6DB5" d="M0 0h30v20H0z"/><path fill="#FFFFFF" d="M15 4l1.8 4.2 4.5.4-3.4 3 1 4.4L15 13.7 11.1 16l1-4.4-3.4-3 4.5-.4z"/></svg>',
  isv: '<svg viewBox="0 0 30 20"><path fill="#FFFFFF" d="M0 0h30v6.67H0z"/><path fill="#1F4E9C" d="M0 6.67h30v6.66H0z"/><path fill="#C8102E" d="M0 13.33h30V20H0z"/><circle cx="15" cy="10" r="2.6" fill="#F2C94C"/></svg>',
  crh: '<svg viewBox="0 0 30 20"><path fill="#3E7CB1" d="M0 0h30v20H0z"/><circle cx="15" cy="10" r="4" fill="none" stroke="#F2C94C" stroke-width="1.4"/><path fill="#F2C94C" d="M14.3 6h1.4v8h-1.4z"/></svg>',
  cz: '<svg viewBox="0 0 3 2"><path fill="#FFFFFF" d="M0 0h3v1H0z"/><path fill="#D7141A" d="M0 1h3v1H0z"/><path fill="#11457E" d="M0 0l1.5 1L0 2z"/></svg>',
  sk: '<svg viewBox="0 0 900 600"><path fill="#FFFFFF" d="M0 0h900v200H0z"/><path fill="#0B4EA2" d="M0 200h900v200H0z"/><path fill="#EE1C25" d="M0 400h900v200H0z"/><path fill="#FFFFFF" d="M150 120h264v220c0 86-60 140-132 172-72-32-132-86-132-172z"/><path fill="#EE1C25" d="M164 134h236v206c0 76-54 124-118 153-64-29-118-77-118-153z"/><path fill="#FFFFFF" d="M270 170h24v240h-24zM222 214h120v22H222zM208 272h148v24H208z"/><path fill="#0B4EA2" d="M175 420c18-42 58-46 76-14 14-48 48-48 62 0 18-32 58-28 76 14-26 46-64 66-107 74-43-8-81-28-107-74z"/></svg>',
  se: '<svg viewBox="0 0 16 10"><path fill="#006AA7" d="M0 0h16v10H0z"/><path fill="#FECC02" d="M5 0h2v10H5zM0 4h16v2H0z"/></svg>',
  // Senyera: nine stripes, yellow and red.
  cat: '<svg viewBox="0 0 27 18"><path fill="#FCDD09" d="M0 0h27v18H0z"/><path fill="#DA121A" d="M0 2h27v2H0zM0 6h27v2H0zM0 10h27v2H0zM0 14h27v2H0z"/></svg>',
  // Ikurriña: red field, green saltire, white cross.
  eus: '<svg viewBox="0 0 50 28"><path fill="#D52B1E" d="M0 0h50v28H0z"/><path stroke="#009B48" stroke-width="4.3" d="M0 0l50 28M50 0L0 28"/><path stroke="#fff" stroke-width="4.3" d="M25 0v28M0 14h50"/></svg>',
  // Sardinia: red cross and four heads with white bands (simplified).
  srd: '<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#D62718" d="M13 0h4v20h-4zM0 8h30v4H0z"/><g fill="#111"><circle cx="6.5" cy="4" r="2.3"/><circle cx="23.5" cy="4" r="2.3"/><circle cx="6.5" cy="16" r="2.3"/><circle cx="23.5" cy="16" r="2.3"/></g><g fill="#fff"><path d="M4.3 2.9h4.4v.8H4.3zM21.3 2.9h4.4v.8h-4.4zM4.3 14.9h4.4v.8H4.3zM21.3 14.9h4.4v.8h-4.4z"/></g></svg>',
  // Corsica: Moor's head with a white bandana (simplified).
  cor: '<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><circle cx="15" cy="10" r="5.5" fill="#111"/><path fill="#111" d="M11 13h8l1 5h-10z"/><path fill="#fff" d="M9.6 7.6h10.8v1.6H9.6z"/></svg>',
  // Cornwall: St Piran's flag.
  kw: '<svg viewBox="0 0 5 3"><path fill="#000" d="M0 0h5v3H0z"/><path fill="#fff" d="M2.1 0h.8v3h-.8zM0 1.1h5v.8H0z"/></svg>',
  // Isle of Man: three legs on red (simplified).
  gv: '<svg viewBox="0 0 30 20"><path fill="#CF142B" d="M0 0h30v20H0z"/><g stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M15 10l-5-1.5-1 3"/><path d="M15 10l3.8-3.4-2-2.4"/><path d="M15 10l1.2 5 3-.4"/></g><circle cx="15" cy="10" r="1.2" fill="#F5C400"/></svg>',
  // Wales: white over green with a red dragon (simplified).
  cy: '<svg viewBox="0 0 5 3"><path fill="#fff" d="M0 0h5v1.5H0z"/><path fill="#00B140" d="M0 1.5h5V3H0z"/><path fill="#D30731" d="M1.3 1.9c.3-.6.9-.9 1.5-.8l.4-.4.3.3-.2.3c.4.1.6.4.6.7l-.4-.2c-.2.4-.7.5-1.1.4l.1.4-.4-.1-.2-.4-.6.3z"/></svg>',
};

/** Quechua: the Wiphala, a 7 × 7 grid of rainbow squares with a white diagonal. */
function wiphala() {
  const colours = ['#E4002B', '#F28C00', '#FFD100', '#FFFFFF', '#009A44', '#0072CE', '#6C2C91'];
  let cells = '';
  for (let row = 0; row < 7; row++) {
    for (let column = 0; column < 7; column++) {
      const colour = colours[(((row + column - 3) % 7) + 7) % 7];
      cells += `<path fill="${colour}" d="M${column} ${row}h1v1h-1z"/>`;
    }
  }
  return `<svg viewBox="0 0 7 7">${cells}</svg>`;
}

/**
 * Flags for languages, keyed by language code. Regional and minority languages
 * get their own community or regional flag instead of the state's flag; languages
 * without any flag get a banner drawn for GrammarBay (Latin, Yiddish, Low German …).
 */
export const languageFlags: Record<string, string> = {
  // Bernese German: the bear of Bern on a yellow band across red.
  'gsw-be': '<svg viewBox="0 0 30 20"><path fill="#E2001A" d="M0 0h30v20H0z"/><path fill="#FFD100" d="M0 20L22 0h8L8 20z"/><g fill="#111"><ellipse cx="15.5" cy="11" rx="4.2" ry="2.4"/><circle cx="20" cy="8.6" r="1.7"/><path d="M12.4 12.6h1.4v3h-1.4zM16.6 12.6h1.4v3h-1.4z"/></g><path fill="#E2001A" d="M21.4 9.6l1.2.5-1.2.4z"/></svg>',
  // Valais German: the flag of the Valais.
  'gsw-vs': '<svg viewBox="0 0 30 20"><path fill="#E2001A" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 0h15v20H0z"/><g fill="#E2001A"><circle cx="5" cy="4" r="1"/><circle cx="10" cy="4" r="1"/><circle cx="7.5" cy="8" r="1"/><circle cx="5" cy="12" r="1"/><circle cx="10" cy="12" r="1"/><circle cx="7.5" cy="16" r="1"/></g><g fill="#fff"><circle cx="20" cy="4" r="1"/><circle cx="25" cy="4" r="1"/><circle cx="22.5" cy="8" r="1"/><circle cx="20" cy="12" r="1"/><circle cx="25" cy="12" r="1"/><circle cx="22.5" cy="16" r="1"/></g></svg>',
  // Grisons German: the flag of Graubünden.
  'gsw-gr': '<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#7A7A7A" d="M0 0h5v20H0z"/><path fill="#FFD100" d="M20 0h10v20H20z"/><path fill="#0050A0" d="M20 0h4v8h-4zM26 12h4v8h-4z"/><path fill="#fff" d="M24 0h2v20h-2zM20 8h10v4H20z"/><path fill="#111" d="M11.5 9.5c0-1.4 1.4-2 3.2-2h2.3l.9-1.6.8.3-.5 1.5c.6.3.9.8.9 1.3h-1c-.3.4-.8.6-1.3.6v4.4h-.9v-3.6h-2.6v3.6h-.9v-3.8c-.6-.1-.9-.4-.9-.7z"/><path fill="none" stroke="#111" stroke-width=".6" d="M17.6 6.2c.3-1.6 1.4-2.6 2.6-2.4"/></svg>',
  // Romansh: Graubünden – Grey League, League of God's House (ibex), Ten Jurisdictions.
  rm: '<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#7A7A7A" d="M0 0h5v20H0z"/><path fill="#FFD100" d="M20 0h10v20H20z"/><path fill="#0050A0" d="M20 0h4v8h-4zM26 12h4v8h-4z"/><path fill="#fff" d="M24 0h2v20h-2zM20 8h10v4H20z"/><path fill="#111" d="M11.5 9.5c0-1.4 1.4-2 3.2-2h2.3l.9-1.6.8.3-.5 1.5c.6.3.9.8.9 1.3h-1c-.3.4-.8.6-1.3.6v4.4h-.9v-3.6h-2.6v3.6h-.9v-3.8c-.6-.1-.9-.4-.9-.7z"/><path fill="none" stroke="#111" stroke-width=".6" d="M17.6 6.2c.3-1.6 1.4-2.6 2.6-2.4"/></svg>',
  // Low German: no official flag – Hanseatic red and white with the North Sea.
  nds: '<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#C8102E" d="M0 0h30v9H0z"/><path fill="none" stroke="#1F5FA8" stroke-width="1.6" d="M0 14c2.5-2 5-2 7.5 0s5 2 7.5 0 5-2 7.5 0 5 2 7.5 0"/></svg>',
  // Neapolitan: the colours of Naples, yellow and red.
  nap: '<svg viewBox="0 0 30 20"><path fill="#C8102E" d="M0 0h30v20H0z"/><path fill="#FFC72C" d="M0 0h15v20H0z"/></svg>',
  // Latin: a Roman banner with SPQR and a laurel.
  la: '<svg viewBox="0 0 30 20"><path fill="#7B1113" d="M0 0h30v20H0z"/><path fill="none" stroke="#E8C45A" stroke-width=".8" d="M1.5 1.5h27v17h-27z"/><text x="15" y="12.6" font-family="Georgia, serif" font-weight="700" font-size="6.4" text-anchor="middle" fill="#E8C45A">SPQR</text><path fill="none" stroke="#E8C45A" stroke-width=".7" d="M9 15.6c2.2 1.4 4 1.6 6 1.6s3.8-.2 6-1.6"/></svg>',
  // Ladin: blue, white and green.
  lld: '<svg viewBox="0 0 30 20"><path fill="#009A44" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 0h30v13.33H0z"/><path fill="#0057A8" d="M0 0h30v6.67H0z"/></svg>',
  // Friulian: the golden eagle on blue.
  fur: '<svg viewBox="0 0 30 20"><path fill="#1F4E9E" d="M0 0h30v20H0z"/><path fill="#F2C200" d="M15 4.2l1.3 2.4 5.6-2.4-2.6 4.6 3.4 1-4.4 1.4 1.2 3.8-3.6-2.2-.9 3.2-.9-3.2-3.6 2.2 1.2-3.8-4.4-1.4 3.4-1-2.6-4.6 5.6 2.4z"/></svg>',
  // Walser German: Valais, white and red with stars.
  wae: '<svg viewBox="0 0 30 20"><path fill="#E2001A" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 0h15v20H0z"/><g fill="#E2001A"><circle cx="5" cy="4" r="1"/><circle cx="10" cy="4" r="1"/><circle cx="7.5" cy="8" r="1"/><circle cx="5" cy="12" r="1"/><circle cx="10" cy="12" r="1"/><circle cx="7.5" cy="16" r="1"/></g><g fill="#fff"><circle cx="20" cy="4" r="1"/><circle cx="25" cy="4" r="1"/><circle cx="22.5" cy="8" r="1"/><circle cx="20" cy="12" r="1"/><circle cx="25" cy="12" r="1"/><circle cx="22.5" cy="16" r="1"/></g></svg>',
  // Franco-Provençal: the Aosta Valley, black and red.
  frp: '<svg viewBox="0 0 30 20"><path fill="#E2001A" d="M0 0h30v20H0z"/><path fill="#111" d="M0 0h15v20H0z"/></svg>',
  // Alsatian: the "Rot un Wiss".
  als: '<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#E2001A" d="M0 0h30v10H0z"/></svg>',
  // North Frisian: gold, red and blue.
  frr: '<svg viewBox="0 0 30 20"><path fill="#0057A8" d="M0 0h30v20H0z"/><path fill="#D6001C" d="M0 0h30v13.33H0z"/><path fill="#F5C400" d="M0 0h30v6.67H0z"/></svg>',
  // Sorbian: blue, red and white.
  hsb: '<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#D6001C" d="M0 0h30v13.33H0z"/><path fill="#0B4EA2" d="M0 0h30v6.67H0z"/></svg>',
  // Yiddish: no flag – a deep blue banner with the letter alef.
  yi: '<svg viewBox="0 0 30 20"><path fill="#1E3A6E" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 2h30v1H0zM0 17h30v1H0z"/><text x="15" y="14.2" font-family="Georgia, serif" font-weight="700" font-size="11" text-anchor="middle" fill="#fff">א</text></svg>',
  // Kashubian: gold over black.
  csb: '<svg viewBox="0 0 30 20"><path fill="#111" d="M0 0h30v20H0z"/><path fill="#FFD100" d="M0 0h30v10H0z"/></svg>',
  // Silesian: gold over blue.
  szl: '<svg viewBox="0 0 30 20"><path fill="#0057B8" d="M0 0h30v20H0z"/><path fill="#FFD100" d="M0 0h30v10H0z"/></svg>',
  // Breton: Gwenn-ha-Du, black and white stripes with ermine spots.
  br: '<svg viewBox="0 0 27 18"><path fill="#fff" d="M0 0h27v18H0z"/><path fill="#111" d="M0 0h27v2H0zM0 4h27v2H0zM0 8h27v2H0zM0 12h27v2H0zM0 16h27v2H0z"/><path fill="#fff" d="M0 0h11v10H0z"/><g fill="#111"><path d="M2.5 1.6l.6 1.6.6-1.6v2.2h-1.2zM6 1.6l.6 1.6.6-1.6v2.2H6zM9 1.6l.6 1.6.6-1.6v2.2H9zM4.2 5.6l.6 1.6.6-1.6v2.2H4.2zM7.6 5.6l.6 1.6.6-1.6v2.2H7.6z"/></g></svg>',
  // Scottish Gaelic: the Saltire.
  gd: '<svg viewBox="0 0 30 20"><path fill="#0065BD" d="M0 0h30v20H0z"/><path stroke="#fff" stroke-width="3.2" d="M0 0l30 20M30 0L0 20"/></svg>',
  // Occitan: the golden Occitan cross on red.
  oc: '<svg viewBox="0 0 30 20"><path fill="#D52B1E" d="M0 0h30v20H0z"/><g fill="#F5C400"><path d="M15 10l-2.2-5.2h4.4zM15 10l2.2 5.2h-4.4zM15 10l5.2-2.2v4.4zM15 10l-5.2 2.2V7.8z"/><circle cx="12.8" cy="4.3" r=".7"/><circle cx="15" cy="3.8" r=".7"/><circle cx="17.2" cy="4.3" r=".7"/><circle cx="12.8" cy="15.7" r=".7"/><circle cx="15" cy="16.2" r=".7"/><circle cx="17.2" cy="15.7" r=".7"/><circle cx="20.7" cy="7.8" r=".7"/><circle cx="21.2" cy="10" r=".7"/><circle cx="20.7" cy="12.2" r=".7"/><circle cx="9.3" cy="7.8" r=".7"/><circle cx="8.8" cy="10" r=".7"/><circle cx="9.3" cy="12.2" r=".7"/></g></svg>',
  // Asturian: the golden Victory Cross on blue.
  ast: '<svg viewBox="0 0 30 20"><path fill="#0066CC" d="M0 0h30v20H0z"/><path fill="#F5C400" d="M10.6 3.5h1.8v3.4h2.8v1.6h-2.8v8.5h-1.8V8.5H7.8V6.9h2.8z"/><path fill="#F5C400" d="M10.2 3.5h2.6l-1.3 1.2zM10.2 17h2.6l-1.3-1.2zM7.8 6.6v2.2l1.2-1.1zM15.2 6.6v2.2L14 7.7z"/></svg>',
  // Aragonese: the four red bars of Aragon with a shield.
  an: '<svg viewBox="0 0 27 18"><path fill="#FCDD09" d="M0 0h27v18H0z"/><path fill="#DA121A" d="M0 2h27v2H0zM0 6h27v2H0zM0 10h27v2H0zM0 14h27v2H0z"/><path fill="#fff" stroke="#8A6D00" stroke-width=".3" d="M5 4.5h5v5.2c0 2-1.2 3.2-2.5 3.8C6.2 12.9 5 11.7 5 9.7z"/><path fill="#DA121A" d="M7 5h1v8h-1zM5.4 7.6h4.2v1H5.4z"/></svg>',
  // Northern Sami: the Sami flag, sun and moon ring over red, green, yellow, blue.
  se: '<svg viewBox="0 0 30 20"><path fill="#0035AD" d="M0 0h30v20H0z"/><path fill="#DC241F" d="M0 0h11v20H0z"/><path fill="#007229" d="M11 0h1.6v20H11z"/><path fill="#FFCE00" d="M12.6 0h1.6v20h-1.6z"/><path fill="none" stroke="#0035AD" stroke-width="1.5" d="M12.6 4.2a5.8 5.8 0 0 0 0 11.6"/><path fill="none" stroke="#DC241F" stroke-width="1.5" d="M12.6 4.2a5.8 5.8 0 0 1 0 11.6"/></svg>',
  // Livonian: green, white and blue.
  liv: '<svg viewBox="0 0 30 20"><path fill="#2B6CB0" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 0h30v13.33H0z"/><path fill="#2E8540" d="M0 0h30v6.67H0z"/></svg>',
  // Māori: Tino Rangatiratanga, black and red with the white koru.
  mi: '<svg viewBox="0 0 30 20"><path fill="#D6001C" d="M0 0h30v20H0z"/><path fill="#111" d="M0 0h30v9.2H0z"/><path fill="#fff" d="M0 9.2h30v1.6H0z"/><path fill="#fff" d="M0 8h5.5a4 4 0 0 1 0 4H0z"/><circle cx="5" cy="10" r="1.1" fill="#D6001C"/></svg>',
  // Hawaiian: eight stripes for the islands with the Union canton.
  haw: '<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#C8102E" d="M0 2.5h30V5H0zM0 12.5h30V15H0z"/><path fill="#012169" d="M0 5h30v2.5H0zM0 15h30v2.5H0z"/><path fill="#C8102E" d="M0 7.5h30V10H0z"/><path fill="#012169" d="M0 10h30v2.5H0z"/><path fill="#012169" d="M0 0h14v10H0z"/><path stroke="#fff" stroke-width="2" d="M0 0l14 10M14 0L0 10"/><path stroke="#C8102E" stroke-width=".8" d="M0 0l14 10M14 0L0 10"/><path stroke="#fff" stroke-width="3" d="M7 0v10M0 5h14"/><path stroke="#C8102E" stroke-width="1.8" d="M7 0v10M0 5h14"/></svg>',
  // Quechua: the Wiphala.
  qu: wiphala(),
  // Guarani: red, white and blue with the star of Paraguay.
  gn: '<svg viewBox="0 0 30 20"><path fill="#0038A8" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 0h30v13.33H0z"/><path fill="#D52B1E" d="M0 0h30v6.67H0z"/><circle cx="15" cy="10" r="2.4" fill="none" stroke="#2E8540" stroke-width=".6"/><path fill="#F5C400" d="M15 8.6l.42 1.3h1.36l-1.1.8.42 1.3-1.1-.8-1.1.8.42-1.3-1.1-.8h1.36z"/></svg>',
  // Nahuatl: an Aztec sun on green, white and red.
  nah: '<svg viewBox="0 0 30 20"><path fill="#CE1126" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 0h20v20H0z"/><path fill="#006847" d="M0 0h10v20H0z"/><circle cx="15" cy="10" r="3.2" fill="#C68A1E"/><circle cx="15" cy="10" r="1.6" fill="#fff"/><g stroke="#C68A1E" stroke-width=".7"><path d="M15 5.2v1.2M15 13.6v1.2M10.2 10h1.2M18.6 10h1.2M11.6 6.6l.9.9M17.5 12.5l.9.9M18.4 6.6l-.9.9M12.5 12.5l-.9.9"/></g></svg>',
  // Ainu: the Ainu flag – a white arrow and red on sky blue.
  ain: '<svg viewBox="0 0 30 20"><path fill="#1F6FB5" d="M0 0h30v20H0z"/><path fill="#fff" d="M15 4l7 10h-3.6L15 9l-3.4 5H8z"/><path fill="#D6001C" d="M15 11.2l2 2.8h-4z"/></svg>',
  // Cherokee: a seven-pointed star on orange.
  chr: '<svg viewBox="0 0 30 20"><path fill="#E87722" d="M0 0h30v20H0z"/><circle cx="15" cy="10" r="7" fill="none" stroke="#111" stroke-width=".7"/><polygon fill="#FFD100" stroke="#111" stroke-width=".35" points="15.00,4.80 16.04,7.84 19.07,6.76 17.34,9.47 20.07,11.16 16.88,11.50 17.26,14.69 15.00,12.40 12.74,14.69 13.12,11.50 9.93,11.16 12.66,9.47 10.93,6.76 13.96,7.84"/></svg>',
  // Arabic: spoken in many countries – a green banner with a crescent.
  ar: '<svg viewBox="0 0 30 20"><path fill="#007A3D" d="M0 0h30v20H0z"/><circle cx="14" cy="10" r="4.6" fill="#fff"/><circle cx="15.6" cy="9.2" r="4" fill="#007A3D"/><path fill="#fff" d="M19.6 7.2l.5 1.4h1.5l-1.2.9.5 1.4-1.3-.9-1.2.9.5-1.4-1.2-.9h1.5z"/></svg>',
};

/** English language names (as on the server) → language code, for rows without a code. */
export const languageCodeByName: Record<string, string> = {
  German: 'de', English: 'en', Spanish: 'es', French: 'fr', Italian: 'it', Portuguese: 'pt', Russian: 'ru',
  Chinese: 'zh', Japanese: 'ja', Korean: 'ko', Arabic: 'ar', Dutch: 'nl', Turkish: 'tr', Ukrainian: 'uk',
  Polish: 'pl', 'Zurich German': 'gsw', 'Swiss German': 'gsw', Croatian: 'sh', Indonesian: 'id', Norwegian: 'no', Catalan: 'ca',
  Basque: 'eu', Welsh: 'cy', 'Low German': 'nds', Neapolitan: 'nap', Sardinian: 'sc', Corsican: 'co',
  Cornish: 'kw', Manx: 'gv', Latin: 'la', Romansh: 'rm', Greek: 'el', Swedish: 'sv', Slovak: 'sk', Ladin: 'lld',
  Friulian: 'fur', 'Franco-Provençal': 'frp', Alsatian: 'als', Frisian: 'frr', Sorbian: 'hsb', Yiddish: 'yi',
  Kashubian: 'csb', Silesian: 'szl', Breton: 'br', 'Scottish Gaelic': 'gd', Occitan: 'oc', Asturian: 'ast',
  Aragonese: 'an', 'Northern Sami': 'se', Livonian: 'liv', 'Māori': 'mi', Hawaiian: 'haw', Quechua: 'qu',
  Guarani: 'gn', Nahuatl: 'nah', Ainu: 'ain', Cherokee: 'chr', Irish: 'ga', 'Walser German': 'wae',
};

/** Language codes whose flag is a region drawn above under another key. */
export const languageAliases: Record<string, string> = {
  ca: 'cat', eu: 'eus', sc: 'srd', co: 'cor', kw: 'kw', gv: 'gv', cy: 'cy',
  de: 'de', en: 'gb', es: 'es', fr: 'fr', it: 'it', pt: 'pt', ru: 'ru', zh: 'cn', ja: 'jp', ko: 'kr',
  nl: 'nl', tr: 'tr', uk: 'ua', pl: 'pl', sh: 'hr', hr: 'hr', id: 'id', no: 'no', el: 'gr', sv: 'se', sk: 'sk', cs: 'cz', da: 'dk', ro: 'ro', fi: 'fi', hu: 'hu', io: 'ido', isv: 'isv', crh: 'crh', jam: 'jm', hwc: 'hwc', nan: 'nan', yue: 'yue', rom: 'rom', crs: 'syc', pcm: 'ng', kri: 'sle', kea: 'cv', hmn: 'hmn', srn: 'sur', mfe: 'mu', ckb: 'kmr', ps: 'pus', ug: 'uig', ia: 'ina', cha: 'gum', pdt: 'pdt', tok: 'tok', ty: 'pf', ay: 'bo', pap: 'cw', bi: 'vut', sco: 'sct', si: 'lk', or: 'in', as: 'in', lo: 'lao', km: 'kh', my: 'mm', ml: 'in', hil: 'ph', ss: 'sz', gu: 'in', te: 'in', kn: 'in', mr: 'in', pa: 'in', ta: 'in', ku: 'kmr', scn: 'sic', vec: 'ven', tk: 'tm', ba: 'bak', nso: 'za', tt: 'tat', ts: 'za', lad: 'lad', su: 'id', rn: 'bi', ee: 'tgo', ny: 'mw', lg: 'ug', tet: 'tls', ilo: 'ph', bm: 'ml', to: 'tog', tw: 'gh', tpi: 'pg', fj: 'fj', ht: 'ht', sm: 'ws', ln: 'cd', om: 'et', tn: 'bw', wo: 'sen', ig: 'ng', st: 'ls', sn: 'zw', jv: 'id', ceb: 'ph', rw: 'rw', so: 'so', xh: 'za', mg: 'mg', fy: 'fry', fo: 'fo', ha: 'ng', lb: 'lu', zu: 'za', be: 'by', gl: 'glg', mt: 'mt', af: 'za', tg: 'tj', ne: 'np', yo: 'ng', mn: 'mn', am: 'et', ky: 'kg', kk: 'kz', uz: 'uz', eo: 'eo', ka: 'ge', hy: 'am', az: 'az', mk: 'mk', ms: 'my', bn: 'bd', lv: 'lv', sq: 'al', ur: 'pk', fa: 'ir', lt: 'lt', sl: 'si', th: 'th', tl: 'ph', is: 'is', he: 'il', hi: 'in', et: 'ee', vi: 'vn', bg: 'bg', sw: 'tz', ga: 'ie',
};
