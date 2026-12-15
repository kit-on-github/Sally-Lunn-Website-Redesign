import PageContainer from '../components/PageContainer.jsx'
import './About.css'
import SocialLinks from '../components/SocialLinks.jsx'

import ProfileCard from '../components/ProfileCard.jsx'
import profiles from '../data/profiles.js'

function About() {
  return (
    <PageContainer maxWidth="1200px" className="about-layout">

      <section className="about-content">

        <div className="about-feature">
            <img
                src="/images/Tea 2.jpg"
                alt="Interior of Sally Lunn's Tea Shoppe"
            />
        </div>

        <div className="about-profiles">
         
          {profiles.map(profile => (
            <ProfileCard
              key={profile.id}
              image={profile.image}
              name={profile.name}
              bio={profile.bio}
            />
          ))}
        </div>

      </section>

      <SocialLinks />

    </PageContainer>
  )
}

export default About