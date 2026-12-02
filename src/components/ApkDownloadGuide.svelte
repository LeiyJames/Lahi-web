<script lang="ts">
  import { fly, slide } from 'svelte/transition';
  import {
    Download,
    Check,
    Smartphone,
    AlertCircle,
    ChevronDown,
  } from '@lucide/svelte';

  export interface ApkProps {
    appName: string;
    packageId: string;
    version: string;
    minAndroid: string;
    languages: string;
    fileName: string;
    downloadUrl: string;
    fileSize: string;
    releasedDate: string;
    apkReady: boolean;
  }

  let { apkInfo }: { apkInfo: ApkProps } = $props();

  type DeviceFlavor = 'standard' | 'samsung' | 'xiaomi';

  let flavor = $state<DeviceFlavor>('standard');
  let completedSteps = $state<number[]>([]);
  let showSecurityNote = $state(false);

  const stepsByFlavor: Record<
    DeviceFlavor,
    { title: string; detail: string; tip?: string }[]
  > = {
    standard: [
      {
        title: 'Download the LAHI APK file',
        detail:
          'Tap the green "Download LAHI APK" button in Chrome or your mobile browser. Confirm "Download anyway" if Chrome mentions the .apk file type.',
      },
      {
        title: 'Open the downloaded file',
        detail:
          'Tap "Open" on the browser notification bar at the bottom of your screen, or open the Files app → Downloads and tap lahi-v1.0.0.apk.',
      },
      {
        title: 'Allow installs from your browser or Files app',
        detail:
          'Android will prompt: "For your security, your phone currently isn’t allowed to install unknown apps from this source." Tap Settings and toggle "Allow from this source" ON.',
        tip: 'You can toggle this permission right back OFF after LAHI is installed.',
      },
      {
        title: 'Confirm installation & wait a few seconds',
        detail:
          'Tap back once, verify the app name is LAHI, choose "Install", and wait for Android to place the LAHI icon on your home screen.',
      },
      {
        title: 'Open LAHI & start your family archive',
        detail:
          'Launch LAHI from your home screen, sign in or create your family account, or enter a family invite code to join your relatives.',
      },
    ],
    samsung: [
      {
        title: 'Download the LAHI APK',
        detail:
          'Tap "Download LAHI APK" using Chrome or Samsung Internet. When prompted about downloading an APK file, choose "Download".',
      },
      {
        title: 'Locate it in My Files',
        detail:
          'Open Samsung "My Files" → Downloads (or tap the completed download alert) and tap lahi-v1.0.0.apk.',
      },
      {
        title: 'Allow My Files / Browser in One UI Settings',
        detail:
          'Tap "Settings" on the One UI security prompt, then turn ON "Allow from this source" under Install unknown apps.',
        tip: 'If Auto Blocker is turned ON in Security & Privacy on newer Galaxy phones, temporarily switch it off to install the APK.',
      },
      {
        title: 'Tap Install',
        detail:
          'Navigate back once and tap "Install" on the LAHI card (check that the app name shows LAHI and app ID ph.lahi.lahi).',
      },
      {
        title: 'Open LAHI & begin preserving memories',
        detail:
          'Tap "Open" when installation completes, sign in or create a family tree, and invite trusted relatives whenever you are ready.',
      },
    ],
    xiaomi: [
      {
        title: 'Download the LAHI APK',
        detail:
          'Tap "Download LAHI APK" above and let the file finish downloading to your Downloads folder.',
      },
      {
        title: 'Open File Manager → APKs',
        detail:
          'Open your phone’s File Manager (or Downloads app) and tap lahi-v1.0.0.apk.',
      },
      {
        title: 'Permit unknown sources in HyperOS / MIUI / ColorOS',
        detail:
          'Tap "Settings" on the popup and toggle "Allow from this source" (Xiaomi devices may show a brief 10-second countdown before letting you tap "OK").',
        tip: 'Your device’s built-in Package Installer scan will mark the installer safe once checked.',
      },
      {
        title: 'Complete installation',
        detail:
          'Tap "Install" and wait until the scanner finishes verifying the package.',
      },
      {
        title: 'Launch LAHI',
        detail:
          'Open LAHI from your home screen, set up your family tree or join with an invite code, and start adding generations and memories.',
      },
    ],
  };

  function toggleStep(idx: number) {
    if (completedSteps.includes(idx)) {
      completedSteps = completedSteps.filter((i) => i !== idx);
    } else {
      completedSteps = [...completedSteps, idx];
    }
  }

  const currentSteps = $derived(stepsByFlavor[flavor]);
  const progressPercent = $derived(
    Math.round((completedSteps.length / currentSteps.length) * 100)
  );
</script>

