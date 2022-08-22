import Image from 'next/image'
import styles from '../styles/Staking_test.module.css'
import React, { Component, useState } from "react";
import { useMediaQuery } from 'react-responsive'
import Link from "next/link"
import Tabs from "../components/tabs.jsx"

export default function Staking() {
    const Mobile = useMediaQuery({ query: '(max-width: 768px)' })
    const Desktop = useMediaQuery({ query: '(min-width: 769px)' })

    return (
        <>
            <div className={styles.Staking_container + " container"}>
                <h1 className='stakingHeader'>staking &amp; rewards</h1>
                <Tabs />
            </div>
        </>
    )
}