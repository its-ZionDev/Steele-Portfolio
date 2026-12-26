import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S, context) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Home page")
        .child(
          S.list()
            .title("Home page")
            .items([
              S.listItem()
                .title("Hero")
                .id("hero")
                .child(S.document().schemaType("hero").documentId("hero")),
              S.listItem()
                .title("About")
                .id("about")
                .child(S.document().schemaType("about").documentId("about")),
              S.documentTypeListItem("education").title("Education"),
              S.documentTypeListItem("experience").title("Experience"),
              S.listItem()
                .title("FAQ")
                .id("faq")
                .child(S.document().schemaType("faq").documentId("faq")),
            ]),
        ),
      orderableDocumentListDeskItem({ type: "project", title: "Works", S, context }),
      orderableDocumentListDeskItem({
        type: "category",
        title: "Categories",
        S,
        context,
      }),
      S.divider(),
      S.listItem()
        .title("Settings")
        .child(
          S.list()
            .title("Settings")
            .items([
              S.listItem()
                .title("Site settings")
                .id("siteSettings")
                .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
              S.listItem()
                .title("Section copy")
                .id("sectionCopy")
                .child(S.document().schemaType("sectionCopy").documentId("sectionCopy")),
              S.listItem()
                .title("Theme")
                .id("theme")
                .child(S.document().schemaType("theme").documentId("theme")),
            ]),
        ),
    ]);
