import "../auth.css";
import {authViewPaths} from "@neondatabase/auth-ui/server";
import {AuthClient} from "../AuthClient";
export const dynamicParams=false;
export function generateStaticParams(){return Object.values(authViewPaths).map(path=>({path}))}
export default async function AuthPage({params,searchParams}:{params:Promise<{path:string}>;searchParams:Promise<{lang?:string|string[]}>}){const{path}=await params;const query=await searchParams;const rawLang=Array.isArray(query.lang)?query.lang[0]:query.lang;const ar=rawLang==="ar";return <main className="authV3" lang={ar?"ar":"en"}><header className="authV3Header"><a href="/" className="authV3Logo"><img src="/ilama-bloom-logo.svg" alt="Ilama Bloom"/></a><a href="/" className="authV3Home">{ar?"الرئيسية":"Home"}</a></header><div className="authV3Stage"><aside className="authV3Story" dir={ar?"rtl":"ltr"} aria-hidden="true"><span>{ar?"مساحتك":"YOUR SPACE"}</span><h2>{ar?<>احتفظ بما يفيدك <em>قريبًا.</em></>:<>Keep the useful things <em>close.</em></>}</h2><p>{ar?"ملاحظات وأنماط وأسئلة — معك عندما تحتاجها.":"Notes, patterns and questions—together when you need them."}</p></aside><section className="authV3Form"><AuthClient path={path}/></section></div><footer className="authV3Footer"><span>{ar?"الطعام · الجسد · السياق":"Food · Body · Context"}</span><span>Ilama Bloom © 2026</span></footer></main>}

