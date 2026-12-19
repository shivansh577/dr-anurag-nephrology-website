import { useEffect, useRef } from "react"
import ScrollTrigger from "gsap/ScrollTrigger"

export function useGSAPScrollTrigger({
  triggerElement,
  start = "top 80%",
  end = "bottom 20%",
  onEnter,
  onLeave,
}: {
  triggerElement: HTMLElement | null
  start?: string
  end?: string
  onEnter?: () => void
  onLeave?: () => void
}) {
  useEffect(() => {
    if (typeof window === "undefined") return

    ScrollTrigger.defaults = { ...ScrollTrigger.defaults, limitCallbacks: true }

    const trigger = triggerElement

    if (!trigger) return

    const handler = () => {
      if (onEnter) onEnter()
    }

    const leaveHandler = () => {
      if (onLeave) onLeave()
    }

    ScrollTrigger.create({
      trigger,
      start,
      end,
      onEnter: handler,
      onEnterBack: handler,
      onLeave: leaveHandler,
      onLeaveBack: leaveHandler,
    })

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill())
    }
  }, [triggerElement, start, end, onEnter, onLeave])
}

export function GSAPScrollTrigger({
  trigger,
  start = "top 80%",
  end = "bottom 20%",
  onEnter,
  children,
}: {
  trigger: string
  start?: string
  end?: string
  onEnter?: () => void
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAPScrollTrigger({
    triggerElement: ref.current,
    start,
    end,
    onEnter,
  })

  return <div ref={ref} className="hidden">{children}</div>
}