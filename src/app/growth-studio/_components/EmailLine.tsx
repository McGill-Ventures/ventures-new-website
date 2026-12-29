import { EMAIL } from "./links";

export function EmailLine({ children }: { children: string }) {
  return (
    <p className="w-full font-body text-purple-100/80">
      {children}{" "}
      <a href={`mailto:${EMAIL}`} className="font-semibold wrap-anywhere text-white underline decoration-white/35 underline-offset-4 transition-colors hover:decoration-white">
        {EMAIL}
      </a>
    </p>
  );
}
