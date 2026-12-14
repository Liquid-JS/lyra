/** Languages of shell sessions, whose blocks may show their commands after a prompt. */
const shells = new Set(['sh', 'shell', 'bash', 'zsh', 'console'])

const prompt = /^[$>] /

/**
 * What a code block's copy button copies: a shell block whose first line starts with a prompt, `$ ` or `> `, copies its
 * commands without their prompts, so they paste and run, and leaves out the lines of output, which have none; any other
 * block copies as it is.
 *
 * @internal
 */
export function codeToCopy(code: string, language?: string | null) {
    const lines = code.split('\n')
    if (!language || !shells.has(language.toLowerCase()) || !prompt.test(lines[0])) {
        return code
    }
    return lines
        .filter((line) => prompt.test(line))
        .map((line) => line.slice(2))
        .join('\n')
}
