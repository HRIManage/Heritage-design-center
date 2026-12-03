"use client";

import Script from "next/script";

// HoneyBook "send us a message" widget (same placement used on the homepage).
export default function HoneyBookMessage() {
  return (
    <div>
      <div className="hb-widget-wrap ct-form">
        <div className="hb-p-698386a789407f0007b175e0-7" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img height="1" width="1" style={{ display: "none" }} src="https://www.honeybook.com/p.png?pid=698386a789407f0007b175e0" alt="" />
      </div>
      <p className="ct-form-note">
        Form not loading? Email <a href="mailto:showroom@heritagedesignctr.com">showroom@heritagedesignctr.com</a> or call <a href="tel:+13605573441">(360) 557-3441</a>.
      </p>
      <Script id="honeybook-widget" strategy="afterInteractive">{`
        (function(h,b,s,n,i,p,e,t) {
          h._HB_ = h._HB_ || {};h._HB_.pid = i;
          t=b.createElement(s);t.type="text/javascript";t.async=!0;t.src=n;
          e=b.getElementsByTagName(s)[0];e.parentNode.insertBefore(t,e);
        })(window,document,"script","https://widget.honeybook.com/assets_users_production/websiteplacements/placement-controller.min.js","698386a789407f0007b175e0");
      `}</Script>
    </div>
  );
}
