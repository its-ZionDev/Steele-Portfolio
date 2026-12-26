import { useDocumentOperation, type DocumentActionComponent } from "sanity";

type WithSlugs = { slug?: { current?: string }; previousSlugs?: string[] };

/** Wraps Publish: when a published address changes, the old one is added to previousSlugs. */
export function keepOldSlug(publish: DocumentActionComponent): DocumentActionComponent {
  const useKeepOldSlug: DocumentActionComponent = (props) => {
    const original = publish(props);
    const { patch } = useDocumentOperation(props.id, props.type);
    if (!original) return original;

    return {
      ...original,
      onHandle: () => {
        const draft = props.draft as WithSlugs | null;
        const before = (props.published as WithSlugs | null)?.slug?.current;
        const after = draft?.slug?.current;
        if (before && after && before !== after) {
          const kept = new Set([...(draft?.previousSlugs ?? []), before]);
          kept.delete(after);
          patch.execute([{ set: { previousSlugs: [...kept] } }]);
        }
        original.onHandle?.();
      },
    };
  };
  useKeepOldSlug.action = publish.action;
  return useKeepOldSlug;
}
