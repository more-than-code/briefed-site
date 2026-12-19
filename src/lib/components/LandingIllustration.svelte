<script lang="ts">
  /**
   * The landing page's three line drawings, one per promotion group
   * (docs/marketing/briefing-prompts.md A2, revised). Decorative: the group's
   * heading and list carry the meaning, so the SVG is hidden from assistive tech
   * and holds no text. Lines take the muted foreground, one detail per drawing
   * takes the brand accent, so both follow the theme.
   */
  let { kind }: { kind: 'familiar' | 'shares' | 'guards' } = $props();
</script>

<svg
  viewBox="0 0 200 140"
  aria-hidden="true"
  focusable="false"
  class="h-[104px] w-auto text-muted-foreground md:h-[140px]"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  {#if kind === 'familiar'}
    <!-- The same job ad, three times over, and a reply that never came. -->
    <rect x="34" y="18" width="84" height="60" rx="6" opacity="0.45" />
    <rect x="26" y="30" width="84" height="60" rx="6" opacity="0.7" class="fill-background" />
    <rect x="18" y="42" width="84" height="60" rx="6" class="fill-background" />
    <path d="M30 58h40M30 70h56M30 82h32" />
    <g class="text-accent">
      <rect x="122" y="76" width="60" height="42" rx="5" class="fill-background" />
      <path d="M122 80l30 20 30-20" />
      <circle cx="176" cy="74" r="10" class="fill-background" />
      <path d="M169 81l14-14" />
    </g>
  {:else if kind === 'shares'}
    <!-- One applicant passes a briefing to the next; the ad carries their ticks. -->
    <circle cx="36" cy="44" r="10" />
    <path d="M20 102v-22a16 16 0 0 1 32 0v22" />
    <circle cx="164" cy="44" r="10" />
    <path d="M148 102v-22a16 16 0 0 1 32 0v22" />
    <path d="M52 78l22-6M148 78l-22-6" />
    <g class="text-accent">
      <rect x="74" y="56" width="52" height="34" rx="4" class="fill-background" />
      <path d="M84 68h32M84 78h22" />
    </g>
    <rect x="70" y="102" width="60" height="30" rx="4" />
    <g class="text-accent">
      <path d="M78 117l4 4 7-8M96 117l4 4 7-8M114 117l4 4 7-8" />
    </g>
  {:else}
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
  {/if}
</svg>
