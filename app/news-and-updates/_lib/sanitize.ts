import sanitizeHtml from "sanitize-html";
import { blogImage } from "./blogs";

export function sanitizeBlogContent(content: string) {
  if (!/<[a-z][\s\S]*>/i.test(content)) {
    return sanitizeHtml(content.replace(/\n/g, "<br>"), { allowedTags: ["br"], allowedAttributes: {} });
  }
  return sanitizeHtml(content, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img"]),
    allowedAttributes: { a: ["href", "title"], img: ["src", "alt", "width", "height"], th: ["colspan", "rowspan"], td: ["colspan", "rowspan"] },
    allowedSchemes: ["https", "http", "mailto", "tel"],
    allowProtocolRelative: false,
    transformTags: { img: (tagName, attributes) => ({ tagName, attribs: { ...attributes, src: blogImage(attributes.src) } }) },
  });
}
