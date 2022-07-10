import Image from 'next/image'
import styles from '../styles/Clubhouse.module.css'
import double_trouble_mobile from '../public/images/double_trouble_mobile.png'
import React, { Component, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { useMediaQuery } from 'react-responsive'

import VisibilitySensor from 'react-visibility-sensor';

import clubhouse_1 from '../public/images/clubhouse_grid/clubhouse_1.jpg'
import clubhouse_2 from '../public/images/clubhouse_grid/clubhouse_2.jpg'
import clubhouse_3 from '../public/images/clubhouse_grid/clubhouse_3.jpg'
import clubhouse_4 from '../public/images/clubhouse_grid/clubhouse_4.jpg'
import clubhouse_5 from '../public/images/clubhouse_grid/clubhouse_5.jpg'
import clubhouse_6 from '../public/images/clubhouse_grid/clubhouse_6.jpg'
import clubhouse_7 from '../public/images/clubhouse_grid/clubhouse_7.jpg'
import clubhouse_8 from '../public/images/clubhouse_grid/clubhouse_8.jpg'
import clubhouse_9 from '../public/images/clubhouse_grid/clubhouse_9.jpg'
import taylor from '../public/images/team_members/taylor.png'
import dimitri from '../public/images/team_members/dimitri.png'
import lucas from '../public/images/team_members/lucas.png'
import gabriel from '../public/images/team_members/gabriel.png'
import ki77y from '../public/images/team_members/ki77y.png'
import jake from '../public/images/team_members/jake.png'
import reeves from '../public/images/team_members/reeves.png'
import crotty from '../public/images/team_members/crotty.png'
import double_trouble_desktop from '../public/images/double_trouble_desktop.png'
import clubhouse_vision from '../public/images/clubhouse_vision.png'

export default function Home() {
    const Mobile = useMediaQuery({ query: '(max-width: 768px)' })
    const Desktop = useMediaQuery({ query: '(min-width: 769px)' })
    let clubhouse_indicator_1 = "",
        clubhouse_indicator_2 = "",
        clubhouse_indicator_3 = "",
        clubhouse_indicator_4 = "";
    const [state, setState] = useState("")

    if (state === 1) {
        clubhouse_indicator_1 = 'clubhouse_indicator';
    } else if (state === 2) {
        clubhouse_indicator_2 = 'clubhouse_indicator';
    } else if (state === 3) {
        clubhouse_indicator_3 = 'clubhouse_indicator';
    } else if (state === 4) {
        clubhouse_indicator_4 = 'clubhouse_indicator';
    }

    return (
        <>
            <div className={styles.Clubhouse_container + " container"}>
                {Desktop && <ClubHouseOverlay />}
                <div className={styles.page_heading + ' page_heading'}><h1>THE CLUBHOUSE</h1></div>
                <VisibilitySensor
                    onChange={(isVisible) => {
                        isVisible && setState(1)
                    }}
                >
                    <>
                        <h2 className='subtitle'>TROUBLE</h2>
                        <p>The Troublemakers found their home on Terra, an exclusive collection of 2,500 mischevious Cats ready to RaiseHell. Each HellCat - or HellHound grants access to our social club.</p>
                        <p>Being in the club comes with exclusive utility, rewards and insider benefits that go far beyond digital utility.</p>


                        <div className={styles.clubhouse_grid}>
                            <div><Image alt='' src={clubhouse_1} /></div>
                            <div><Image alt='' src={clubhouse_2} /></div>
                            <div><Image alt='' src={clubhouse_3} /></div>
                            <div><Image alt='' src={clubhouse_4} /></div>
                            <div><Image alt='' src={clubhouse_5} /></div>
                            <div><Image alt='' src={clubhouse_6} /></div>
                            <div><Image alt='' src={clubhouse_7} /></div>
                            <div><Image alt='' src={clubhouse_8} /></div>
                            <div><Image alt='' src={clubhouse_9} /></div>
                        </div>
                    </>
                </VisibilitySensor>

                {Desktop && <Vision />}
                {Mobile && <TeamMobile />}
                {Desktop && <TeamDesktop />}
            </div>

            <ClubHouseFooter />

            <div className={styles.clubhouse_indicators}>
                <ul>
                    <li className={'cluhouse_indicator ' + clubhouse_indicator_1}></li>
                    <li className={'cluhouse_indicator ' + clubhouse_indicator_2}></li>
                    <li className={'cluhouse_indicator ' + clubhouse_indicator_3}></li>
                    <li className={'cluhouse_indicator ' + clubhouse_indicator_4}></li>
                </ul>
            </div>
        </>
    )

    function Vision() {
        return (
            <VisibilitySensor
                onChange={(isVisible) => {
                    isVisible && setState(2)
                }}
            >
                <>
                    <h2 className='subtitle'>THE VISION</h2>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>

                    <p>It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p>

                    <p>It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                    <Image alt="" src={clubhouse_vision} />
                </>
            </VisibilitySensor>
        )
    }
    function TeamMobile() {
        return (
            <VisibilitySensor
                onChange={(isVisible) => {
                    isVisible && setState(3)
                }}
            >
                <>
                    <h2 className='subtitle'>THE TEAM</h2>
                    <TeamCarousel />
                </>
            </VisibilitySensor>
        )
    }

    function TeamDesktop() {
        return (
            <VisibilitySensor
                onChange={(isVisible) => {
                    isVisible && setState(3)
                }}
            >
                <>
                    <h2 className='subtitle'>THE TEAM</h2>
                    <div className={styles.team_grid}>
                        <AllTeamMembers />
                    </div>
                </>
            </VisibilitySensor>
        )
    }



    function ClubHouseFooter() {
        return (
            <VisibilitySensor
                onChange={(isVisible) => {
                    isVisible && setState(4)
                }}
            >
                <div className={styles.double_trouble + " container"}>
                    <h2>COMMUNITY</h2>
                    <h2>COLLABORATION</h2>
                    <h2>CREATIVITY.</h2>
                    {Mobile && <Image loading="eager" alt='' src={double_trouble_mobile} />}
                </div>

            </VisibilitySensor>
        )
    }


}
function AllTeamMembers() {
    return (
        <>
            <div><TeamMember src={taylor} role="CO-FOUNDER" name="Taylor Arnold" desc="started HellCats as a way to make friends." /></div>
            <div><TeamMember src={dimitri} role="CO-FOUNDER" name="DIMITRI PANOTIS" desc="DECIDED HE WAS COUGHING UP TOO MANY FUR BALLS." /></div>
            <div><TeamMember src={lucas} role="PROJECT LEAD" name="Lucas Salazar" desc="likes eating his tuna on a strict schedule." /></div>
            <div><TeamMember src={gabriel} role="MARKETING MANAGER" name="GABRIEL FOOS" desc="knower of things, destroyer of stuff" /></div>
            <div><TeamMember src={ki77y} role="TECHNICAL DEVELOPER" name="KI77Y" desc="A wizard who will insult you with Discord Bots." /></div>
            <div><TeamMember src={jake} role="ART DIRECTOR" name="Jake Mackessy" desc="used up eight of his nine lives..." /></div>
            <div><TeamMember src={reeves} role="HEAD OF PARTNERSHIPS" name="Simon Reeves" desc="the Cat in the Hat, also likes cotton balls." /></div>
            <div><TeamMember src={crotty} role="Business Development" name="Simon Crotty" desc="The logical degenerate and advocate of all things iced out." /></div>
        </>
    )
}

function ClubHouseOverlay() {
    return (
        <div className={styles.ClubHouseOverlay}>
            <Image alt="" src={double_trouble_desktop} loading="eager" />
        </div>
    )
}
function TeamMember(props) {
    return (
        <div className={styles.team_member}>
            <h4>{props.role}</h4>
            <Image alt='Team member' src={props.src} />
            <h4>{props.name}</h4>
            <h5>{props.desc}</h5>
        </div>
    )
}


const settings = {
    arrows: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    dots: true,
    dotsClass: "slick-dots",
    centerMode: true,
    infinite: true,
    speed: 2000,
    autoplaySpeed: 50000,
    // responsive: [

    //     {
    //         breakpoint: 700,
    //         settings: {
    //             slidesToShow: 1, 
    //             slidesToScroll: 1,

    //         }
    //     }
    // ]
};
export class TeamCarousel extends Component {
    render() {
        return (
            <div className={styles.slider}>
                <Slider {...settings}>
                    <div><TeamMember src={taylor} role="CO-FOUNDER" name="Taylor Arnold" desc="started HellCats as a way to make friends." /></div>
                    <div><TeamMember src={dimitri} role="CO-FOUNDER" name="DIMITRI PANOTIS" desc="DECIDED HE WAS COUGHING UP TOO MANY FUR BALLS." /></div>
                    <div><TeamMember src={lucas} role="PROJECT LEAD" name="Lucas Salazar" desc="likes eating his tuna on a strict schedule." /></div>
                    <div><TeamMember src={gabriel} role="MARKETING MANAGER" name="GABRIEL FOOS" desc="knower of things, destroyer of stuff" /></div>
                    <div><TeamMember src={ki77y} role="TECHNICAL DEVELOPER" name="KI77Y" desc="A wizard who will insult you with Discord Bots." /></div>
                    <div><TeamMember src={jake} role="ART DIRECTOR" name="Jake Mackessy" desc="used up eight of his nine lives..." /></div>
                    <div><TeamMember src={reeves} role="HEAD OF PARTNERSHIPS" name="Simon Reeves" desc="the Cat in the Hat, also likes cotton balls." /></div>
                    <div><TeamMember src={crotty} role="Business Development" name="Simon Crotty" desc="The logical degenerate and advocate of all things iced out." /></div>
                </Slider>
            </div>
        );
    }
}