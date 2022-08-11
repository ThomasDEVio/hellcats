/* eslint-disable @next/next/no-img-element */
import Image from "next/image"
import styles from "../styles/Vision.module.css"
import { useState } from "react";
import { CSSTransitionGroup } from 'react-transition-group' // ES6
import { useMediaQuery } from 'react-responsive'
const parse = require('html-react-parser');

export default function Vision(props) {
    const Mobile = useMediaQuery({ query: '(max-width: 768px)' })
    const Desktop = useMediaQuery({ query: '(min-width: 769px)' })
    const [showOverlay, setOverlayMenu] = useState(false);

    function toggleOverlay() { 
        if (showOverlay) {
            setOverlayMenu(false)
        } else {
            setOverlayMenu(true)
        }
    }

    function Overlay() {
        let overlay_image;
        if(Mobile){
            overlay_image = props.img;
        }else if (Desktop){
            overlay_image = props.img.replace(".png","_overlay.png");
        }
        return (
            <div className={styles.vision_overlay_menu+" overlay_nr_"+props.number}>
                <div className={styles.vision_overlay_texts_container}>
                    <div className={styles.vision_overlay_texts}>
                        <div className={styles.overlay_title}>
                            <h2>{props.number}</h2>
                            <h3>{parse(props.title)}</h3>
                        </div>
                        <p>{props.children}</p>
                    </div>
                </div>

                <img src={overlay_image} alt="" layout="fill" />

                <button className={styles.overlay_close} onClick={() => toggleOverlay()}>
                    <Image src={process.env.NEXT_PUBLIC_PREFIX+"/images/close.svg"} alt="Close" layout="fill"/>
                </button>
            </div>
        )
    }



    return (
        <>
            {Mobile && 
                <div className={styles.vision_container+" visions_mobile"} onClick={() => toggleOverlay()}>
                <div>
                    <h1>{props.number}</h1>
                    <h2>{parse(props.title)}</h2>
                </div>
                <img src={props.img} alt="" layout="fill" />
                <CSSTransitionGroup
                    transitionName="animation"
                    transitionEnterTimeout={300}
                    transitionLeaveTimeout={300}>
                    {showOverlay && <Overlay /> }
                </CSSTransitionGroup>
            </div>
            }
            {Desktop && 
                <>
                    <div className={styles.vision_container+" vision_nr_"+props.number} onClick={() => toggleOverlay()}>
                        <div>
                            <h1>{props.number}</h1>
                            <h2>{parse(props.title)}</h2>
                        </div>
                        <img src={props.img} alt="" layout="fill" />
                    </div>
                    <CSSTransitionGroup
                        transitionName="animation"
                        transitionEnterTimeout={300}
                        transitionLeaveTimeout={300}>
                        {showOverlay && <Overlay /> }
                    </CSSTransitionGroup>
                </>}
        </>
    )
}