import PageContainer from '../components/PageContainer.jsx'
import innerMenu from '../data/innerMenu.js'
import './innerMenu.css'

function InnerMenu() {
  return (
    <PageContainer maxWidth="1200px" className="inner-menu-layout">
      <h1>Menu</h1>
      {Object.keys(innerMenu).map((category) => (
        <section key={category}>
          <h2>-{category}-</h2>
          <ul>
            {innerMenu[category].map((item) => (
              <li key={item.id}>
                <strong>{item.name}</strong> - ${item.price?.toFixed(2)}
                {item.description && <p>{item.description}</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </PageContainer>
  )
}

export default InnerMenu