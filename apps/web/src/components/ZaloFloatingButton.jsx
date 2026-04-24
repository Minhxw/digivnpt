
import React from 'react';

export default function ZaloFloatingButton() {
  return (
    <a
      href="https://zalo.me/0333089397"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-[hsl(var(--zalo-blue))] text-white border border-white/20 shadow-[0_4px_12px_rgba(0,132,255,0.3)] transition-all duration-300 ease-in-out hover:scale-110 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,132,255,0.4)]"
      aria-label="Chat on Zalo"
    >
      <svg 
        width="28" 
        height="28" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M21.384 11.552c0 4.88-4.16 8.832-9.344 8.832-1.152 0-2.272-.192-3.328-.576l-4.416 1.408 1.408-4.128c-1.728-1.504-2.752-3.424-2.752-5.536 0-4.896 4.192-8.832 9.376-8.832 5.216 0 9.056 3.936 9.056 8.832zm-11.84 2.944h4.992v-1.504h-3.008l3.008-2.528v-1.504h-4.992v1.504h3.008l-3.008 2.528v1.504z"/>
      </svg>
    </a>
  );
}
