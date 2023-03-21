import Link from "next/link";
import { withRouter } from "next/router";
import {AddRafflesTab,RemoveRafflesTab} from "../../components/adminComponents/RaffleTab";
import HomeTab from "../../components/adminComponents/HomeTab";
import UpgradeTab from "../../components/adminComponents/UpgradeTab";
/* eslint-disable react/no-unstable-nested-components  */


function Tabs({ router, props }) {
  var {
    query: { tab },
  } = router;
  let isTabAdminHome = tab === "home" || tab == null;
  let isTabUpgrade = tab === "upgrade";
  let isTabAddRaffles = tab === "addraffles";
  let isTabRemoveRaffles = tab === "removeraffles";
  let isTabPurchased = tab === "purchased";

  if (isTabAdminHome === false && isTabAddRaffles === false && isTabUpgrade === false && isTabRemoveRaffles === false && isTabPurchased === false) {
    isTabAdminHome = true;
    router.push("?tab=home");
  }

  function TabHeadLink(props) {
    return (
      <div className={props.active || null}>
        <Link legacyBehavior href={{ query: { tab: props?.name?.toLowerCase() } }}>
          <a>
            <h5>{props.name}</h5>
          </a>
        </Link>
      </div>
    );
  }

  return (
    <>
      <div style={{ display: "flex", marginTop: "100px", justifyContent: "space-around" }}>
        <TabHeadLink active={`${isTabAdminHome ? "activeTab" : ""}`} name="Home" />
        <Link legacyBehavior href="/admin_protected/info">
          <a>
            <h5>info</h5>
          </a>
        </Link>
        <TabHeadLink active={`${isTabUpgrade ? "activeTab" : ""}`} name="Upgrade" />
        <TabHeadLink active={`${isTabAddRaffles ? "activeTab" : ""}`} name="addRaffles" />
        <TabHeadLink active={`${isTabRemoveRaffles ? "activeTab" : ""}`} name="removeRaffles" />
      </div>

      <div>
        {isTabAdminHome && <HomeTab props={props} />}
        {isTabUpgrade && <UpgradeTab />}
        {isTabAddRaffles && <AddRafflesTab />}
        {isTabRemoveRaffles && <RemoveRafflesTab />}
      </div>
    </>
  );
}




export default withRouter(Tabs);
