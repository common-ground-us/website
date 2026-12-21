import type { Policy } from "@/lib/types";
import Link from "next/link";

function SupportBar({
  label,
  value,
  color,
  trackColor = "#e2e8f0",
  emphasis = false,
}: {
  label: string;
  value: number | null;
  color: string;
  trackColor?: string;
  emphasis?: boolean;
}) {
  if (value === null) return null;
  return (
    <div className="flex items-center gap-2 text-xs">
      <span
        className={`w-5 shrink-0 ${
          emphasis ? "text-[#0f766e] font-semibold" : "text-[#718096]"
        }`}
      >
        {label}
      </span>
      <div
        className={`flex-1 rounded-full overflow-hidden ${
          emphasis ? "h-2" : "h-1.5"
        }`}
        style={{ backgroundColor: trackColor }}
      >
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
      <span
        className={`w-8 text-right font-mono tabular-nums ${
          emphasis ? "text-[#0f766e] font-semibold" : "text-[#4a5568]"
        }`}
      >
        {value}%
      </span>
    </div>
  );
}

export default function PolicyCard({ policy }: { policy: Policy }) {
  const teaserText =
    policy.proscons?.briefingSummary ||
    policy.surveys[0]?.questionText ||
    "";

  return (
    <Link
      href={`/policies/${policy.id}/`}
      className="block bg-white rounded-xl border border-[#e2e8f0] p-5 hover:border-[#1a2a4a] hover:shadow-md transition-all group"
    >
      {/* Issue area badge + Common Ground badge */}
      <div className="flex items-center gap-2 mb-2 flex-wrap">
        {policy.issueArea && (
          <span className="inline-block text-xs font-medium px-2 py-0.5 rounded-full bg-[#f5f6f8] text-[#4a5568]">
            {policy.issueArea}
          </span>
        )}
        {/* `bothAbove67` means both parties clear two-thirds on the stored survey.
            One row is a deliberate exception: the abortion-before-viability item
            (R 74 · D 91) is flagged false even though it clears, per the published
            hold documented in the Platform Rationale ("Decisions from the first
            two-year review — Abortion"). The flag thus does double duty; if more
            principled-hold rows appear, give them their own field. */}
        {policy.bothAbove67 && (
          <span className="inline-block text-xs font-semibold px-2 py-0.5 rounded-full bg-[#f0fdfa] text-[#0f766e]">
            ✓ Common Ground
          </span>
        )}
      </div>

      {/* Policy title */}
      <h3 className="font-display font-bold text-[#1a2a4a] text-base leading-snug mb-3 group-hover:text-[#b22234] transition-colors line-clamp-3">
        {policy.policyTitle}
      </h3>

      {/* National support — the big scannable number (navy, not a traffic light) */}
      {policy.natSupport !== null && (
        <div className="mb-3 flex items-center gap-2">
          <span className="text-2xl font-bold tabular-nums text-[#1a2a4a]">
            {policy.natSupport}%
          </span>
          <span className="text-xs text-[#718096]">national support</span>
        </div>
      )}

      {/* Support breakdown — All, then R and D, all on the same track/scale */}
      <div className="space-y-1.5">
        <SupportBar
          label="All"
          value={policy.natSupport}
          color="#0d9488"
          trackColor="#ccfbf1"
          emphasis
        />
        <SupportBar label="R" value={policy.repSupport} color="#b94a48" />
        <SupportBar label="D" value={policy.demSupport} color="#3c5fa8" />
      </div>

      {/* Teaser text */}
      {teaserText && (
        <p className="mt-3 text-xs text-[#718096] line-clamp-2 leading-relaxed">
          {teaserText}
        </p>
      )}
    </Link>
  );
}
