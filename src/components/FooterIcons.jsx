// Footer icons, drawn as crisp SVGs in the solid style of the brand's icon set.
// They inherit their colour from `currentColor` (navy inside the white circles).

function Svg({ size, children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export function LocationIcon({ size = 14 }) {
  return (
    <Svg size={size}>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
    </Svg>
  );
}

export function MailIcon({ size = 14 }) {
  return (
    <Svg size={size}>
      <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 14H4V8.24l8 5 8-5V18Zm-8-7L4.4 6h15.2L12 11Z" />
    </Svg>
  );
}

export function PhoneIcon({ size = 14 }) {
  return (
    <Svg size={size}>
      <path d="M6.62 10.79a15.15 15.15 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
    </Svg>
  );
}

export function FacebookIcon({ size = 14 }) {
  return (
    <Svg size={size}>
      <path d="M14 8h3V4h-3a5 5 0 0 0-5 5v2H7v4h2v7h4v-7h3l1-4h-4V9a1 1 0 0 1 1-1Z" />
    </Svg>
  );
}

export function YoutubeIcon({ size = 14 }) {
  return (
    <Svg size={size}>
      <rect x="1.5" y="4.5" width="21" height="15" rx="4.5" />
      <path d="M10 8.75v6.5L15.5 12 10 8.75Z" fill="#fff" />
    </Svg>
  );
}

export function InstagramIcon({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}
