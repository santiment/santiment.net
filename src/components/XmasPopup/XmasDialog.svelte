<script module lang="ts">
  import Component from './XmasDialog.svelte'

  export const showXmasDialog$ = () => dialogs$.new(Component)
</script>

<script lang="ts">
  import Button from 'san-webkit-next/ui/core/Button'
  import Svg from 'san-webkit-next/ui/core/Svg'
  import Dialog, { dialogs$, type TDialogProps } from 'san-webkit-next/ui/core/Dialog'
  import { useDeviceCtx } from 'san-webkit-next/ctx/device'
  import { trackEvent } from 'san-webkit-next/analytics'

  import treeDesktopSvg from './tree-desktop.svg'
  import treeMobileSvg from './tree-mobile.svg'
  import { saveXmasPopupClosed, SOURCE } from './storage'

  const { Controller }: TDialogProps = $props()

  const { device } = useDeviceCtx()

  const SUBSTACK_URL =
    'https://santimentdata.substack.com/p/12-days-of-christmas-12-free-months?utm_source=sanbase&utm_medium=popup&utm_campaign=12xmas2026'

  function onBeforeClose() {
    trackEvent('press', {
      action: 'close',
      source: SOURCE,
    })

    saveXmasPopupClosed()
  }
</script>

<Dialog
  forceDesktop
  {onBeforeClose}
  class="h-134 w-256 rounded-lg bg-athens-night md:h-127 md:w-82"
>
  <section
    class="relative flex size-full flex-col items-start gap-16 px-14 pt-12 md:items-center md:gap-8 md:px-5 md:pt-8 md:text-center"
  >
    <img src={treeDesktopSvg.src} alt="" class="absolute -top-1.5 left-130 max-w-none md:hidden" />

    <img
      src={treeMobileSvg.src}
      alt=""
      class="absolute top-66 -left-20 hidden max-w-none md:block"
    />

    <Svg
      illus
      id="santiment"
      w={device.$.isDesktop ? 145 : 104}
      h={device.$.isDesktop ? 28 : 20}
      class="relative [--black:var(--waterloo)]"
    />

    <div class="relative flex flex-col items-start gap-10 md:items-center md:gap-8">
      <div class="flex flex-col gap-6">
        <hgroup class="flex max-w-119 flex-col gap-4 uppercase md:gap-2">
          <p class="text-xl text-black-night md:text-base">
            12 days of Christmas: <span class="md:block">Dec 12 to 23</span>
          </p>
          <h2 class="text-5xl leading-none font-medium text-yellow md:text-3xl md:leading-8">
            Win a free month of Sanbase PRO!
          </h2>
        </hgroup>

        <p class="max-w-88 text-lg text-rhino-night md:text-base">
          One winner a day, plus 20% off annual plans for everyone who enters
        </p>
      </div>

      <Button
        variant="fill"
        size="lg"
        href={SUBSTACK_URL}
        target="_blank"
        rel="noopener"
        data-type="learn_more"
        data-source={SOURCE}
      >
        Learn more & enter
      </Button>
    </div>

    <Button
      icon="close"
      size="md"
      class="absolute top-6 right-6 fill-mystic-day [--active-ghost-button-bg:#24262F] md:top-2 md:right-2"
      aria-label="Close"
      onclick={() => Controller.close()}
    />
  </section>
</Dialog>
