import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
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
      <path d="M21.84 10.29c.17.6- .02 1.25-.49 1.72l-5.64 5.64c-.47.47-1.12.66-1.72.49l-5.54-1.58c-.6-.17-1.09-.66-1.26-1.26l-1.58-5.54c-.17-.6 .02-1.25.49-1.72l5.64-5.64c.47-.47 1.12-.66 1.72-.49l5.54 1.58c.6.17 1.09.66 1.26 1.26l1.58 5.54z" />
      <path d="M8 16c-2-2-2-5-2-5" />
      <path d="M12 12c-2-2-2-5-2-5" />
    </svg>
  );
}
