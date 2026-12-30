<script>
  import Head from '#lib/Head.svelte'

  /**
   * @typedef {Object} Props
   * @property {import('./$types').PageData} data
   */

  /** @type {Props} */
  let { data } = $props()
</script>

<Head title="Uses" />

<article class="container">
  <h1 class="m-0 text-center mb-6">Uses</h1>
  <div class="content markdown">
    {@html data.usesHtml}
  </div>
</article>

<style>
  .content :global(details) {
    display: inline;
    opacity: 0.8;
    font-size: 0.95rem;
  }

  .content :global(details > summary) {
    display: inline-block;
    list-style: none;
    cursor: pointer;
  }

  .content :global(details > summary::-webkit-details-marker) {
    display: none;
  }

  .content :global(details > summary::before) {
    content: '▸';
    display: inline-block;
    transition: transform 0.2s;
    margin-left: 0.5rem;
  }

  .content :global(details[open] > summary::before) {
    transform: rotate(90deg);
  }
</style>
