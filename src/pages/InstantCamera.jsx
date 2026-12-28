import React, { useId } from "react";
import "./instant-camera.css";

/*
  A plain vector instant camera on a yellow ground. On a loop, a print slides
  out of the slot and develops into the photo passed in as `photo`.
  No brand names or markings: it is a generic camera, drawn for this page.
*/

export default function InstantCamera({ photo, alt = "" }) {
  const id = useId().replace(/:/g, "");
  const clip = `ic-clip-${id}`;
  const glass = `ic-glass-${id}`;
  const shade = `ic-shade-${id}`;

  return (
    <figure className="ic" role="img" aria-label={alt || "an instant camera printing a photo"}>
      <svg viewBox="0 0 600 690" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          {/* everything below the slot, so the print seems to come out of it */}
          <clipPath id={clip}>
            <rect x="0" y="352" width="600" height="340" />
          </clipPath>
          <radialGradient id={glass} cx="40%" cy="35%" r="70%">
            <stop offset="0" stopColor="#6fa3b8" />
            <stop offset="0.45" stopColor="#1f3a46" />
            <stop offset="1" stopColor="#0b1418" />
          </radialGradient>
          <linearGradient id={shade} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#e9e9e6" />
          </linearGradient>
        </defs>

        {/* ground */}
        <rect width="600" height="690" fill="#f6c400" />
        <ellipse cx="318" cy="380" rx="230" ry="26" fill="#d9a900" opacity="0.55" />

        {/* back body */}
        <rect x="118" y="86" width="372" height="282" rx="26" fill="#1d1d1b" />

        {/* front, white top */}
        <rect x="96" y="58" width="384" height="230" rx="30" fill={`url(#${shade})`} />
        {/* front, lower lip */}
        <path d="M96 250 h384 v74 a26 26 0 0 1 -26 26 h-332 a26 26 0 0 1 -26 -26 z" fill="#f2f2ef" />
        <rect x="96" y="250" width="384" height="3" fill="#dcdcd8" />

        {/* flash */}
        <rect x="126" y="86" width="74" height="104" rx="8" fill="#e4e4e0" />
        <rect x="134" y="94" width="58" height="88" rx="4" fill="#f9f9f7" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1="140" x2="186" y1={104 + i * 13} y2={104 + i * 13} stroke="#d6d6d1" strokeWidth="2" />
        ))}

        {/* viewfinder */}
        <rect x="378" y="98" width="74" height="62" rx="10" fill="#2a2a28" />
        <rect x="388" y="108" width="54" height="42" rx="6" fill="#4b5a60" />
        <rect x="392" y="112" width="20" height="10" rx="3" fill="#8fa7b0" opacity="0.7" />

        {/* exposure slider */}
        <rect x="398" y="186" width="34" height="12" rx="6" fill="#e6e6e2" />
        <rect x="408" y="184" width="14" height="16" rx="4" fill="#f2a71b" />

        {/* lens */}
        <circle cx="290" cy="158" r="78" fill="#1a1a19" />
        <circle cx="290" cy="158" r="62" fill="#2e2e2c" />
        <circle cx="290" cy="158" r="62" fill="none" stroke="#3d3d3a" strokeWidth="6" strokeDasharray="2 6" />
        <circle cx="290" cy="158" r="40" fill={`url(#${glass})`} />
        <circle cx="274" cy="142" r="9" fill="#ffffff" opacity="0.55" />
        <circle cx="304" cy="170" r="4" fill="#ffffff" opacity="0.25" />

        {/* sensor dots and power light */}
        <circle cx="210" cy="114" r="6" fill="#2a2a28" />
        <circle cx="368" cy="222" r="8" fill="#2a2a28" />
        {[0, 1, 2].map((i) => <circle key={i} cx={262 + i * 10} cy="74" r="2" fill="#cfcfca" />)}

        {/* shutter button */}
        <circle cx="150" cy="226" r="22" fill="#d9442a" />
        <circle cx="146" cy="221" r="7" fill="#ef6a4f" opacity="0.8" />

        {/* print slot */}
        <rect x="150" y="340" width="300" height="14" rx="4" fill="#111110" />
        <rect x="262" y="300" width="74" height="24" rx="8" fill="#2a2a28" />

        {/* the print */}
        <g clipPath={`url(#${clip})`}>
          <g className="ic-print">
            <rect x="166" y="352" width="268" height="300" fill="#ffffff" />
            <rect x="166" y="352" width="268" height="300" fill="none" stroke="#ecece8" strokeWidth="2" />
            <rect x="182" y="368" width="236" height="236" fill="#2b2620" />
            <image
              className="ic-photo"
              href={photo}
              x="182"
              y="368"
              width="236"
              height="236"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>
        </g>
      </svg>
    </figure>
  );
}
