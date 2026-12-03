export interface ClickContext {
  href: string;
  pageUrl: string;
  area: "header" | "footer" | "article_body" | "content";
  contentType?: string;
  download?: boolean;
}

export function cleanPagePath(path: string) {
  return path.replace(/^\/(?:eng|en|ko)(?=\/|$)/, "") || "/";
}

// Only public paths and fixed labels are sent. Never send form values or query strings.
export function classifyAnalyticsClick(input: ClickContext) {
  let page: URL;
  let target: URL;
  try {
    page = new URL(input.pageUrl);
    target = new URL(input.href, page);
  } catch { return null; }
  const source = cleanPagePath(page.pathname);
  if (/^\/(?:admin|auth)(?:\/|$)/.test(source)) return null;
  const destination = cleanPagePath(target.pathname);
  const sameSite = target.origin === page.origin;
  const params: Record<string, string> = {
    source_path: source.slice(0, 100),
    link_area: input.area,
    content_type: input.contentType || (source.startsWith("/products/") ? "product" : "page"),
  };
  if (source.startsWith("/products/")) params.product_path = source.slice(0, 100);
  let method = "";
  if (target.protocol === "https:" && target.hostname === "form.naver.com" && target.pathname === "/response/WxUcn3MgR1ouvktOE4JwYA") method = "naver_form";
  if (target.protocol === "mailto:") method = "email";
  if (target.protocol === "tel:") method = "phone";
  if (method) return { name: "inquiry_click", params: { ...params, inquiry_method: method } };
  if (!/^https?:$/.test(target.protocol)) return null;
  const extension = /\.([a-z0-9]+)$/i.exec(target.pathname)?.[1].toLowerCase();
  if (input.download || (extension && /^(pdf|docx?|xlsx?|pptx?|zip|rar|7z|csv|exe|msi)$/.test(extension))) {
    return { name: "resource_download_click", params: {
      ...params, resource_path: target.pathname.slice(0, 100), resource_host: target.hostname,
      file_extension: extension || "unknown",
    } };
  }
  if (sameSite && destination.startsWith("/products/") && destination !== source) {
    return { name: "product_link_click", params: { ...params, product_path: destination.slice(0, 100) } };
  }
  return null;
}
