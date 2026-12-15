import PageContainer from '../components/PageContainer.jsx'
import RentalItemList from '../components/RentalItemList.jsx'
import RentalGallery from '../components/RentalGallery.jsx'
import rentalItems from '../data/rentalItems.js'
import './Rentals.css'

function Rentals() {
  return (
    <PageContainer maxWidth="900px" className="rentals-layout">

      <section className="rentals-introduction">
        <h1>Our Rental Form</h1>

        <p>
          Hosting a party for whatever occasion presents many challenges.
          Of course there's the food and we have already covered that side.
          Then there's...what does everyone eat off of?
          Whether you are hosting a simple tea party, a garden party,
          a shower, an office party, an open house or a wedding,
          the odds are you will not have enough cups, saucers,
          plates, glasses, linens, chairs and tables.
        </p>

        <p>
          We are proud to announce that you can now rent these items
          at very reasonable rates from Sally Lunn's Rentals.
          A credit card is required for all rental orders.
        </p>
      </section>

      <RentalGallery />
      <RentalItemList />

      <button type="submit" className="rentals-order-button">
        Order
      </button>
      <section className="rentals-price-list">
        <h2>Rental Items</h2>
        <ul>
          {rentalItems.map(item => (
            <li key={item.id}>
              <strong>{item.name}</strong> - ${item.price.toFixed(2)}
              {item.unit && ` (${item.unit})`}
              {item.description && <p>{item.description}</p>}
            </li>
          ))}
        </ul>
      </section>

    </PageContainer>
  )
}

export default Rentals