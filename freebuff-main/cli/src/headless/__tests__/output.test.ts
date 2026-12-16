import { afterEach, beforeEach, describe, expect, test } from 'bun:test'

import { useChatStore } from '../../state/chat-store'

import { createHeadlessPrinter, messageText } from '../output'

import type { ChatMessage } from '../../types/chat'

function fakeStream() {
  const chunks: string[] = []
  return {
    chunks,
    stream: {
      write: (text: string) => {
        chunks.push(text)
        return true
      },
    } as unknown as NodeJS.WriteStream,
  }
}

function message(overrides: Partial<ChatMessage> & { id: string }) {
  return {
    variant: 'ai',
    content: '',
    timestamp: '2026-01-01T00:00:00.000Z',
    ...overrides,
  } as ChatMessage
}

function aiText(id: string, text: string): ChatMessage {
  return message({
    id,
    variant: 'ai',
    blocks: [{ type: 'text', textType: 'text', content: text }],
  })
}

describe('messageText', () => {
  test('joins text blocks in render order', () => {
    expect(
      messageText(
        message({
          id: 'm1',
          blocks: [
            { type: 'text', textType: 'text', content: 'one ' },
            { type: 'text', textType: 'text', content: 'two' },
          ],
        }),
      ),
    ).toBe('one two')
  })

  test('keeps a subagent text in place', () => {
    expect(
      messageText(
        message({
          id: 'm2',
          blocks: [
            { type: 'text', textType: 'text', content: 'a' },
            {
              type: 'agent',
              agentId: 'x',
              agentName: 'researcher',
              agentType: 'research',
              content: '',
              status: 'complete',
              blocks: [{ type: 'text', textType: 'text', content: 'b' }],
            },
          ],
        }),
      ),
    ).toBe('ab')
  })

  test('drops reasoning blocks', () => {
    expect(
      messageText(
        message({
          id: 'm3',
          blocks: [{ type: 'text', textType: 'reasoning', content: 'thinking' }],
        }),
      ),
    ).toBe('')
  })

  test('falls back to content for a message with no blocks', () => {
    expect(messageText(message({ id: 'm4', content: 'old text' }))).toBe(
      'old text',
    )
  })
})

describe('createHeadlessPrinter', () => {
  let stdout: ReturnType<typeof fakeStream>
  let stderr: ReturnType<typeof fakeStream>
  let printer: ReturnType<typeof createHeadlessPrinter>

  beforeEach(() => {
    useChatStore.getState().setMessages([])
    stdout = fakeStream()
    stderr = fakeStream()
  })

  afterEach(() => {
    printer?.dispose()
    useChatStore.getState().setMessages([])
  })

  function start() {
    printer = createHeadlessPrinter({
      stdout: stdout.stream,
      stderr: stderr.stream,
    })
    return printer
  }

  test('prints the reply as it grows, once', () => {
    start()
    useChatStore.getState().setMessages([aiText('a1', 'Hel')])
    useChatStore.getState().setMessages([aiText('a1', 'Hello')])
    expect(stdout.chunks.join('')).toBe('Hello')
    // Flushing twice must not repeat the text.
    printer.flush()
    printer.flush()
    expect(stdout.chunks.join('')).toBe('Hello\n')
  })

  test('writes errors to stderr, not stdout', () => {
    start()
    useChatStore
      .getState()
      .setMessages([message({ id: 'e1', variant: 'error', content: 'boom' })])
    expect(stdout.chunks.join('')).toBe('')
    expect(stderr.chunks.join('')).toBe('boom\n')
  })

  test('does not echo the user prompt', () => {
    start()
    useChatStore.getState().setMessages([
      message({ id: 'u1', variant: 'user', content: 'my secret prompt' }),
    ])
    expect(stdout.chunks.join('')).toBe('')
    expect(stderr.chunks.join('')).toBe('')
  })

  test('a rewritten reply adds nothing twice', () => {
    start()
    useChatStore.getState().setMessages([aiText('r1', 'Hello there')])
    useChatStore.getState().setMessages([aiText('r1', 'Hi')])
    expect(stdout.chunks.join('')).toBe('Hello there')
  })

  test('stops writing after dispose', () => {
    start()
    printer.dispose()
    useChatStore.getState().setMessages([aiText('d1', 'late')])
    expect(stdout.chunks.join('')).toBe('')
  })
})
