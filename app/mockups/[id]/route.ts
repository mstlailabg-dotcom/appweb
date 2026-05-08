function mockupSvg(id: string) {
  const colors = [
    ["#68e1fd", "#0f172a", "#f6d365"],
    ["#8b5cf6", "#07111f", "#68e1fd"],
    ["#f97316", "#07111f", "#38bdf8"],
    ["#22c55e", "#07111f", "#a78bfa"],
    ["#ec4899", "#07111f", "#68e1fd"],
  ];

  const numeric = Number.parseInt(id, 10);
  const [primary, dark, accent] = colors[Number.isNaN(numeric) ? 0 : numeric % colors.length];

  return `
    <svg width="640" height="1280" viewBox="0 0 640 1280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="1280" rx="64" fill="${dark}"/>
      <rect x="32" y="32" width="576" height="1216" rx="48" fill="url(#bg)"/>
      <circle cx="160" cy="174" r="88" fill="${primary}" fill-opacity="0.25"/>
      <circle cx="480" cy="1080" r="118" fill="${accent}" fill-opacity="0.22"/>
      <rect x="84" y="128" width="280" height="28" rx="14" fill="white" fill-opacity="0.82"/>
      <rect x="84" y="178" width="190" height="18" rx="9" fill="white" fill-opacity="0.38"/>
      <rect x="412" y="136" width="144" height="144" rx="32" fill="white" fill-opacity="0.08"/>
      <rect x="84" y="254" width="472" height="248" rx="34" fill="white" fill-opacity="0.09"/>
      <rect x="112" y="290" width="210" height="18" rx="9" fill="white" fill-opacity="0.82"/>
      <rect x="112" y="326" width="288" height="14" rx="7" fill="white" fill-opacity="0.34"/>
      <rect x="112" y="358" width="240" height="14" rx="7" fill="white" fill-opacity="0.22"/>
      <rect x="112" y="408" width="416" height="58" rx="20" fill="${primary}" fill-opacity="0.78"/>
      <rect x="84" y="558" width="226" height="312" rx="34" fill="white" fill-opacity="0.08"/>
      <rect x="330" y="558" width="226" height="154" rx="34" fill="white" fill-opacity="0.08"/>
      <rect x="330" y="732" width="226" height="138" rx="34" fill="${accent}" fill-opacity="0.22"/>
      <rect x="84" y="916" width="472" height="240" rx="34" fill="white" fill-opacity="0.08"/>
      <rect x="112" y="952" width="168" height="16" rx="8" fill="white" fill-opacity="0.74"/>
      <rect x="112" y="990" width="384" height="14" rx="7" fill="white" fill-opacity="0.28"/>
      <rect x="112" y="1024" width="320" height="14" rx="7" fill="white" fill-opacity="0.2"/>
      <rect x="112" y="1074" width="180" height="44" rx="18" fill="${primary}" fill-opacity="0.82"/>
      <text x="112" y="1184" fill="white" fill-opacity="0.88" font-size="34" font-family="Arial, sans-serif">Mr Chats ${id}</text>
      <defs>
        <linearGradient id="bg" x1="32" y1="32" x2="608" y2="1248" gradientUnits="userSpaceOnUse">
          <stop stop-color="#101d34"/>
          <stop offset="0.55" stop-color="#0a1323"/>
          <stop offset="1" stop-color="#111d33"/>
        </linearGradient>
      </defs>
    </svg>
  `;
}

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return new Response(mockupSvg(id), {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}

