<script lang="ts">
  import { fly } from 'svelte/transition';
  import { Mail, Send, Copy, Check, Shield, MessageSquare } from '@lucide/svelte';

  const supportEmail = 'hello@lahi.ph';

  let name = $state('');
  let email = $state('');
  let topic = $state('APK Installation Help');
  let message = $state('');
  let submitted = $state(false);
  let errorMsg = $state('');
  let copiedEmail = $state(false);

  const topics = [
    'APK Installation Help',
    'GEDCOM & Heritage Book Export',
    'Privacy & Family Invites',
    'Bug Report or Feedback',
    'General Inquiry',
  ];

  const mailtoHref = $derived.by(() => {
    const subject = encodeURIComponent(`[LAHI] ${topic} — ${name || 'Family Archivist'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nReply email: ${email}\nTopic: ${topic}\n\n${message}`
    );
    return `mailto:${supportEmail}?subject=${subject}&body=${body}`;
  });

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      errorMsg = 'Please fill in your name, email address, and message before sending.';
      return;
    }
    if (!email.includes('@')) {
      errorMsg = 'Please enter a valid email address so we can reply.';
      return;
    }
    errorMsg = '';
    submitted = true;
  }

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(supportEmail);
      copiedEmail = true;
      setTimeout(() => (copiedEmail = false), 2200);
    } catch {
      // Ignore if clipboard API is unavailable
    }
  }
</script>

