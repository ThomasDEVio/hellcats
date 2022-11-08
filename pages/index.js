import Image from "next/image";
import ImageRaw from "next/future/image";
import styles from "../styles/Home.module.css";
import double_trouble_mobile from "../public/images/v2/homepage_mobile.jpg";
import double_trouble_desktop from "../public/images/v2/homepage_desktop.jpg";
import { useMediaQuery } from "react-responsive";

export default function Home() {
  const Mobile = useMediaQuery({ query: "(max-width: 768.9px)" });
  const Desktop = useMediaQuery({ query: "(min-width: 769.9px)" });

  return (
    <div className={styles.Home_container}>
      <div className={styles.double_trouble}>
        {Mobile && <DesktopPage />}
        {Desktop && <DesktopPage />}
      </div>
    </div>
  );
}

function DesktopPage() {
  return (
    <>
      <span
        className={styles.homepage_desktop_image}
        style={{
          backgroundImage: `url(${double_trouble_desktop.src})`,
          backgroundPosition: "top center",
          backgroundSize: "cover",
        }}
      ></span>
    </>
  );
}
function MobilePage() {
  return (
    <>
      <span className={styles.homepage_mobile_image}>
        <ImageRaw priority alt="" src={double_trouble_mobile} layout="responsive" />
      </span>
    </>
  );
}
