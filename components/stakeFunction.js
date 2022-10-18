export default async function stake(title){
    // alert('stake '+title+image_src)
    setShowStaked(true); //after logic is implemented, hide item from wallet
    await fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/stakeNFTs", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            "wallet": wallet,
            "nft": title,
        }),
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data);
    });
}