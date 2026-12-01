import Link from "next/link";
import type { Metadata } from "next";
import Doc from "@/components/Doc";
import { ISSUES } from "../content";

export const metadata: Metadata = {
  title: "Support",
  description: "Help for The Camera: God Mode: supported iPhones, multicam, LUTs, subscriptions, restoring purchases, and how to contact us.",
  alternates: { canonical: "/support" },
};

const qa: [string, React.ReactNode][] = [
  ["Which iPhones and iOS versions are supported?", "iPhone only, on iOS 26 or later. The app is optimized for iPhone Duo. Multicam recording (front and back at once) depends on what your iPhone supports; on other models the app shows a notice."],
  ["How do I record front and back cameras at the same time?", "Choose a picture-in-picture or split multicam view and start recording. Multiple views can be recorded as separate files."],
  ["How do I use a LUT?", "Pick one of the 54 built-in LUTs, from everyday retro looks to log-to-Rec.709 conversion. You can also import your own .cube LUT files."],
  ["What subscription do I need?", "The Camera Pro is required to use the app: $7.99 per month, or $49.99 per year with a 1-week free trial."],
  ["How do I cancel or manage my subscription?", "Subscriptions are managed by Apple. Open iPhone Settings, tap your name, then Subscriptions, and select The Camera Pro. Cancel at least 24 hours before the period ends to avoid the next charge."],
  ["How do I restore a purchase on a new iPhone?", "Sign in with the same Apple ID, open the app, and tap Restore Purchases on the paywall."],
  [
    "How do I request a refund?",
    <>
      Refunds are handled by Apple. Visit <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>, sign in, and choose the purchase.
    </>,
  ],
  ["Does the app need an account?", <>No. There is no account or sign-in. See the <Link href="/privacy">privacy policy</Link>.</>],
  ["Can I use an external monitor?", "Yes. The app offers clean HDMI and USB-C external monitor output."],
  ["Where is the teleprompter?", "It drops from the Dynamic Island while you record."],
];

export default function Support() {
  return (
    <Doc eyebrow="The Camera: God Mode" title="Support" path="/support">
      <p>Answers to common questions. Something else, or found a bug? Open an issue and we will reply there.</p>
      <p>
        <a
          href={`${ISSUES}/new`}
          className="mt-2 inline-flex rounded-full bg-fg px-5 py-3 font-mono text-[11px] uppercase leading-none tracking-[0.16em] text-bg no-underline transition-[background-color,scale] hover:bg-white active:scale-95"
        >
          Open a GitHub issue ↗
        </a>
      </p>
      <p className="text-[14px]">Include your iPhone model, iOS version, and the steps that led to the problem. Do not post personal information; issues are public.</p>

      <h2>Frequently asked questions</h2>
      {qa.map(([q, a]) => (
        <section key={q}>
          <h3>{q}</h3>
          <p>{a}</p>
        </section>
      ))}
    </Doc>
  );
}
