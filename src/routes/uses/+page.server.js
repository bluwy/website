import { markdownHtml } from '../../data/uses.md'

/** @type {import('./$types').PageServerLoad} */
export async function load() {
  return {
    usesHtml: markdownHtml
  }
}
