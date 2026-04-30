import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow p-4">
      <nav className="max-w-5xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">TechNova</h1>

        <div className="space-x-4">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/team">Team</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </nav>
    </header>
  );
}