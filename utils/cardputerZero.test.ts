import { afterEach, describe, expect, it, vi } from 'vitest'
import { cardputerZeroInstallCommand, fetchCardputerZeroBuild } from './cardputerZero'
import { NIGHTLY_BASE } from './firmwareUrl'

afterEach(() => vi.unstubAllGlobals())

describe('cardputerZeroInstallCommand', () => {
  it('downloads the published package and installs that same file', () => {
    const command = cardputerZeroInstallCommand('https://example.com')
    const url = new URL(`${NIGHTLY_BASE}/meshtastic-app_arm64.deb`, 'https://example.com').href
    expect(command).toBe(`curl -fL -o /tmp/meshtastic-app_arm64.deb ${url} && sudo apt install -y /tmp/meshtastic-app_arm64.deb`)
  })
})

describe('fetchCardputerZeroBuild', () => {
  it('returns the published build', async () => {
    const build = { version: '2.8.4.git1', commit: 'abc' }
    vi.stubGlobal('fetch', vi.fn(async () => Response.json(build)))
    expect(await fetchCardputerZeroBuild()).toEqual(build)
  })

  it('returns nothing when the site has no package', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 404 })))
    expect(await fetchCardputerZeroBuild()).toBeUndefined()
  })

  it('returns nothing when the answer is the app page instead of JSON', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('<!DOCTYPE html>')))
    expect(await fetchCardputerZeroBuild()).toBeUndefined()
  })
})
