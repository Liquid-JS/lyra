import { codeToCopy } from './copy-code'

describe('codeToCopy', () => {
    it("should copy a shell session's commands, without their prompts and output", () => {
        expect(codeToCopy('$ npm install remark\nadded 64 packages\n$ npm test', 'sh')).toBe('npm install remark\nnpm test')
        expect(codeToCopy('> cd app\n> npm start', 'console')).toBe('cd app\nnpm start')
        // A heredoc's lines after the continuation prompt are part of its command.
        expect(codeToCopy('$ cat <<EOF\n> line\n> EOF', 'Bash')).toBe('cat <<EOF\nline\nEOF')
    })

    it('should copy other code as it is', () => {
        // A script, whose first line has no prompt, though a later line starts like one.
        expect(codeToCopy('echo start\n> log.txt', 'bash')).toBe('echo start\n> log.txt')
        expect(codeToCopy('> quoted', 'markdown')).toBe('> quoted')
        expect(codeToCopy('$ not a prompt', undefined)).toBe('$ not a prompt')
        expect(codeToCopy('$ not a prompt', null)).toBe('$ not a prompt')
    })
})
