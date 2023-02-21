export function refreshOneplanetMetadata(tokenId){
    let hellcatsContractAddress = "0x09421f533497331e1075fdca2a16e9ce3f52312b"
    let url = "https://planet.oneplanetnft.cloud/nft/update-metadata";
    let headers = {
      'Content-Type': 'application/x-www-form-urlencoded',
      "PLANET-API-KEY": "zLKZdA6MQUWXfDwE",
    };
    let params = {
      contractAddress: hellcatsContractAddress,
      tokenId: tokenId,
    };
    const searchParams = new URLSearchParams();
    for (const prop in params) {
      searchParams.set(prop, params[prop]);
    }
  
    let options = {
      method: "POST",
      headers: headers,
      body:  searchParams,
    };
    fetch(url, options)
      .then((response) => response.json())
      .then((data) => console.log(data, tokenId))
      .catch((error) => console.log(error));
  
}