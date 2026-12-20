import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedin, FaStrava } from 'react-icons/fa6'

export function SocialGlyph({ id }) {
  if (id === 'github') return <FaGithub size={17} aria-hidden="true" />
  if (id === 'linkedin') return <FaLinkedin size={17} aria-hidden="true" />
  if (id === 'strava') return <FaStrava size={16} aria-hidden="true" />
  return <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
}
