import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Dr. Sonali Bhartwal",
  description: "How enquiries and personal information are handled by the practice of Dr. Sonali Bhartwal.",
};

// [CONFIRM] Replace with a privacy policy reviewed for the practice.
export default function Privacy() {
  return (
    <main className="gutter mx-auto max-w-3xl py-32">
      <Link href="/" className="eyebrow link-line text-taupe">← Return</Link>
      <h1 className="display mt-12 text-[clamp(44px,6vw,80px)]">Privacy <em>Policy.</em></h1>
      <div className="body-copy mt-10 space-y-6 text-espresso/75">
        <p>This privacy policy is a placeholder and will be replaced with the practice&rsquo;s confirmed policy before launch.</p>
        <p>Information shared through the consultation enquiry is used solely to respond to that enquiry and is treated with discretion.</p>
      </div>
    </main>
  );
}
