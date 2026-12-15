import './RentalItem.css'

function RentalItem({ item, quantity, onQuantityChange }) {
  return (
    <article className="rental-item">
      <div className="rental-item-details">
        <h4>{item.name}</h4>
        <p className="rental-item-price">
          ${item.price.toFixed(2)} <span>{item.unit || 'rental rate'}</span>
        </p>
        {item.description && <p className="rental-item-description">{item.description}</p>}
      </div>
      <div className="rental-item-quantity">
        <label htmlFor={`rental-${item.id}`}>Quantity</label>
        <input
          type="number"
          id={`rental-${item.id}`}
          name={`rental-${item.id}`}
          aria-label={`${item.name} quantity`}
          min="0"
          step="1"
          inputMode="numeric"
          value={quantity}
          onChange={event => onQuantityChange(item.id, event.target.value)}
        />
      </div>
    </article>
  )
}

export default RentalItem