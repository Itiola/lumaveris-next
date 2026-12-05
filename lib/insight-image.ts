const sanityImageOrigin = "https://cdn.sanity.io/images/";

export function insightImageProps(src: string, sizes: string) {
  if (!src.startsWith(sanityImageOrigin)) return { src };

  function atWidth(width: number) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("fit", "max");
    url.searchParams.set("auto", "format");
    return url.href;
  }

  return {
    src: atWidth(960),
    srcSet: [480, 720, 960, 1440].map(width => `${atWidth(width)} ${width}w`).join(", "),
    sizes
  };
}
