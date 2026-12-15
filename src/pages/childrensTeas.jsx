import PageContainer from '../components/PageContainer.jsx'
import OrderType from '../components/OrderType.jsx'
import childrensTeas from '../data/childrensTeas.js'
import './childrensTeas.css'

function ChildrensTeas() {
    return (
        <PageContainer maxWidth="900px" className="childrens-teas-layout">
            <h1>Children's Teas</h1>
            <section className="menu-order-options">
                <OrderType />
            </section>

            <section className="menu-section">
                <ul>
                    {childrensTeas['Childrens Teas'].map(item => (
                        <li key={item.id}>
                            <strong>{item.name}</strong> - <span className="price">${item.price.toFixed(2)}</span>
                            {item.description && <p>{item.description}</p>}
                        </li>
                    ))}
                </ul>
            </section>
        </PageContainer>
    )
}

export default ChildrensTeas