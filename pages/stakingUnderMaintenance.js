import styles from "../styles/Staking.module.css";
import Tabs from "../components/tabs.jsx";
// import dynamic from "next/dynamic";
// const Tabs = dynamic(() => import("../components/tabs.jsx"), { ssr: false });
import prisma from "../components/prisma";
import { ClientOnly } from "./_app";

function percentage(partialValue, totalValue) {
  return parseInt((100 * parseInt(partialValue)) / parseInt(totalValue));
}

export async function getServerSideProps() {
  //fetch checkRaffles
  fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/checkRaffles");
  function circulatingSupply(points) {
    if (points > 1000000) {
      return (points / 1000000).toFixed(1) + "M";
    } else if (points > 1000) {
      return (points / 1000).toFixed(1) + "k";
    } else {
      return points;
    }
  }
  var startTime = performance.now();
  const staked_hellcats = await prisma.hellcats.findMany({ where: { staked: true } });
  const staked_hellhounds = await prisma.hellhounds.findMany({ where: { staked: true } });
  const all_hellcats = await prisma.hellcats.count();
  const all_hellhounds = await prisma.hellhounds.count();
  const total_nfts_staked = staked_hellcats.length + staked_hellhounds.length;
  const points_result = await prisma.$queryRaw`SELECT (SELECT sum(current_balance) from users) as result;`;
  const NFTsCount_result = await prisma.$queryRaw`SELECT (SELECT COUNT(*) FROM hellcats) + (SELECT COUNT(*) FROM hellhounds) as result;`;
  var endTime = performance.now();
  let total_nfts_count = NFTsCount_result[0].result;

  let totalTime = endTime - startTime;
  if (totalTime > 200) {
    console.log(`ServerSideProp for Dashboard took ${totalTime} milliseconds ` + new Date().toString());
  }

  return {
    props: {
      total_nfts_staked: percentage(total_nfts_staked, total_nfts_count),
      total_hellcats_staked: percentage(staked_hellcats.length, all_hellcats),
      total_hellhounds_staked: percentage(staked_hellhounds.length, all_hellhounds),
      total_points_staked: circulatingSupply(points_result[0]?.result) || 0,
    },
  };
}

export function Staking(props) {
  return (
    <ClientOnly>
      <div className={styles.Staking_container + " container staking_container"}>
        <h1 className="stakingHeader">staking &amp; rewards</h1>
        <Tabs props={props} />
      </div>
    </ClientOnly>
  );
}

export default Staking;
