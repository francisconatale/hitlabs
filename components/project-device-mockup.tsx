import Image from "next/image"

interface ProjectDeviceMockupProps {
  src: string
  alt: string
  device?: string
  isReversed?: boolean
}

/**
 * Renders a bottom-anchored device frame (mobile phone or desktop window)
 * matching the split project card layout.
 */
export function ProjectDeviceMockup({
  src,
  alt,
  device = "mobile",
  isReversed = false,
}: ProjectDeviceMockupProps) {
  const isDesktop = device === "desktop"

  const columnSpan = isDesktop ? "lg:col-span-7" : "lg:col-span-6"
  const columnPadding = isDesktop ? "px-4 sm:px-8 lg:px-0" : "px-6 sm:px-10"
  const columnAlignment = isReversed
    ? isDesktop
      ? "lg:order-1 lg:justify-start lg:pr-6"
      : "lg:order-1 lg:justify-start lg:pl-14"
    : isDesktop
      ? "lg:order-2 lg:justify-end lg:pr-6"
      : "lg:order-2 lg:justify-end lg:pr-14"

  return (
    <div
      className={`${columnSpan} pt-2 lg:pt-10 ${columnPadding} flex justify-center items-end ${columnAlignment}`}
    >
      {isDesktop ? (
        <div className="w-full rounded-t-[1.5rem] border-2 border-b-0 border-border bg-background p-2.5 pb-0 shadow-md">
          <div className="rounded-t-[1rem] border border-b-0 border-border bg-background overflow-hidden">
            <div className="w-full overflow-hidden bg-background">
              <Image
                src={src}
                alt={alt}
                width={1600}
                height={900}
                sizes="(max-width: 1024px) 100vw, 720px"
                className="w-full h-auto object-contain object-top block"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="w-[250px] sm:w-[275px] rounded-t-[2.25rem] border-2 border-b-0 border-border bg-background p-2.5 pb-0 shadow-md">
          <div className="rounded-t-[1.7rem] border border-b-0 border-border bg-background overflow-hidden">
            <div className="max-h-[340px] sm:max-h-[380px] w-full overflow-hidden bg-background">
              <Image
                src={src}
                alt={alt}
                width={750}
                height={1624}
                sizes="280px"
                className="w-full h-auto object-contain object-top block"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
