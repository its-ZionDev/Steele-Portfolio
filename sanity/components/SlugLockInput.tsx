"use client";

import { Button, Stack, Text } from "@sanity/ui";
import { useState } from "react";
import {
  getPublishedId,
  useEditState,
  useFormValue,
  type SanityDocument,
  type SlugInputProps,
} from "sanity";

type WithSlug = SanityDocument & { slug?: { current?: string } };

/** The normal slug input, read-only once the document is published until it is unlocked on purpose. */
export function SlugLockInput(props: SlugInputProps) {
  const id = getPublishedId(useFormValue(["_id"]) as string);
  const type = useFormValue(["_type"]) as string;
  const published = useEditState(id, type).published as WithSlug | null;
  const [unlockedId, setUnlockedId] = useState<string | null>(null);
  const locked = Boolean(published?.slug?.current) && unlockedId !== id;

  return (
    <Stack space={2}>
      {props.renderDefault({ ...props, readOnly: props.readOnly || locked })}
      {locked ? (
        <Button mode="ghost" text="Change the address" onClick={() => setUnlockedId(id)} />
      ) : null}
      {!locked && published?.slug?.current ? (
        <Text size={1} muted>
          The old address is remembered when you publish.
        </Text>
      ) : null}
    </Stack>
  );
}
