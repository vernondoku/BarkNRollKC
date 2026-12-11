// Original line icons for the service cards. No brand characters, nothing copied.
import type { Service } from "@/data/site";

const common = { width: 30, height: 30, viewBox: "0 0 24 24", fill: "none", stroke: "#1e293b", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export function ServiceIcon({ kind }: { kind: Service["icon"] }) {
  switch (kind) {
    case "bath":
      return (<svg {...common}><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3Z" /><path d="M6 12V6a2 2 0 0 1 4 0" /><circle cx="15" cy="7" r="1" /><circle cx="18" cy="5" r="1" /><circle cx="17" cy="9.5" r=".8" /></svg>);
    case "deshed":
      return (<svg {...common}><path d="M4 8h12l2 2-2 2H4z" /><path d="M16 10h4" /><path d="M6 14v5M9 14v5M12 14v5" /></svg>);
    case "shave":
      return (<svg {...common}><rect x="7" y="3" width="10" height="9" rx="2" /><path d="M9 12v8a3 3 0 0 0 6 0v-8" /><path d="M9 6h6M9 8.5h6" /></svg>);
    case "nails":
      return (<svg {...common}><path d="M8 20c-2-3-3-6-2-9l4-6 4 6c1 3 0 6-2 9" /><path d="M10 11h4" /><path d="M12 20v-3" /></svg>);
    case "paws":
      return (<svg {...common}><ellipse cx="12" cy="15.5" rx="4.5" ry="3.5" /><circle cx="7" cy="9.5" r="1.8" /><circle cx="10.5" cy="6.5" r="1.8" /><circle cx="13.5" cy="6.5" r="1.8" /><circle cx="17" cy="9.5" r="1.8" /></svg>);
    case "ears":
      return (<svg {...common}><path d="M8 4h8c2 0 3 2 3 4v2c0 2-1 3-2 5s-2 5-5 5-4-2-4-4V9" /><path d="M12 8c1 0 2 1 2 2" /></svg>);
    case "teeth":
      return (<svg {...common}><path d="M6 6c0-2 2-3 4-2l2 1 2-1c2-1 4 0 4 2 0 4-1 8-2 12-1 2-2 2-3-1l-1-3-1 3c-1 3-2 3-3 1-1-4-2-8-2-12Z" /></svg>);
  }
}

export function Check() {
  return (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2f9fae" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="12" r="10" fill="#e6f7f9" /><path d="m8 12 3 3 5-6" /></svg>);
}
