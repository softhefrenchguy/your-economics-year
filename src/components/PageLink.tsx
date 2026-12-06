import type { ReactNode } from "react";
import { pagePath, type ViewId } from "../lib/links";

// A link to one of the site's own pages. It is a real link (it can be copied, opened in a new
// tab and read by a search engine), but an ordinary click changes page without reloading.
export function PageLink({
  to,
  onGo,
  className,
  current,
  children,
}: {
  to: ViewId;
  onGo: (view: ViewId) => void;
  className?: string;
  current?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={pagePath(to)}
      className={className}
      aria-current={current ? "page" : undefined}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        onGo(to);
      }}
    >
      {children}
    </a>
  );
}
