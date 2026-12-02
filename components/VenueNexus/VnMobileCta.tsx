import { BtnPrimary } from "./parts"

export function VnMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] flex items-center gap-3 bg-vn-ink px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] md:hidden">
      <p className="flex-1 text-[13px] leading-[1.35] text-white">
        See Venue Nexus with your own enquiries.
      </p>
      <BtnPrimary href="#demo" className="min-h-[46px]">
        Book a demo
      </BtnPrimary>
    </div>
  )
}
