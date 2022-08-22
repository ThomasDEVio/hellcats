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
            <p className={styles.vision_main_p}>In making our mark in web3 and the metaverse, the Troublemakers brand is guided by three fundamental principles: Community, Collaboration and Creativity</p>
            <div className={styles.visions_container}>
                <EachVision number="01" title="DIGITAL" img={process.env.NEXT_PUBLIC_PREFIX+"/images/vision_one" + desktop + ".png"}>As individuals, we are degenerate outcasts. But with NFTs and the power of digital ownership, we aim to create a decentralized brand built by the community. A living and breathing collective of people in the Metaverse.<br />HellCats and HellHounds are the first pioneers, the ones who are brave enough to venture out and push the boundaries of what is possible.<br />With that said, it won’t be smooth sailing. The road will be bumpy and we will face many trials and tribulations, but one thing for sure is that we stick together.</EachVision>
                <EachVision number="02" title="PHYSICAL" img={process.env.NEXT_PUBLIC_PREFIX+"/images/vision_two" + desktop + ".png"}>Beyond the digital realm of the metaverse, the Troublemakers aim to transcend into the physical world. For those who’ve spent too much time in the metaverse, we refer to this meatspace as ‘IRL’.<br />With creativity and collaboration, we want to connect our community and its brand with the real world through art, clothing and events. We aim to forge real partnerships to bring the most value to our brand.<br />Spending too much time in the metaverse can make us feel out of touch with IRL, we want to connect with our community on the deepest level.</EachVision>
                <EachVision number="03" title="WORLD AND LORE" img={process.env.NEXT_PUBLIC_PREFIX+"/images/vision_three" + desktop + ".png"}>Just like us as individuals, every HellCat and HellHound has a story. We want to share that story with the world, be it through art&nbsp;&&nbsp;comics or even other avenues such as film&nbsp;&&nbsp;animation.<br />The Cat Caper comic marks the first glimpse into the world of the Troublemakers and who they are.<br />Through the expansion of the Troublemakers universe, lore and our community, we aim to be a formidable force in media and pop culture as THE brand of the metaverse.</EachVision>
            </div>

            {/* <Multichain /> */}

        </div>
    )

    function Multichain() {
        function Multichain_mobile() {
            return (
                <div className={styles.multichain_mobile}>
                    <h2>because we know that The future is multi-chain</h2>
                    <span>
                        <Image src={process.env.NEXT_PUBLIC_PREFIX+"/images/polygon.svg"} alt='polygon' width={122} height={31} />
                        <Image src={process.env.NEXT_PUBLIC_PREFIX+"/images/solana.svg"} alt='solana' width={107} height={20} />
                    </span>
                </div>
            )
        }
        function Multichain_desktop() {
            return (
                <div className={styles.multichain_desktop}>
                    <Image src={process.env.NEXT_PUBLIC_PREFIX+"/images/polygon.svg"} alt='polygon' width={184} height={46} />
                    <h2>because we know that The future is multi-chain</h2>
                    <Image src={process.env.NEXT_PUBLIC_PREFIX+"/images/solana.svg"} alt='solana' width={160} height={30} />
                </div>
            )
        }
        return (
            <>
                {Mobile && <Multichain_mobile />}
                {Desktop && <Multichain_desktop />}
            </>
        )
    }
}
