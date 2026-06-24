const languages = [
  { name: 'JavaScript', level: 'Avançado', pct: 95, color: '#f7df1e', abbr: 'JS' },
  { name: 'TypeScript', level: 'Avançado', pct: 90, color: '#3178c6', abbr: 'TS' },
  // { name: 'Python', level: 'Avançado', pct: 85, color: '#3776ab', abbr: 'Py' },
  // { name: 'Java', level: 'Intermediário', pct: 75, color: '#ed8b00', abbr: 'Jv' },
  // { name: 'Go', level: 'Intermediário', pct: 70, color: '#00add8', abbr: 'Go' },
  { name: 'PHP', level: 'Avançado', pct: 95, color: '#777bb4', abbr: 'Ph' },
  { name: 'SQL', level: 'Avançado', pct: 95, color: '#336791', abbr: 'SQ' },
   { name: 'Vue.js', level: 'Avançado', pct: 95, color: '#42b883', abbr: 'Vu' },
  // { name: 'Rust', level: 'Iniciante', pct: 45, color: '#dea584', abbr: 'Rs' },
  // { name: 'React', level: 'Avançado', pct: 92, color: '#61dafb', abbr: 'Re' },
  { name: 'Node.js', level: 'Intermediário', pct: 60, color: '#68a063', abbr: 'Nd' },
 
  // { name: 'Docker', level: ' Avançado', pct: 82, color: '#2496ed', abbr: 'Dk' },
]

function renderLanguages() {
  const grid = document.getElementById('lang-grid')
  if (!grid) return

  grid.innerHTML = languages
    .map(
      (lang, i) => `
    <div class="lang-card" data-index="${i}" style="transition-delay: ${i * 50}ms">
      <div class="lang-icon" style="color: ${lang.color}">${lang.abbr}</div>
      <span class="lang-name">${lang.name}</span>
      <span class="lang-level">${lang.level}</span>
      <div class="lang-bar">
        <div class="lang-bar-fill" data-pct="${lang.pct}" style="width: 0%"></div>
      </div>
    </div>`
    )
    .join('')
}

function initScrollAnimations() {
  const cards = document.querySelectorAll('.lang-card')

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('visible')
        const fill = entry.target.querySelector('.lang-bar-fill')
        if (fill) {
          const pct = fill.dataset.pct
          requestAnimationFrame(() => {
            fill.style.width = `${pct}%`
          })
        }
      })
    },
    { threshold: 0.2 }
  )

  cards.forEach((card) => observer.observe(card))
}

function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle')
  const nav = document.querySelector('.nav')
  if (!toggle || !nav) return

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open')
    toggle.setAttribute('aria-expanded', open)
  })

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open')
      toggle.setAttribute('aria-expanded', 'false')
    })
  })
}

function initHeaderScroll() {
  const header = document.querySelector('.header')
  if (!header) return

  window.addEventListener(
    'scroll',
    () => {
      header.style.borderBottomColor =
        window.scrollY > 50 ? 'rgba(0, 212, 232, 0.2)' : ''
    },
    { passive: true }
  )
}

renderLanguages()
initScrollAnimations()
initMobileMenu()
initHeaderScroll()
