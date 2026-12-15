import PageContainer from '../components/PageContainer.jsx'
import MenuCategory from '../components/MenuCategory.jsx'
import menuItems from '../data/menuItems.js'
import SocialLinks from '../components/SocialLinks.jsx'
import { Link } from 'react-router'
import './Menu.css'

function Menu() {
  return (
    <PageContainer maxWidth="1200px" className="menu-layout">

      <section className="menu-introduction">
        <h1>Our Menu</h1>

        <p>
          This menu is served daily. Don't forget to check
          out our specials featuring delicious dishes
          fresh from the oven!
        </p>
      </section>

    <div className="full-menu-wrapper">
      <Link to="/inner-menu" className="full-menu-link">Full Menu</Link>
    </div>
      <MenuCategory
        title="Teas"
        items={menuItems.teas}
      />

      <MenuCategory
        title="Salads"
        items={menuItems.salads}
      />

      <MenuCategory
        title="Sandwiches"
        items={menuItems.sandwiches}
      />

    <SocialLinks />

    </PageContainer>
  )
}

export default Menu