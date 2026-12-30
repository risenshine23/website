import { useEffect, useRef } from 'react'

const pixelsPerSecond = 86

export function useGalleryAutoplay() {
  const ref = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const track = ref.current
    const first = track?.firstElementChild
    const repeat = track?.querySelector('.gallery-repeat')
    if (!track || !first || !repeat) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const canHover = window.matchMedia('(any-hover: hover)')
    let frame = 0
    let previousTime: number | null = null
    let position = 0
    let loopWidth = 0
    let visible = false
    let touchScrolling = false
    let touchResumeTimer: number | undefined

    const pause = () => {
      window.cancelAnimationFrame(frame)
      frame = 0
      previousTime = null
    }

    const advance = (time: number) => {
      frame = 0
      if (!visible || document.hidden || reducedMotion.matches || !loopWidth || touchScrolling ||
          track.matches(':focus-within') || (canHover.matches && track.matches(':hover'))) {
        previousTime = null
        return
      }

      if (previousTime === null) position = track.scrollLeft
      else position += pixelsPerSecond * Math.min(time - previousTime, 64) / 1000

      previousTime = time
      // The repeated sequence makes the wrapped position visually identical.
      position %= loopWidth
      track.scrollTo({ left: position, behavior: 'instant' })
      schedule()
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(advance)
    }

    const measure = () => {
      loopWidth = repeat.getBoundingClientRect().left - first.getBoundingClientRect().left
      schedule()
    }

    const onVisibilityChange = () => {
      if (document.hidden || reducedMotion.matches) pause()
      else measure()
    }

    const onTouchStart = () => {
      window.clearTimeout(touchResumeTimer)
      touchScrolling = true
      pause()
    }

    const onTouchEnd = (event: TouchEvent) => {
      if (event.touches.length) return
      // Let a native swipe coast briefly before restarting autoplay.
      touchResumeTimer = window.setTimeout(() => {
        touchScrolling = false
        schedule()
      }, 800)
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.5
      if (visible) schedule()
      else pause()
    }, { threshold: 0.5 })
    const resize = new ResizeObserver(measure)

    intersection.observe(track)
    resize.observe(track)
    measure()
    track.addEventListener('pointerenter', pause)
    track.addEventListener('pointerleave', schedule)
    track.addEventListener('focusin', pause)
    track.addEventListener('focusout', schedule)
    track.addEventListener('touchstart', onTouchStart, { passive: true })
    track.addEventListener('touchend', onTouchEnd, { passive: true })
    track.addEventListener('touchcancel', onTouchEnd, { passive: true })
    reducedMotion.addEventListener('change', onVisibilityChange)
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      intersection.disconnect()
      resize.disconnect()
      pause()
      window.clearTimeout(touchResumeTimer)
      track.removeEventListener('pointerenter', pause)
      track.removeEventListener('pointerleave', schedule)
      track.removeEventListener('focusin', pause)
      track.removeEventListener('focusout', schedule)
      track.removeEventListener('touchstart', onTouchStart)
      track.removeEventListener('touchend', onTouchEnd)
      track.removeEventListener('touchcancel', onTouchEnd)
      reducedMotion.removeEventListener('change', onVisibilityChange)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [])

  return ref
}
