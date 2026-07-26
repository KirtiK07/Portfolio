import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted">
        <span>{profile.name} © 2026</span>
        <span>{profile.location}</span>
      </div>
    </footer>
  );
}
