"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"

export default function Navbar () {
    const path = usePathname()

    const links = [
        {
            name : "Home",
            path : "/"
        },
        {
            name : "Leadership",
            path : "/leadership"
        },
        {
            name : "Resources",
            path : "/resources"
        },
        {
            name : "Events",
            path : "/events"
        },
        {
            name : "Gallery",
            path : "/gallery"
        },
        {
            name : "Committees and clubs",
            path : "/Clubs"
        }
    ]

    return (
        <>
        <div className="h-8 bg-green-800 flex justify-around items-center text-white text-sm z-20">
            <span>icons linkedIn | Twitter | Facebook | Instagram</span>
            <span>Contact Us: gpsaUHAS@gmail.com | +233 50 123 4567</span>
            
        </div>
        <nav className=" sticky top-0 sm:flex white align-centre justify-centre bg-white p-4 z-60 h-20 ">
            <div className="w-1280 m-auto flex justify-around items-center">
                <Image src="/uhas.png"alt="uhas" width={30} height={30}/>
                <div>
            {
                links.map((link) => {
                    console.log(link)
                    return <Link className="m-4" key={link.name} href={link.path}>{link.name}</Link>
                }

                )
            }
            </div>
            <button className="border-3 border-green-800 rounded-xl px-4 py-2 hover:bg-green-700 hover:text-white hover:cursor-pointer "> Talk to Us</button>
            </div>
        </nav>
        </>
    )
}

{/* <Link href="/"> Home</Link>
<Link href="/"> Leadership</Link>
<Link href="/"> Resources</Link>
<Link href="/"> Events</Link>
<Link href="/"> News & Anccouncements</Link>
<Link href="/"> Gallery</Link> */}



