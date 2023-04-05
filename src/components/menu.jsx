import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { useMediaQuery } from "react-responsive";
import { useRouter } from "next/router";
import { CSSTransitionGroup } from "react-transition-group";
import ConnectButton from "../components/connect_button.js";
import CartOverlay from "./CartOverlay.jsx";
import twitter from "../../public/images/twitter.svg";
import discord from "../../public/images/discord.svg";
import medium from "../../public/images/medium.svg";
import cart from "../../public/images/cart.svg";
import hamburger from "../../public/images/v2/hamburger.png";
import hamburger_homepage from "../../public/images/v2/hamburger_homepage.png";
import logo_mobile_homepage from "../../public/images/v2/logo_mobile_homepage.png";
import logo_mobile from "../../public/images/v2/logo_mobile.png";
import close from "../../public/images/close.svg";

export default function Menu(props) {
  const Mobile = useMediaQuery({ query: "(max-width: 899.9px)" });
  const Desktop = useMediaQuery({ query: "(min-width: 900px)" });
  const home = props.home;
  const [cartVisible, setCartVisible] = useState(false);

  return (
    <>
      {Mobile && <MobileMenu home={home} setCartVisible={setCartVisible} />}
      {Desktop && <DesktopMenu home={home} setCartVisible={setCartVisible} />}
      <CSSTransitionGroup transitionName="animationRight" transitionEnterTimeout={300} transitionLeaveTimeout={300}>
        {cartVisible && <CartOverlay setCartVisible={setCartVisible} />}
      </CSSTransitionGroup>
    </>
  );
}

export function DesktopMenu(props) {
  const router = useRouter();
  const home = props.home;
  const { setCartVisible } = props;

  return (
    <div className={home ? "desktop_menu home_menu" : "desktop_menu"}>
      <div>
        <Link legacyBehavior href="/">
          <span className="logo_link_container">
            <Image priority src={process.env.NEXT_PUBLIC_PREFIX + "/images/v2/hellcats_logo.png"} alt="Hell Cats Logo" width={144} height={62} />
          </span>
        </Link>
      </div>
      <div>
        <Link legacyBehavior href="/upgrade">
          <a className={`${router.pathname === "/upgrade" ? "activeMenu" : "notActiveMenu"}`}>UPGRADE</a>
        </Link>
        <Link legacyBehavior href="/reveal">
          <a className={`${router.pathname === "/reveal" ? "activeMenu" : "notActiveMenu"}`}>REVEAL</a>
        </Link>
        <Link legacyBehavior href="/about">
          <a className={`${router.pathname === "/about" ? "activeMenu" : "notActiveMenu"}`}>ABOUT</a>
        </Link>
        <Link legacyBehavior href="/staking">
          <a className={`${router.pathname === "/staking" ? "activeMenu" : "notActiveMenu"}`}>STAKING</a>
        </Link>
        <a className="social_links" target="_blank" rel="noreferrer" href="https://twitter.com/HellCatsNFT">
          <Image priority alt="Twitter" src={twitter} />
        </a>
        <a className="social_links" target="_blank" rel="noreferrer" href="https://discord.gg/Gn2K6e2C5b">
          <Image priority alt="Discord" src={discord} />
        </a>
        <a className="social_links" target="_blank" rel="noreferrer" href="https://hellcatsnft.medium.com/">
          <Image priority alt="Medium" src={medium} />
        </a>
        <CartButton setCartVisible={setCartVisible} />
        <ConnectButton />
      </div>
    </div>
  );
}

export function MobileMenu(props) {
  const [showMenu, setShowMenu] = useState(false);
  const router = useRouter();
  const home = props.home;

  function toggleMobileMenu() {
    if (showMenu) {
      setShowMenu(false);
    } else {
      setShowMenu(true);
    }
  }

  return (
    <>
      <div className={`mobile_menu_container container ${showMenu ? "mobileMenuOverlayOpened" : ""} ${home ? "home_menu" : ""}`}>
        <button onClick={() => toggleMobileMenu()}>
          {showMenu ? <Image src={close} alt="Close" width={28} height={28} /> : <Hamburger home={home} />}
        </button>

        {showMenu ? null : <LogoLink home={home} />}
      </div>

      {showMenu ? (
        <MobileMenuChild props={props} router={router} toggleMobileMenu={toggleMobileMenu} />
      ) : (
        <div style={{ display: "none" }}>
          <ConnectButton />
        </div>
      )}
    </>
  );
}

function MobileMenuChild(props) {
  const { router, toggleMobileMenu } = props;
  return (
    <div className="mobile_menu_overlay">
      <ConnectButton />

      <ul>
        <li onClick={() => toggleMobileMenu()}>
          <Link legacyBehavior href="/upgrade">
            <h2>UPGRADE</h2>
          </Link>
        </li>
        <li onClick={() => toggleMobileMenu()}>
          <Link legacyBehavior href="/reveal">
            <h2>REVEAL</h2>
          </Link>
        </li>
        <li onClick={() => toggleMobileMenu()}>
          <Link legacyBehavior href="/">
            <h2 className={`${router.pathname === "/" ? "activeMenu" : ""}`}>HOME</h2>
          </Link>
        </li>
        <li onClick={() => toggleMobileMenu()}>
          <Link legacyBehavior href="/about">
            <h2 className={`${router.pathname === "/about" ? "activeMenu" : ""}`}>ABOUT</h2>
          </Link>
        </li>
        <li onClick={() => toggleMobileMenu()}>
          <Link legacyBehavior href="/cart">
            <h2 className={`${router.pathname === "/cart" ? "activeMenu" : ""}`}>CART</h2>
          </Link>
        </li>
        <li onClick={() => toggleMobileMenu()}>
          <Link legacyBehavior href="/staking">
            <h2 className={`${router.pathname === "/staking" ? "activeMenu" : ""}`}>STAKING</h2>
          </Link>
        </li>
      </ul>

      <div className="mobile_social_menu">
        <a target="_blank" rel="noreferrer" href="https://twitter.com/HellCatsNFT">
          <Image priority width={27} height={22} alt="Twitter" src={twitter} />
        </a>
        <a target="_blank" rel="noreferrer" href="https://hellcatsnft.medium.com/">
          <Image priority width={27} height={14} alt="Medium" src={medium} />
        </a>
        <a target="_blank" rel="noreferrer" href="https://discord.gg/Gn2K6e2C5b">
          <Image priority width={27} height={19} alt="Discord" src={discord} />
        </a>
      </div>
    </div>
  );
}
function LogoLink(props) {
  const home = props.home;
  return (
    <Link legacyBehavior href="/">
      {home ? (
        <>
          <Image priority src={logo_mobile_homepage} alt="Hell Cats Logo" width={100} height={34} />
        </>
      ) : (
        <>
          <Image priority src={logo_mobile} alt="Hell Cats Logo" width={100} height={34} />
        </>
      )}
    </Link>
  );
}
function Hamburger(props) {
  const home = props.home;
  return home ? (
    <Image priority src={hamburger_homepage} alt="Open Menu" width={26} height={26} />
  ) : (
    <Image priority src={hamburger} alt="Open Menu" width={26} height={26} />
  );
}
function CartButton(props) {
  const { setCartVisible, text } = props;
  return (
    <a
      className={text ? "cart_link_text" : "cart_link_icon"}
      target="_blank"
      rel="noreferrer"
      href="#"
      onClick={(e) => {
        e.preventDefault();
        setCartVisible((prevCheck) => !prevCheck);
      }}
    >
      {text ? <span>{text}</span> : <Image priority alt="Cart" src={cart} />}
    </a>
  );
}