<div class="download-layout">
  <!-- Left: Official Release Card -->
  <div class="release-card card">
    <div class="release-head">
      <span class="eyebrow">ANDROID RELEASE · DIRECT APK</span>
      <span class="font-mono release-ver">v{apkInfo.version}</span>
    </div>

    <h3 class="release-title">Install LAHI on Android</h3>
    <p class="release-copy">
      Get the Android app directly—complete with the interactive Hourglass Tree,
      English &amp; Filipino Kinship Finder, Ancestral Hometowns Map, and printable
      Heritage Book export.
    </p>

    {#if apkInfo.apkReady}
      <a
        href={apkInfo.downloadUrl}
        download={apkInfo.fileName}
        class="btn btn-primary download-cta"
      >
        <Download size={19} strokeWidth={2.3} />
        <span>Download {apkInfo.fileName}</span>
        <span class="size-badge font-mono">{apkInfo.fileSize}</span>
      </a>
    {:else}
      <div class="build-pending-banner">
        <AlertCircle size={18} />
        <div>
          <strong>Installer package coming soon</strong>
          <span>Place the Android release file at <code>public{apkInfo.downloadUrl}</code> to enable direct downloads here.</span>
        </div>
      </div>
    {/if}

    <dl class="release-meta">
      <div>
        <dt>App ID</dt>
        <dd class="font-mono">{apkInfo.packageId}</dd>
      </div>
      <div>
        <dt>Compatibility</dt>
        <dd>{apkInfo.minAndroid}</dd>
      </div>
      <div>
        <dt>Version</dt>
        <dd class="font-mono">v{apkInfo.version}</dd>
      </div>
      <div>
        <dt>Languages</dt>
        <dd>{apkInfo.languages}</dd>
      </div>
    </dl>

    <div class="install-note">
      <Smartphone size={17} />
      <p>
        <strong>Family sharing:</strong> Once installed on your phone, you can share an invite
        code or printable QR card so relatives can join your private tree.
      </p>
    </div>
  </div>

  <!-- Right: Interactive Step-by-Step Guide -->
  <div class="guide-card card">
    <div class="guide-top">
      <div>
        <span class="font-mono guide-kicker">STEP-BY-STEP INSTALL GUIDE</span>
        <h3 class="guide-title">How to install the APK in 2 minutes</h3>
      </div>
      <span class="font-mono progress-pill" aria-live="polite">
        {completedSteps.length}/{currentSteps.length} done ({progressPercent}%)
      </span>
    </div>

    <!-- Device Tabs -->
    <div class="flavor-tabs" role="tablist" aria-label="Choose your Android device brand">
      <button
        type="button"
        role="tab"
        aria-selected={flavor === 'standard'}
        class="flavor-btn"
        class:active={flavor === 'standard'}
        onclick={() => {
          flavor = 'standard';
          completedSteps = [];
        }}
      >
        Pixel / Stock Android
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={flavor === 'samsung'}
        class="flavor-btn"
        class:active={flavor === 'samsung'}
        onclick={() => {
          flavor = 'samsung';
          completedSteps = [];
        }}
      >
        Samsung One UI
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={flavor === 'xiaomi'}
        class="flavor-btn"
        class:active={flavor === 'xiaomi'}
        onclick={() => {
          flavor = 'xiaomi';
          completedSteps = [];
        }}
      >
        Xiaomi / POCO / OPPO
      </button>
    </div>

    <!-- Steps List -->
    {#key flavor}
      <ol class="steps-list" in:fly={{ y: 8, duration: 200 }}>
        {#each currentSteps as step, idx}
          {@const done = completedSteps.includes(idx)}
          <li class="step-item" class:done>
            <button
              type="button"
              class="step-check-btn"
              aria-pressed={done}
              onclick={() => toggleStep(idx)}
            >
              <span class="step-number font-mono" aria-hidden="true">
                {#if done}
                  <Check size={15} strokeWidth={2.8} />
                {:else}
                  {idx + 1}
                {/if}
              </span>
              <span class="step-content">
                <strong class="step-title">{step.title}</strong>
                <span class="step-detail">{step.detail}</span>
                {#if step.tip}
                  <span class="step-tip">Tip: {step.tip}</span>
                {/if}
              </span>
            </button>
          </li>
        {/each}
      </ol>
    {/key}

    <!-- Expandable Android Warning Explainer -->
    <div class="security-accordion">
      <button
        type="button"
        class="security-trigger"
        aria-expanded={showSecurityNote}
        onclick={() => (showSecurityNote = !showSecurityNote)}
      >
        <span>Why does Android show “unknown apps” warning?</span>
        <ChevronDown
          size={17}
          style="transform: rotate({showSecurityNote ? 180 : 0}deg); transition: transform 180ms ease;"
        />
      </button>

      {#if showSecurityNote}
        <div class="security-body" transition:slide={{ duration: 180 }}>
          Any Android app downloaded directly from a website rather than the Google Play Store
          triggers Android’s built-in "Install unknown apps" check. It is a normal Android gate,
          not an error with LAHI. You can revoke the browser permission immediately after Step 4.
        </div>
      {/if}
    </div>
  </div>
</div>

<style>
  .download-layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
    align-items: start;
  }

  @media (min-width: 960px) {
    .download-layout {
      grid-template-columns: 1fr 1.2fr;
    }
  }

  .release-card,
  .guide-card {
    padding: clamp(20px, 3vw, 30px);
  }

  .release-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 14px;
  }

  .release-ver {
    font-size: 0.78rem;
    padding: 4px 10px;
    border-radius: var(--radius-pill);
    background-color: var(--surface-low);
    border: 1px solid var(--outline-variant);
    color: var(--on-surface);
  }

  .release-title {
    margin: 0 0 10px;
    font-family: var(--font-display);
    font-size: 1.9rem;
    line-height: 1.15;
    color: var(--primary);
  }

  .release-copy {
    margin: 0 0 20px;
    color: var(--on-surface-variant);
    font-size: 0.96rem;
  }

  .download-cta {
    width: 100%;
    justify-content: space-between;
    padding: 14px 20px;
    margin-bottom: 20px;
    font-size: 1rem;
  }

  .size-badge {
    font-size: 0.76rem;
    padding: 4px 10px;
    border-radius: var(--radius-pill);
    background-color: rgba(255, 255, 255, 0.16);
    color: var(--on-primary);
  }

  .build-pending-banner {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 14px;
    border-radius: var(--radius-sm);
    background-color: var(--tertiary-container);
    color: var(--on-tertiary-container);
    margin-bottom: 18px;
    font-size: 0.88rem;
  }

  .build-pending-banner strong {
    display: block;
    margin-bottom: 2px;
  }

  .release-meta {
    margin: 0 0 18px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    padding: 14px;
    background-color: var(--surface-low);
    border: 1px solid var(--outline-variant);
    border-radius: var(--radius-sm);
  }

  .release-meta dt {
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--on-surface-variant);
  }

  .release-meta dd {
    margin: 2px 0 0;
    font-size: 0.86rem;
    color: var(--on-surface);
  }

  .install-note {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 14px;
    border-radius: var(--radius-sm);
    background-color: var(--secondary-container);
    color: var(--on-secondary-container);
    font-size: 0.88rem;
    line-height: 1.5;
  }

  .install-note p {
    margin: 0;
  }

  /* Guide Card */
  .guide-top {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 16px;
  }

  .guide-kicker {
    display: block;
    font-size: 0.68rem;
    letter-spacing: 0.08em;
    color: var(--secondary);
  }

  .guide-title {
    margin: 4px 0 0;
    font-family: var(--font-display);
    font-size: 1.6rem;
    line-height: 1.2;
    color: var(--on-surface);
  }

  .progress-pill {
    font-size: 0.72rem;
    padding: 5px 11px;
    border-radius: var(--radius-pill);
    background-color: var(--secondary-container);
    color: var(--primary);
  }

  .flavor-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 18px;
  }

  .flavor-btn {
    min-height: 40px;
    padding: 8px 14px;
    border-radius: var(--radius-pill);
    border: 1px solid var(--outline-variant);
    background-color: var(--surface);
    color: var(--on-surface-variant);
    font-size: 0.84rem;
    font-weight: 700;
    cursor: pointer;
    transition:
      background-color 140ms var(--ease-editorial),
      border-color 140ms var(--ease-editorial),
      color 140ms var(--ease-editorial);
  }

  .flavor-btn:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  .flavor-btn.active {
    background-color: var(--primary);
    border-color: var(--primary);
    color: var(--on-primary);
  }

  .steps-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .step-item {
    border: 1px solid var(--outline-variant);
    border-radius: var(--radius-sm);
    background-color: var(--surface);
    transition:
      border-color 160ms var(--ease-editorial),
      background-color 160ms var(--ease-editorial);
  }

  .step-item.done {
    background-color: var(--secondary-container);
    border-color: var(--primary);
  }

  .step-check-btn {
    width: 100%;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 14px;
    background: transparent;
    border: none;
    cursor: pointer;
    text-align: left;
  }

  .step-number {
    width: 28px;
    height: 28px;
    border-radius: 999px;
    background-color: var(--primary);
    color: var(--on-primary);
    display: grid;
    place-items: center;
    font-size: 0.78rem;
    flex-shrink: 0;
    margin-top: 2px;
  }

  .step-content {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .step-title {
    font-size: 0.96rem;
    color: var(--on-surface);
  }

  .step-detail {
    font-size: 0.89rem;
    line-height: 1.5;
    color: var(--on-surface-variant);
  }

  .step-tip {
    margin-top: 4px;
    padding: 7px 10px;
    border-radius: 8px;
    background-color: var(--tertiary-container);
    color: var(--on-tertiary-container);
    font-size: 0.82rem;
    line-height: 1.45;
  }

  .security-accordion {
    margin-top: 16px;
    border-top: 1px solid var(--outline-variant);
    padding-top: 14px;
  }

  .security-trigger {
    width: 100%;
    min-height: 44px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    background: transparent;
    border: none;
    cursor: pointer;
    font-weight: 700;
    font-size: 0.9rem;
    color: var(--primary);
    text-align: left;
    padding: 4px 0;
  }

  .security-body {
    padding: 10px 12px;
    margin-top: 6px;
    border-radius: 10px;
    background-color: var(--surface-low);
    border: 1px solid var(--outline-variant);
    font-size: 0.87rem;
    line-height: 1.55;
    color: var(--on-surface-variant);
  }
</style>
