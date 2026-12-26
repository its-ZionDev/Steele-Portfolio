/** The CSS variable that holds the Exo font. Must match `variable` in styles/fonts.ts. */
const FONT_VARIABLE = "--font-exo";

export const tokens = {
  // Only this group is overridden at runtime by the Sanity theme document.
  color: {
    bg: "#e8e3d6",
    surface: "#e8e3d6",
    "surface-alt": "#e8e3d6",
    text: "#1a1a1a",
    "text-muted": "#8f8576",
    "accent-1": "#c7a35a",
    "accent-2": "#2c5f5d",
    "accent-3": "#c96b4b",
    border: "#8f8576",
  },

  status: {
    available: "#6ed484",
    busy: "#f2c14e",
    booked: "#e5534b",
  },

  // Derived tones: how the site builds extra colors from the palette, so they follow every palette change.
  // These are mix percentages, tuned by eye against the design.
  derive: {
    inkSoft: 10, // % paper mixed into ink: the lighter ink of panels, clips and the status bar
    inkLine: 24, // % paper mixed into ink: borders and dividers on ink
    accentTint: 28, // % accent mixed into the page background: light tints such as the light teal
    accentHover: 14, // % ink mixed into an accent: hover state
  },

  font: {
    family: `var(${FONT_VARIABLE}), ui-sans-serif, system-ui, sans-serif`,
    weight: { regular: "400", medium: "500", semibold: "600", bold: "700", extrabold: "800" },
  },

  // Each entry is a complete text style: size, line height, and optionally weight and tracking.
  // xl and 2xl are placeholders until the section headings are built.
  text: {
    // General
    xs: { size: "0.75rem", lineHeight: "1.45", weight: "bold", tracking: "0.05em" },
    sm: { size: "0.875rem", lineHeight: "1.45", weight: "medium" },
    base: { size: "1rem", lineHeight: "1.45", weight: "medium" },
    lg: { size: "clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)", lineHeight: "1.4" },
    xl: { size: "clamp(1.75rem, 1.4rem + 1.4vw, 2.5rem)", lineHeight: "1.2" },
    "2xl": { size: "clamp(2.5rem, 1.8rem + 3vw, 4.5rem)", lineHeight: "1.05" },

    // Header
    "header-name": { size: "1.125rem", lineHeight: "normal", weight: "bold", tracking: "0.05em" },
    "header-tagline": {
      size: "0.875rem",
      lineHeight: "normal",
      weight: "medium",
      tracking: "0.05em",
    },
    badge: { size: "0.75rem", lineHeight: "1.45", weight: "medium", tracking: "0.05em" },

    // Hero timeline
    "timeline-name": {
      size: "min(calc(var(--layout-timeline-row-v1) * 0.82), 18vw)",
      lineHeight: "1",
      weight: "extrabold",
      tracking: "-0.03em",
    },
    "timeline-clip": {
      size: "clamp(0.875rem, 2.4vw, 1.5rem)",
      lineHeight: "1",
      weight: "extrabold",
      tracking: "-0.02em",
    },
    "timeline-greeting": { size: "0.875rem", lineHeight: "1.1", weight: "bold" },
    "timeline-label": { size: "0.75rem", lineHeight: "1.1", weight: "medium" },
    "timeline-pill": { size: "0.75rem", lineHeight: "1", weight: "bold", tracking: "0.02em" },
    "timeline-badge": { size: "clamp(0.6875rem, 1.8vw, 1rem)", lineHeight: "1", weight: "bold" },
    "timeline-tag": { size: "0.625rem", lineHeight: "1", weight: "medium", tracking: "0.16em" },
    "timeline-meta": { size: "0.75rem", lineHeight: "1.45", weight: "medium", tracking: "0.025em" }, // filenames, track IDs and the control bar

    // Monitor
    rec: { size: "0.75rem", lineHeight: "1.35", weight: "bold", tracking: "0.08em" },
    timecode: { size: "0.75rem", lineHeight: "1.35", weight: "semibold", tracking: "0.05em" },
    "readout-label": { size: "0.625rem", lineHeight: "1.2", weight: "medium", tracking: "0.12em" },
    "readout-value": { size: "0.875rem", lineHeight: "1.2", weight: "semibold" },
    "readout-file": { size: "0.75rem", lineHeight: "1.35", weight: "regular" },

    // Transcript
    "speaker-name": { size: "1rem", lineHeight: "1.2", weight: "bold" },
    "transcript-line": { size: "1.125rem", lineHeight: "1.4", weight: "medium" },
    "transcript-stamp": {
      size: "0.75rem",
      lineHeight: "1.2",
      weight: "medium",
      tracking: "0.05em",
    },
    "transcript-detail": { size: "1rem", lineHeight: "1.3", weight: "medium" },

    // About
    "about-label": {
      size: "clamp(1.375rem, 1.1rem + 0.8vw, 1.75rem)",
      lineHeight: "1.1",
      weight: "bold",
      tracking: "0.08em",
    },
    "about-fact-label": {
      size: "0.75rem",
      lineHeight: "1.3",
      weight: "medium",
      tracking: "0.025em",
    },
    "about-fact-value": { size: "1rem", lineHeight: "1.3", weight: "bold" },
    "about-counter": { size: "0.75rem", lineHeight: "1.3", weight: "medium", tracking: "0.1em" },
    "about-cv": {
      size: "clamp(1rem, 0.8rem + 1vw, 1.75rem)",
      lineHeight: "1",
      weight: "bold",
      tracking: "0.01em",
    },
    // History: education and experience
    "history-title": {
      size: "clamp(0.9375rem, 0.6rem + 1.6vw, 1.25rem)",
      lineHeight: "1.2",
      weight: "bold",
    },
    "history-text": { size: "1rem", lineHeight: "1.75", weight: "medium" },

    // FAQ chat
    "faq-name": { size: "0.9375rem", lineHeight: "1.2", weight: "bold" },
    "faq-status": { size: "0.75rem", lineHeight: "1.3", weight: "medium" },
    "faq-ask": { size: "1rem", lineHeight: "1.5", weight: "bold" },
    "faq-reply": { size: "1rem", lineHeight: "1.6", weight: "medium" },
    "faq-seen": { size: "0.75rem", lineHeight: "1.2", weight: "medium", tracking: "0.05em" },
    "faq-initial": { size: "1.25rem", lineHeight: "1", weight: "extrabold" },
    "faq-label": { size: "0.75rem", lineHeight: "1.2", weight: "medium", tracking: "0.18em" },
    "faq-row": { size: "1rem", lineHeight: "1.35", weight: "medium" },
  },

  spacing: {
    0: "0",
    1: "0.25rem",
    2: "0.5rem",
    3: "0.75rem",
    4: "1rem",
    5: "1.25rem",
    6: "1.5rem",
    8: "2rem",
    10: "2.5rem",
    12: "3rem",
    16: "4rem",
    20: "5rem",
    24: "6rem",
    32: "8rem",
  },

  radius: {
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2.5rem",
    full: "9999px",
    bar: "1.25rem",
  },

  borderWidth: { thin: "1px", base: "2px", thick: "3px" },

  // Hard (no blur) shadows. The ink ones are for buttons and cards, the coral one is for the About photo.
  shadow: {
    "hard-sm": "0.25rem 0.25rem 0 0 var(--color-ink)",
    "hard-md": "0.5rem 0.5rem 0 0 var(--color-ink)",
    "hard-teal": "0.5rem 0.5rem 0 0 var(--color-accent-2)", // the opened Works card and its cover
    "hard-gold": "0.5rem 0.5rem 0 0 var(--color-accent-1)", // Works cover
    "hard-coral": "1.25rem 1.25rem 0 0 var(--color-accent-3)",
  },

  // roomy = 500px (wide phones), tablet = 744px, desktop = 1280px. Mobile is below tablet.
  breakpoint: { roomy: "31.25rem", tablet: "46.5rem", desktop: "80rem" },

  layout: {
    // General
    containerMax: "75rem",
    sectionPaddingY: "clamp(4rem, 3rem + 5vw, 8rem)",
    gutter: "clamp(1rem, 0.5rem + 2.5vw, 2.5rem)",
    coverRatio: "4 / 3",
    workCoverRatio: "16 / 10", // project covers in Works, from the design
    workCard: "color-mix(in oklab, var(--color-bg), var(--color-text) 7%)", // the opened project card: a slightly darker cream
    workLine: "color-mix(in oklch, var(--color-border) 45%, transparent)", // row dividers, chip and search outlines
    lineClampWorkSummary: "18", // safety net for a 500 character summary on a phone
    lineClampWorkSide: "7", // summary lines beside the cover on a tablet, so they end above its bottom edge
    workPanelMinHeight: "52rem", // PROVISIONAL, room for the desktop preview panel beside a short list
    worksPageSize: "10", // how many projects show before Show more, and how many each press adds
    tapTarget: "2.75rem",
    iconSm: "1rem",
    iconMd: "1.5rem",
    iconLg: "2.5rem",
    lineClampCardTitle: "2",
    lineClampCardDescription: "3",

    // Header and menu
    headerHeight: "5.625rem",
    headerHeightMobile: "4.375rem",
    statusBarHeight: "3rem",
    logoSize: "3.125rem",
    taglineCoral: "40%", // how much of the coral the tagline keeps. The rest is ink, so it reads on the gold header
    badgeHeight: "2.1875rem",
    badgeDot: "0.9375rem",
    badgeDotShift: "-0.0625rem", // how far the status dot is nudged down to line up with the text
    socialButtonSize: "2.1875rem",
    socialButtonSizeSm: "clamp(1.75rem, 8.5vw, 2rem)",
    menuBarLong: "2.5rem",
    menuBarShort: "1.5625rem",
    menuBarShift: "0.3125rem",
    menuPanelPad: "1.5rem", // space above and below the nav links in the open menu (tablet and up)
    menuPanelLift: "7%", // how much lighter than the page ink the open menu panel is
    menuShadow: "0 0.75rem 1.5rem color-mix(in oklch, black 55%, transparent)", // the soft shadow under the open menu panel and the status bar
    menuShadowRoom: "2.5rem", // spare room under the panel so its shadow is not cut off
    heroTop: "calc(var(--layout-menu-panel-pad) * 2 + var(--layout-tap-target))", // the space the open menu fills under the header, where the hero starts (tablet and up)

    // Hero timeline: frame and rows
    timelineHeaderWidth: "clamp(1.5rem, 4.8vw, 3.125rem)",
    timelineGutter: "1rem",
    timelineRowGap: "0.5rem",
    timelineRowV3: "clamp(2.375rem, 5.75vw, 3.75rem)",
    timelineRowV2: "clamp(3.25rem, 7.2vw, 4.75rem)",
    timelineRowV1: "clamp(6.25rem, 18.1vw, 11.875rem)",
    timelineRowA1: "clamp(3rem, 7.2vw, 4.75rem)",
    timelineRowA2: "clamp(3rem, 7.2vw, 4.75rem)",
    timelineFade: "8%", // how much of each lane edge fades out
    timelineTrackDot: "0.5rem",

    // Hero timeline: ruler
    timelineSeconds: "10", // length of one lap of the playhead
    timelineTicksPerSecond: "5",
    timelineRulerHeight: "2.5rem",
    timelineRulerGap: "0.5rem", // extra space between the ruler and the first lane
    timelineTickLong: "1rem",
    timelineTickShort: "0.5rem",
    timelineTickWidth: "0.09375rem",
    timelineMarkerWidth: "0.625rem",
    timelineMarkerHeight: "0.875rem",
    timelineMarkerNotch: "0.25rem",
    timelineMarkerShare: "0.6", // how much of the gap between two ticks a flag fills (never wider than timelineMarkerWidth)
    timelinePinWidth: "0.5rem", // the phone ruler marker, a small triangle pointing down
    timelinePinHeight: "0.4375rem",
    timelinePinDip: "0.125rem", // how far the triangle's tip dips below the top of the short ticks, into the gap

    // Hero timeline: clip slots, as a share of the lane (from where it starts, span how wide it is)
    timelineEditorFromPhone: "0.12",
    timelineEditorSpanPhone: "0.78",
    timelineEditorFromTablet: "0.16",
    timelineEditorSpanTablet: "0.62",
    timelineEditorFromDesktop: "0.194", // from the tablet design
    timelineEditorSpanDesktop: "0.479",
    timelineSlotV3From: "0.206", // from the tablet design
    timelineSlotV3Span: "0.408",
    timelineSlotV1From: "0.146",
    timelineSlotV1Span: "0.757",
    timelineSlotA1From: "0.41",
    timelineSlotA1Span: "0.59",
    timelineSlotA2From: "0.218",
    timelineSlotA2Span: "0.649",

    // Hero timeline: clips in general
    timelineClipPadding: "0.5rem", // inner padding of the clips on a phone
    timelineClipPaddingTablet: "1rem", // inner padding of the clips from tablet width up
    timelineClipTitleGap: "0.75rem", // space between a clip title and what sits beside it
    timelineClipGap: "0.5rem", // the gap between a real clip and the filler clips beside it
    timelineClipRadius: "clamp(0.5rem, 1.6vw, 0.75rem)", // the corner radius of every clip: 8px on a phone, 12px from tablet width up
    timelineTextShift: "-0.04em", // pulls big clip text left to cancel the font's side spacing
    timelineGhostText: "70%", // how much of the muted text color the filler clip filenames keep

    // Hero timeline: name clip (V1)
    timelineNameGap: "1rem", // space between the greeting and the name
    timelineGreetingText: "80%", // how much of the paper color the greeting keeps
    timelineHopHeight: "0.12", // how high a letter hops, as a share of its own height
    timelineEchoStroke: "0.09375rem", // the line width of the outlined echo behind a hopping letter
    timelineEchoUnit: "1em", // the unit the echo's drift is measured in: the font size of the letter it trails

    // Hero timeline: Writer clip (V3)
    timelineBadge: "clamp(1.5rem, 3.6vw, 2.25rem)",
    timelineBadgeRadius: "calc(var(--layout-timeline-badge) * 0.22)", // the Aa badge's corner radius, in proportion to its size
    timelineSquiggleHeight: "clamp(0.25rem, 0.8vw, 0.375rem)", // the spell-check squiggle under the title
    timelineSquiggleGap: "0.1875rem", // space between the title and the squiggle

    // Hero timeline: Editor clip (V2)
    timelineEditorPanelPad: "0.75rem", // padding on both sides of the dark panel
    timelineSprocketSize: "clamp(0.25rem, 0.8vw, 0.5rem)", // one square on the film edge
    timelineSprocketPitch: "clamp(0.5rem, 1.6vw, 1rem)", // space one square takes, the square plus its gap
    timelineSprocketStrip: "clamp(0.4375rem, 1.1vw, 0.75rem)", // height of the strip that holds the squares
    timelinePlaySize: "clamp(1.125rem, 4vw, 2.25rem)", // the play button
    timelinePlayOnScale: "1.1", // how much the play button grows while the playhead is over the clip
    timelineFrameGap: "0.25rem", // space between the panel and the frames
    timelineFrameMin: "2.5rem", // the narrowest a frame gets before the clip cuts it
    timelineCutGap: "0.125rem", // the dark gap of a cut in a frame
    timelineCutSlide: "0.5rem", // how far the new half of a cut frame slides in from

    // Hero timeline: Composer clip (A1)
    timelineKeyWidth: "clamp(0.875rem, 2.6vw, 1.375rem)", // one white key
    timelineKeyGap: "0.125rem", // space between white keys
    timelineBlackKeyWidth: "calc(var(--layout-timeline-key-width) * 0.62)",
    timelineBlackKeyRatio: "0.6", // black key height as a share of the white key height
    timelineKeyPressDrop: "0.08", // how much a pressed key shortens, as a share of its height
    timelineKeysLift: "0.125rem", // how far the keys sit above the bottom of the clip on a phone
    timelineKeyLead: "0.5rem", // how far ahead of the playhead a key starts to press (must stay in rem)
    timelineKeyTrail: "3rem", // how long a key takes to release behind the playhead (must stay in rem)

    // Hero timeline: Voice Actor clip (A2)
    timelineBarWidth: "0.1875rem", // width of one waveform bar
    timelineBarPitch: "0.3125rem", // space one bar takes, the bar plus its gap
    timelineBarRest: "0.6", // how bright a bar is at rest, from 0 to 1. Near the playhead it rises to 1
    timelineReactReach: "5rem", // how far from the playhead the bars start reacting (must stay in rem)

    // Hero timeline: playhead and controls
    timelinePlayheadWidth: "0.125rem",
    timelinePillWidth: "3.5rem", // the time pill above the ruler
    timelinePillHeight: "1.5rem",
    timelinePillEdgeGap: "0.25rem", // the least space between the time pill and the screen edge, at 00:00 and at the end of the lap
    timelinePillOverhang:
      "max(0rem, calc(var(--layout-timeline-pill-width) / 2 + var(--layout-timeline-pill-edge-gap) - var(--layout-gutter)))", // extra space on each side of the lanes on a phone, so the whole pill stays on screen
    timelineButtonHit: "2.5rem", // the tap area of each control button
    timelineButtonPlay: "1.75rem", // the gold circle of the play button
    timelineButtonIcon: "0.875rem", // the icon inside the buttons

    // Hero panel (monitor, transcript and recent works)
    heroPanelGap: "clamp(2rem, 1.2rem + 3vw, 3.75rem)", // space between the timeline and the panel
    panelLine: "1px", // the thin divider lines and the outer border
    panelTabLine: "2px", // the gold underline under each panel title
    panelHeadHeight: "2.625rem", // height of the title row of each cell
    panelPad: "1rem", // padding inside each cell
    panelColsTablet: "clamp(15rem, 33%, 16.875rem) minmax(0, 1fr)", // tablet: monitor (a third of the panel, between 240 and 270px), then transcript (recent works goes below, full width)
    panelColsDesktop: "20rem minmax(0, 1fr) 20.625rem", // desktop: monitor, transcript, recent works
    dashLength: "0.25rem", // length of one dash in the dashed row dividers
    dashGap: "0.5rem", // space between two dashes
    detailTint: "55%", // how much of the palette's teal the detail values keep. The rest is cream, so they stay readable on the dark panel

    // Monitor
    heroCardRatio: "15 / 16", // the frame at its smallest
    heroCardMaxHeight: "calc(100cqw * 3 / 2)", // the tallest the frame grows on tablet, as a share of its own width (3/2 = a 2:3 shape)
    monitorFrame: "clamp(14rem, 40%, 20rem)", // the frame's width when it sits beside its readouts (wide phones, foldables, small tablets): 40% of the cell, between 224 and 320px
    readoutCols: "repeat(4, minmax(min-content, 1fr))", // the camera readout strip: four equal cells that never get narrower than their label
    recInset: "2rem", // distance of the REC label, battery and timecode from the frame edge
    recDot: "0.625rem",
    bracketLength: "1.875rem",
    bracketThickness: "0.25rem",
    bracketInset: "0.875rem",
    batteryWidth: "1.5rem",
    batteryHeight: "0.75rem",
    timecodeFps: "30", // frames per second of the timecode readouts
    crtLineGap: "2px", // clear space between scanlines
    crtLineThickness: "2px", // thickness of each dark line
    crtLineStrength: "60%", // how dark the lines are (higher = stronger)

    // Transcript
    avatarSize: "2.25rem", // the round initials badge next to the speaker name
    transcriptStamp: "clamp(3.25rem, 2.5rem + 1.5vw, 4.125rem)", // width of the timestamp column
    cursorWidth: "0.125rem", // the blinking cursor after the last line
    cursorHeight: "1em",

    // Recent works
    workCardRatio: "1 / 1",
    worksMinHeight: "100cqw", // the shortest the grid gets on desktop: two square cards, as wide as the cell
    worksMaxHeight: "calc(100cqw * 1.6)", // the tallest it gets on desktop (cards up to about 1:1.6), so a very tall cell does not stretch the cards into thin strips

    // Ticket card
    ticketScallop: "clamp(1.75rem, 5vw, 2.75rem)", // diameter of one scallop on the gold band's top and bottom edge
    ticketBandPad: "clamp(5rem, 10vw, 8rem)", // gold space between the scallops and the card
    ticketOuterPad: "calc(var(--layout-ticket-scallop) / 2)", // the space the half scallops poke into above and below the band
    ticketNotch: "clamp(0.875rem, 3vw, 1.75rem)",
    ticketRail: "clamp(6rem, 29%, 12.5rem)", // number column width on tablet and up (29% as in the design, capped on desktop)
    ticketRailPhone: "calc(var(--layout-ticket-box) + 2rem)", // the number row's height on a phone
    ticketBox: "clamp(2.5rem, 12vw, 3.75rem)", // 60px from 500px up, smaller on narrow phones so four boxes fit at 320
    ticketBoxGap: "0.75rem", // space between number boxes
    ticketLineInset: "1.25rem", // how far the dotted line stops short of the card edge
    ticketDot: "0.125rem", // one dot of the dotted line
    ticketDotGap: "0.25rem", // space between dots
    ticketSeconds: "6", // how long each ticket shows before the next one
    ticketMediaRatioPhone: "3 / 2", // shape of the picture on a phone
    ticketMediaRatio: "7 / 3", // shape of the picture from tablet width up
    ticketArch: "clamp(1.75rem, 10vw, 2.5rem)", // radius of the picture's two top corners
    ticketEdge: "1.25rem", // width of one scallop on the picture's bottom edge
    ticketBackTilt: "3.5deg", // how far the two blank tickets behind the card lean
    ticketBackShift: "clamp(0.5rem, 3.5vw, 2.5rem)", // how far each blank ticket sticks out from behind the card (teal up and right, coral down and left)
    ticketPatternDot: "0.09375rem", // radius of one dot in the gold background pattern
    ticketPatternPitch: "1.25rem", // distance between dots
    ticketPatternStrength: "16%", // how dark the dots are
    ticketPatternFade: "calc(var(--layout-ticket-scallop) * 2)", // the dots fade out over this distance towards the scalloped top and bottom edges

    // About: clapperboard
    aboutStripeHeight: "1.25rem", // the coral band along the top of the card
    aboutStripeWidth: "2.25rem", // one coral stripe
    aboutStripeGap: "1.5rem", // the ink between two stripes
    aboutStripeAngle: "110deg", // which way the stripes lean. 70deg leans them the other way
    aboutBoardPad: "clamp(1rem, 0.6rem + 2vw, 1.5rem)", // padding inside the card

    // About: photo, filmstrip and button
    aboutPhotoRatio: "5 / 6", // shape of the photo frame
    aboutPhotoRatioPhone: "4 / 5", // shape of the photo frame on a phone, where it is as wide as the facts card
    aboutPhotoMax: "30rem", // the widest the frame gets (on wide phones, where it is centered, and on desktop)
    aboutPhotoWidth: "46%", // from tablet width up: share of the row
    aboutArchRadius: "min(50%, 9rem) 0.5rem 1.5rem 1.5rem", // top left, top right, bottom right, bottom left
    aboutRays: "3.5rem", // the three short lines at the frame's top left corner
    aboutRaysOffset: "0.75rem", // how far they sit out from the corner. Smaller = closer to the frame
    aboutFrameRatio: "4 / 3", // shape of a filmstrip frame (width / height), landscape on every screen
    aboutFrame: "clamp(9rem, 5rem + 14vw, 17rem)", // one filmstrip frame, with its outline. About 144px on a phone, 185px on a tablet and 260px on desktop
    aboutFilmEdge: "1.5rem", // the strip's soft fade at each end. The frames and holes start this far in, so nothing is faded at rest
    aboutCounter: "3.5rem", // width of the counter under the strip (tablet and up)
    aboutFilmSeconds: "6", // how long each frame shows before the next one
    aboutSprocketWidth: "0.9375rem", // one cream hole on the film edge
    aboutSprocketHeight: "0.5rem",
    aboutSprocketPitch: "1.5625rem", // space one hole takes, the hole plus its gap
    aboutCvHeight: "clamp(2.75rem, 2rem + 3vw, 4.5rem)", // the Download CV button's height: 44px on a phone, about 70px on desktop
    aboutCvWidth: "clamp(10rem, 3rem + 30vw, 30rem)", // its minimum width
    aboutCvRadius: "calc(var(--layout-about-cv-height) * 0.32)", // its corner radius, in proportion to its height
    aboutCvGap: "calc(var(--layout-about-cv-height) * 0.25)", // space between the button and the lines
    aboutCvLinesWidth: "calc(var(--layout-about-cv-height) * 1.14)", // each group of speed lines
    aboutCvLinesHeight: "calc(var(--layout-about-cv-height) * 0.53)",

    // History: education and experience
    historyRailWidth: "1rem", // the film strip down the left
    historyHole: "0.5rem", // one cream square on the rail. The rail's width minus this must be a whole number of pixels on each side, or the squares look off center
    historyHolePitch: "1rem", // space one square takes, the square plus its gap
    historyCardInset: "2.6875rem", // space left of the cards for the rail, the marker and its line
    historyMarker: "1.25rem", // the colored square on the rail
    historyMarkerTop: "2.0625rem", // how far down a card the marker and its line sit
    historyPanelInset: "1.5rem", // how far the opened panel starts inside the card's left edge
    historyChevron: "2.25rem", // the circle with the arrow
    historyBar: "0.5rem", // the thin bar in the opened panel
    historyBarFrom: "0.34", // where its colored part starts, as a share of the bar. Decorative
    historyBarSpan: "0.22", // how long the colored part is

    // FAQ chat
    faqPillWidth: "11.25rem", // the FAQ label pill: 180px wide in the design
    faqPillHeight: "3.75rem", // and 60px tall
    faqChatHeightPhone: "clamp(24rem, 58svh, 36rem)", // phones: a taller chat, because the questions are a strip and not a long list (PROVISIONAL)
    faqStripCard: "72%", // phones: width of one question card in the strip, so the next card peeks in (PROVISIONAL)
    faqStripGap: "0.75rem",
    faqFade: "3rem", // phones: the fade at the right edge of the strip that hints there is more
    faqScrollThumb: "color-mix(in oklch, var(--color-paper) 30%, transparent)",
    faqVoiceButton: "2.75rem", // the round play button in a voice note (the minimum tap target)
    faqVoiceWave: "1.5rem", // height of the wavy line
    faqVoiceMin: "12rem", // the narrowest a reply with a voice note gets, so the wavy line stays readable
    faqCardMin: "calc(var(--layout-faq-chat-height) + 10rem)", // the empty card shown while the chat code loads, so nothing jumps
    faqCardRadius: "2.5rem",
    faqCardPad: "clamp(1rem, 0.6rem + 2vw, 1.5rem)",
    faqCardBg: "color-mix(in oklch, var(--color-ink), var(--color-paper) 7%)",
    faqPillLine: "color-mix(in oklch, var(--color-ink), var(--color-paper) 55%)",
    faqChatHeight: "clamp(18rem, 12rem + 22vw, 30rem)", // grows with the screen, so the desktop chat is tall enough to sit beside the list
    faqAvatar: "2.5rem",
    faqReplyAvatar: "1.5rem",
    faqReset: "2.125rem", // the ring. Its tap area is the normal tap target
    faqBubbleMax: "85%",
    faqBubbleRadius: "1.25rem",
    faqBubbleTail: "0.25rem", // the small corner on the side the bubble comes from
    faqBubblePadX: "1rem",
    faqBubblePadY: "0.75rem",
    faqDot: "0.5rem", // one dot of the typing indicator
    faqDotGap: "0.5rem", // space between the three typing dots
    faqBubbleDark: "color-mix(in oklch, var(--color-ink), var(--color-paper) 14%)", // the typing bubble and the TODAY pill
    faqTeal:
      "color-mix(in oklch, var(--color-accent-2) var(--layout-detail-tint), var(--color-paper))", // checks and Seen, readable on the dark card
    faqCols: "minmax(0, 1.9fr) minmax(0, 1fr)", // desktop: chat, then the question list
    faqNotch: "2.25rem", // the ticket-style cutouts on the divider
    faqGridColor: "color-mix(in oklch, var(--color-paper) 10%, transparent)",
    faqGridDot: "0.0625rem",
    faqGridPitch: "1.5rem",
    faqDotHop: "0.25rem",
    faqRise: "0.5rem", // how far a new message slides up as it appears
    faqLoadMargin: "100% 0%", // the chat code loads when the section is one screen away
  },

  zIndex: { base: "0", raised: "10", header: "20", overlay: "40", modal: "50" },

  motion: {
    duration: {
      fast: "150ms",
      base: "300ms",
      slow: "600ms",
      pulse: "1800ms",
      "playhead-step": "350ms",
      "bar-react": "450ms", // how long a bar takes to move to a new height
      "bar-fade": "140ms", // how fast a bar brightens near the playhead
      "frame-cut": "220ms",
      "play-state": "180ms",
      "squiggle-fade": "200ms",
      "cursor-blink": "1100ms", // one full on and off of the transcript cursor
      slide: "550ms", // how long a history card takes to open or close
      "faq-seen": "500ms", // from the message appearing to the Seen marker
      "faq-typing": "1200ms", // how long the typing dots show before the reply
      "faq-dot": "1000ms", // one full hop of the three typing dots
      "faq-in": "250ms", // a new message sliding in
    },
    ease: {
      standard: "cubic-bezier(0.2, 0, 0, 1)",
      out: "cubic-bezier(0, 0, 0.2, 1)",
      smooth: "cubic-bezier(0.65, 0, 0.35, 1)", // slow start, even middle, slow stop. For things that slide open and shut
    },
  },
} as const;
