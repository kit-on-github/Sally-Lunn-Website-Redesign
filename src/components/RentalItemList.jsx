import RentalItem from './RentalItem.jsx'
import rentalItems from '../data/rentalItems.js'

function RentalItemList({ quantities, onQuantityChange }) {
  const categories = [...new Set(rentalItems.map(item => item.category))]

  return (
    <section className="rental-item-list">
      {categories.map(category => (
        <div className="rental-category" key={category}>
          <h3>{category}</h3>
          {rentalItems
            .filter(item => item.category === category)
            .map(item => (
              <RentalItem
                key={item.id}
                item={item}
                quantity={quantities[item.id]}
                onQuantityChange={onQuantityChange}
              />
            ))}
        </div>
      ))}
    </section>
  )
}

export default RentalItemList