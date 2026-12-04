'use client';
import React from 'react';
import Link from 'next/link';
import useIT from "./useIT";
export default function ITHome(props = {}) {
 const { bentoCols, spBig, spSm, spMid, bars, marquee } = useIT(props, { responsive: true });
 return <>
<section style={{"position":"relative","overflow":"hidden"}}>
<div style={{"position":"absolute","inset":"0","backgroundImage":"linear-gradient(#E3E8F2 1px,transparent 1px),linear-gradient(90deg,#E3E8F2 1px,transparent 1px)","backgroundSize":"56px 56px","maskImage":"radial-gradient(ellipse at 80% 30%,#000 10%,transparent 65%)","WebkitMaskImage":"radial-gradient(ellipse at 80% 30%,#000 10%,transparent 65%)"}}></div>
<div style={{"position":"relative","maxWidth":"1320px","margin":"0 auto","padding":"clamp(56px,9vw,80px) clamp(18px,4vw,32px) clamp(56px,9vw,88px)","display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,500px),1fr))","gap":"56px","alignItems":"center"}}>
<div>
<div style={{"display":"inline-flex","gap":"10px","alignItems":"center","padding":"8px 14px 8px 8px","background":"#fff","border":"1px solid #E1E7F3","borderRadius":"999px","font":"500 13.5px 'Outfit'","color":"#2A3445","boxShadow":"0 4px 14px rgba(11,18,32,.05)"}}><span style={{"padding":"4px 9px","borderRadius":"999px","background":"#0B1220","color":"#fff","font":"600 11.5px 'IBM Plex Mono'"}}>{"NEW"}</span>{"AI-assisted scoping for agencies & enterprises"}</div>
<h1 style={{"font":"800 clamp(46px,5.8vw,86px)/1 'Outfit'","letterSpacing":"-.04em","margin":"26px 0 0","textWrap":"balance"}}>{"Technology that performs, protects and "}<span style={{"color":"#0D5BD7"}}>{"scales"}</span>{"."}</h1>
<p style={{"fontSize":"19px","lineHeight":"1.6","color":"#4A5565","maxWidth":"560px","margin":"24px 0 0","textWrap":"pretty"}}>{"Mind Frame IT Solutions builds secure web, mobile, cloud and enterprise systems for government agencies and growing businesses, backed by 16 years of delivery."}</p>
<div style={{"display":"flex","flexWrap":"wrap","gap":"12px","marginTop":"36px"}}>
<Link href={"/it-solutions/ai-scope"} style={{"padding":"17px 24px","background":"#0D5BD7","color":"#fff","borderRadius":"12px","fontWeight":"600","fontSize":"16.5px","display":"flex","gap":"10px","alignItems":"center","boxShadow":"0 14px 30px rgba(13,91,215,.35)"}} onMouseEnter={e => Object.assign(e.currentTarget.style, {"background":"#0A4BB5","color":"#fff"})} onMouseLeave={e => { const base = {"padding":"17px 24px","background":"#0D5BD7","color":"#fff","borderRadius":"12px","fontWeight":"600","fontSize":"16.5px","display":"flex","gap":"10px","alignItems":"center","boxShadow":"0 14px 30px rgba(13,91,215,.35)"}; Object.keys({"background":"#0A4BB5","color":"#fff"}).forEach(k => { e.currentTarget.style[k] = base[k] ?? ""; }); }}>{"Scope my project with AI "}<span>{"✦"}</span></Link>
<Link href={"/it-solutions/government"} style={{"padding":"17px 22px","background":"#fff","border":"1.5px solid #D5DDEC","color":"#0B1220","borderRadius":"12px","fontWeight":"600","fontSize":"16.5px","display":"flex","gap":"10px","alignItems":"center"}} onMouseEnter={e => Object.assign(e.currentTarget.style, {"borderColor":"#0D5BD7","color":"#0D5BD7"})} onMouseLeave={e => { const base = {"padding":"17px 22px","background":"#fff","border":"1.5px solid #D5DDEC","color":"#0B1220","borderRadius":"12px","fontWeight":"600","fontSize":"16.5px","display":"flex","gap":"10px","alignItems":"center"}; Object.keys({"borderColor":"#0D5BD7","color":"#0D5BD7"}).forEach(k => { e.currentTarget.style[k] = base[k] ?? ""; }); }}><span style={{"font":"500 11px 'IBM Plex Mono'","padding":"3px 6px","borderRadius":"4px","background":"#EEF3FF","color":"#0D5BD7"}}>{"PDF"}</span>{"Capability statement"}</Link>
</div>
</div>
<div style={{"display":"grid","gridTemplateColumns":bentoCols,"gridAutoRows":"118px","gap":"14px"}}>
<div style={{"gridColumn":spBig,"gridRow":"span 2","background":"#0B1220","borderRadius":"14px","padding":"22px","color":"#fff","display":"flex","flexDirection":"column","gap":"14px","boxShadow":"0 30px 60px rgba(11,18,32,.25)","overflow":"hidden","position":"relative"}}>
<div style={{"display":"flex","justifyContent":"space-between","font":"500 12px 'IBM Plex Mono'","color":"rgba(255,255,255,.6)"}}><span style={{"display":"flex","gap":"8px","alignItems":"center"}}><span style={{"width":"8px","height":"8px","borderRadius":"50%","background":"#00BFA6","boxShadow":"0 0 8px #00BFA6","animation":"itBlink 1.6s infinite"}}></span>{"LIVE · CITIZEN PORTAL"}</span><span>{"us-gov-west"}</span></div>
<div style={{"display":"flex","gap":"22px","flexWrap":"wrap"}}><div><div style={{"font":"700 34px/1 'Outfit'"}}>{"99.98"}<span style={{"fontSize":"18px","color":"rgba(255,255,255,.6)"}}>{"%"}</span></div><div style={{"font":"500 11px 'IBM Plex Mono'","color":"rgba(255,255,255,.5)","marginTop":"6px"}}>{"UPTIME"}</div></div><div><div style={{"font":"700 34px/1 'Outfit'","color":"#FFC400"}}>{"0.8"}<span style={{"fontSize":"18px"}}>{"s"}</span></div><div style={{"font":"500 11px 'IBM Plex Mono'","color":"rgba(255,255,255,.5)","marginTop":"6px"}}>{"AVG LOAD"}</div></div><div><div style={{"font":"700 34px/1 'Outfit'","color":"#00BFA6"}}>{"AA"}</div><div style={{"font":"500 11px 'IBM Plex Mono'","color":"rgba(255,255,255,.5)","marginTop":"6px"}}>{"WCAG 2.2"}</div></div></div>
<div style={{"flex":"1","display":"flex","alignItems":"flex-end","gap":"6px","marginBottom":"18px"}}>
{bars.map((b, index) => <React.Fragment key={index}>
<span style={{"flex":"1","height":`${b.h}%`,"borderRadius":"4px 4px 0 0","background":b.c,"transformOrigin":"bottom","animation":`itBar ${b.d}s ease-in-out infinite`}}></span>
</React.Fragment>)}
</div>
<span style={{"position":"absolute","right":"16px","bottom":"12px","font":"500 10.5px 'IBM Plex Mono'","color":"rgba(255,255,255,.35)"}}>{"Illustrative dashboard"}</span>
</div>
<div style={{"gridColumn":spSm,"gridRow":"span 1","background":"#fff","border":"1px solid #E1E7F3","borderTop":"4px solid #00BFA6","borderRadius":"14px","padding":"18px","display":"flex","flexDirection":"column","justifyContent":"space-between","color":"#0B1220"}}>
<span style={{"font":"500 11px 'IBM Plex Mono'","letterSpacing":".06em","color":"#5B6675"}}>{"SECURITY"}</span><span style={{"font":"700 22px/1.1 'Outfit'"}}>{"Zero-trust by default"}</span>
</div>
<div style={{"gridColumn":spSm,"gridRow":"span 1","background":"#fff","border":"1px solid #E1E7F3","borderTop":"4px solid #0D5BD7","borderRadius":"14px","padding":"18px","display":"flex","flexDirection":"column","justifyContent":"space-between","color":"#0B1220"}}>
<span style={{"font":"500 11px 'IBM Plex Mono'","letterSpacing":".06em","color":"#5B6675"}}>{"CLOUD"}</span><span style={{"font":"700 22px/1.1 'Outfit'"}}>{"AWS · Azure · GCP"}</span>
</div>
<div style={{"gridColumn":spMid,"gridRow":"span 1","background":"#0D5BD7","borderRadius":"14px","padding":"18px","display":"flex","flexDirection":"column","justifyContent":"space-between","color":"#fff"}}>
<span style={{"font":"500 11px 'IBM Plex Mono'","letterSpacing":".06em","color":"rgba(255,255,255,.75)"}}>{"DELIVERY"}</span><span style={{"font":"700 22px/1.1 'Outfit'"}}>{"810 projects since 2010"}</span>
</div>
<div style={{"gridColumn":spMid,"gridRow":"span 1","background":"#fff","border":"1px solid #E1E7F3","borderRadius":"14px","padding":"16px 18px","display":"flex","flexDirection":"column","justifyContent":"space-between","font":"500 12.5px/1.6 'IBM Plex Mono'","color":"#2A3445"}}>
<span><span style={{"color":"#0D5BD7"}}>{"$"}</span>{" mf deploy --env=prod --secure"}</span>
<span><span style={{"color":"#00BFA6"}}>{"✓"}</span>{" 214 tests · "}<span style={{"color":"#00BFA6"}}>{"✓"}</span>{" scan clean · "}<span style={{"color":"#0D5BD7"}}>{"live"}</span><span style={{"animation":"itBlink 1s steps(1) infinite"}}>{"_"}</span></span>
</div>
</div>
</div>
</section><section style={{"background":"#fff","borderTop":"1px solid #E5E9F2","borderBottom":"1px solid #E5E9F2","overflow":"hidden"}}>
<div style={{"display":"flex","width":"max-content","animation":"itMarq 40s linear infinite"}}>
{marquee.map((m, index) => <React.Fragment key={index}>
<span style={{"display":"flex","alignItems":"center","gap":"12px","padding":"22px 26px","font":"600 17px 'Outfit'","color":"#2A3445","whiteSpace":"nowrap"}}><span style={{"width":"10px","height":"10px","borderRadius":"3px","background":m.c}}></span>{m.t}</span>
</React.Fragment>)}
</div>
</section>
</>;
}
