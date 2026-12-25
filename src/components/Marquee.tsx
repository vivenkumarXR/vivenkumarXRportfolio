const ITEMS = [
  'DIGITAL TWIN',
  'NVIDIA OMNIVERSE',
  'OPENUSD',
  'EXTENDED REALITY',
  'PHYSICAL AI',
  'EDGE COMPUTING',
  'UNITY',
  'WEBXR',
  'IOT',
  'SPATIAL COMPUTING',
]

export default function Marquee() {
  // duplicated once so the -50% translate loops seamlessly
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className="hairline-t hairline-b overflow-hidden py-4 select-none" aria-hidden>
      <div className="marquee-track gap-0">
        {row.map((item, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="font-mono text-xs sm:text-sm tracking-[0.3em] text-[#8a8a93] px-6">
              {item}
            </span>
            <span className="text-[#ccff00] text-xs">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
