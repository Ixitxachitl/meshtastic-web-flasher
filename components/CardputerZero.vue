<template>
  <section
    v-if="build"
    class="card-modern p-6 mt-14 sm:mt-10"
  >
    <h2 class="text-xl font-semibold title-doto text-theme tracking-wide">
      {{ $t('cardputer_zero.title') }}
    </h2>
    <p class="text-sm sm:text-base leading-relaxed mt-2 text-theme-muted">
      {{ $t('cardputer_zero.instructions') }}
    </p>
    <div class="flex items-center gap-3 mt-4">
      <pre
        class="flex-1 min-w-0 overflow-x-auto rounded-xl p-3 text-sm text-theme bg-surface-secondary"
        tabindex="0"
      ><code>{{ command }}</code></pre>
      <button
        type="button"
        class="btn-icon shrink-0"
        :aria-label="$t('cardputer_zero.copy')"
        :title="$t('cardputer_zero.copy')"
        @click="copy"
      >
        <component
          :is="copied ? Check : Copy"
          class="h-4 w-4"
        />
      </button>
    </div>
    <p class="text-xs mt-3 text-theme-muted break-words">
      {{ $t('cardputer_zero.version', { version: build.version }) }} ·
      <a
        :href="debUrl"
        class="link-theme"
      >{{ $t('cardputer_zero.download') }}</a>
    </p>
  </section>
</template>

<script lang="ts" setup>
import { Check, Copy } from 'lucide-vue-next'
import { NIGHTLY_ONLY } from '~/utils/firmwareUrl'
import {
  cardputerZeroDebUrl,
  cardputerZeroInstallCommand,
  fetchCardputerZeroBuild,
  type CardputerZeroBuild,
} from '~/utils/cardputerZero'

const build = ref<CardputerZeroBuild>()
const copied = ref(false)
const command = cardputerZeroInstallCommand(window.location.origin)
const debUrl = cardputerZeroDebUrl(window.location.origin)

const copy = async () => {
  await navigator.clipboard.writeText(command)
  copied.value = true
  setTimeout(() => copied.value = false, 2000)
}

onMounted(async () => {
  if (NIGHTLY_ONLY) build.value = await fetchCardputerZeroBuild()
})
</script>
