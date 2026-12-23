<script lang="ts">
  /**
   * The overview video, right under the hero's buttons (docs/landing.md,
   * "Overview video"). It has sound, so it plays only when the visitor starts
   * it. The browser draws the play button: the poster has none, and its middle
   * is left clear for it. The words are also in the captions
   * (`static/marketing/pitch.en.vtt`) and in the text below the video.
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
  <video
    data-hero-picture
    controls
    playsinline
    preload="metadata"
    width="1920"
    height="1080"
    poster="/marketing/pitch-poster.webp"
    aria-label="What Briefed does for your job search, in about a minute"
    aria-describedby="pitch-video-note"
    class="block aspect-video h-auto w-full rounded-card border border-border bg-surface"
  >
    <source src="/marketing/pitch.mp4" type="video/mp4" />
    <track kind="captions" src="/marketing/pitch.en.vtt" srclang="en" label="English" />
  </video>
  <div class="mt-2 text-sm text-muted-foreground">
    <p id="pitch-video-note">About a minute, with sound and captions. The person, employers and jobs in it are made up.</p>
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
