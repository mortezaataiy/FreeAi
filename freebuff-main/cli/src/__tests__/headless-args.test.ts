import { describe, expect, test } from 'bun:test'

import { parseArgs } from '../cli-args'

function parseFreebuff(args: string[]) {
  return parseArgs({
    argv: ['node', 'freebuff', ...args],
    isFreebuff: true,
    version: '1.0.0',
  })
}

function parseCodebuff(args: string[]) {
  return parseArgs({
    argv: ['node', 'codebuff', ...args],
    isFreebuff: false,
    version: '1.0.0',
  })
}

describe('Freebuff headless arguments', () => {
  test('-p sets the prompt and turns headless on', () => {
    const result = parseFreebuff(['-p', 'say hi'])
    expect(result.headless).toBe(true)
    expect(result.prompt).toBe('say hi')
    // The same text feeds the run as a one-shot prompt.
    expect(result.initialPrompt).toBe('say hi')
    expect(result.initialMode).toBe('LITE')
  })

  test('--prompt works the same way', () => {
    const result = parseFreebuff(['--prompt', 'list the files'])
    expect(result.headless).toBe(true)
    expect(result.prompt).toBe('list the files')
    expect(result.initialPrompt).toBe('list the files')
  })

  test('--headless alone waits for stdin', () => {
    const result = parseFreebuff(['--headless'])
    expect(result.headless).toBe(true)
    expect(result.prompt).toBeNull()
    expect(result.initialPrompt).toBeNull()
  })

  test('--yes is off unless asked for', () => {
    expect(parseFreebuff([]).yes).toBe(false)
    expect(parseFreebuff(['-p', 'x']).yes).toBe(false)
    expect(parseFreebuff(['-p', 'x', '--yes']).yes).toBe(true)
  })

  test('an empty -p counts as no prompt', () => {
    const result = parseFreebuff(['-p', '   '])
    expect(result.prompt).toBeNull()
    expect(result.initialPrompt).toBeNull()
    // Naming the flag still asks for a headless run.
    expect(result.headless).toBe(true)
  })

  test('a normal run is unchanged: no headless, no prompt', () => {
    const result = parseFreebuff([])
    expect(result.headless).toBe(false)
    expect(result.prompt).toBeNull()
    expect(result.initialPrompt).toBeNull()
    expect(result.command).toBeUndefined()
  })

  test('headless flags leave the other options alone', () => {
    const result = parseFreebuff(['-p', 'fix it', '--trust-agents'])
    expect(result.trustAgents).toBe(true)
    expect(result.initialMode).toBe('LITE')
  })
})

describe('Codebuff keeps its own argument behavior', () => {
  test('a positional prompt still works', () => {
    const result = parseCodebuff(['hello', 'there'])
    expect(result.initialPrompt).toBe('hello there')
  })

  test('headless stays off with no flags', () => {
    const result = parseCodebuff([])
    expect(result.headless).toBe(false)
    expect(result.prompt).toBeNull()
  })
})
