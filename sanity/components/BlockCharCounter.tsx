import { Stack, Text } from "@sanity/ui";
import type { ArrayOfObjectsInputProps } from "sanity";

import { paragraphLengths, plainLength } from "../lib/portableText";

/** Adds a live character count under a rich text field, like the counter on the plain text fields. */
export function blockCharCounter(max: number) {
  return function BlockCharCounter(props: ArrayOfObjectsInputProps) {
    const length = plainLength(props.value);
    return (
      <Stack space={2}>
        {props.renderDefault(props)}
        <Text size={1} muted align="right" weight={length > max ? "bold" : "regular"}>
          {length} / {max}
        </Text>
      </Stack>
    );
  };
}

/** Like blockCharCounter, but the limit applies to each paragraph, with one counter per paragraph. */
export function paragraphCharCounter(max: number) {
  return function ParagraphCharCounter(props: ArrayOfObjectsInputProps) {
    const lengths = paragraphLengths(props.value);
    return (
      <Stack space={2}>
        {props.renderDefault(props)}
        {lengths.map((length, index) => (
          <Text key={index} size={1} muted align="right" weight={length > max ? "bold" : "regular"}>
            Paragraph {index + 1}: {length} / {max}
          </Text>
        ))}
      </Stack>
    );
  };
}
