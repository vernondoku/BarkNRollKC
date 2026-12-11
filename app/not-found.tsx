import Link from "next/link";
export default function NotFound() {
  return (<section className="section"><div className="wrap"><h1>Wrong driveway</h1><p className="lede">That page isn&rsquo;t here. <Link href="/">Back to the front door</Link>.</p></div></section>);
}
