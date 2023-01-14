import styles from "../styles/Home.module.css";
import double_trouble_desktop from "../public/images/v2/homepage_desktop.jpg";

export default function Home() {
  return (
    <div className={styles.Home_container}>
      <div className={styles.double_trouble}>
      <span
        className={styles.homepage_desktop_image}
        style={{
          backgroundImage: `url(${double_trouble_desktop.src})`,
          backgroundPosition: "top center",
          backgroundSize: "cover",
        }}
      ></span>
      </div>
    </div>
  );
}