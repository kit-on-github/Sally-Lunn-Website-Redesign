import PageContainer from '../components/PageContainer.jsx'
import innerMenu from '../data/innerMenu.js'
import './innerMenu.css'

const description = {
  Salads: "Check Specials Board for Daily Special Salads. Add Turkey or Chicken – $5.50 | Add Salmon or Shrimp – $6.50 | Add Cheddar or Swiss Cheese $3.50 | Add Brie Cheese $4.50Salad dressings – Olive oil & Balsamic Vinegar | Fresh Raspberry Vinaigrette |  Honey Dijon | Creamy English Stilton",
  Sandwiches: "All sandwiches are served with a choice of garden, Caesar or Mrs. Gaffney’s homemade potato salad. Gluten Free Pot Pies, Quiches and Pasta upon request.",
  "Hot From the Oven": "All sandwiches are served with a choice of garden, Caesar or Mrs. Gaffney’s homemade potato salad. Gluten Free Pot Pies, Quiches and Pasta upon request.",
  Desserts: "Add Ice Cream – $2.50"
}

function InnerMenu() {
  return (
    <PageContainer maxWidth="1200px" className="inner-menu-layout">
      <h1>Menu</h1>
      {Object.keys(innerMenu).map((category) => (
        <section className="menu-section" key={category}>
          <h2>-{category}-</h2>
          {description[category] && (
              <p className="category-description">{description[category]}</p>)}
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