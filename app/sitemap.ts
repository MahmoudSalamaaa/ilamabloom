const base="https://www.ilamabloom.com";
// Only URLs that answer 200 on their own. /study needs sign-in, /about serves the home page,
// and /journal and /quick-log are personal tools, so they stay out.
const publicRoutes=[
  ["", "weekly", 1],
  ["/explore/", "monthly", .8],
  ["/kids/", "monthly", .8],
  ["/food-atlas/", "monthly", .8],
  ["/life-stages/", "monthly", .7],
  ["/mental-health-nutrition/", "monthly", .7],
  ["/everyday/", "monthly", .6],
  ["/weekly-bloom/", "weekly", .6],
  ["/easy-mode/", "monthly", .5],
  ["/food-lens/", "monthly", .6],
  ["/visit-prep/", "monthly", .5],
  ["/privacy", "monthly", .4],
] as const;

export default function sitemap(){
  const lastModified=new Date();
  return publicRoutes.map(([path,changeFrequency,priority])=>({
    url:base+path,
    lastModified,
    changeFrequency,
    priority,
  }));
}
