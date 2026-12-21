<script lang="ts">
  /**
   * The landing page's line drawing beside "What Briefed's AI can and cannot
   * do": a CV under a shield, with its contact line locked. Decorative: the
   * section's heading and list carry the meaning, so the SVG is hidden from
   * assistive tech and holds no text. Lines take the muted foreground, one
   * detail takes the brand accent, so both follow the theme.
   */
</script>

<svg
  viewBox="0 0 200 140"
  aria-hidden="true"
  focusable="false"
  class="h-[140px] w-auto text-muted-foreground"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
    <!-- A CV under a shield, with its contact line locked. -->
    <rect x="58" y="34" width="72" height="96" rx="5" />
    <path d="M70 52h32M70 96h48M70 106h48M70 116h36" />
    <path d="M86 74h32" />
    <g class="text-accent">
      <rect x="69" y="70" width="11" height="9" rx="1.5" class="fill-background" />
      <path d="M71.5 70v-3a3 3 0 0 1 6 0v3" />
      <path d="M150 14l28 10v22c0 20-12 32-28 38-16-6-28-18-28-38V24z" class="fill-background" />
      <path d="M138 46l8 8 16-16" />
    </g>
</svg>
