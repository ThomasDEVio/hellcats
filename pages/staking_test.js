import Image from 'next/image'
import styles from '../styles/Staking_test.module.css'
import React, { Component, useState } from "react";
import { useMediaQuery } from 'react-responsive'
import Link from "next/link"
import Tabs from "../components/tabs.jsx"

export default function Staking() {
    return (
        <>
            <div className={styles.Staking_container + " container staking_container"}>
                <h1 className='stakingHeader'>staking &amp; rewards</h1>
                <Tabs />
            </div>
        </>
    )
}