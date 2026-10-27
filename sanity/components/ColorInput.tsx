"use client";

import { Box, Flex, TextInput } from "@sanity/ui";
import type { ChangeEvent } from "react";
import styled from "styled-components";
import { set, unset, type StringInputProps } from "sanity";

const HEX = /^#[0-9a-fA-F]{6}$/;

// Studio-only styling. The visitor-facing site never imports this file.
const Swatch = styled.input`
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  flex-shrink: 0;
`;

/** A string field shown as a color swatch (click to open the picker) plus an editable hex box. */
export function ColorInput(props: StringInputProps) {
  const { value, onChange, elementProps, readOnly } = props;
  const valid = typeof value === "string" && HEX.test(value);

  const handleText = (event: ChangeEvent<HTMLInputElement>) => {
    const text = event.currentTarget.value.trim();
    if (!text) return onChange(unset());
    onChange(set((text.startsWith("#") ? text : `#${text}`).toLowerCase()));
  };

  const handlePicker = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(set(event.currentTarget.value.toLowerCase()));
  };

  return (
    <Flex gap={3} align="center">
      <Swatch
        type="color"
        aria-label="Pick a color"
        value={valid ? value : "#000000"}
        onChange={handlePicker}
        disabled={readOnly}
      />
      <Box flex={1}>
        <TextInput
          {...elementProps}
          value={value ?? ""}
          onChange={handleText}
          placeholder="#1f1b16"
          maxLength={7}
          spellCheck={false}
        />
      </Box>
    </Flex>
  );
}
