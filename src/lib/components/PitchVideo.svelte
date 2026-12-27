<script lang="ts">
  import { PitchVideo } from '@more-than-code/product-kit-site';
  import { VIDEO } from '$lib/video';

  /**
   * The overview video, right under the hero's buttons (docs/landing.md,
   * "Overview video"): Product Kit's player, which plays only when the visitor
   * asks. The words are also in the captions (`static/marketing/pitch-3.en.vtt`).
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

<p class="mb-2 text-sm font-medium">Watch the video: one minute, with sound</p>
<PitchVideo
  player="/marketing/player"
  cover={VIDEO.cover}
  title={VIDEO.title}
  length="1:00"
  words={transcript}
  note="With captions. The person, employers and jobs in it are made up."
/>
