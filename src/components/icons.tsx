import { cn } from "@/lib/utils";
import { SVGProps } from "react";

export const MTinyIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2a10 10 0 0 0-10 10v4h20v-4A10 10 0 0 0 12 2z" />
    <circle cx="7" cy="19" r="2" />
    <circle cx="17" cy="19" r="2" />
    <path d="M12 8l-1.5 3h3L12 8z" />
    <path d="M9 12h6" />
  </svg>
);

export const CodeyRockyIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M20 12V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v6" />
      <path d="M4 12h16" />
      <path d="M6 16.5a2.5 2.5 0 0 1 5 0" />
      <path d="M13 16.5a2.5 2.5 0 0 1 5 0" />
      <circle cx="12" cy="12" r="8" />
      <path d="M9.5 10.5h.01" />
      <path d="M14.5 10.5h.01" />
      <path d="M10 14h4" />
    </svg>
  );

export const LegoSpikeIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="3" y="14" width="18" height="7" rx="1" />
    <path d="M7 14V8a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v6" />
    <circle cx="8" cy="4" r="1" />
    <circle cx="16" cy="4" r="1" />
    <circle cx="8" cy="17.5" r="0.5" fill="currentColor"/>
    <circle cx="12" cy="17.5" r="0.5" fill="currentColor"/>
    <circle cx="16" cy="17.5" r="0.5" fill="currentColor"/>
  </svg>
);
