import Link from "next/link";
import { copy } from "@/content/site";
export default function Lost() {
  return (
    <section className="lost wrap" data-heal>
      <h1>404</h1>
      <p className="mono">{copy.invalid}</p>
      <Link className="btn" href="/">
        {copy.fix}
      </Link>
    </section>
  );
}
