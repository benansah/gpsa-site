import Link from "next/link"
import Image from "next/image"

export default function Footer(){
  const date = new Date()
  const year = date.getFullYear()

  const footerLinksClass: string = "flex align-centre justify-center"

  return (
    <footer className="relative bottom-0 bg-green-800 flex flex-col align-center justify-center px-10 py-5 text-white">
      <section className="flex flex-cols justify-center gap-50 mb-10">
        <span>
          <div className= {footerLinksClass}>Quick Links</div>
          <Link href="/" className= {footerLinksClass}>HomePage</Link>
          <Link href="/" className= {footerLinksClass}>HomePage</Link>
          <Link href="/" className= {footerLinksClass}>HomePage</Link>
        </span>
        <span>
          <div className= {footerLinksClass}>More Links</div>
          <Link href="/" className= {footerLinksClass}>HomePage</Link>
          <Link href="/" className= {footerLinksClass}>HomePage</Link>
          <Link href="/" className= {footerLinksClass}>HomePage</Link>
        </span>
        <span className="flex flex-col justify-center">
          <div className= {footerLinksClass}>Get in Touch</div>
          <Link href="email@email.com" className={footerLinksClass}>Email</Link>
          <Link href="+23354120015" className={footerLinksClass}>Phone</Link>
          <Link href="maps.google.com" className={footerLinksClass}>Directions</Link>
        </span>
      </section>
    <div  className="grid grid-cols-3 align-center justify-between">
      
      <div className="flex justify-center items-center">
      &copy; {year} || Ghana Pharmaceutical Students&apos; Association || UHAS
      </div>

      <div className="flex flex-col items-center justify-center">
        <h4>GPSA-UHAS</h4>
        <Image src="/uhas.png" alt="" width={100} height={100} />
      </div>

      <div className="flex justify-center items-center gap-3">
        <Link href="instagram.com/@gpsa_uhas" className="">Ig</Link>
        <Link href="tiktok.com/@gpsa_uhas" className="">Tiktok</Link>
        <Link href="youtube.com/@gpsa_uhas" className="">Youtube</Link>
        <Link href="x.com/@gpsa_uhas" className="">X</Link>
      </div>

    </div>
    </footer>
  )
}