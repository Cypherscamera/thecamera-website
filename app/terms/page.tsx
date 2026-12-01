import Link from "next/link";
import type { Metadata } from "next";
import Doc from "@/components/Doc";
import { ISSUES } from "../content";

const EULA = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for The Camera: God Mode, including the Apple standard EULA and The Camera Pro subscription terms: $7.99/month or $49.99/year with a 1-week free trial.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <Doc eyebrow="The Camera: God Mode" title="Terms" path="/terms" updated="December 1, 2026">
      <h2>1. Licence</h2>
      <p>
        The Camera: God Mode (the &ldquo;app&rdquo;) is licensed to you, not sold, under Apple&rsquo;s{" "}
        <a href={EULA}>Licensed Application End User License Agreement</a> (the &ldquo;Standard EULA&rdquo;). The Standard EULA governs your use of the app. These terms add the subscription details below; where they
        differ, the Standard EULA applies.
      </p>

      <h2>2. The Camera Pro subscription</h2>
      <p>An active The Camera Pro subscription is required to use the app. Two plans are offered:</p>
      <ul>
        <li>Monthly: $7.99 per month.</li>
        <li>Yearly: $49.99 per year, starting with a 1-week free trial.</li>
      </ul>
      <p>Prices are in US dollars; App Store prices in other countries are set in local currency and may include tax.</p>

      <h2>3. Billing and auto-renewal</h2>
      <ul>
        <li>Payment is charged to your Apple ID account when you confirm the purchase, or when the free trial ends.</li>
        <li>Your subscription renews automatically at the same price and duration unless you cancel at least 24 hours before the end of the current period.</li>
        <li>Your account is charged for renewal within 24 hours before the end of the current period.</li>
        <li>Manage or cancel any time in iPhone Settings → your name → Subscriptions. Cancelling stops the next renewal; access continues to the end of the paid period.</li>
        <li>If you cancel during the free trial, you are not charged. Any unused part of a free trial is forfeited when you buy a subscription.</li>
        <li>Refunds are handled by Apple under its own policies, at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.</li>
      </ul>

      <h2>4. Your content</h2>
      <p>
        Everything you record stays on your device and belongs to you. You are responsible for what you record and for having the rights and consents it needs, including from people you film and for LUTs you import.
      </p>

      <h2>5. Acceptable use</h2>
      <p>Do not use the app to break the law or to record people where they have a reasonable expectation of privacy without their consent.</p>

      <h2>6. Features and devices</h2>
      <p>
        Some features depend on your iPhone model and iOS version, such as simultaneous front and back recording, ProRes, and certain frame rates and resolutions. Features may change between versions.
      </p>

      <h2>7. Disclaimer and liability</h2>
      <p>
        The app is provided &ldquo;as is&rdquo;. To the fullest extent allowed by law, we disclaim warranties and limit liability as set out in the Standard EULA. Keep backups of footage that matters.
      </p>

      <h2>8. Privacy</h2>
      <p>
        See the <Link href="/privacy">privacy policy</Link>. In short: no account, no tracking, and no data collected off your device.
      </p>

      <h2>9. Changes</h2>
      <p>We may update these terms. The new version will be posted here with a new date. Continuing to use the app after a change means you accept it.</p>

      <h2>10. Contact</h2>
      <p>
        Questions about these terms: open an issue on <a href={ISSUES}>GitHub Issues</a>.
      </p>
    </Doc>
  );
}
