/** The path of a URL, without its query, matrix params and fragment. */
export function getPathPartOfUrl(url: string): string {
    return url.match(/.*?(?=[?;#]|$)/)?.[0] ?? ''
}
