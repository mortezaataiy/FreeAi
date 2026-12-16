/**
 * Wire-parity guards. The server must not be able to tell a headless run from a
 * TUI run, so the bytes it reads — the `x-freebuff-env` descriptor and the
 * `codebuff_metadata` keys — must keep their exact shape. These tests fail if a
 * later edit adds, removes, reorders or reshapes a field.
 */
import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import {
  FREEBUFF_CLIENT_ENV_HEADER,
  FREEBUFF_CLIENT_ENV_METADATA_KEY,
  FREEBUFF_INPUT_PROFILE_METADATA_KEY,
} from '@codebuff/common/constants/freebuff-client-descriptor'

import { formatClientEnvironment } from '../utils/client-environment'
import { clientDescriptorMetadata } from '../utils/freebuff-session-identity'
import { resetInputProfileForTest } from '../utils/input-profile'

import type { CliEnv } from '../types/env'

function descriptor(overrides: Record<string, unknown> = {}) {
  return formatClientEnvironment(
    {
      env: {} as unknown as CliEnv,
      ciEnv: {} as never,
      stdinIsTTY: true,
      stdoutIsTTY: true,
      columns: 120,
      rows: 40,
      ...overrides,
    },
    { launcher: false, parent: 'shell', grandparent: 'terminal' },
    'yes',
    null,
    // null = not Linux, the same as a Windows or macOS host.
    null,
  )
}

describe('x-freebuff-env descriptor', () => {
  test('keeps the exact version, fields and order', () => {
    expect(descriptor()).toBe(
      'v1;in=1;out=1;tp=none;term=0;ct=0;sz=120x40;ci=0;ssh=0;l=0;p=shell;g=terminal;osc=1;tzo=0;px=none;tls=1;ca=0;cde=none;ctr=na;vm=na;wsl=0',
    )
  })

  test('a proxy is bucketed, never sent raw', () => {
    const value = descriptor({
      env: {
        HTTPS_PROXY: 'http://user:secret-password@proxy.example.com:8080',
      } as unknown as CliEnv,
    })
    expect(value).toContain('px=remote')
    expect(value).not.toContain('secret-password')
    expect(value).not.toContain('proxy.example.com')
  })

  test('the header and metadata key names are fixed', () => {
    expect(FREEBUFF_CLIENT_ENV_HEADER).toBe('x-freebuff-env')
    expect(FREEBUFF_CLIENT_ENV_METADATA_KEY).toBe('freebuff_client_env')
    expect(FREEBUFF_INPUT_PROFILE_METADATA_KEY).toBe(
      'freebuff_input_profile',
    )
  })
})

describe('codebuff_metadata', () => {
  test('a prompt with no typing history adds only the environment key', () => {
    resetInputProfileForTest()
    const metadata = clientDescriptorMetadata('a prompt nobody typed')
    expect(Object.keys(metadata)).toEqual([FREEBUFF_CLIENT_ENV_METADATA_KEY])
    expect(metadata[FREEBUFF_CLIENT_ENV_METADATA_KEY]).toStartWith('v1;')
  })
})

describe('the headless sources', () => {
  const files = ['run.tsx', 'output.ts'].map((name) =>
    readFileSync(join(import.meta.dir, '..', 'headless', name), 'utf8'),
  )

  test('never send their own request', () => {
    for (const source of files) {
      expect(source).not.toMatch(/\bfetch\(/)
      expect(source).not.toMatch(/XMLHttpRequest/)
      expect(source).not.toMatch(/https?:\/\//)
    }
  })

  test('never add a header of their own', () => {
    for (const source of files) {
      expect(source).not.toMatch(/['"]x-[a-z-]+['"]\s*:/)
    }
  })
})
