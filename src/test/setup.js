import '@testing-library/jest-dom/vitest'
import { vi } from 'vitest'

// <Head> needs a HelmetProvider that only exists in the prerender/runtime
// entry. Unit tests render pages in isolation, so stub it out. Head output is
// covered by the build-output test against the real prerendered HTML.
vi.mock('vite-react-ssg', () => ({ Head: () => null }))
