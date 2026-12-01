import type { Metadata } from "next";
import Doc from "@/components/Doc";
import { ISSUES } from "../content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "The Camera: God Mode has no account, no tracking, and collects no data off your device. Your footage stays on your iPhone.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <Doc eyebrow="The Camera: God Mode" title="Privacy" path="/privacy" updated="December 1, 2026">
      <p>This policy covers The Camera: God Mode for iPhone (the &ldquo;app&rdquo;) and this website. The short version: the app does not collect your data.</p>

      <h2>Summary</h2>
      <ul>
        <li>No account or sign-in is required.</li>
        <li>No tracking, analytics SDKs, or advertising identifiers.</li>
        <li>No data is collected off your device by the developer.</li>
        <li>Camera, microphone, and photo library access is used on your device only.</li>
        <li>Purchases are processed by Apple through StoreKit.</li>
      </ul>

      <h2>Camera, microphone, and photos</h2>
      <p>
        The app uses the camera and microphone to record video and audio. Recordings, LUTs you import, and your settings are stored on your device. If you save a recording to your Photos library, it stays on your device
        under Apple&rsquo;s own Photos system. The developer never receives your recordings.
      </p>

      <h2>Purchases</h2>
      <p>
        The Camera Pro subscription is processed by Apple through StoreKit. The app checks your subscription status with Apple to unlock its features. The developer does not receive your payment details or your Apple ID.
      </p>

      <h2>Data we do not collect</h2>
      <p>We do not collect your name, email, location, contacts, usage analytics, crash reports, or device identifiers. The app sends nothing to our servers.</p>

      <h2>Third parties</h2>
      <p>
        The app includes no third-party analytics or advertising SDKs. The App Store and StoreKit are covered by{" "}
        <a href="https://www.apple.com/legal/privacy/">Apple&rsquo;s privacy policy</a>.
      </p>

      <h2>This website</h2>
      <p>This site sets no cookies and runs no analytics. Our host, Vercel, may keep standard server logs (such as IP address and request time) for security and operations.</p>

      <h2>Children</h2>
      <p>The app does not knowingly collect information from anyone, including children.</p>

      <h2>Changes</h2>
      <p>If this policy changes, the updated version will be posted on this page with a new date.</p>

      <h2>Contact</h2>
      <p>
        Questions about this policy: open an issue on <a href={ISSUES}>GitHub Issues</a>.
      </p>
    </Doc>
  );
}
