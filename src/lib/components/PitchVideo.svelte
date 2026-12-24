<script lang="ts">
  /**
   * The overview video, right under the hero's buttons (docs/landing.md,
   * "Overview video"). It has sound, so it plays only when the visitor starts
   * it. Safari draws a play button over the poster, so the poster has none; Chrome
   * draws only the bar at the bottom, so the line above says it is a video. The words are also in the captions
   * (`static/marketing/pitch-3.en.vtt`) and in the text below the video.
   */
  const transcript = [
    'Finding a job takes more than one application. Every role is different. One CV doesn’t fit them all.',
    'So you tailor. You track. You prepare. And then you do it all again. Until you run out of time, and energy.',
    'Briefed briefs you on the job. What it asks for, and what to check before you apply.',
    'It writes a CV for each one, from your real record, and points out what your record doesn’t back up.',
    'You see where every application stands. And you get briefed for the interview, with practice from your own notes.',
    'Get briefed, for every job.'
  ];
</script>

<div>
  <p class="mb-2 text-sm font-medium">Watch the video: one minute, with sound</p>
  <video
    data-hero-picture
    controls
    playsinline
    preload="metadata"
    width="1920"
    height="1080"
    poster="/marketing/pitch-poster-2.webp"
    aria-label="What Briefed does for your job search, in one minute"
    aria-describedby="pitch-video-note"
    class="block aspect-video h-auto w-full rounded-card border border-border bg-surface"
  >
    <source src="/marketing/pitch-3.mp4" type="video/mp4" />
    <track kind="captions" src="/marketing/pitch-3.en.vtt" srclang="en" label="English" />
  </video>
  <div class="mt-2 text-sm text-muted-foreground">
    <p id="pitch-video-note">With captions. The person, employers and jobs in it are made up.</p>
    <details>
      <summary class="inline-flex min-h-11 cursor-pointer items-center underline underline-offset-2 hover:text-foreground">
        Read what the video says
      </summary>
      <div class="flex max-w-2xl flex-col gap-2 pb-2">
        {#each transcript as line (line)}
          <p>{line}</p>
        {/each}
      </div>
    </details>
  </div>
</div>
