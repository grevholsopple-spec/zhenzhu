/* 站点交互：滚动入场 + 按压反馈。动画都交给 CSS，JS 只切类。 */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const canObserve = 'IntersectionObserver' in window

  if (!reduce && canObserve) {
    const targets = [...document.querySelectorAll('main > .card, main > .grid > .card, main > .steps > .step, main > .spec, main > details, main > .split > .card')]
      .filter(el => el.dataset.reveal !== 'off')
    targets.forEach((el, index) => {
      el.classList.add('reveal')
      el.style.transitionDelay = `${Math.min(index, 6) * 40}ms`
    })
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('in')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 })
    targets.forEach(el => observer.observe(el))
    // 兜底：6 秒内还没进过视口的，直接显示，避免一直空着。
    setTimeout(() => targets.forEach(el => el.classList.add('in')), 6000)
  }

  const clear = () => {
    for (const el of document.querySelectorAll('.pressed')) el.classList.remove('pressed')
  }
  document.addEventListener('pointerdown', (event) => {
    const target = event.target instanceof Element ? event.target.closest('.btn, .step, details summary, .choice') : null
    if (target) target.classList.add('pressed')
  }, { passive: true })
  document.addEventListener('pointerup', clear, { passive: true })
  document.addEventListener('pointercancel', clear, { passive: true })
})()
