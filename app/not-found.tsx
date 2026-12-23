import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page flex flex-1 flex-col items-start justify-center gap-5">
      <h1 className="display text-4xl">This page doesn&rsquo;t exist.</h1>
      <p className="text-soft">The address may have changed when the site was rebuilt.</p>
      <Link href="/" className="button button-solid">
        See the projects
      </Link>
    </div>
  );
}
