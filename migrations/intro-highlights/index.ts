import { at, defineMigration, setIfMissing } from "sanity/migrate";

const span = (key: string, text: string, marks: string[] = []) => ({
  _key: key,
  _type: "span",
  text,
  marks,
});

export default defineMigration({
  title: "Move the hero intro into rich text, with the old highlighted phrase in gold",
  documentTypes: ["hero"],

  migrate: {
    document(doc) {
      const intro = typeof doc.intro === "string" ? doc.intro : "";
      if (!intro || doc.introRich) return;

      const phrase = typeof doc.highlight === "string" ? doc.highlight.trim() : "";
      const start = phrase ? intro.toLowerCase().indexOf(phrase.toLowerCase()) : -1;

      const children =
        start === -1
          ? [span("span-0", intro)]
          : [
              span("span-0", intro.slice(0, start)),
              span("span-1", intro.slice(start, start + phrase.length), ["highlightGold"]),
              span("span-2", intro.slice(start + phrase.length)),
            ].filter((item) => item.text);

      return at(
        "introRich",
        setIfMissing([{ _key: "intro", _type: "block", style: "normal", markDefs: [], children }]),
      );
    },
  },
});
