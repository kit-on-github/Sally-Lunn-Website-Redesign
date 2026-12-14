import PageContainer from '../components/PageContainer.jsx'
import inclusiveTeas from '../data/inclusiveTeas.js'
import './inclusiveTeas.css'

function InclusiveTeas() {
    return (
        <PageContainer maxWidth="900px" className="inclusive-teas-layout">
            <h1>Inclusive Teas</h1>

            <section>
                <ul>
                    {inclusiveTeas.inclusiveteas.map(item => (
                        <li key={item.id}>
                            <strong>{item.name}</strong> - <span className="price">${item.price.toFixed(2)}</span>
                            {item.description && <p>{item.description}</p>}
                        </li>
                    ))}
                </ul>
            </section>

            <section>
                <h2>Shower Menu</h2>
                <ul>
                    {inclusiveTeas.showermenu.map(item => (
                        <li key={item.id}>
                            {item.name && <strong>{item.name}</strong>}
                            <p>{item.description}</p>
                        </li>
                    ))}
                </ul>
            </section>
        </PageContainer>
    )
}

export default InclusiveTeas;
