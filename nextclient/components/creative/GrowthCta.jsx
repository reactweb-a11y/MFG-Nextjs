'use client';
import React from 'react';
import Link from 'next/link';
import { getCreativeValues } from "./useCreative";

export default function GrowthCta(props = {}) {
 const { goContact } = getCreativeValues(props);
 return (<>

<section style={{"padding":"0 clamp(18px,4vw,32px) clamp(56px,9vw,100px)"}}>
<div style={{"maxWidth":"1320px","margin":"0 auto","background":"#FF5A4D","color":"#fff","borderRadius":"18px","padding":"clamp(36px,6vw,72px) clamp(22px,5vw,56px)","display":"flex","flexWrap":"wrap","gap":"32px","alignItems":"center","justifyContent":"space-between","position":"relative","overflow":"hidden"}}>
<div style={{"position":"absolute","right":"-80px","top":"-80px","width":"360px","height":"360px","borderRadius":"50%","border":"1px solid rgba(255,255,255,.25)"}}></div>
<div style={{"position":"absolute","right":"30px","bottom":"-60px","width":"160px","height":"160px","borderRadius":"50%","background":"#FFC400"}}></div><div style={{"position":"absolute","right":"150px","bottom":"-90px","width":"120px","height":"120px","borderRadius":"50%","background":"#0D5BD7"}}></div><div style={{"position":"absolute","right":"250px","top":"-50px","width":"90px","height":"90px","borderRadius":"50%","background":"#00BFA6"}}></div>
<h2 style={{"position":"relative","font":"700 clamp(34px,3.8vw,56px)/1.04 'Outfit'","letterSpacing":"-.03em","margin":"0","maxWidth":"720px","textWrap":"balance"}}>{"Your brand has a next chapter. Let's write it."}</h2>
<Link href={goContact} style={{"position":"relative","padding":"18px 26px","background":"#fff","color":"#0A1626","borderRadius":"8px","fontWeight":"600","fontSize":"16px"}} onMouseEnter={e => Object.assign(e.currentTarget.style, {"background":"#0A1626","color":"#fff"})} onMouseLeave={e => { const base = {"position":"relative","padding":"18px 26px","background":"#fff","color":"#0A1626","borderRadius":"8px","fontWeight":"600","fontSize":"16px"}; Object.keys({"background":"#0A1626","color":"#fff"}).forEach(k => { e.currentTarget.style[k] = base[k] ?? ""; }); }}>{"Book a free growth audit →"}</Link>
</div>
</section>

</>);
}
