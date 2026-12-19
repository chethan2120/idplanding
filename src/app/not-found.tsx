import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import Atmosphere from "@/components/shared/Atmosphere";

export default function NotFound() {
  return (
    <main className="atmo grid min-h-svh place-items-center px-6 text-center">
      <Atmosphere />
      <div className="flex flex-col items-center gap-6">
        <p className="t-label opacity-60">404</p>
        <h1 className="t-h2">
          THIS SCENE WAS CUT.
          <span className="serif ink-gradient block pt-2">The page you&apos;re looking for doesn&apos;t exist.</span>
        </h1>
        <Link href="/" className={buttonClass("dark", "lg")}>
          Back to property films
        </Link>
      </div>
    </main>
  );
}
