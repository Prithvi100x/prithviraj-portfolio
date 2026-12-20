// Bundle the static portfolio as one portable file after the Next.js build.
// The preview uses fragment navigation so it works from the filesystem.
import fs from "node:fs";
import crypto from "node:crypto";
import ts from "typescript";
import { createRequire } from "node:module";
const esbuild = createRequire(import.meta.url)("esbuild");
const output = process.argv[2] || "Prithviraj-Portfolio.html";
const env = fs.readFileSync("src/content/site.ts", "utf8");
const data = {};
new Function(
  "exports",
  ts.transpile(env, {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
  }),
)(data);
const hashes = Object.fromEntries(
  data.timeline.map(([, role, org]) => [
    org + role,
    crypto
      .createHash("sha256")
      .update(org + role)
      .digest("hex"),
  ]),
);
const read = (f) => fs.readFileSync(f, "utf8");
const uri = (file, type) =>
  "data:" + type + ";base64," + fs.readFileSync(file).toString("base64");
const html = read("out/index.html");
let css = Array.from(html.matchAll(/rel="stylesheet" href="([^"]+)/g), (m) =>
  read("out" + m[1]),
).join("\n");
css = css.replace(
  /url\((["']?)(\/[^"')]+)\1\)/g,
  (_, q, u) =>
    'url("' +
    uri(
      "out" + u,
      u.endsWith("woff2")
        ? "font/woff2"
        : u.endsWith("ttf")
          ? "font/ttf"
          : "image/svg+xml",
    ) +
    '")',
);
const classes = Object.fromEntries(
  Array.from(css.matchAll(/\.(hero_([a-zA-Z]+)__[\w-]+)/g), (m) => [
    m[2],
    m[1],
  ]),
);
const adapters = {
  "next/link": `export default function Link({href,onClick,...props}){return <a {...props} onClick={onClick} href={href==='/'?'#home':href.startsWith('/#')?href.slice(1):'#'+href}/>}`,
  "next/image": `export default function Image({preload,...props}){return <img loading={preload?"eager":"lazy"} decoding="async" {...props}/>}`,
  "next/dynamic": `import {lazy,Suspense} from 'react';export default function dynamic(fn){const C=lazy(fn);return function Delayed(props){return <Suspense fallback={null}><C {...props}/></Suspense>}}`,
  // Update the route and its subscribers in one React commit. Individual hash
  // listeners can run effects before the destination's sections are mounted.
  "next/navigation": `
    import {createContext, useContext, useSyncExternalStore} from 'react'
    const Route = createContext('/')
    function subscribe(cb) {
      window.addEventListener('hashchange', cb)
      return () => window.removeEventListener('hashchange', cb)
    }
    function pathname() {
      return location.hash.startsWith('#/') ? location.hash.slice(1) : '/'
    }
    export function Router({children}) {
      const path = useSyncExternalStore(subscribe, pathname)
      return <Route.Provider value={path}>{children}</Route.Provider>
    }
    export function usePathname() { return useContext(Route) }
    export function useRouter() {
      return {push(s) { location.hash = s.startsWith('/#') ? s.slice(1) : '#'+s }}
    }`,
  "node:crypto":
    "const hashes=" +
    JSON.stringify(hashes) +
    ";export const createHash=()=>({update:key=>({digest:()=>hashes[key]})})",
  "@/styles/hero.module.css": "export default " + JSON.stringify(classes),
};
const contents = `
import {createRoot} from 'react-dom/client'
import {useEffect} from 'react'
import {Router,usePathname} from 'next/navigation'
import {Shell} from '@/components/layout/Shell'
import {Provider} from '@/components/layout/Provider'
import {Backdrop} from '@/gl/Backdrop'
import {projects,site} from '@/content/site'
import Home from '@/app/page'
import Study from '@/components/sections/Study'
import Lost from '@/app/not-found'
function App(){
 const path=usePathname(),index=projects.findIndex(p=>path==='/work/'+p.slug+'/')
 useEffect(()=>{
 document.title=path==='/'?site.name+' · '+site.role:(index>=0?projects[index].name:"404")+' · '+site.name
 if(path!=='/'||location.hash==='#home')window.scrollTo(0,0)
 else if(location.hash) {
   const id = requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())
   return ()=>cancelAnimationFrame(id)
 }
 },[path])
 return <Provider><Backdrop/><Shell>{path==='/'?<Home/>:index>=0?<Study index={index}/>:<Lost/>}</Shell></Provider>
}
createRoot(document.querySelector('#root')).render(<Router><App/></Router>)
`;
const { default: config } = await import("../next.config.mjs");
await esbuild
  .build({
    stdin: { contents, loader: "tsx", resolveDir: process.cwd() },
    bundle: true,
    write: false,
    target: "es2022",
    jsx: "automatic",
    minify: true,
    define: {
      "process.env.NODE_ENV": '"production"',
      "process.env.NEXT_PUBLIC_SHA": JSON.stringify(config.env.NEXT_PUBLIC_SHA),
      "process.env.NEXT_PUBLIC_DATE": JSON.stringify(
        new Date().toISOString().slice(0, 10),
      ),
    },
    plugins: [
      {
        name: "local",
        setup(build) {
          build.onResolve({ filter: /.*/ }, (a) =>
            Object.hasOwn(adapters, a.path)
              ? { path: a.path, namespace: "offline" }
              : undefined,
          );
          build.onLoad({ filter: /.*/, namespace: "offline" }, (a) => ({
            contents: adapters[a.path],
            loader: "tsx",
            resolveDir: process.cwd(),
          }));
        },
      },
    ],
  })
  .then(({ outputFiles }) => {
    let code = outputFiles[0].text;
    for (const [url, mime] of Object.entries({
      "/prithviraj.webp": "image/webp",
      "/prithviraj.avif": "image/avif",
      "/prithviraj-hd.avif": "image/avif",
      "/work/pablo.png": "image/png",
      "/work/chemaxis.jpg": "image/jpeg",
      "/Prithviraj_B_Resume.pdf": "application/pdf",
    })) {
      if (!code.includes('"' + url + '"')) throw Error("missing " + url);
      code = code.replaceAll(
        '"' + url + '"',
        '"' + uri("out" + url, mime) + '"',
      );
    }
    code = code.replaceAll("</script", "<\\/script");
    new Function(code);
    const markup = html.match(/<html[^>]*>/)[0];
    const result =
      "<!DOCTYPE html>" +
      markup +
      '<head><meta charset="utf-8"><script>try{const t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="dark"||t==="light"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch{}</script><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>' +
      data.site.name +
      " · " +
      data.site.role +
      '</title><link rel="icon" href="' +
      uri("public/favicon.svg", "image/svg+xml") +
      '"><style>' +
      css +
      '</style></head><body><div id="root"></div><script>' +
      code +
      "</script></body></html>";
    fs.writeFileSync(output, result);
    console.log("Compiled local preview", Buffer.byteLength(result), "bytes");
  });
