import Image from 'next/image'
import styles from '../styles/comingSoon.module.css'
import React, { Component, useState } from "react";
import { useMediaQuery } from 'react-responsive'

import sideCat from '../public/images/staking_placeholder.png'
import sideCatMobile from '../public/images/staking_placeholder_mobile.png'
import sideCatOverlay from '../public/images/staking_placeholder_overlay.png'
import { ClientOnly } from "./_app";

export default function Staking() {
    const Mobile = useMediaQuery({ query: '(max-width: 768px)' })
    const Desktop = useMediaQuery({ query: '(min-width: 769px)' })

    return (
        <ClientOnly>
            <div className={styles.Staking_container + " container"}>
                {Desktop &&
                    <div className={styles.Placeholder_container}>
                        <div><Image alt='' src={sideCat} loading="eager" layout='raw' /></div>
                        <div>
                            <h1>COMING SOON</h1>
                            <h4>TROUBLE IS BREWING...</h4>
                        </div>
                    </div>
                }
                {Mobile &&
                    <div className={styles.Placeholder_container_mobile}>
                        <div>
                            <h1>COMING SOON <span><Image alt='' src={sideCatOverlay} loading="eager" layout='raw' /></span></h1>
                            <h4>TROUBLE IS BREWING...</h4>
                        </div>
                        <div><Image alt='' src={sideCatMobile} loading="eager" layout='raw' /></div>
                    </div>
                }
            </div>
        </ClientOnly>
    )
}