const base="https://www.ilamabloom.com";
// Only URLs that answer 200 on their own. /explore, /food-atlas, /journal, /visit, /kids and /lens
// redirect to hash routes on the home page, /study needs sign-in, and /about serves the home page.
const publicRoutes=[
  ["", "weekly", 1],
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
