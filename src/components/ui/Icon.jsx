import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp, faInstagram, faFacebookF } from '@fortawesome/free-brands-svg-icons'
import {
  faLocationDot,
  faPhone,
  faEnvelope,
  faArrowRight,
  faBars,
  faXmark,
  faCircleCheck,
} from '@fortawesome/free-solid-svg-icons'

/**
 * Pass `icon` (a FontAwesome definition, as stored in data files) or `name`
 * (a key from the registry below). Only the glyphs imported here are bundled.
 */
const registry = {
  location: faLocationDot,
  phone: faPhone,
  envelope: faEnvelope,
  arrowRight: faArrowRight,
  menu: faBars,
  close: faXmark,
  check: faCircleCheck,
  whatsapp: faWhatsapp,
  instagram: faInstagram,
  facebook: faFacebookF,
}

export default function Icon({ icon, name, className = '', ...rest }) {
  const definition = icon ?? registry[name]
  if (!definition) return null
  return <FontAwesomeIcon icon={definition} className={className} {...rest} />
}
