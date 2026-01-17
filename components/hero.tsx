import "./hero.css"

export default function Hero() {
  return (
    <section className="h-screen relative bg-white flex  flex-col items-center gap-10 m-10 ">
      {/* <div className="h-full absolute inset-0 bg-black opacity-50 z-0"></div> */}
      <div className="eyebrow text-green-500">Welcome to</div>
      <div className="pl-30 text-5xl text-black z-10" id="Gpsa">
        Ghana Pharmaceutical Students&apos; <br />Association- UHAS
      </div>
      <section className="hero-sect flex flex-row">
      <div className="hero-img bg-blue-200 w-1/1">sadfd</div>
      <div className="pl-30 text-2xl z-10 mt-4" id="Tagline">
        The official body representing and empowering pharmacy students of the University of Health and Allied Sciences
      </div>
      </section>
      <div className="links bg-green-800 w-5/6 text-white px-8 py-10 rounded-t-2xl bottom-0">
      hello

      </div>
    </section>
  )
}