<div class="contact-grid">
  <!-- Left: Info & Privacy Card -->
  <div class="contact-info card">
    <span class="eyebrow">REACH THE ARCHIVISTS</span>
    <h3 class="info-title">Questions about your tree or the Android APK?</h3>
    <p class="info-copy">
      Whether you need help installing the Android app for an older relative, importing an existing
      family file, or sharing ideas for Filipino kinship terms, we’re glad to help.
    </p>

    <div class="channel-card">
      <div class="channel-icon">
        <Mail size={18} />
      </div>
      <div class="channel-body">
        <span class="font-mono channel-label">DIRECT SUPPORT EMAIL</span>
        <strong class="channel-value">{supportEmail}</strong>
      </div>
      <button type="button" class="copy-email-btn" onclick={copyAddress}>
        {#if copiedEmail}
          <Check size={14} />
          <span>Copied</span>
        {:else}
          <Copy size={14} />
          <span>Copy</span>
        {/if}
      </button>
    </div>

    <div class="channel-card">
      <div class="channel-icon">
        <MessageSquare size={18} />
      </div>
      <div class="channel-body">
        <span class="font-mono channel-label">BILINGUAL SUPPORT</span>
        <strong class="channel-value">English &amp; Filipino</strong>
      </div>
    </div>

    <div class="privacy-callout">
      <Shield size={18} />
      <p>
        <strong>Zero tree access guarantee:</strong> Support inquiries never access your
        private family archive. Do not share sensitive family passwords or invite codes.
      </p>
    </div>
  </div>

  <!-- Right: Form -->
  <div class="contact-form-card card">
    {#if submitted}
      <div class="success-state" in:fly={{ y: 10, duration: 220 }}>
        <span class="success-badge">
          <Check size={24} />
        </span>
        <h4>Message prepared for {supportEmail}</h4>
        <p>
          Thank you, <strong>{name}</strong>. We keep this site simple and private with no
          third-party tracking—tap below to send this pre-filled note directly from your email app:
        </p>

        <div class="success-actions">
          <a href={mailtoHref} class="btn btn-primary">
            <Send size={17} />
            <span>Open in Email App</span>
          </a>
          <button
            type="button"
            class="btn btn-secondary"
            onclick={() => (submitted = false)}
          >
            Edit message
          </button>
        </div>
      </div>
    {:else}
      <form class="form" onsubmit={handleSubmit} novalidate>
        <div class="field-row">
          <div class="field">
            <label for="contact-name">Your name</label>
            <input
              id="contact-name"
              type="text"
              bind:value={name}
              placeholder="e.g., Ana Reyes"
              required
            />
          </div>

          <div class="field">
            <label for="contact-email">Email address</label>
            <input
              id="contact-email"
              type="email"
              bind:value={email}
              placeholder="you@example.com"
              required
            />
          </div>
        </div>

        <div class="field">
          <label for="contact-topic">How can we help?</label>
          <select id="contact-topic" bind:value={topic}>
            {#each topics as t}
              <option value={t}>{t}</option>
            {/each}
          </select>
        </div>

        <div class="field">
          <label for="contact-message">Message</label>
          <textarea
            id="contact-message"
            rows="4"
            bind:value={message}
            placeholder="Share your device model, question, or family archive feedback..."
            required
          ></textarea>
        </div>

        {#if errorMsg}
          <div class="form-error" role="alert">{errorMsg}</div>
        {/if}

        <div class="form-footer">
          <button type="submit" class="btn btn-primary">
            <Send size={17} />
            <span>Prepare Message</span>
          </button>
          <a href={mailtoHref} class="btn btn-secondary">
            <span>Direct Email</span>
          </a>
        </div>
      </form>
    {/if}
  </div>
</div>

<style>
  .contact-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
    align-items: start;
  }

  @media (min-width: 900px) {
    .contact-grid {
      grid-template-columns: 1fr 1.15fr;
    }
  }

  .contact-info,
  .contact-form-card {
    padding: clamp(22px, 3vw, 32px);
  }

  .info-title {
    margin: 14px 0 10px;
    font-family: var(--font-display);
    font-size: 1.85rem;
    line-height: 1.15;
    color: var(--primary);
  }

  .info-copy {
    margin: 0 0 20px;
    color: var(--on-surface-variant);
    font-size: 0.96rem;
  }

  .channel-card {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    border-radius: var(--radius-sm);
    background-color: var(--surface-low);
    border: 1px solid var(--outline-variant);
    margin-bottom: 10px;
  }

  .channel-icon {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background-color: var(--secondary-container);
    color: var(--primary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .channel-body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .channel-label {
    font-size: 0.66rem;
    letter-spacing: 0.06em;
    color: var(--on-surface-variant);
  }

  .channel-value {
    font-size: 0.94rem;
    color: var(--on-surface);
  }

  .copy-email-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 6px 11px;
    border-radius: var(--radius-pill);
    border: 1px solid var(--outline-variant);
    background-color: var(--surface-lowest);
    color: var(--primary);
    font-size: 0.78rem;
    font-weight: 700;
    cursor: pointer;
  }

  .copy-email-btn:hover {
    background-color: var(--secondary-container);
  }

  .privacy-callout {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin-top: 16px;
    padding: 13px 14px;
    border-radius: var(--radius-sm);
    background-color: var(--secondary-container);
    color: var(--on-secondary-container);
    font-size: 0.86rem;
  }

  .privacy-callout p {
    margin: 0;
    line-height: 1.45;
  }

  /* Form Styles */
  .form {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .field-row {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
  }

  @media (min-width: 560px) {
    .field-row {
      grid-template-columns: 1fr 1fr;
    }
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .field label {
    font-size: 0.86rem;
    font-weight: 700;
    color: var(--on-surface);
  }

  .field input,
  .field select,
  .field textarea {
    width: 100%;
    padding: 12px 14px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--outline-variant);
    background-color: var(--surface);
    color: var(--on-surface);
    transition:
      border-color 140ms var(--ease-editorial),
      background-color 140ms var(--ease-editorial);
  }

  .field input:focus,
  .field select:focus,
  .field textarea:focus {
    outline: none;
    border-color: var(--primary);
    background-color: var(--surface-lowest);
  }

  .form-error {
    padding: 10px 14px;
    border-radius: var(--radius-sm);
    background-color: var(--error-container);
    color: var(--on-error-container);
    font-size: 0.88rem;
    font-weight: 700;
  }

  .form-footer {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .success-state {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    padding-block: 12px;
  }

  .success-badge {
    width: 48px;
    height: 48px;
    border-radius: 999px;
    background-color: var(--secondary-container);
    color: var(--primary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .success-state h4 {
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.65rem;
    color: var(--primary);
  }

  .success-state p {
    margin: 0;
    color: var(--on-surface-variant);
    font-size: 0.95rem;
  }

  .success-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 6px;
  }
</style>
