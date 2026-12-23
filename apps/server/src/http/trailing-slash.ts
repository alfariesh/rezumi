import { isPortfolioWorkPath } from "../static/portfolio-page";
import { isProfilePath, isPublicResumePath } from "../static/web";

/**
 * A shared page's address with a slash at the end (`/nadia/`, `/nadia/cv/`, `/nadia/work/kopi/`), as people type it and
 * some apps write it, moves to the address itself; without this it was a plain "Not Found". Null for any other address.
 * The path is rebuilt from its segments, so `//evil.example/` can't become a redirect to another site.
 */
export function handleTrailingSlash(request: Request): Response | null {
	const url = new URL(request.url);
	if (url.pathname === "/" || !url.pathname.endsWith("/")) return null;
	const path = `/${url.pathname.split("/").filter(Boolean).join("/")}`;
	if (!isProfilePath(path) && !isPublicResumePath(path) && !isPortfolioWorkPath(path)) return null;
	return new Response(null, { status: 301, headers: { Location: `${path}${url.search}` } });
}
