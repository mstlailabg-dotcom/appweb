const qrSvg = `
  <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="400" rx="40" fill="white"/>
    <rect x="44" y="44" width="96" height="96" rx="12" fill="#07111f"/>
    <rect x="68" y="68" width="48" height="48" rx="8" fill="white"/>
    <rect x="260" y="44" width="96" height="96" rx="12" fill="#07111f"/>
    <rect x="284" y="68" width="48" height="48" rx="8" fill="white"/>
    <rect x="44" y="260" width="96" height="96" rx="12" fill="#07111f"/>
    <rect x="68" y="284" width="48" height="48" rx="8" fill="white"/>
    <rect x="188" y="44" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="220" y="44" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="188" y="76" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="220" y="108" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="188" y="156" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="220" y="188" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="252" y="156" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="284" y="188" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="316" y="156" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="156" y="220" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="188" y="252" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="220" y="220" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="252" y="252" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="284" y="284" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="316" y="252" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="156" y="316" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="220" y="316" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="284" y="348" width="24" height="24" rx="6" fill="#07111f"/>
    <rect x="348" y="316" width="24" height="24" rx="6" fill="#07111f"/>
  </svg>
`;

export async function GET() {
  return new Response(qrSvg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
