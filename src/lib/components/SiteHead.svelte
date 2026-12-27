<script lang="ts">
  import { SiteHead } from '@more-than-code/product-kit-site';
  import { OG_IMAGE_PATH, PRODUCT_NAME, SITE_ORIGIN } from '$lib/site';

  /** Product Kit's head tags with what every page here shares. Every page renders this. */
  let { title, description, path }: { title: string; description: string; path: string } = $props();

  const site = {
    origin: SITE_ORIGIN,
    name: PRODUCT_NAME,
    image: OG_IMAGE_PATH,
    imageAlt: `${PRODUCT_NAME}: get briefed for every job.`
  };
</script>

<SiteHead {site} {title} {description} {path} />
