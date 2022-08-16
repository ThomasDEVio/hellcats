import Image from "next/image"
import { useState } from "react";
import Link from "next/link";
import { CSSTransitionGroup } from 'react-transition-group' // ES6
import twitter from "../public/images/twitter.svg" // ES6
import medium from "../public/images/medium.svg" // ES6
import discord from "../public/images/discord.svg"
import disconnect from "../public/images/disconnect.png"
import { useMediaQuery } from 'react-responsive'
import { useRouter } from 'next/router'

export default function Menu(props){
  const Mobile = useMediaQuery({ query: '(max-width: 768px)' })
  const Desktop = useMediaQuery({ query: '(min-width: 769px)' })
  const web3 = props.web3;

  return (
    <>
        {Mobile && <MobileMenu web3={web3}/>}
        {Desktop && <DesktopMenu web3={web3}/>}
    </>
  )
}

function ConnectWallet(){
    const [walletConnected, setWalletConnected] = useState(false);

    function connectToWeb3(){
        if(!walletConnected){
            setWalletConnected(true);//show address & disconnect button + connect to web3
        }
    }
    function disconnectWeb3(){
        setWalletConnected(false);//show connect button + hide address & disconnect button
    }

    function WalletButton(props){
        return (<a className="connectWallet" onClick={()=>{connectToWeb3()}} target="_blank" rel="noreferrer">{props.text}</a>)
    }
    function ConnectedWeb3Header(){
        if(walletConnected){
            return (
                <>
                    <WalletButton text="SOL323m.....21343ld" />
                    <a className="disconnectButton" onClick={()=>{disconnectWeb3()}} ><Image src={disconnect} alt="" layout="fixed"/></a>
                </>
            )
        }
    }

    return (
        <>
            {walletConnected ? <ConnectedWeb3Header/> : <WalletButton text="CONNECT YOUR WALLET" /> }
        </>
    )
}

export function DesktopMenu(props) {
    const router = useRouter()
    const web3 = props.web3;

    return (
        <div className="desktop_menu">
            <div>
                <Link href="/">
                    <span className="logo_link_container">
                        <Image src={process.env.NEXT_PUBLIC_PREFIX+"/images/logo.png"} alt="Hell Cats Logo" width={144} height={62} />
                    </span>
                </Link>
            </div>
            <div>
                <Link href="https://migration.oneplanetnft.io/"><a target="_blank" className="migrateMenuLink">MIGRATE</a></Link>
                <Link href="/vision"><a className={`${router.pathname === '/vision'
                  ? 'activeMenu' : 'notActiveMenu'}`}>VISION</a></Link>
                <Link href="/clubhouse"><a className={`${router.pathname === '/clubhouse'
                  ? 'activeMenu' : 'notActiveMenu'}`}>THE CLUBHOUSE</a></Link>
                <Link href="/staking"><a className={`${router.pathname === '/staking'
                  ? 'activeMenu' : 'notActiveMenu'}`}>STAKING</a></Link>
                <a className="social_links" target="_blank" rel="noreferrer" href="https://twitter.com/HellCatsNFT"><Image width={27} height={22} alt='Twitter' src={twitter} /></a>
                <a className="social_links" target="_blank" rel="noreferrer" href="https://hellcatsnft.medium.com/"><Image width={27} height={14} alt='Medium' src={medium} /></a>
                <a className="social_links" target="_blank" rel="noreferrer" href="https://discord.gg/hellcatsnft"><Image width={27} height={19} alt='Discord' src={discord} /></a>
            
                {web3 ? <ConnectWallet /> : null}
            </div>
        </div>
    )
}
export function MobileMenu(props) {
    const [showMenu, setShowMenu] = useState(false);
    const router = useRouter()
    const web3 = props.web3;

    function MobileMenu() {
        return (
            <div className="mobile_menu_overlay">

                {web3 ? <ConnectWallet /> : null}

                <ul>
                    <li onClick={() => toggleMobileMenu()}><Link href="/"><h2 className={`${router.pathname === '/'
                  ? 'activeMenu' : ''}`}>HOME</h2></Link></li>
                    <li onClick={() => toggleMobileMenu()}><Link href="/vision"><h2 className={`${router.pathname === '/vision'
                  ? 'activeMenu' : ''}`}>VISION</h2></Link></li>
                    <li onClick={() => toggleMobileMenu()}><Link href="/clubhouse"><h2 className={`${router.pathname === '/clubhouse'
                  ? 'activeMenu' : ''}`}>THE CLUBHOUSE</h2></Link></li>
                    <li onClick={() => toggleMobileMenu()}><Link href="/staking"><h2 className={`${router.pathname === '/staking'
                  ? 'activeMenu' : ''}`}>STAKING</h2></Link></li>
                    <li onClick={() => toggleMobileMenu()}><Link href="https://migration.oneplanetnft.io/" ><a  target="_blank"><h2>MIGRATE</h2></a></Link></li>
                </ul>

                <div className="mobile_social_menu">
                    <a target="_blank" rel="noreferrer" href="https://twitter.com/HellCatsNFT"><Image width={27} height={22} alt='Twitter' src={twitter} /></a>
                    <a target="_blank" rel="noreferrer" href="https://hellcatsnft.medium.com/"><Image width={27} height={14} alt='Medium' src={medium} /></a>
                    <a target="_blank" rel="noreferrer" href="https://discord.gg/hellcatsnft"><Image width={27} height={19} alt='Discord' src={discord} /></a>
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
    function LogoLink(){
        return (
            <Link href="/">
                <><Image src={process.env.NEXT_PUBLIC_PREFIX+"/images/logo.png"} alt="Hell Cats Logo" width={144} height={62} /></>
            </Link>
        )
    }
    return (
        <>
            <div className={`mobile_menu_container container ${showMenu ? 'mobileMenuOverlayOpened' : ""}`}>
                <button onClick={() => toggleMobileMenu() } >
                    {showMenu ? <Image src={process.env.NEXT_PUBLIC_PREFIX+"/images/close.svg"} alt="Close" width={32} height={32} /> : <Image src={process.env.NEXT_PUBLIC_PREFIX+"/images/hamburger.svg"} alt="Open Menu" width={32} height={32} />}
                </button>
     
                {showMenu ? null : <LogoLink/>}
                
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