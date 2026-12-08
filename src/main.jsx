import { ViteReactSSG } from 'vite-react-ssg'
import { routes } from './routes.jsx'
import './index.css'

// Tells the inline fallback in index.html that the bundle loaded.
if (typeof window !== 'undefined') window.__ready = true

export const createRoot = ViteReactSSG({ routes })
