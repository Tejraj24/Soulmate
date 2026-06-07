import { useEffect } from "react";

// Helper to load Google Fonts asynchronously
export function useGoogleFonts(url: string) {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = url;
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, [url]);
}
