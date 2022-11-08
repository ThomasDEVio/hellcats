import Image from "next/future/image";
import { useState } from "react";
import Link from "next/link";
import { CSSTransitionGroup } from "react-transition-group"; // ES6
import twitter from "../public/images/twitter.svg"; // ES6
import medium from "../public/images/medium.svg"; // ES6
import discord from "../public/images/discord.svg";
import { useMediaQuery } from "react-responsive";
import { useRouter } from "next/router";
import ConnectButton from "/components/connect_button.js";
import hamburger from "../public/images/v2/hamburger.png";
import hamburger_homepage from "../public/images/v2/hamburger_homepage.png";
import logo_mobile_homepage from "../public/images/v2/logo_mobile_homepage.png";
import logo_mobile from "../public/images/v2/logo_mobile.png";
import close from "../public/images/close.svg";

export default function Menu(props) {
  const Mobile = useMediaQuery({ query: "(max-width: 768.9px)" });
  const Desktop = useMediaQuery({ query: "(min-width: 769.9px)" });
  const home = props.home;

  return (
    <>
      {Mobile && <MobileMenu home={home} />}
      {Desktop && <DesktopMenu home={home} />}
    </>
  );
}

export function DesktopMenu(props) {
  const router = useRouter();
  const home = props.home;

  return (
    <div className={home ? "desktop_menu home_menu" : "desktop_menu"}>
      <div>
        <Link href="/">
          <span className="logo_link_container">
            <Image
              priority
              src={
                process.env.NEXT_PUBLIC_PREFIX + "/images/v2/hellcats_logo.png"
              }
              alt="Hell Cats Logo"
              width={144}
              height={62}
            />
          </span>
        </Link>
      </div>
      <div>
        <Link href="https://migration.oneplanetnft.io/">
          <a target="_blank" className="migrateMenuLink">
            MIGRATE
          </a>
        </Link>

        <Link href="/about">
          <a
            className={`${
              router.pathname === "/about" ? "activeMenu" : "notActiveMenu"
            }`}
          >
            ABOUT
          </a>
        </Link>
        <Link href="/staking">
          <a
            className={`${
              router.pathname === "/staking" ? "activeMenu" : "notActiveMenu"
            }`}
          >
            STAKING
          </a>
        </Link>
        <a
          className="social_links"
          target="_blank"
          rel="noreferrer"
          href="https://twitter.com/HellCatsNFT"
        >
          <Image priority alt="Twitter" src={twitter} />
        </a>
        <a
          className="social_links"
          target="_blank"
          rel="noreferrer"
          href="https://discord.gg/Gn2K6e2C5b"
        >
          <Image priority alt="Discord" src={discord} />
        </a>
        <a
          className="social_links"
          target="_blank"
          rel="noreferrer"
          href="https://hellcatsnft.medium.com/"
        >
          <Image priority alt="Medium" src={medium} />
        </a>

        <ConnectButton />
      </div>
    </div>
  );
}
export function MobileMenu(props) {
  const [showMenu, setShowMenu] = useState(false);
  const router = useRouter();
  const home = props.home;

  function MobileMenu() {
    return (
      <div className="mobile_menu_overlay">
        <ConnectButton />

        <ul>
          <li onClick={() => toggleMobileMenu()}>
            <Link href="/">
              <h2 className={`${router.pathname === "/" ? "activeMenu" : ""}`}>
                HOME
              </h2>
            </Link>
          </li>
          <li onClick={() => toggleMobileMenu()}>
            <Link href="/about">
              <h2
                className={`${
                  router.pathname === "/about" ? "activeMenu" : ""
                }`}
              >
                ABOUT
              </h2>
            </Link>
          </li>
          <li onClick={() => toggleMobileMenu()}>
            <Link href="/staking">
              <h2
                className={`${
                  router.pathname === "/staking" ? "activeMenu" : ""
                }`}
              >
                STAKING
              </h2>
            </Link>
          </li>
          <li onClick={() => toggleMobileMenu()}>
            <Link href="https://migration.oneplanetnft.io/">
              <a target="_blank">
                <h2>MIGRATE</h2>
              </a>
            </Link>
          </li>
        </ul>

        <div className="mobile_social_menu">
          <a
            target="_blank"
            rel="noreferrer"
            href="https://twitter.com/HellCatsNFT"
          >
            <Image
              priority
              width={27}
              height={22}
              alt="Twitter"
              src={twitter}
            />
          </a>
          <a
            target="_blank"
            rel="noreferrer"
            href="https://hellcatsnft.medium.com/"
          >
            <Image priority width={27} height={14} alt="Medium" src={medium} />
          </a>
          <a
            target="_blank"
            rel="noreferrer"
            href="https://discord.gg/Gn2K6e2C5b"
          >
            <Image
              priority
              width={27}
              height={19}
              alt="Discord"
              src={discord}
            />
          </a>
        </div>
      </div>
    );
  }

  function toggleMobileMenu() {
    if (showMenu) {
      setShowMenu(false);
    } else {
      setShowMenu(true);
    }
  }
  function LogoLink() {
    return (
      <Link href="/">
        {home ? (
          <Image
            priority
            src={logo_mobile_homepage}
            alt="Hell Cats Logo"
            width={100}
            height={34}
          />
        ) : (
          <Image
            priority
            src={logo_mobile}
            alt="Hell Cats Logo"
            width={100}
            height={34}
          />
        )}
      </Link>
    );
  }
  function Hamburger() {
    return home ? (
      <Image
        priority
        src={hamburger_homepage}
        alt="Open Menu"
        width={26}
        height={26}
      />
    ) : (
      <Image priority src={hamburger} alt="Open Menu" width={26} height={26} />
    );
  }
  return (
    <>
      <div
        className={`mobile_menu_container container ${
          showMenu ? "mobileMenuOverlayOpened" : ""
        } ${home ? "home_menu" : ""}`}
      >
        <button onClick={() => toggleMobileMenu()}>
          {showMenu ? (
            <Image src={close} alt="Close" width={28} height={28} />
          ) : (
            <Hamburger />
          )}
        </button>

        {showMenu ? null : <LogoLink />}
      </div>

      {/* <CSSTransitionGroup
                transitionName="animation"
                transitionEnterTimeout={300}
                transitionLeaveTimeout={300}> */}
      {showMenu ? <MobileMenu /> : null}
      {/* </CSSTransitionGroup> */}
    </>
  );
}
