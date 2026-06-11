import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>
        Campus Notifications
      </h1>

      <Link href="/notifications">
        All Notifications
      </Link>

      <br />

      <Link href="/priority">
        Priority Inbox
      </Link>
    </div>
  );
}