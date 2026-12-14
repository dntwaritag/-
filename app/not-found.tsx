import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap study">
      <h1>Page not found</h1>
      <p><Link href="/">Go to the home page</Link></p>
    </div>
  );
}
