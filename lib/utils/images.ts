/** Resolve relative product image paths from the .NET API */
export function resolvePictureUrl(pictureUrl: string): string {
  if (!pictureUrl) return "/placeholder-product.svg";
  if (pictureUrl.startsWith("http://") || pictureUrl.startsWith("https://")) {
    return pictureUrl;
  }
  const origin =
    process.env.NEXT_PUBLIC_API_ORIGIN ??
    (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5141/api").replace(/\/api\/?$/, "");
  return `${origin}${pictureUrl.startsWith("/") ? pictureUrl : `/${pictureUrl}`}`;
}
