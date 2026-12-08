import Seo from '../components/ui/Seo.jsx'
import Button from '../components/ui/Button.jsx'

export default function NotFound() {
  return (
    <>
      <Seo path="/404" />
      <section className="flex min-h-[80vh] items-center px-6 py-32 sm:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <p className="kicker">Error 404</p>
          <p className="mt-2 font-display text-[clamp(7rem,28vw,20rem)] leading-none font-extrabold text-volt" aria-hidden="true">
            404
          </p>
          <h1 className="mt-2 text-4xl sm:text-6xl">This page could not be found</h1>
          <p className="mt-5 max-w-md text-mist">
            The page may have moved. Everything else is a click away.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button to="/">Back to home</Button>
            <Button to="/contact" variant="ghost" arrow>
              Contact us
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
