/** JSON-LD text safe to place inside a <script> tag.
 *  JSON.stringify alone leaves a literal `</script>` in a value, which closes the HTML
 *  script tag early and makes the block unparsable (including after prerender's outerHTML).
 *  Replacing `<` with a JSON unicode escape keeps the same string value after parsing. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
