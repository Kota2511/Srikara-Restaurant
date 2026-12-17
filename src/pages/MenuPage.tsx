import { useMemo, useState } from 'react'
import { ArrowRight, Search, UtensilsCrossed } from 'lucide-react'
import { Link } from 'react-router-dom'
import MenuCard from '../components/MenuCard'
import { useDemoStore } from '../context/useDemoStore'
import type { MenuItem } from '../types/menu'
import './DemoPages.css'

const priceRanges = [
  { label: 'All sample prices', min: 0, max: Number.POSITIVE_INFINITY, inclusiveMin: true },
  { label: '₹1–₹200', min: 1, max: 200, inclusiveMin: true },
  { label: '₹200–₹400', min: 200, max: 400, inclusiveMin: false },
  { label: '₹400–₹600', min: 400, max: 600, inclusiveMin: false },
  { label: '₹600–₹800', min: 600, max: 800, inclusiveMin: false },
  { label: '₹800–₹1,000', min: 800, max: 1000, inclusiveMin: false },
]

type DietaryFilter = 'All' | 'Veg' | 'Non-veg'

function MenuPage() {
  const { menuItems, addToCart } = useDemoStore()
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('All')
  const [priceRangeLabel, setPriceRangeLabel] = useState(priceRanges[0].label)
  const [announcement, setAnnouncement] = useState('')

  const categories = useMemo(
    () => ['All', ...new Set(menuItems.map((item) => item.category))],
    [menuItems],
  )

  const visibleItems = useMemo(() => {
    const activeRange =
      priceRanges.find((range) => range.label === priceRangeLabel) ?? priceRanges[0]
    const normalizedQuery = query.trim().toLowerCase()

    return menuItems.filter((item) => {
      const matchesQuery =
        !normalizedQuery ||
        `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(normalizedQuery)

      return (
        matchesQuery &&
        (selectedCategory === 'All' || item.category === selectedCategory) &&
        (dietaryFilter === 'All' || item.dietaryType === dietaryFilter) &&
        (activeRange.inclusiveMin
          ? item.price >= activeRange.min
          : item.price > activeRange.min) &&
        item.price <= activeRange.max
      )
    })
  }, [dietaryFilter, menuItems, priceRangeLabel, query, selectedCategory])

  const handleAddToCart = (item: MenuItem) => {
    const added = addToCart(item)
    setAnnouncement(
      added
        ? `${item.name}, a sample item, added to your cart.`
        : 'The sample item could not be added because browser storage is unavailable.',
    )
  }

  const resetFilters = () => {
    setQuery('')
    setSelectedCategory('All')
    setDietaryFilter('All')
    setPriceRangeLabel(priceRanges[0].label)
  }

  return (
    <main className="demo-page menu-page" id="main-content">
      <section className="page-hero page-hero--compact">
        <div className="container">
          <p className="eyebrow eyebrow--gold">Browse our preview</p>
          <h1>Sample <em>menu</em></h1>
          <p>Search and filter illustrative menu items. Restaurant offerings have not been verified.</p>
        </div>
      </section>

      <section className="container menu-page__content">
        <div className="sample-notice" role="note">
          <UtensilsCrossed size={18} aria-hidden="true" />
          <p>
            <strong>Demo menu only.</strong> Names, photos, dietary labels, descriptions, and prices
            are sample data—not verified Srikara Restaurant offerings.
          </p>
        </div>

        <div className="menu-filters" role="search">
          <label className="menu-search">
            <span>Search sample menu</span>
            <span className="menu-search__input">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search dishes or categories"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </span>
          </label>
          <label className="filter-select">
            <span>Sample price range</span>
            <select
              value={priceRangeLabel}
              onChange={(event) => setPriceRangeLabel(event.target.value)}
            >
              {priceRanges.map((range) => (
                <option key={range.label} value={range.label}>
                  {range.label}
                </option>
              ))}
            </select>
          </label>
          <fieldset className="dietary-filter">
            <legend>Dietary type</legend>
            {(['All', 'Veg', 'Non-veg'] as const).map((filter) => (
              <button
                key={filter}
                type="button"
                className={dietaryFilter === filter ? 'is-selected' : ''}
                aria-pressed={dietaryFilter === filter}
                onClick={() => setDietaryFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </fieldset>
        </div>

        <div className="category-list" aria-label="Food categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={selectedCategory === category ? 'is-selected' : ''}
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="menu-results-heading">
          <p>
            Showing <strong>{visibleItems.length}</strong> sample{' '}
            {visibleItems.length === 1 ? 'item' : 'items'}
          </p>
          <button type="button" className="text-link" onClick={resetFilters}>
            Clear filters
          </button>
        </div>

        {visibleItems.length > 0 ? (
          <div className="menu-grid">
            {visibleItems.map((item) => (
              <MenuCard key={item.id} item={item} onAddToCart={handleAddToCart} />
            ))}
          </div>
        ) : (
          <div className="empty-results">
            <h2>No sample items match those filters</h2>
            <p>Try a different search or clear the selected filters.</p>
            <button className="button button--gold" type="button" onClick={resetFilters}>
              Clear filters
            </button>
          </div>
        )}

        <p className="cart-announcement" aria-live="polite">
          {announcement}
        </p>

        <div className="menu-page__bottom-link">
          <span>Planning a visit instead?</span>
          <Link className="text-arrow-button" to="/reserve">
            Request a demo reservation <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}

export default MenuPage
