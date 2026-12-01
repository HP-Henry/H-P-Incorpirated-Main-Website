import { useEffect, useMemo, useState } from 'react'
import { supabase } from './supabaseClient.js'
import './product-extras.css'

const extraTabs = [
  { id: 'features', label: 'Features', title: 'Built for useful everyday moments', body: 'Explore the core strengths and practical tools that shape this product.', icon: '✦' },
  { id: 'use-cases', label: 'Use cases', title: 'Find the right way to use it', body: 'Discover practical ways for individuals, students, families and teams to make the service part of their routine.', icon: '◎' },
  { id: 'screenshots', label: 'Screenshots', title: 'Preview the experience', body: 'Visit the product for the latest live interface, layouts and visual examples.', icon: '▣' },
  { id: 'faq', label: 'FAQs', title: 'Answers to common questions', body: 'Open the live product for current requirements, supported features and account information.', icon: '?' },
  { id: 'accessibility', label: 'Accessibility', title: 'Designed to be approachable', body: 'Look for clear labels, readable layouts, keyboard-friendly controls and responsive experiences as each product evolves.', icon: '♿' },
  { id: 'privacy', label: 'Privacy', title: 'Know how this product is used', body: 'Review each external product’s own privacy information before entering account details or sensitive information.', icon: '◉' },
  { id: 'updates', label: 'Updates', title: 'Continue following the product', body: 'Service features can change over time. Revisit the dedicated product site for the latest release experience.', icon: '↻' },
  { id: 'pricing', label: 'Pricing', title: 'Check current availability', body: 'Pricing and access rules are determined by the live product. No separate H/P portal subscription is implied here.', icon: '$' },
  { id: 'support', label: 'Support', title: 'Get help where it belongs', body: 'Visit the product you are using for its current help, documentation or contact options.', icon: '●' },
  { id: 'roadmap', label: 'Roadmap', title: 'Explore what could come next', body: 'Future features are discovered through feedback and testing. Only the live product should be treated as confirmed availability.', icon: '⌁' },
]

export default function ProductExtras() {
  const [active, setActive] = useState(extraTabs[0].id)
  const [saved, setSaved] = useState(false)
  const [sessionUser, setSessionUser] = useState(null)

  const slug = window.location.pathname.split('/').pop() || 'index.html'
  const onProductPage = slug !== 'index.html' && slug !== 'accounts.html' && slug !== 'employee.html' && slug !== 'about.html'

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setSessionUser(data.session?.user || null))
  }, [])

  useEffect(() => {
    if (!onProductPage || !supabase) return
    supabase.auth.getSession().then(async ({ data }) => {
      if (!data.session?.user) return
      const { data: row } = await supabase
        .from('favorite_products')
        .select('slug')
        .eq('user_id', data.session.user.id)
        .eq('slug', slug)
        .maybeSingle()
      setSaved(Boolean(row))
    })
  }, [slug, onProductPage])

  const tab = useMemo(() => extraTabs.find((item) => item.id === active) || extraTabs[0], [active])

  async function toggleSaved() {
    if (!supabase) return
    const { data } = await supabase.auth.getSession()
    if (!data.session?.user) {
      window.location.href = 'accounts.html'
      return
    }
    if (saved) {
      await supabase.from('favorite_products').delete().eq('user_id', data.session.user.id).eq('slug', slug)
      setSaved(false)
    } else {
      await supabase.from('favorite_products').upsert({ user_id: data.session.user.id, slug }, { onConflict: 'user_id,slug' })
      setSaved(true)
    }
  }

  if (!onProductPage) return null

  return (
    <section className="extra-product-panel" aria-label="Additional product information">
      <div className="extra-product-heading">
        <div><span className="eyebrow">Product insight</span><h2>Everything you need to get started</h2></div>
        <button type="button" className={saved ? 'saved-product selected' : 'saved-product'} onClick={toggleSaved}>
          {saved ? '★ Saved to my account' : '☆ Save product'}
        </button>
      </div>
      <div className="extra-product-tabs" role="tablist" aria-label="Product detail tabs">
        {extraTabs.map((item) => (
          <button key={item.id} role="tab" aria-selected={active === item.id} className={active === item.id ? 'active' : ''} onClick={() => setActive(item.id)}>
            <span>{item.icon}</span>{item.label}
          </button>
        ))}
      </div>
      <div className="extra-product-content" role="tabpanel">
        <span className="extra-tab-icon">{tab.icon}</span>
        <div><h3>{tab.title}</h3><p>{tab.body}</p></div>
      </div>
    </section>
  )
}
