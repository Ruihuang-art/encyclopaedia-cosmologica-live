import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";
import { SITE } from "@/lib/site";
import { PressFX } from "@/components/hud/PressFX";

const APP_NAME = SITE.nameZh;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: APP_NAME },
      {
        name: "description",
        content: "高级文明三维星图导航。从一处坐标航行至另一处，查阅银河百科档案。",
      },
      { name: "theme-color", content: "#030409" },
      { property: "og:title", content: `${SITE.nameZh} · ${SITE.nameEn}` },
      { property: "og:url", content: SITE.origin },
    ],
    links: [
      { rel: "canonical", href: SITE.origin },
      { rel: "icon", type: "image/png", href: "/brand/mark.png" },
      { rel: "preload", href: "/fonts/CosmoStencil.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "preload", href: "/fonts/AlienRunic.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="zh-CN" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="bg-void text-ivory">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
  var glyphs="ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟꛈꛉꛊꛋᛪᚡᚤᛩΔΛΞΦΨΩЖЮѢ";
  var stages=[[0,"校准宇宙坐标系"],[18,"展开放射脉络"],[38,"铺设远航航线"],[62,"载入文明坐标"],[84,"全息投影就绪"]];
  if(!document.documentElement.dataset.bootAt)document.documentElement.dataset.bootAt=Date.now();
  if(window.__bootUI)return;
  window.__bootUI=1;
  function paint(text,elapsed,scramble,charMs,flicker){
    var resolved=elapsed<scramble?0:Math.min(text.length,Math.floor((elapsed-scramble)/charMs)+1);
    var out="";
    for(var i=0;i<text.length;i++){
      var ch=text.charAt(i);
      if(ch===" "||ch==="·"||ch==="《"||ch==="》"||ch==="/"||ch==="-"){out+=ch;continue;}
      out+=(elapsed>=scramble&&i<resolved)?ch:glyphs.charAt((flicker+i*11)%glyphs.length);
    }
    return out;
  }
  function showDecode(){
    var s=document.getElementById("boot-story");
    var d=document.getElementById("boot-decode");
    document.documentElement.dataset.skipIntro="1";
    document.documentElement.dataset.bootView="decode";
    if(s)s.hidden=true;
    if(d)d.hidden=false;
  }
  document.addEventListener("click",function(e){
    var t=e.target;
    if(!t||!t.closest)return;
    if(t.closest("[data-skip-intro]"))showDecode();
    var enter=t.closest("[data-enter-map]");
    if(!enter)return;
    document.documentElement.dataset.enterMap="1";
    enter.classList.add("is-on");
    if(window.__bootEnter)window.__bootEnter();
  },true);
})();`,
          }}
        />
        <PreviewHostBridge />
        <PressFX />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
