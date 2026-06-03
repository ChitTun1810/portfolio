import type { Profile } from '@/types'

export default function Footer({ profile }: { profile: Profile }) {
  return (
    <footer role="contentinfo">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-logo">{profile.name}</div>
          <div className="footer-copy">
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </div>
          <div className="footer-links">
            {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><i className="fab fa-github" /></a>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin" /></a>}
            {profile.twitter && <a href={profile.twitter} target="_blank" rel="noreferrer" aria-label="Twitter"><i className="fab fa-twitter" /></a>}
          </div>
        </div>
      </div>
    </footer>
  )
}
