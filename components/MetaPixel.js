'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'

// Meta (Facebook) Pixel. NEXT_PUBLIC_META_PIXEL_ID тохируулаагүй бол юу ч ачааллахгүй.
const PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID || '').replace(/\D/g, '')

/** Бүртгэл амжилттай болоход дуудна (Ads Manager-ийн CompleteRegistration) */
export function trackRegistration() {
  try { if (PIXEL_ID && typeof window !== 'undefined' && window.fbq) window.fbq('track', 'CompleteRegistration') } catch {}
}

export default function MetaPixel() {
  const pathname = usePathname()

  // Хуудас солигдох бүрт PageView (эхний ачааллыг доорх скрипт өөрөө бичнэ)
  useEffect(() => {
    if (!PIXEL_ID || !window.fbq || !window.__pcPixelReady) { if (typeof window !== 'undefined') window.__pcPixelReady = true; return }
    window.fbq('track', 'PageView')
  }, [pathname])

  if (!PIXEL_ID) return null
  return (
    <Script id="meta-pixel" strategy="afterInteractive">{`
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${PIXEL_ID}');fbq('track','PageView');`}</Script>
  )
}
