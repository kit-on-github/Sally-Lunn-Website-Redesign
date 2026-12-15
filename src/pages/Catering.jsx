import PageContainer from '../components/PageContainer.jsx'
import OrderType from '../components/OrderType.jsx'
import './Catering.css'
import cateringMenu from '../data/cateringMenu.js'

function Catering() {
  return (
    <PageContainer maxWidth="900px" className="catering-layout">

      <section className="catering-introduction">
        <h1>Our Catering Menu</h1>

        <p>
          How would you like to receive your order?
        </p>
      </section>

      <section className="catering-form">
        <OrderType />
      </section>

      <section className="catering-menu">
        <section className="menu-section">
          <h2>-Sandwiches-</h2>
          <ul>
            {cateringMenu.sandwiches.map(item => (
              <li key={item.id}>
                <strong>{item.name}</strong> - <span className="price">${item.price.toFixed(2)}</span>
                {item.description && <p>{item.description}</p>}
              </li>
            ))}
          </ul>
        </section>
        <section className="menu-section">
          <h2>-Savourie Platters-</h2>
          <ul>
            {cateringMenu.savouriePlatters.map(item => (
              <li key={item.id}>
                <strong>{item.name}</strong> - <span className="price">${item.price.toFixed(2)}</span>
                {item.description && <p>{item.description}</p>}
              </li>
            ))}
          </ul>
        </section>
        <section className="menu-section">
          <h2>-From the Oven-</h2>
          <ul>
            {cateringMenu.fromTheOven.map(item => (
              <li key={item.id}>
                <strong>{item.name}</strong> - <span className="price">${typeof item.price === 'number' ? item.price.toFixed(2) : item.price}</span>
                {item.description && <p>{item.description}</p>}
              </li>
            ))}
          </ul>
        </section>
        <section className="menu-section">
          <h2>-Salads-</h2>
          <ul>
            {cateringMenu.salads.map(item => (
              <li key={item.id}>
                <strong>{item.name}</strong> - <span className="price">${item.price.toFixed(2)}</span>
                {item.description && <p>{item.description}</p>}
              </li>
            ))}
          </ul>
        </section>
        <section className="menu-section">
          <h2>-Dessert Platters-</h2>
          <ul>
            {cateringMenu.dessertPlatters.map(item => (
              <li key={item.id}>
                <strong>{item.name}</strong> - <span className="price">${item.price.toFixed(2)}</span>
                {item.description && <p>{item.description}</p>}
              </li>
            ))}
          </ul>
        </section>
      </section>

    </PageContainer>
  )
}

export default Catering