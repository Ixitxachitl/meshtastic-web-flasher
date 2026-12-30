import { NIGHTLY_BASE } from './firmwareUrl'

// Written next to the firmware by .github/workflows/nightly-pages.yml
export const CARDPUTER_ZERO_DEB = 'meshtastic-app_arm64.deb'

export interface CardputerZeroBuild {
  version: string
  commit: string
}

/** Absolute URL of the package: NIGHTLY_BASE is a bare path on our own site. */
export function cardputerZeroDebUrl(origin: string): string {
  return new URL(`${NIGHTLY_BASE}/${CARDPUTER_ZERO_DEB}`, origin).href
}

/**
 * What to run in an SSH session on the CardputerZero to install or update the app.
 * uBlock Origin blocks copying a command that starts with curl and saves to /tmp with -o, as a ClickFix attack.
 */
export function cardputerZeroInstallCommand(origin: string): string {
  return `cd /tmp && curl -fLO ${cardputerZeroDebUrl(origin)} && sudo apt install -y ./${CARDPUTER_ZERO_DEB}`
}

/** The published build, or undefined when this site carries none. */
export async function fetchCardputerZeroBuild(): Promise<CardputerZeroBuild | undefined> {
  try {
    const response = await fetch(`${NIGHTLY_BASE}/cardputer-zero.json`, { cache: 'no-cache' })
    if (!response.ok) return undefined
    const build = await response.json()
    return build?.version ? build : undefined
  }
  catch {
    return undefined
  }
}
