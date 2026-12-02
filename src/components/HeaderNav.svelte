<script lang="ts">
  import { onMount } from 'svelte';
  import { slide, fade } from 'svelte/transition';
  import { Menu, X, Download, TreePine } from '@lucide/svelte';

  let {
    downloadUrl = '/downloads/lahi-v1.0.0.apk',
    fileName = 'lahi-v1.0.0.apk',
  }: { downloadUrl?: string; fileName?: string } = $props();

  let mobileOpen = $state(false);
  let scrolled = $state(false);
  let activeId = $state('top');

  const navLinks = [
    { href: '#about', id: 'about', label: 'About' },
    { href: '#features', id: 'features', label: 'Features' },
    { href: '#download', id: 'download', label: 'Download APK' },
    { href: '#faqs', id: 'faqs', label: 'FAQs' },
    { href: '#contact', id: 'contact', label: 'Contact' },
  ];

  function handleScroll() {
    scrolled = window.scrollY > 18;
  }

  function closeMobile() {
    mobileOpen = false;
  }

  onMount(() => {
    handleScroll();
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          activeId = visible[0].target.id;
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  });
</script>

<svelte:window onscroll={handleScroll} />

<header class="site-header" class:is-scrolled={scrolled}>
  <div class="container header-inner">
    <a href="#top" class="brand" aria-label="LAHI Home">
      <span class="brand-mark" aria-hidden="true">
        <TreePine size={20} strokeWidth={2} />
      </span>
      <span class="brand-wordmark">
        <span class="brand-name">LAHI</span>
        <span class="brand-tag">v1.0</span>
      </span>
    </a>

    <nav class="desktop-nav" aria-label="Primary navigation">
      {#each navLinks as link}
        <a
          href={link.href}
          class="nav-link"
          class:is-active={activeId === link.id}
        >
          {link.label}
        </a>
      {/each}
    </nav>

    <div class="header-actions">
      <a href="#download" class="btn btn-primary header-cta">
        <Download size={16} />
        <span>Get APK</span>
      </a>

      <button
        type="button"
        class="menu-toggle"
        aria-expanded={mobileOpen}
        aria-controls="mobile-nav-drawer"
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onclick={() => (mobileOpen = !mobileOpen)}
      >
        {#if mobileOpen}
          <X size={22} />
        {:else}
          <Menu size={22} />
        {/if}
      </button>
    </div>
  </div>

  {#if mobileOpen}
    <div
      id="mobile-nav-drawer"
      class="mobile-drawer"
      transition:slide={{ duration: 220 }}
    >
      <div class="container mobile-drawer-inner" transition:fade={{ duration: 160 }}>
        <nav class="mobile-nav-list" aria-label="Mobile navigation">
          {#each navLinks as link}
            <a
              href={link.href}
              class="mobile-nav-link"
              class:is-active={activeId === link.id}
              onclick={closeMobile}
            >
              {link.label}
            </a>
          {/each}
        </nav>

        <div class="mobile-drawer-footer">
          <a
            href={downloadUrl}
            download={fileName}
            class="btn btn-primary mobile-download-btn"
            onclick={closeMobile}
          >
            <Download size={18} />
            <span>Download LAHI APK (Android)</span>
          </a>
        </div>
      </div>
    </div>
  {/if}
</header>

<style>
  .site-header {
    position: sticky;
    top: 0;
    z-index: 90;
    height: var(--header-height);
    background-color: var(--surface);
    border-bottom: 1px solid var(--outline-variant);
    transition: background-color 180ms var(--ease-editorial);
  }

  .site-header.is-scrolled {
    background-color: var(--surface-lowest);
  }

  .header-inner {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 48px;
  }

  .brand-mark {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background-color: var(--primary);
    color: var(--on-primary);
    display: grid;
    place-items: center;
    flex-shrink: 0;
  }

  .brand-wordmark {
    display: inline-flex;
    align-items: baseline;
    gap: 8px;
  }

  .brand-name {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 1.55rem;
    letter-spacing: 0.02em;
    color: var(--primary);
    line-height: 1;
  }

  .brand-tag {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--on-surface-variant);
    background-color: var(--surface-low);
    border: 1px solid var(--outline-variant);
    border-radius: var(--radius-pill);
    padding: 2px 7px;
  }

  .desktop-nav {
    display: none;
    align-items: center;
    gap: 4px;
  }

  .nav-link {
    font-size: 0.92rem;
    font-weight: 700;
    color: var(--on-surface-variant);
    padding: 8px 13px;
    border-radius: var(--radius-pill);
    transition:
      color 140ms var(--ease-editorial),
      background-color 140ms var(--ease-editorial);
  }

  .nav-link:hover {
    color: var(--primary);
    background-color: var(--surface-low);
  }

  .nav-link.is-active {
    color: var(--primary);
    background-color: var(--secondary-container);
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .header-cta {
    min-height: 40px;
    padding: 8px 16px;
    font-size: 0.875rem;
  }

  .menu-toggle {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    border: 1px solid var(--outline-variant);
    background-color: var(--surface-lowest);
    color: var(--primary);
    display: grid;
    place-items: center;
    cursor: pointer;
    transition: background-color 140ms var(--ease-editorial);
  }

  .menu-toggle:hover {
    background-color: var(--surface-low);
  }

  .mobile-drawer {
    position: absolute;
    left: 0;
    right: 0;
    top: var(--header-height);
    background-color: var(--surface-lowest);
    border-bottom: 1px solid var(--outline-variant);
    z-index: 89;
  }

  .mobile-drawer-inner {
    padding-block: 16px 24px;
  }

  .mobile-nav-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .mobile-nav-link {
    display: flex;
    align-items: center;
    min-height: 48px;
    padding: 10px 14px;
    border-radius: 12px;
    font-weight: 700;
    font-size: 1rem;
    color: var(--on-surface);
  }

  .mobile-nav-link:hover,
  .mobile-nav-link.is-active {
    background-color: var(--secondary-container);
    color: var(--primary);
  }

  .mobile-drawer-footer {
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid var(--outline-variant);
  }

  .mobile-download-btn {
    width: 100%;
  }

  @media (min-width: 900px) {
    .desktop-nav {
      display: flex;
    }

    .menu-toggle,
    .mobile-drawer {
      display: none;
    }

    .header-cta {
      min-height: 42px;
      padding: 9px 18px;
    }
  }
</style>
