import type { Metadata } from "next";
import { SignedIn } from "./signed-in";

// Google sign-in for the Ridgeline Typing Windows app ends here. The page hands the result to the app through a
// ridgeline://auth link. The code it carries is a PKCE code: useless without the secret the app kept.
export const metadata: Metadata = {
  title: "Ridgeline Typing — Signing you in",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function SignedInPage() {
  return <SignedIn />;
}
