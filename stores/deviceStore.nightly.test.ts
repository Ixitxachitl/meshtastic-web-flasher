import { expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import type { DeviceHardware } from '~/types/api'
import { useDeviceStore } from './deviceStore'

// NIGHTLY_ONLY is read when the modules load
vi.hoisted(() => {
  process.env.NIGHTLY_BASE = '/firmware';
  (globalThis as any).window = { location: { host: 'localhost:3000', protocol: 'https:' } }
})

const listed = (platformioTarget: string, images?: string[]) => ({
  hwModel: 1, hwModelSlug: 'TEST', platformioTarget, architecture: 'esp32-s3', activelySupported: true, displayName: 'Test', images,
} as DeviceHardware)

it('shows the hardware list artwork, and ours only where it has none', () => {
  setActivePinia(createPinia())
  const store = useDeviceStore()
  const shown = (images?: string[]) => {
    store.setTargetsList([listed('seeed_meshpager_x2', images)])
    return store.targets.map(t => t.images)
  }
  expect(shown(['meshpager-x2.svg'])).toEqual([['meshpager-x2.svg']])
  expect(shown(undefined)).toEqual([['meshpager_x2.svg']])
})
