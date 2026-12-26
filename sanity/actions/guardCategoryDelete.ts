import { useEffect, useState } from "react";
import { getPublishedId, useClient, type DocumentActionComponent } from "sanity";

/** Wraps Delete: a category cannot be deleted while a project, role tag or frame still uses it. */
export function guardCategoryDelete(remove: DocumentActionComponent): DocumentActionComponent {
  const useGuardedDelete: DocumentActionComponent = (props) => {
    const original = remove(props);
    const client = useClient({ apiVersion: "2026-10-26" });
    const id = getPublishedId(props.id);
    const [uses, setUses] = useState<number | null>(null);

    useEffect(() => {
      let live = true;
      void client
        .fetch<number>("count(*[references($id)])", { id }, { perspective: "raw" })
        .then((count) => {
          if (live) setUses(count);
        });
      return () => {
        live = false;
      };
    }, [client, id]);

    if (!original) return original;
    if (uses === 0) return original;
    return {
      ...original,
      disabled: true,
      title: uses
        ? `In use (${uses}). Move or remove what uses this category first.`
        : "Checking where this category is used…",
    };
  };
  useGuardedDelete.action = remove.action;
  return useGuardedDelete;
}
