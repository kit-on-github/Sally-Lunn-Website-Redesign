import { useState } from 'react'
import PageContainer from '../components/PageContainer.jsx'
import RentalItemList from '../components/RentalItemList.jsx'
import rentalItems from '../data/rentalItems.js'
import './Rentals.css'

const rentalRequestEmail = 'kaitlintaylor777@gmail.com'

function Rentals() {
  const [quantities, setQuantities] = useState(() =>
    Object.fromEntries(rentalItems.map(item => [item.id, 0]))
  )
  const [deliveryOption, setDeliveryOption] = useState('')
  const [submissionMessage, setSubmissionMessage] = useState('')

  const selectedItems = rentalItems
    .filter(item => quantities[item.id] > 0)
    .map(item => ({ item, quantity: quantities[item.id] }))
  const estimatedTotal = selectedItems.reduce(
    (total, { item, quantity }) => total + item.price * quantity,
    0
  )

  function updateQuantity(itemId, value) {
    const quantity = value === '' ? 0 : Math.max(0, Number.parseInt(value, 10) || 0)
    setQuantities(current => ({ ...current, [itemId]: quantity }))
    setSubmissionMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (selectedItems.length === 0) {
      setSubmissionMessage('Choose at least one rental item to continue.')
      return
    }

    const formData = new FormData(event.currentTarget)
    const itemLines = selectedItems.map(({ item, quantity }) =>
      `${quantity} x ${item.name} - $${(item.price * quantity).toFixed(2)}`
    )
    const message = [
      'Rental request',
      '',
      `Name: ${formData.get('customerName')}`,
      `Business: ${formData.get('businessName') || 'N/A'}`,
      `Email: ${formData.get('email')}`,
      `Phone: ${formData.get('phone')}`,
      `Event date: ${formData.get('eventDate')}`,
      `Request type: ${formData.get('deliveryOption')}`,
      formData.get('deliveryOption') === 'Delivery'
        ? `Delivery address: ${formData.get('deliveryAddress')}`
        : null,
      '',
      'Requested items:',
      ...itemLines,
      `Estimated rental total: $${estimatedTotal.toFixed(2)}`,
      '',
      `Additional details: ${formData.get('notes') || 'None'}`,
      '',
      'Please confirm availability and final rental details.',
    ].filter(Boolean).join('\n')

    const subject = `Rental request - ${formData.get('customerName')}`
    window.location.assign(`mailto:${rentalRequestEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`)
    setSubmissionMessage('Your email draft is ready. Review it, then press Send to submit your request.')
  }

  return (
    <PageContainer maxWidth="960px" className="rentals-layout">
      <section className="rentals-introduction">
        <p className="rentals-eyebrow">Sally Lunn's Rentals</p>
        <h1>Party Rentals</h1>
        <p>
          Set the table for your next tea party, shower, wedding, or gathering.
          Choose the pieces you need and send us a request to check availability.
        </p>
      </section>

      <aside className="rentals-policy" aria-label="Rental policy">
        A credit card is required for rental orders. Sending a request does not
        confirm availability or reserve items; we will follow up to confirm details.
      </aside>

      <form className="rentals-form" onSubmit={handleSubmit}>
        <section className="rentals-section" aria-labelledby="rental-items-heading">
          <div className="rentals-section-heading">
            <div>
              <p className="rentals-step">01 / Select</p>
              <h2 id="rental-items-heading">Choose your rentals</h2>
            </div>
            <p className="rentals-section-note">Enter the quantity for each item.</p>
          </div>
          <RentalItemList quantities={quantities} onQuantityChange={updateQuantity} />
        </section>

        <section className="rentals-section" aria-labelledby="rental-summary-heading">
          <div className="rentals-section-heading">
            <div>
              <p className="rentals-step">02 / Review</p>
              <h2 id="rental-summary-heading">Request estimate</h2>
            </div>
          </div>
          {selectedItems.length > 0 ? (
            <ul className="rentals-summary-list">
              {selectedItems.map(({ item, quantity }) => (
                <li key={item.id}>
                  <span>{quantity} x {item.name}</span>
                  <span>${(item.price * quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rentals-empty-summary">Your selected items will appear here.</p>
          )}
          <div className="rentals-total">
            <span>Estimated rental total</span>
            <strong>${estimatedTotal.toFixed(2)}</strong>
          </div>
          <p className="rentals-estimate-note">
            Estimate before any applicable fees. Final pricing and availability will be confirmed by our team.
          </p>
        </section>

        <section className="rentals-section" aria-labelledby="event-details-heading">
          <div className="rentals-section-heading">
            <div>
              <p className="rentals-step">03 / Event</p>
              <h2 id="event-details-heading">Event and delivery details</h2>
            </div>
          </div>
          <div className="rentals-fields-grid">
            <div className="rentals-field">
              <label htmlFor="eventDate">Event date</label>
              <input id="eventDate" name="eventDate" type="date" required />
            </div>
            <div className="rentals-field">
              <label htmlFor="deliveryOption">How would you like to receive your rentals?</label>
              <select
                id="deliveryOption"
                name="deliveryOption"
                value={deliveryOption}
                onChange={event => setDeliveryOption(event.target.value)}
                required
              >
                <option value="">Choose pickup or delivery</option>
                <option value="Pickup">Pickup</option>
                <option value="Delivery">Delivery</option>
              </select>
            </div>
            {deliveryOption === 'Delivery' && (
              <div className="rentals-field rentals-field-wide">
                <label htmlFor="deliveryAddress">Delivery address</label>
                <textarea id="deliveryAddress" name="deliveryAddress" rows="2" required />
              </div>
            )}
          </div>
        </section>

        <section className="rentals-section" aria-labelledby="contact-details-heading">
          <div className="rentals-section-heading">
            <div>
              <p className="rentals-step">04 / Contact</p>
              <h2 id="contact-details-heading">Your contact details</h2>
            </div>
          </div>
          <div className="rentals-fields-grid">
            <div className="rentals-field">
              <label htmlFor="customerName">Name</label>
              <input id="customerName" name="customerName" autoComplete="name" required />
            </div>
            <div className="rentals-field">
              <label htmlFor="businessName">Business name <span>(optional)</span></label>
              <input id="businessName" name="businessName" autoComplete="organization" />
            </div>
            <div className="rentals-field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="rentals-field">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" required />
            </div>
            <div className="rentals-field rentals-field-wide">
              <label htmlFor="notes">Pickup/return timing and other details <span>(optional)</span></label>
              <textarea id="notes" name="notes" rows="3" placeholder="When will you need the items, and when can they be returned?" />
            </div>
          </div>
        </section>

        <div className="rentals-submit-area">
          <p className="rentals-email-note">
            Submit opens a prefilled email in your email app. Your request is sent only after you press Send.
          </p>
          <button type="submit" className="rentals-order-button" disabled={selectedItems.length === 0}>
            Prepare rental request
          </button>
          <p className="rentals-submission-message" aria-live="polite">{submissionMessage}</p>
        </div>
      </form>
    </PageContainer>
  )
}

export default Rentals