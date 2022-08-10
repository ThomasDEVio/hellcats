import Image from "next/image"
import { useState } from "react";
import Link from "next/link";
import { CSSTransitionGroup } from 'react-transition-group' // ES6
import twitter from "../public/images/twitter.svg" // ES6
import medium from "../public/images/medium.svg" // ES6
import discord from "../public/images/discord.svg"
import { useMediaQuery } from 'react-responsive'

export default function Menu(){
  const Mobile = useMediaQuery({ query: '(max-width: 768px)' })
  const Desktop = useMediaQuery({ query: '(min-width: 769px)' })

  return (
    <>
        {Mobile && <MobileMenu/>}
        {Desktop && <DesktopMenu/>}
    </>
  )
}

export function DesktopMenu() {
    return (
        <div className="desktop_menu">
            <div>
                <Link href="/">
                    <span className="logo_link_container">
                        <Image src="/hellcats/images/logo.svg" alt="Hell Cats Logo" width={144} height={62} />
                    </span>
                </Link>
            </div>
            <div>
                <Link href="https://migration.oneplanetnft.io/"><a>MIGRATE</a></Link>
                <Link href="/vision"><a>VISION</a></Link>
                <Link href="/clubhouse"><a>THE CLUBHOUSE</a></Link>
                <Link href="/staking"><a>STAKING</a></Link>
                <a href="#"><Image width={27} height={22} alt='Twitter' src={twitter} /></a>
                <a href="#"><Image width={27} height={14} alt='Medium' src={medium} /></a>
                <a href="#"><Image width={27} height={19} alt='Discord' src={discord} /></a>
            </div>
        </div>
    )
}
export function MobileMenu() {
    const [showMenu, setShowMenu] = useState(false);


    function MobileMenu() {
        return (
            <div className="mobile_menu_overlay">
                <button onClick={() => toggleMobileMenu()}>
                    <Image src="/hellcats/images/close.svg" alt="Close" width={20} height={20} />
                </button>
                <ul>
                    <li onClick={() => toggleMobileMenu()}><Link href="/"><h2>HOME</h2></Link></li>
                    <li onClick={() => toggleMobileMenu()}><Link href="/vision"><h2>VISION</h2></Link></li>
                    <li onClick={() => toggleMobileMenu()}><Link href="/clubhouse"><h2>THE CLUBHOUSE</h2></Link></li>
                    <li onClick={() => toggleMobileMenu()}><Link href="/staking"><h2>STAKING</h2></Link></li>
                    <li onClick={() => toggleMobileMenu()}><Link href="https://migration.oneplanetnft.io/"><h2>MIGRATE</h2></Link></li>
                </ul>

                <div className="mobile_social_menu">
                    <a href="#"><Image width={27} height={22} alt='Twitter' src={twitter} /></a>
                    <a href="#"><Image width={27} height={14} alt='Medium' src={medium} /></a>
                    <a href="#"><Image width={27} height={19} alt='Discord' src={discord} /></a>
                </div>
            </div>
        )
    }

    function toggleMobileMenu() {
        if (showMenu) {
            setShowMenu(false)
        } else {
            setShowMenu(true)
        }
    }

    return (
        <>
            <div className='mobile_menu_container container'>
                <button onClick={() => toggleMobileMenu()}>
                    <Image src="/hellcats/images/hamburger.svg" alt="Open Menu" width={32} height={32} />
                </button>

                <Link href="/">
                    <><Image src="/hellcats/images/logo.svg" alt="Hell Cats Logo" width={144} height={62} /></>
                </Link>
            </div>

            <CSSTransitionGroup
                transitionName="animation"
                transitionEnterTimeout={300}
                transitionLeaveTimeout={300}>
                {showMenu ? <MobileMenu /> : null}
            </CSSTransitionGroup>

        </>
    )
}