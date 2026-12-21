<script lang="ts">
  import { OG_IMAGE_URL, PRODUCT_NAME, SITE_ORIGIN } from '$lib/site';

  /**
   * Title, description, canonical address and link previews for one page
   * (landing-page skill 6a). Every page renders this, so none can miss the
   * card; scripts/check-site.mjs checks the built tags.
   */
  let { title, description, path }: { title: string; description: string; path: string } = $props();

  const url = $derived(`${SITE_ORIGIN}${path}`);
  const imageAlt = `${PRODUCT_NAME}: tailored job applications, written from your real record.`;
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={PRODUCT_NAME} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content={OG_IMAGE_URL} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:alt" content={imageAlt} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={OG_IMAGE_URL} />
  <meta name="twitter:image:alt" content={imageAlt} />
</svelte:head>
