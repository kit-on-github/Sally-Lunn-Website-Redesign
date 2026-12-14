import PageContainer from '../components/PageContainer.jsx'
import desserts from '../data/desserts.js'
import './desserts.css'

function Desserts() {
    return (
        <PageContainer maxWidth="900px" className="desserts-layout">
            <h1>Desserts</h1>
            {Object.entries(desserts).map(([category, items]) => (
                <section key={category}>
                    <h2>{category}</h2>
                    <ul>
                        {items.map(item => (
                            <li key={item.id}>
                                {item.name && <strong>{item.name}</strong>}
                                {item.price != null && <> - <span className="price">${item.price.toFixed(2)}</span></>}
                                {item.description && <p>{item.description}</p>}
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </PageContainer>
    )
}

export default Desserts