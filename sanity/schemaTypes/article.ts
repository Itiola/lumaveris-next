import { defineField, defineType } from "sanity";

export const article = defineType({
  name: "article",
  title: "Article",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: rule => rule.required() }),
    defineField({ name: "slug", title: "URL slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: rule => rule.required() }),
    defineField({ name: "excerpt", title: "Summary", type: "text", rows: 3 }),
    defineField({ name: "coverImage", title: "Cover image", type: "image", options: { hotspot: true } }),
    defineField({ name: "author", title: "Author", type: "reference", to: [{ type: "author" }] }),
    defineField({ name: "topics", title: "Topics", type: "array", of: [{ type: "reference", to: [{ type: "topic" }] }] }),
    defineField({ name: "publishedAt", title: "Published date", type: "datetime" }),
    defineField({ name: "readingTime", title: "Reading time", type: "string", description: "For example: 5 min read" }),
    defineField({ name: "featured", title: "Feature on home page", type: "boolean", initialValue: false }),
    defineField({
      name: "body", title: "Article body", type: "array", of: [
        { type: "block" },
        {
          type: "image", name: "articleImage", title: "Captioned image", options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Alt text", type: "string", validation: rule => rule.required() }),
            defineField({ name: "caption", title: "Caption", type: "string" })
          ]
        },
        {
          type: "object", name: "articleFigure", title: "Chart or process diagram",
          fields: [
            defineField({ name: "title", type: "string", validation: rule => rule.required() }),
            defineField({
              name: "layout", type: "string", initialValue: "process", validation: rule => rule.required(),
              options: { list: [{ title: "Process diagram", value: "process" }, { title: "Bar chart", value: "bars" }] }
            }),
            defineField({ name: "caption", title: "Caption or source", type: "string", validation: rule => rule.required() }),
            defineField({
              name: "items", type: "array", validation: rule => rule.required().min(2).custom((items, context) => {
                const parent = context.parent as { layout?: string } | undefined;
                if (parent?.layout !== "bars") return true;
                return items?.every(item => typeof (item as { value?: number }).value === "number")
                  ? true
                  : "Enter a numeric value for every bar.";
              }), of: [{
                type: "object", fields: [
                  defineField({ name: "label", type: "string", validation: rule => rule.required() }),
                  defineField({ name: "detail", title: "Explanation or displayed value", type: "string", validation: rule => rule.required() }),
                  defineField({ name: "value", title: "Numeric bar value", type: "number", validation: rule => rule.min(0) })
                ]
              }]
            })
          ]
        }
      ]
    }),
    defineField({ name: "seoDescription", title: "SEO description", type: "text", rows: 3 })
  ],
  orderings: [{ title: "Published, newest first", name: "publishedAtDesc", by: [{ field: "publishedAt", direction: "desc" }] }]
});
