<script lang="ts">
  import { slide } from 'svelte/transition';
  import { FAQ_ITEMS, type FaqItem } from '../data/lahiData';
  import { Search, Plus } from '@lucide/svelte';

  type CategoryFilter = 'all' | FaqItem['category'];

  let category = $state<CategoryFilter>('all');
  let query = $state('');
  let openId = $state<string>(FAQ_ITEMS[0]?.id ?? '');

  const categories: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: 'All Questions' },
    { id: 'privacy', label: 'Privacy & Security' },
    { id: 'install', label: 'APK & Install' },
    { id: 'features', label: 'Tree & Genealogy' },
  ];

  const filteredFaqs = $derived(
    FAQ_ITEMS.filter((item) => {
      const catMatch = category === 'all' || item.category === category;
      const q = query.trim().toLowerCase();
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catMatch && textMatch;
    })
  );

  function toggleItem(id: string) {
    openId = openId === id ? '' : id;
  }
</script>

<div class="faq-wrapper">
  <div class="faq-controls">
    <div class="faq-pills" role="tablist" aria-label="Filter FAQ category">
      {#each categories as cat}
        <button
          type="button"
          role="tab"
          aria-selected={category === cat.id}
          class="faq-pill"
          class:active={category === cat.id}
          onclick={() => (category = cat.id)}
        >
          {cat.label}
        </button>
      {/each}
    </div>

    <div class="faq-search">
      <Search size={17} />
      <label for="faq-search-input" class="sr-only">Search FAQs</label>
      <input
        id="faq-search-input"
        type="search"
        bind:value={query}
        placeholder="Search FAQs (e.g., APK, privacy)..."
      />
    </div>
  </div>

  <div class="faq-list">
    {#if filteredFaqs.length === 0}
      <div class="faq-empty card">
        <p>No matching questions found for “{query}”.</p>
        <button
          type="button"
          class="btn btn-secondary"
          onclick={() => {
            category = 'all';
            query = '';
          }}
        >
          Reset filters
        </button>
      </div>
    {:else}
      {#each filteredFaqs as item (item.id)}
        {@const isOpen = openId === item.id}
        <div class="faq-item card" class:open={isOpen}>
          <button
            type="button"
            class="faq-trigger"
            aria-expanded={isOpen}
            aria-controls={`${item.id}-panel`}
            onclick={() => toggleItem(item.id)}
          >
            <div class="faq-q-wrap">
              <span class="font-mono faq-cat">{item.categoryLabel}</span>
              <span class="faq-q">{item.question}</span>
            </div>
            <span class="faq-icon" class:rotated={isOpen} aria-hidden="true">
              <Plus size={18} />
            </span>
          </button>

          {#if isOpen}
            <div
              id={`${item.id}-panel`}
              class="faq-answer"
              transition:slide={{ duration: 200 }}
            >
              <p>{item.answer}</p>
            </div>
          {/if}
        </div>
      {/each}
    {/if}
  </div>
</div>

<style>
  .faq-wrapper {
    max-width: 860px;
    margin-inline: auto;
  }

  .faq-controls {
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin-bottom: 24px;
  }

  @media (min-width: 760px) {
    .faq-controls {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }
  }

  .faq-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .faq-pill {
    min-height: 40px;
    padding: 8px 14px;
    border-radius: var(--radius-pill);
    border: 1px solid var(--outline-variant);
    background-color: var(--surface-lowest);
    color: var(--on-surface-variant);
    font-size: 0.84rem;
    font-weight: 700;
    cursor: pointer;
    transition:
      background-color 140ms var(--ease-editorial),
      border-color 140ms var(--ease-editorial),
      color 140ms var(--ease-editorial);
  }

  .faq-pill:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  .faq-pill.active {
    background-color: var(--primary);
    border-color: var(--primary);
    color: var(--on-primary);
  }

  .faq-search {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 14px;
    min-height: 44px;
    min-width: 260px;
    background-color: var(--surface-lowest);
    border: 1px solid var(--outline-variant);
    border-radius: var(--radius-pill);
    color: var(--on-surface-variant);
  }

  .faq-search:focus-within {
    border-color: var(--primary);
  }

  .faq-search input {
    border: none;
    background: transparent;
    outline: none;
    width: 100%;
    font-size: 0.9rem;
    color: var(--on-surface);
  }

  .faq-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .faq-item {
    overflow: hidden;
  }

  .faq-item.open {
    border-color: var(--primary);
  }

  .faq-trigger {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 18px 20px;
    border: none;
    background: transparent;
    text-align: left;
    cursor: pointer;
  }

  .faq-q-wrap {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .faq-cat {
    font-size: 0.68rem;
    letter-spacing: 0.06em;
    color: var(--secondary);
    text-transform: uppercase;
  }

  .faq-q {
    font-family: var(--font-display);
    font-size: 1.24rem;
    font-weight: 600;
    line-height: 1.25;
    color: var(--on-surface);
  }

  .faq-icon {
    width: 34px;
    height: 34px;
    border-radius: 999px;
    border: 1px solid var(--outline-variant);
    background-color: var(--surface-low);
    color: var(--primary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition:
      transform 180ms var(--ease-editorial),
      background-color 140ms var(--ease-editorial);
  }

  .faq-icon.rotated {
    transform: rotate(45deg);
    background-color: var(--primary);
    border-color: var(--primary);
    color: var(--on-primary);
  }

  .faq-answer {
    padding: 0 20px 18px;
    color: var(--on-surface-variant);
    font-size: 0.96rem;
    line-height: 1.65;
  }

  .faq-answer p {
    margin: 0;
    padding-top: 12px;
    border-top: 1px solid var(--outline-variant);
  }

  .faq-empty {
    padding: 28px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }
</style>
