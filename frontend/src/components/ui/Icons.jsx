// Simple line icons. Pass size and className, e.g. <ArrowRight size={16} />
function Icon({ size = 20, strokeWidth = 1.8, className = "", children }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

export const ArrowRight = (props) => (
  <Icon {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
);
export const SearchIcon = (props) => (
  <Icon {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </Icon>
);
export const CloseIcon = (props) => (
  <Icon {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Icon>
);
export const MenuIcon = (props) => (
  <Icon {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icon>
);
export const DownloadIcon = (props) => (
  <Icon {...props}>
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </Icon>
);
export const CheckIcon = (props) => (
  <Icon {...props}>
    <path d="M5 12l5 5 9-10" />
  </Icon>
);
export const Thermometer = (props) => (
  <Icon {...props}>
    <path d="M10 13.5V4a2 2 0 1 1 4 0v9.5a4 4 0 1 1-4 0z" />
  </Icon>
);
export const FridgeIcon = (props) => (
  <Icon {...props}>
    <rect x="5" y="2.5" width="14" height="19" rx="2" />
    <path d="M5 10h14M8.5 5.5v2M8.5 13v3.5" />
  </Icon>
);
export const CartIcon = (props) => (
  <Icon {...props}>
    <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6.2" />
    <circle cx="9" cy="20" r="1.3" />
    <circle cx="17" cy="20" r="1.3" />
  </Icon>
);
export const StoreIcon = (props) => (
  <Icon {...props}>
    <path d="M4 10l1.5-5h13L20 10M5 10v10h14V10M4 10h16M10 20v-5h4v5" />
  </Icon>
);
export const BottleIcon = (props) => (
  <Icon {...props}>
    <path d="M10 2h4v3l1.5 3v13a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V8L10 5zM8.5 12h7" />
  </Icon>
);
export const CupIcon = (props) => (
  <Icon {...props}>
    <path d="M5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h1.5a2 2 0 0 1 0 4H17M9 3v2M13 3v2" />
  </Icon>
);

// The snowflake from the LORS logo, used as decoration
export function Snowflake({ className = "", strokeWidth = 3, style }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      className={className}
      style={style}
    >
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path key={angle} transform={`rotate(${angle} 50 50)`} d="M50 50V6M50 18l-8-8M50 18l8-8M50 32l-7-7M50 32l7-7" />
      ))}
    </svg>
  );
}