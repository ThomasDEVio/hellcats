import prisma from '../../components/prisma'
import parse from 'html-react-parser';
import { useAtom } from 'jotai'
import { atomWithStorage } from 'jotai/utils'

const adminConnected = atomWithStorage('adminConnected', false);


export async function getServerSideProps(context) {
    BigInt.prototype.toJSON = function() {       
        return this.toString()
      }
    const allUsers = await prisma.users.findMany()
    let data = JSON.stringify(allUsers)
    
    let averageTMT = 0;
    // let medianTMT =  await prisma.$queryRaw`SET @rowindex := -1; SELECT AVG(d.total_tmt_earned) as Median FROM (SELECT @rowindex:=@rowindex + 1 AS rowindex, users.total_tmt_earned AS total_tmt_earned FROM users ORDER BY users.total_tmt_earned) AS d WHERE d.rowindex IN (FLOOR(@rowindex / 2), CEIL(@rowindex / 2))`
    // console.log(medianTMT)  
    // medianTMT = 0
    averageTMT = await prisma.$queryRaw`SELECT AVG(total_tmt_earned) as Average FROM users`

    return {
      props: {allUsers: data,averageTMT: averageTMT[0].Average}, // will be passed to the page component as props
    }
  }


  
export default function Admin(props){
  const [ca8719dbca8719db2122, ca871f9dbca8719db2112] = useAtom(adminConnected);

    function Users(){
        let arrayFromTable = JSON.parse(props.allUsers)
        let stringTableHTML = "<table className='adminTable'>";
        stringTableHTML = stringTableHTML + "<tr><th>Wallet</th><th>TMT earned</th><th>TMT Spent</th><th>Current balance</th></tr>";

        arrayFromTable.forEach(user => {

            stringTableHTML = stringTableHTML + "<tr>";
            stringTableHTML = stringTableHTML + "<td>"+user.wallet+"</td>";
            stringTableHTML = stringTableHTML + "<td>"+user.total_tmt_earned+"</td>";
            stringTableHTML = stringTableHTML + "<td>"+user.total_tmt_spent+"</td>";
            stringTableHTML = stringTableHTML + "<td>"+user.current_balance+"</td>";
            stringTableHTML = stringTableHTML + "</tr>";
        });

        stringTableHTML = stringTableHTML + "</table>"
        return parse(stringTableHTML);
    }

    function ChangePoints(){

        async function handleSubmitSubtract(event){
            event.preventDefault();
            try {
                const data = {
                    wallet: event.target.wallet.value.toLowerCase(),
                    total_tmt_earned: event.target.total_tmt_earned.value,
                    current_balance: event.target.current_balance.value,
                }
                const JSONdata = JSON.stringify(data)
                const endpoint = process.env.NEXT_PUBLIC_PREFIX+'/api/modifyPointsSecr'
                const options = {
                    method: 'POST',
                    headers: {
                    'Content-Type': 'application/json',
                    },
                    body: JSONdata,
                }
                const response = await fetch(endpoint, options)
                const result = await response.json()
                if(result.response == "failed" || result.response == "error"){
                    alert('Failed to modify, maybe wrong wallet address')
                }else{
                    window.location.reload();
                }
            } catch (error) {
                alert('Error updating points')
                console.log(error)
            }
        }

        return (
            <form onSubmit={handleSubmitSubtract}  style={{textAlign:"center"}}>
                <p className='text-center'>Please avoid using unless you want to substract points<br/>please calculate both Total earned TMT &amp; current balance when you want to modify points.</p>
                <label style={{margin: "10px",display:"inline-block"}}>Modify points </label><br/>
                <input type='text' placeholder='Enter wallet' name='wallet' required/>
                <input type='number' placeholder='New total_tmt_earned' name='total_tmt_earned' min='0' step="1" required/>
                <input type='number' placeholder='New current_balance' name='current_balance' min='0' step="1" required/>
                <button type='submit' style={{background:"#c0c0c0",color:"#fff",fontWeight:"bold",padding:"10px"}}>Update</button>
            </form>
        );
    }
    function AddPoints(){

        async function handleSubmitAdd(event){
            event.preventDefault();
            try {
                fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/getPersonalStats?wallet=" +  event.target.wallet.value) 
                .then((res) => res.json())
                .then(async (user_data) => {
                    user_data = user_data.userData
                    const data = {
                        wallet: user_data.wallet.toLowerCase(),
                        total_tmt_earned: parseInt(user_data.totalTMTEarned) + parseInt(event.target.points_to_add.value),
                        current_balance: parseInt(user_data.maxTMTAvailable) + parseInt(event.target.points_to_add.value),
                    }
                    const JSONdata = JSON.stringify(data)
                    const endpoint = process.env.NEXT_PUBLIC_PREFIX+'/api/modifyPointsSecr'
                    const options = {
                        method: 'POST',
                        headers: {
                        'Content-Type': 'application/json',
                        },
                        body: JSONdata,
                    }
                    const response = await fetch(endpoint, options)
                    const result = await response.json()
                    if(result.response == "failed" || result.response == "error"){
                        alert('Failed to modify, maybe wrong wallet address')
                    }else{
                        window.location.reload();
                    }
                })
            } catch (error) {
                alert('Error updating points')
                console.log(error)
            }
        }

        return (
            <form onSubmit={handleSubmitAdd}  style={{textAlign:"center"}}>
                <label style={{margin: "10px",display:"inline-block"}}>Add points </label><br/>
                <input type='text' placeholder='Enter wallet' name='wallet' required/>
                <br/>
                <input type='number' placeholder='Points to add' name='points_to_add' min='0' step="1" required/>
                <br/><br/>
                <button type='submit' style={{background:"#c0c0c0",color:"#fff",fontWeight:"bold",padding:"10px"}}>Update</button>
            </form>
        );
    }

 
    function ConnectedAdmin(){
        return (
            <div  style={{textAlign:"center"}}>
                <h1 style={{textAlign:"center"}}>Admin page</h1>
                <p className='text-center'>Please do not modify points around 00:00 UTC!</p>
                <button style={{background:"#c0c0c0",color:"#fff",fontWeight:"bold",padding:"10px"}} onClick={()=> ca871f9dbca8719db2112(false)}>Log Out</button>
                <br/>
                <div style={{display:"inline-block",margin:"15px"}}>
                    <tr>Average TMT earned total per user: {props.averageTMT}</tr>
                </div>
                <AddPoints/>
                <div style={{maxHeight: '100vh',margin:"5vw" ,overflow:"scroll",display:"flex" ,justifyContent:"center"}}>
                    <Users/>
                </div>
                <ChangePoints/>
            </div>
        )
    }
    function NotConnectedAdmin(){
        function connectAdmin(event){
            if(event.target.ca8719dbca8719db2122.value == "3c4ca8719db4d423t"){
                ca871f9dbca8719db2112(true)
            }else{
                alert('wrong password!')
            }
        }
        return (
            <div  style={{textAlign:"center"}}>  
                <h2 className="pragmatica admin_heading">Enter password</h2>
                <form onSubmit={connectAdmin}  style={{textAlign:"center"}} method='post'>
                    <input type='password' name='ca8719dbca8719db2122' />
                    <button type="submit">log in</button>
                </form>
            </div>
        )
    }
  return (
      <div className="admin_page_container">
          {ca8719dbca8719db2122 ? <ConnectedAdmin /> : <NotConnectedAdmin />}
      </div>
  )
}
