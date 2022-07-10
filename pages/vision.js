import Image from 'next/image'
import styles from '../styles/Vision.module.css'
import EachVision from '../components/eachvision.jsx'
import { useMediaQuery } from 'react-responsive'

export default function Home() {
    const Mobile = useMediaQuery({ query: '(max-width: 768px)' })
    const Desktop = useMediaQuery({ query: '(min-width: 769px)' })
    let desktop;
    Desktop ? desktop = "_desktop" : desktop = "";
    return (
        <div className={styles.Vision_page_container + " container"}>
            <div className={styles.page_heading + ' page_heading'}><h1>VISION</h1></div>
            <p className={styles.vision_main_p}>Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</p>
            <div className={styles.visions_container}>
                <EachVision number="01" title="DIGITAL" img={"/hellcats/images/vision_one" + desktop + ".png"}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</EachVision>
                <EachVision number="02" title="PHYSICAL" img={"/hellcats/images/vision_two" + desktop + ".png"}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</EachVision>
                <EachVision number="03" title="WORLD AND <br/>LORE" img={"/hellcats/images/vision_three" + desktop + ".png"}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</EachVision>
            </div>

            {Mobile && <div className={styles.vision_footer}>
                <h2>because we know that The future is multi-chain</h2>
                <span>
                    <Image src="/hellcats/images/polygon.svg" alt='polygon' width={122} height={31} />
                    <Image src="/hellcats/images/solana.svg" alt='solana' width={107} height={20} />
                </span>
            </div>}

        </div>
    )
}
