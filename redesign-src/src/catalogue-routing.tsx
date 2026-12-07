import type { ComponentProps } from "react";
import type { Locale } from "./lib/afra";

const nestedPage = /\/(categories|parts)\/([^/]+)(?:\/index\.html|\/)?$/;
const path = window.location.pathname;
const detail = path.match(nestedPage);

export const catalogueBase = detail ? path.slice(0, detail.index! + 1) : path.replace(/index\.html$/, "");
export const siteAssetsBase = new URL("../", new URL(catalogueBase, location.origin)).pathname.replace(/\/$/, "");
export const pageCategory = detail?.[1] === "categories" ? detail[2] : undefined;
export const pagePart = detail?.[1] === "parts" ? detail[2] : undefined;

type CatalogueLinkProps = Omit<ComponentProps<"a">, "href"> & {
  search: { lang: Locale };
} & (
    { to: "/"; params?: never } |
    { to: "/categories/$categoryId"; params: { categoryId: string } } |
    { to: "/parts/$partId"; params: { partId: string } }
  );

export function Link({ to, params, search, ...anchor }: CatalogueLinkProps) {
  const section = to === "/categories/$categoryId"
    ? `categories/${encodeURIComponent(params.categoryId)}/`
    : to === "/parts/$partId"
      ? `parts/${encodeURIComponent(params.partId)}/`
      : "";
  return <a {...anchor} href={`${catalogueBase}${section}?lang=${search.lang}`} />;
}
