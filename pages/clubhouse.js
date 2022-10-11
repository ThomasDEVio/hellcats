import Image from 'next/image'
import styles from '../styles/Clubhouse.module.css'
import React, { Component, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { useMediaQuery } from 'react-responsive'

import VisibilitySensor from 'react-visibility-sensor';

import taylor from '../public/images/team_members/taylor.png'
import dimitri from '../public/images/team_members/dimitri.png'
import ki77y from '../public/images/team_members/ki77y.png'
import crotty from '../public/images/team_members/crotty.jpg'
import lucas from '../public/images/team_members/lucas.png'
import reeves from '../public/images/team_members/reeves.png'
import jake from '../public/images/team_members/jake.png'
import gabriel from '../public/images/team_members/gabriel.png'
import thomas from '../public/images/team_members/thomas.jpg'
import chem from '../public/images/team_members/chem.jpg'
import pinkas from '../public/images/team_members/pinkas.jpg'
import viv from '../public/images/team_members/viv.jpg'
import alice from '../public/images/team_members/alice.jpg'
import overlay_desktop from '../public/images/three_cats_desktop.png'
import trouble_slider_one from '../public/images/trouble_slider_one.png'
import trouble_slider_two from '../public/images/trouble_slider_two.png'
import trouble_slider_three from '../public/images/trouble_slider_three.png'


let slider_interval = 5000;
if(process.env.NEXT_PUBLIC_PREFIX == "/hellcats") {
    slider_interval = 50000;
}

export default function Home() {
    const Mobile = useMediaQuery({ query: '(max-width: 768px)' })
    const Desktop = useMediaQuery({ query: '(min-width: 769px)' })
    let clubhouse_indicator_1 = "",
        clubhouse_indicator_2 = "",
        clubhouse_indicator_3 = "";
    const [state, setState] = useState("");

    if (state === 1) {
        clubhouse_indicator_1 = 'clubhouse_indicator';
    } else if (state === 2) {
        clubhouse_indicator_2 = 'clubhouse_indicator';
    } else if (state === 3) {
        clubhouse_indicator_3 = 'clubhouse_indicator';
    }

    return (
        <>
            <div className={styles.Clubhouse_container + " container"}>
                {Desktop && <ClubHouseOverlay />}
                <div className={styles.page_heading + ' page_heading'}><h1 id="trouble">THE CLUBHOUSE</h1></div>
                <VisibilitySensor
                    onChange={(isVisible) => {
                        isVisible && setState(1)
                    }}
                >
                    <>
                        <h2 className='subtitle'>TROUBLE</h2>

                        <p>The HellCats and HellHounds are a band of rag-tag degenerate outcasts. Shunned by society, these rascals define their own path in the world. Together they are The Troublemakers, a brand born in the metaverse, built from the ground up by its community.</p>
                        <p>A collection of 2,500 HellCats and 5,000 HellHounds that opens the doors to The Clubhouse, an exclusive community that extends far beyond the digital world. From brand partnerships to limited edition clothing drops, live events to comic books and animations, The Troublemakers aims to push the boundaries of web3 brands to become a formidable force in both media and pop culture.</p>
                        <p>The Clubhouse is a place where anyone can call home. A place where outcasts can find a sense of belonging and friendship. A place where Community, Collaboration and Creativity collides to redefine the world as we know it.</p>

                        <h3>Come join the Club, it’s time to #RaiseHell.</h3>


                        <div className={styles.clubhouse_slider_container}>
                            <TroubleSlider />
                        </div>
                    </>
                </VisibilitySensor>

                <Team />
            </div>

            <ClubHouseFooter />

            {Desktop &&
                <div className={styles.clubhouse_indicators}>
                    <ul>
                        <a href="#trouble" className={'cluhouse_indicator ' + clubhouse_indicator_1}></a>
                        <a href="#team" className={'cluhouse_indicator ' + clubhouse_indicator_2}></a>
                        <a href="#community" className={'cluhouse_indicator ' + clubhouse_indicator_3}></a>
                    </ul>
                </div>
            }
        </>
    )

    function Team() {
        return (
            <VisibilitySensor
                onChange={(isVisible) => {
                    isVisible && setState(2)
                }}
            >
                <>
                    <h2 id="team" className='subtitle'>THE TEAM</h2>
                    <p>Initially conceptualized by Taylor and Dimitri, the core team behind HellCats, HellHounds and Troublemakers is a multinational collective hailing from across the continents from Australia, North America and Asia.</p>
                    {Mobile && <TeamCarousel />}
                    {Desktop &&
                        <div className={styles.team_grid}>
                            <AllTeamMembers />
                        </div>
                    }
                </>
            </VisibilitySensor>
        )
    }



    function ClubHouseFooter() {
        return (
            <VisibilitySensor
                onChange={(isVisible) => {
                    isVisible && setState(3)
                }}
            >
                <div id='community' className={styles.double_trouble + " container"}>
                    <h2>COMMUNITY</h2>
                    <h2>COLLABORATION</h2>
                    <h2>CREATIVITY.</h2>
                    {Mobile && <Image loading="eager" alt='' src={overlay_desktop} />}
                </div>

            </VisibilitySensor>
        )
    }


}
function AllTeamMembers() {
    return (
        <>
           <div><TeamMember src={taylor} role="CO-FOUNDER" name="Taylor Arnold" desc="started HellCats as a way to make friends." /></div>
            <div><TeamMember src={dimitri} role="CO-FOUNDER" name="DIMITRI PANOTIS" desc="travels to unknown territories" /></div>
            <div><TeamMember src={ki77y} role="TECHNICAL DEVELOPER" name="KI77Y" desc="A wizard who will insult you with Discord Bots." /></div>
            <div><TeamMember src={crotty} role="Product Lead" name="Simon Crotty" desc="Transforms ideas into experiences" /></div>
            <div><TeamMember src={lucas} role="Project Manager" name="Lucas Salazar" desc="likes eating his tuna on a strict schedule." /></div>
            <div><TeamMember src={reeves} role="HEAD OF PARTNERSHIPS" name="Simon Reeves" desc="the Cat in the Hat, also likes cotton balls." /></div>
            <div><TeamMember src={jake} role="ART DIRECTOR" name="Jake Mackessy" desc="used up eight of his nine lives..." /></div>
            <div><TeamMember src={gabriel} role="MARKETING MANAGER" name="GABRIEL FOO" desc="knower of things, destroyer of stuff" /></div>
            <div><TeamMember src={thomas} role="FULL STACK DEVELOPER" name="ThomasDEV" desc="Software wizard &amp; engineer, loves cats, cars and life" /></div>
            <div><TeamMember src={chem} role="Community Manager" name="ChemGiannis" desc="Can make a meme out of anything, while talking non stop" /></div>
            <div><TeamMember src={pinkas} role="UX/UI Designer" name="CryptoPinkas" desc="Likes milk, catnip, and delivering exceptional user experiences" /></div>
            <div><TeamMember src={viv} role="Creative Writer" name="Viv Medeiros" desc="Expert at Zoning Out" /></div>
            <div><TeamMember src={alice} role="Merchandise &amp; Design" name="Alice Crotty" desc="Bridges the brand into wearables and accessories" /></div>
        </>
    )
}

function ClubHouseOverlay() {
    return (
        <div className={styles.ClubHouseOverlay}>
            <Image alt="" src={overlay_desktop} loading="eager" />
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

const trouble_slider_settings = {
    arrows: true,
    slidesToShow: 3,
    slidesToScroll: 2,
    autoplay: true,
    dots: true,
    dotsClass: "trouble-dots",
    infinite: true,
    speed: 2000,
    autoplaySpeed: slider_interval,
    responsive: [

        {
            breakpoint: 768,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                centerMode: true,


            }
        }
    ]
};
export class TroubleSlider extends Component {
    render() {
        return (
            <div className={styles.trouble_slider}>
                <Slider {...trouble_slider_settings}>
                    <div><TroubleItem src={trouble_slider_one} /></div>
                    <div><TroubleItem src={trouble_slider_two} /></div>
                    <div><TroubleItem src={trouble_slider_three} /></div>
                </Slider>
            </div>
        );
    }
}
function TroubleItem(props) {
    return (
        <div className={styles.trouble_item}>
            <Image alt='Trouble item' src={props.src} />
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
    autoplaySpeed: slider_interval,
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
            <div className={styles.slider+" team_slider"}>
                <Slider {...settings}>
                    <div><TeamMember src={taylor} role="CO-FOUNDER" name="Taylor Arnold" desc="started HellCats as a way to make friends." /></div>
                    <div><TeamMember src={dimitri} role="CO-FOUNDER" name="DIMITRI PANOTIS" desc="travels to unknown territories" /></div>
                    <div><TeamMember src={ki77y} role="TECHNICAL DEVELOPER" name="KI77Y" desc="A wizard who will insult you with Discord Bots." /></div>
                    <div><TeamMember src={crotty} role="Product Lead" name="Simon Crotty" desc="Transforms ideas into experiences" /></div>
                    <div><TeamMember src={lucas} role="Project Manager" name="Lucas Salazar" desc="likes eating his tuna on a strict schedule." /></div>
                    <div><TeamMember src={reeves} role="HEAD OF PARTNERSHIPS" name="Simon Reeves" desc="the Cat in the Hat, also likes cotton balls." /></div>
                    <div><TeamMember src={jake} role="ART DIRECTOR" name="Jake Mackessy" desc="used up eight of his nine lives..." /></div>
                    <div><TeamMember src={gabriel} role="MARKETING MANAGER" name="GABRIEL FOO" desc="knower of things, destroyer of stuff" /></div>
                    <div><TeamMember src={thomas} role="FULL STACK DEVELOPER" name="ThomasDEV" desc="Software wizard &amp; engineer, loves cats, cars and life" /></div>
                    <div><TeamMember src={chem} role="Community Manager" name="ChemGiannis" desc="Can make a meme out of anything, while talking non stop" /></div>
                    <div><TeamMember src={pinkas} role="UX/UI Designer" name="CryptoPinkas" desc="Likes milk, catnip, and delivering exceptional user experiences" /></div>
                    <div><TeamMember src={viv} role="Creative Writer" name="Viv Medeiros" desc="Expert at Zoning Out" /></div>
                    <div><TeamMember src={alice} role="Merchandise &amp; Design" name="Alice Crotty" desc="Bridges the brand into wearables and accessories" /></div>
                </Slider>
            </div>
        );
    }
}