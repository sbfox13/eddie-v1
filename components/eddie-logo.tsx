import Image from "next/image"

export function EddieLogo({ className = "" }: { className?: string }) {
  return <Image src="/images/eddie-logo.png" alt="Eddie" width={80} height={40} className={className} priority />
}
