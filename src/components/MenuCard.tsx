import { ArrowUpRight, Plus } from 'lucide-react'
import type { MenuItem } from '../types/menu'

interface MenuCardProps {
  item: MenuItem
  onAddToCart: (item: MenuItem) => void
}

function MenuCard({ item, onAddToCart }: MenuCardProps) {
  return (
    <article className="menu-card">
      <div className="menu-card__image-wrap">
        <img
          className="menu-card__image"
          src={item.imageUrl}
          alt={item.imageAlt}
          loading="lazy"
          decoding="async"
        />
        <span className="sample-badge">Sample item</span>
        <span className="menu-card__category">{item.category}</span>
      </div>
      <div className="menu-card__body">
        <div className="menu-card__title-row">
          <h3>{item.name}</h3>
          <ArrowUpRight size={18} aria-hidden="true" />
        </div>
        <p className="menu-card__description">{item.description}</p>
        <div className="menu-card__footer">
          <span className="menu-card__price">
            <span>Sample price</span>
            <strong>₹{item.price}</strong>
          </span>
          <button
            className="add-to-cart-button"
            type="button"
            onClick={() => onAddToCart(item)}
            aria-label={`Add sample item ${item.name} to cart`}
          >
            <Plus size={16} aria-hidden="true" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}

export default MenuCard
