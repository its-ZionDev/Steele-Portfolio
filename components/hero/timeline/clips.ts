export type Track = "V3" | "V2" | "V1" | "A1" | "A2";

/**
 * The dark filler clips beside the real ones. Fixed decoration, with made-up filenames.
 * Every track has one filler on the left, which fills the space up to the real clip.
 * `after` is the filename on the filler on the right. It is null on A1, because the A1 slot
 * (see slot-a1 in globals.css) runs to the lane's right edge, so there is no room for one.
 */

export const GHOSTS: Record<Track, { after: string | null }> = {
  V3: { after: "title_02" },
  V2: { after: "clip_B07.mov" },
  V1: { after: "clip_A03.mov" },
  A1: { after: null },
  A2: { after: "vo_take_03.wav" },
};

/**
 * The filename on the filler clip that takes a role clip's place when its role tag is empty.
 * The name clip (V1) is never replaced, so it has none.
 */
export const FILLERS: Record<Exclude<Track, "V1">, string> = {
  V3: "title_01",
  V2: "clip_A12.mov",
  A1: "score_v2.wav",
  A2: "vo_take_01.wav",
};
