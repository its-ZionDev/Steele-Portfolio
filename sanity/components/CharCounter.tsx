"use client";

import { Card, Stack, Text } from "@sanity/ui";
import type { StringInputProps } from "sanity";

/** Wraps the normal text input and shows a live "length / max" counter under it. */
export function charCounter(max: number) {
  function CharCounterInput(props: StringInputProps) {
    const length = typeof props.value === "string" ? props.value.length : 0;
    const over = length > max;

    return (
      <Stack space={2}>
        {props.renderDefault(props)}
        <Card tone={over ? "critical" : "transparent"} padding={over ? 2 : 0} radius={2}>
          <Text size={1} muted={!over}>
            {length} / {max}
            {over ? " (too long, publishing is blocked)" : ""}
          </Text>
        </Card>
      </Stack>
    );
  }
  return CharCounterInput;
}
