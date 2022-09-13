import Image from 'next/image'
import styles from '../styles/Home.module.css'
import double_trouble_mobile from '../public/images/double_trouble_mobile.png'
import double_trouble_desktop from '../public/images/double_trouble_desktop.png'
import double_trouble from '../public/images/double_trouble.png'
import { useMediaQuery } from 'react-responsive'
import ImageRaw from 'next/future/image'


export default function Home() {
  const Mobile = useMediaQuery({ query: '(max-width: 768px)' })
  const Desktop = useMediaQuery({ query: '(min-width: 769px)' })

  return (
    <div className={styles.Home_container}>
      <div className={styles.double_trouble + " container"}>

        {Mobile && <MobilePage />}
        {Desktop && <DesktopPage />}

      </div>
    </div>
  )
}


function DesktopPage() {
  return (
    <>
      <span className={styles.homepage_desktop_text}>
        <Image priority alt='' src={double_trouble} />
      </span>

      <span className={styles.homepage_desktop_image}>
        <ImageRaw priority alt='' src={double_trouble_desktop} layout="raw" />
      </span>

    </>
  )
}
function MobilePage() {
  return (
    <>
      <div className={styles.homepage_texts}>
        <h1>DOUBLE</h1>
        <h1>TROUBLE</h1>
      </div>
      <Image priority alt='' src={double_trouble_mobile} />
    </>
  )
}