// ─── App privacy policies, terms and support pages ──────────────
// Served at /apps/<slug>/privacy, /apps/<slug>/terms and /apps/<slug>/support.
// These URLs are linked from the App Store listings and from inside the apps,
// so keep them stable. When a policy changes, update `updated` too.
//
// Moved here from cremacious.github.io (Puzzle Ops) and the DoughMate repo's
// docs/ folder (cremacious.github.io/doughmate) in December 2026. The old
// pages stay up for older app builds that still link to them.

import type { ReactNode } from 'react';

export type LegalKind = 'privacy' | 'terms' | 'support';

export type LegalDoc = {
  title: string;
  updated?: string; // shown as "Last updated: ..."
  body: ReactNode;
};

export const LEGAL_KINDS: LegalKind[] = ['privacy', 'terms', 'support'];

export const LEGAL_LABEL: Record<LegalKind, string> = {
  privacy: 'Privacy Policy',
  terms: 'Terms of Use',
  support: 'Support',
};

export const CONTACT_EMAIL = 'codemackcreations@gmail.com';

function Mail({ subject }: { subject?: string }) {
  const href = `mailto:${CONTACT_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
  return <a href={href}>{CONTACT_EMAIL}</a>;
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

const GOOGLE_PARTNER = 'https://policies.google.com/technologies/partner-sites';
const REVENUECAT_PRIVACY = 'https://www.revenuecat.com/privacy';
const APPLE_REPORT = 'https://reportaproblem.apple.com';

const PUZZLE_OPS: Record<LegalKind, LegalDoc> = {
  privacy: {
    title: 'Puzzle Ops Privacy Policy',
    updated: 'November 6, 2026',
    body: (
      <>
        <p>
          Puzzle Ops (&ldquo;the app&rdquo;) is a puzzle game made by an independent developer. This page explains what
          data the app collects, why, and how it&apos;s used.
        </p>

        <h2>Data we collect</h2>
        <p>
          Puzzle Ops does not require an account, and does not collect your name, email address, or any other
          information that identifies you personally. The data below is collected by the app and the third party
          services it uses (Google AdMob and RevenueCat). Most of this data is not linked to your identity. If you grant
          permission through Apple&apos;s App Tracking Transparency prompt, your device&apos;s advertising identifier may
          be used by Google AdMob to show personalized ads and to measure their performance across other apps and
          websites.
        </p>
        <ul>
          <li>
            <strong>Device identifier:</strong>{' '}used to restore a previous Remove Ads purchase on the same device, and to
            serve ads through Google AdMob. With your permission, granted through Apple&apos;s App Tracking Transparency
            prompt, this includes your device&apos;s advertising identifier (IDFA), which Google AdMob uses to show
            personalized ads.
          </li>
          <li>
            <strong>Purchase history:</strong>{' '}used to validate your Remove Ads purchase and keep ads switched off.
          </li>
          <li>
            <strong>Advertising data:</strong>{' '}information about ads shown in the app, collected by Google AdMob to serve
            and measure ads.
          </li>
          <li>
            <strong>Product interaction:</strong>{' '}basic signals such as app launches and whether an ad was viewed,
            collected by Google AdMob to serve and measure ads.
          </li>
          <li>
            <strong>Crash and performance data:</strong>{' '}anonymous diagnostics such as crash logs and app launch time,
            collected by Google AdMob so it can tell whether its own ad code is misbehaving.
          </li>
        </ul>

        <h2>Your progress</h2>
        <p>
          Your campaign progress, settings and everything else you do in Puzzle Ops is stored locally on your device
          only. It is never uploaded to us or to any third party, and we have no access to it.
        </p>

        <h2>Advertising</h2>
        <p>
          Puzzle Ops shows ads through Google AdMob unless you purchase Remove Ads. With your permission, granted through
          the iOS App Tracking Transparency prompt, the app uses your device&apos;s advertising identifier (IDFA) to show
          personalized ads.
        </p>
        <p>
          In the EEA, the UK and Switzerland, a consent form is shown as required by Google before any ads appear. You
          can change or withdraw your consent at any time in Settings under Privacy Options.
        </p>
        <p>If you decline permission or decline consent, Puzzle Ops shows non personalized ads instead.</p>
        <p>Purchasing Remove Ads disables ads entirely.</p>
        <p>
          Learn more about how Google&apos;s advertising products handle data:{' '}
          <Ext href={GOOGLE_PARTNER}>Google&apos;s Partner Sites policy</Ext>.
        </p>

        <h2>Purchases</h2>
        <p>
          Remove Ads is a one-time, non-consumable purchase processed by Apple&apos;s App Store and managed with
          RevenueCat, a purchase infrastructure provider. RevenueCat receives your anonymous purchase receipt to validate
          the purchase and keep ads switched off across reinstalls on the same device.
        </p>
        <p>
          Learn more: <Ext href={REVENUECAT_PRIVACY}>RevenueCat&apos;s Privacy Policy</Ext>.
        </p>

        <h2>Children&apos;s privacy</h2>
        <p>
          Puzzle Ops is not directed at children under 13, and we do not knowingly collect data from children under 13.
        </p>

        <h2>Your choices</h2>
        <p>
          You can purchase Remove Ads to switch off banner and full-screen ads entirely. You can change your App Tracking
          Transparency permission at any time in your device&apos;s Settings app. If you are in the EEA, the UK or
          Switzerland, you can also change or withdraw your ad consent at any time in Settings under Privacy Options.
        </p>

        <h2>Changes to this policy</h2>
        <p>If this policy changes, we&apos;ll update the date at the top of this page.</p>

        <h2>Contact</h2>
        <p>
          Questions about this policy? Email <Mail />.
        </p>
      </>
    ),
  },
  terms: {
    title: 'Puzzle Ops Terms of Use',
    updated: 'September 30, 2026',
    body: (
      <>
        <p>
          Puzzle Ops (&ldquo;the app&rdquo;) is a puzzle game made by an independent developer. By using the app you
          agree to these terms. They&apos;re short on purpose.
        </p>

        <h2>The app is free</h2>
        <p>
          Puzzle Ops is free to download and play. The free version is supported by ads, and every level and mission
          works without paying anything.
        </p>

        <h2>Remove Ads</h2>
        <p>
          You can make a one-time Remove Ads purchase. It is not a subscription, it does not renew, and it will not
          charge you again. It permanently removes banner ads and the full-screen ads between levels. The optional
          watch-an-ad rescue that clears a strike stays available. It only ever plays if you choose it.
        </p>
        <p>
          The purchase is processed by Apple, not by us. It is tied to your Apple Account, so you can restore it on a new
          device with the Restore Purchases option in Settings. Refunds are handled by Apple under their standard
          policy; we cannot issue them ourselves. To request one, use{' '}
          <Ext href={APPLE_REPORT}>Apple&apos;s Report a Problem</Ext> page.
        </p>

        <h2>Your progress</h2>
        <p>
          Your campaign progress belongs to you and is stored on your device. We have no access to it. That also means we
          cannot recover it: if you delete the app or lose the device, it is gone.
        </p>

        <h2>Fair use</h2>
        <p>
          Please don&apos;t attempt to reverse engineer the app, circumvent the purchase, or use it in a way that breaks
          the law. That&apos;s the whole list.
        </p>

        <h2>Changes</h2>
        <p>
          If these terms change, we&apos;ll update the date at the top of this page. Continuing to use the app after a
          change means you accept it.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms? Email <Mail />.
        </p>
      </>
    ),
  },
  support: {
    title: 'Puzzle Ops Support',
    body: (
      <>
        <p>
          Need help with Puzzle Ops, found a bug, or have an idea? Email <Mail subject="Puzzle Ops support" /> and
          include your device model and iOS version if you&apos;re reporting a problem.
        </p>

        <h2>Purchases</h2>
        <p>
          If you bought Remove Ads and ads are still showing, open <strong>Settings</strong>{' '}in the app and tap{' '}
          <strong>Restore Purchases</strong>. If that doesn&apos;t fix it, email us.
        </p>
      </>
    ),
  },
};

const DOUGHMATE: Record<LegalKind, LegalDoc> = {
  privacy: {
    title: 'DoughMate Privacy Policy',
    updated: 'September 17, 2026',
    body: (
      <>
        <p>
          DoughMate (&ldquo;the app&rdquo;) is a baking companion app made by an independent developer. This page
          explains what data the app collects, why, and how it&apos;s used.
        </p>

        <h2>Data we collect</h2>
        <p>
          DoughMate does not require an account, and does not collect your name, email address, or any other information
          that identifies you personally. The data below is collected by the app and the third-party services it uses
          (Google AdMob and RevenueCat), and none of it is linked to your identity or used to track you across other
          companies&apos; apps or websites.
        </p>
        <ul>
          <li>
            <strong>Device identifier:</strong>{' '}used to restore a previous supporter purchase on the same device, and to
            serve ads through Google AdMob.
          </li>
          <li>
            <strong>Purchase history:</strong>{' '}used to validate your supporter purchase and unlock the features that come
            with it.
          </li>
          <li>
            <strong>Advertising data:</strong>{' '}information about ads shown in the app, collected by Google AdMob to serve
            and measure ads.
          </li>
          <li>
            <strong>Product interaction:</strong>{' '}basic signals such as app launches and whether an ad was viewed,
            collected by Google AdMob to serve and measure ads.
          </li>
          <li>
            <strong>Crash and performance data:</strong>{' '}anonymous diagnostics such as crash logs and app launch time,
            collected by Google AdMob so it can tell whether its own ad code is misbehaving.
          </li>
        </ul>

        <h2>Recipes, starters, and timers</h2>
        <p>
          Everything you create in DoughMate, including recipes, sourdough starters and timers, is stored locally on your
          device only. It is never uploaded to us or to any third party, and we have no access to it.
        </p>

        <h2>Advertising</h2>
        <p>
          DoughMate shows non-personalized ads through Google AdMob unless you support the app, which removes ads.
          Because ads are non-personalized, DoughMate does not use Apple&apos;s App Tracking Transparency prompt and does
          not access your device&apos;s advertising identifier for tracking purposes. In the EEA and UK, DoughMate asks
          for your consent before showing any ads, per Google&apos;s user consent policy.
        </p>
        <p>
          Learn more about how Google&apos;s advertising products handle data:{' '}
          <Ext href={GOOGLE_PARTNER}>Google&apos;s Partner Sites policy</Ext>.
        </p>

        <h2>Purchases</h2>
        <p>
          Supporting DoughMate is a one-time, non-consumable purchase processed by Apple&apos;s App Store and managed with
          RevenueCat, a purchase infrastructure provider. RevenueCat receives your anonymous purchase receipt to validate
          the purchase and keep the supporter features unlocked across reinstalls on the same device.
        </p>
        <p>
          Learn more: <Ext href={REVENUECAT_PRIVACY}>RevenueCat&apos;s Privacy Policy</Ext>.
        </p>

        <h2>Children&apos;s privacy</h2>
        <p>
          DoughMate is not directed at children under 13, and we do not knowingly collect data from children under 13.
        </p>

        <h2>Your choices</h2>
        <p>
          You can support the app to remove ads entirely. You can also reset or limit ad tracking through your
          device&apos;s system settings at any time.
        </p>

        <h2>Changes to this policy</h2>
        <p>If this policy changes, we&apos;ll update the date at the top of this page.</p>

        <h2>Contact</h2>
        <p>
          Questions about this policy? Email <Mail />.
        </p>
      </>
    ),
  },
  terms: {
    title: 'DoughMate Terms of Use',
    updated: 'September 8, 2026',
    body: (
      <>
        <p>
          DoughMate (&ldquo;the app&rdquo;) is a baking companion app made by an independent developer. By using the app
          you agree to these terms. They&apos;re short on purpose.
        </p>

        <h2>The app is free</h2>
        <p>
          DoughMate is free to download and use. The free version is supported by ads, and every calculator, recipe tool
          and starter tracker works without paying anything.
        </p>

        <h2>Supporting the app</h2>
        <p>
          You can make a one-time purchase to support DoughMate. It is not a subscription, it does not renew, and it will
          not charge you again. As a thank you it unlocks unlimited recipes, starters and simultaneous timers, the full
          substitution library, baker&apos;s percentages, the levain build calculator, the recipe cost calculator, and
          removes ads.
        </p>
        <p>
          The purchase is processed by Apple, not by us. It is tied to your Apple Account, so you can restore it on a new
          device with the Restore purchases option in Settings. Refunds are handled by Apple under their standard
          policy; we cannot issue them ourselves. To request one, use{' '}
          <Ext href={APPLE_REPORT}>Apple&apos;s Report a Problem</Ext> page.
        </p>

        <h2>Baking is your call</h2>
        <p>
          DoughMate does its best to convert accurately and to schedule sensibly, but it gives suggestions, not
          guarantees. Ingredient densities vary by brand, by how you scoop, and by the weather in your kitchen.
          Fermentation times depend on your room, your flour and your starter. Use your own judgement, especially on
          anything involving food safety, allergens or oven temperatures. The app is provided as is, without warranty,
          and the developer is not liable for a failed bake.
        </p>

        <h2>Your content</h2>
        <p>
          Recipes, starters, notes and timers you create belong to you. They are stored on your device and we have no
          access to them. That also means we cannot recover them: if you delete the app or lose the device, they are
          gone.
        </p>

        <h2>Fair use</h2>
        <p>
          Please don&apos;t attempt to reverse engineer the app, circumvent the purchase, or use it in a way that breaks
          the law. That&apos;s the whole list.
        </p>

        <h2>Changes</h2>
        <p>
          If these terms change, we&apos;ll update the date at the top of this page. Continuing to use the app after a
          change means you accept it.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms? Email <Mail />.
        </p>
      </>
    ),
  },
  support: {
    title: 'DoughMate Support',
    updated: 'September 18, 2026',
    body: (
      <>
        <p>
          DoughMate is a baking companion app: conversions, recipes, starter tracking, timers and bake planning. If
          something is not working, this page is the fastest way to sort it out.
        </p>

        <h2>Get in touch</h2>
        <p>
          Email <Mail subject="DoughMate support" />. Please say which iPhone you are using and what you were doing when
          the problem happened. It makes a real difference to how quickly it can be fixed.
        </p>

        <h2>Common questions</h2>

        <h3>I supported the app but the features are still locked</h3>
        <p>
          Open <strong>Settings</strong>{' '}in the app, tap the <strong>Supporter</strong>{' '}row, then tap{' '}
          <strong>Restore purchases</strong>. Your purchase is tied to your Apple ID, so this works on any device signed
          in to the same account. You will not be charged again.
        </p>

        <h3>I got a new phone, or deleted and reinstalled the app</h3>
        <p>
          Same answer: <strong>Settings</strong>{' '}then <strong>Supporter</strong>{' '}then <strong>Restore purchases</strong>.
          Restoring is free.
        </p>

        <h3>Is Supporter a subscription?</h3>
        <p>No. It is a single purchase. You buy it once and it stays unlocked.</p>

        <h3>My starter reminders are not arriving</h3>
        <p>
          Check that notifications are allowed: iPhone <strong>Settings</strong>, then <strong>Notifications</strong>,
          then <strong>DoughMate</strong>. Also make sure Focus or Do Not Disturb is not silencing them at the times you
          bake.
        </p>

        <h3>Where are my recipes and starters stored?</h3>
        <p>
          On your device, and nowhere else. Nothing is uploaded and there is no account to sign in to. The trade off is
          that deleting the app deletes them, so they are not recoverable afterwards.
        </p>

        <h3>Can I get a refund?</h3>
        <p>
          Purchases are handled by Apple, so refunds go through Apple rather than through the app. Visit{' '}
          <Ext href={APPLE_REPORT}>reportaproblem.apple.com</Ext> and sign in with your Apple ID.
        </p>

        <h3>I found a bug, or I want to suggest something</h3>
        <p>Please email it. Suggestions from people who actually bake are the main reason the app gets better.</p>
      </>
    ),
  },
};

const LEGAL: Record<string, Record<LegalKind, LegalDoc>> = {
  'puzzle-ops': PUZZLE_OPS,
  doughmate: DOUGHMATE,
};

export function getLegalDoc(slug: string, kind: LegalKind): LegalDoc | undefined {
  return LEGAL[slug]?.[kind];
}

export function hasLegalPages(slug: string): boolean {
  return slug in LEGAL;
}

export const LEGAL_SLUGS = Object.keys(LEGAL);
