import prisma from "../../components/prisma";
import parse from "html-react-parser";
import { useAtom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import { Notify } from "notiflix/build/notiflix-notify-aio";
import {ClientOnly} from '../../pages/_app.js'

//add more stats in the future, like how many wallets we have, how many have points, how many dont, etc
//add special points feature
const adminConnected = atomWithStorage("adminConnected", false);

export async function getServerSideProps() {
  // const allUsers = await prisma.users.findMany();
  //get all users based on nfts unique wallet
  // let allUsers = await prisma.$queryRaw`SELECT DISTINCT wallet FROM nfts`;
  //get all unique wallet from nfts and calculate points_balance,points_spent,points_earned by adding all points for each nft they own
  // let allUsers = await prisma.$queryRaw`SELECT wallet, SUM(points_balance) as points_balance, SUM(points_spent) as points_spent, SUM(points_earned) as points_earned FROM nfts GROUP BY wallet ORDER BY points_balance DESC`;
  //get balance for each wallet from nfts
  const allNftsBalance = await prisma.nfts.aggregate({
    _sum: {
      points_balance: true,
    },
  });
  let averageTMT = allNftsBalance._sum.points_balance / 100;


  //get median points_balance from allBalancesGrouped
  let medianTMT = 'tbd';

  return {
    // props: { allUsers:JSON.stringify(allUsers), averageTMT:parseInt(averageTMT),medianTMT },
  };
}



function AddPoints() {
  async function handleSubmitAdd(event) {
    event.preventDefault();
    try {
      fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/getPersonalStats?wallet=" + event.target.wallet.value)
        .then((res) => res.json())
        .then(async (user_data) => {
          user_data = user_data.userData;
          const data = {
            wallet: user_data.wallet.toLowerCase(),
            total_tmt_earned: parseInt(user_data.TMTbalance) + parseInt(event.target.points_to_add.value),
            current_balance: parseInt(user_data.TMTbalance) + parseInt(event.target.points_to_add.value),
          };
          const JSONdata = JSON.stringify(data);
          const endpoint = process.env.NEXT_PUBLIC_PREFIX + "/api/modifyPointsSecr";
          const options = {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSONdata,
          };
          const response = await fetch(endpoint, options);
          const result = await response.json();
          if (result.response == "failed" || result.response == "error") {
            Notify.warning("Failed to modify, maybe wrong wallet address");
          } else {
            window.location.reload();
          }
        });
    } catch (error) {
      Notify.warning("Error updating points");
      console.log(error);
    }
  }

  return (
    <form onSubmit={handleSubmitAdd} style={{ textAlign: "center" }}>
      <label style={{ margin: "10px", display: "inline-block" }}>Add points </label>
      <br />
      <input type="text" placeholder="Enter wallet" name="wallet" required />
      <br />
      <input type="number" placeholder="Points to add" name="points_to_add" min="0" step="1" required />
      <br />
      <br />
      <button type="submit" style={{ background: "#c0c0c0", color: "#fff", fontWeight: "bold", padding: "10px" }}>
        Update
      </button>
    </form>
  );
}

function ConnectedAdmin(props) {
  const { ca871f9dbca8719db2112 } = props;
  const { allUsers, averageTMT, medianTMT } = props.props;

  return (
    <div style={{ textAlign: "center" }}>
      <h1 style={{ textAlign: "center" }}>Admin page</h1>
      <p className="text-center">Please do not modify points around 00:00 UTC!</p>
      <button style={{ background: "#c0c0c0", color: "#fff", fontWeight: "bold", padding: "10px" }} onClick={() => ca871f9dbca8719db2112(false)}>
        Log Out
      </button>
      <br />
      <div style={{ display: "inline-block", margin: "15px" }}>
        <tr>Average TMT balance: {averageTMT}</tr>
        <tr>Median TMT balance: {medianTMT}</tr>
      </div>
      {/* <AddPoints /> */}
      <h4>Add points temporarily disabled till transition to special points</h4>
      <div style={{ maxHeight: "100vh", margin: "5vw", overflow: "scroll", display: "flex", justifyContent: "center" }}>
        <Users allUsers={allUsers} />
      </div>
    </div>
  );
}
function NotConnectedAdmin(props) {
  const ca871f9dbca8719db2112 = props.ca871f9dbca8719db2112;
  function connectAdmin(event) {
    if (event.target.ca8719dbca8719db2122.value == "3c4ca8719db4d423t") {
      ca871f9dbca8719db2112(true);
    } else {
      Notify.warning("wrong password!");
    }
  }
  return (
    <div style={{ textAlign: "center" }}>
      <h2 className="pragmatica admin_heading">Enter password</h2>
      <form onSubmit={connectAdmin} style={{ textAlign: "center" }} method="post">
        <input type="password" name="ca8719dbca8719db2122" />
        <button type="submit">log in</button>
      </form>
    </div>
  );
}
function Users(props) {
  let arrayFromTable = JSON.parse(props.allUsers);
  let stringTableHTML = "<table className='adminTable'>";
  stringTableHTML = stringTableHTML + "<tr><th>Wallet</th><th>TMT earned</th><th>TMT Spent</th><th>Current balance</th></tr>";

  arrayFromTable.forEach((user) => {
    stringTableHTML = stringTableHTML + "<tr>";
    stringTableHTML = stringTableHTML + "<td>" + user.wallet + "</td>";
    stringTableHTML = stringTableHTML + "<td>" + user.points_earned + "</td>";
    stringTableHTML = stringTableHTML + "<td>" + user.points_burned + "</td>";
    stringTableHTML = stringTableHTML + "<td>" + user.points_balance + "</td>";
    stringTableHTML = stringTableHTML + "</tr>";
  });

  stringTableHTML = stringTableHTML + "</table>";
  return parse(stringTableHTML);
}
export default function Admin(props) {
  const [ca8719dbca8719db2122, ca871f9dbca8719db2112] = useAtom(adminConnected);

  return (
    <div className="admin_page_container">
      <ClientOnly>
        {ca8719dbca8719db2122 ? (
          <ConnectedAdmin props={props} ca871f9dbca8719db2112={ca871f9dbca8719db2112} />
        ) : (
          <NotConnectedAdmin ca871f9dbca8719db2112={ca871f9dbca8719db2112} />
        )}
      </ClientOnly>
    </div>
  );
}
