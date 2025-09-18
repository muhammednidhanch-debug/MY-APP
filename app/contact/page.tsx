import Link from "next/link";

export default function ContactPage() {
  return (
    <div>
        <h1>WAKE UP TO REALITY</h1>
        <Link href="/about">about</Link>
        <Link href="/contact">contact</Link>
        <Link href="/">home</Link>
    </div>
  );
}