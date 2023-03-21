import { useState } from "react";
/*eslint-disable @next/next/no-img-element */

function RaffleForm() {
  const [image, setImage] = useState(null);
  const [createObjectURL, setCreateObjectURL] = useState(null);

  const uploadToClient = (event) => {
    if (event.target.files && event.target.files[0]) {
      const i = event.target.files[0];

      setImage(i);
      setCreateObjectURL(URL.createObjectURL(i));
    }
  };

  const uploadToServer = async (event) => {
    event.preventDefault();
    const raffleData = {
      title: event.target.title.value,
      description: event.target.description.value,
      hoursDuration: event.target.hoursDuration.value,
      price: event.target.price.value,
      ticket_cap: event.target.ticket_cap.value,
      winnersNumber: event.target.winnersNumber.value,
    };
    console.log(raffleData);
    if (image === null) {
      alert("Please select an image");
      return;
    }
    const body = new FormData();
    body.append("file", image);
    body.append("raffleData", JSON.stringify(raffleData));
    const response = await fetch(process.env.NEXT_PUBLIC_PREFIX + "/api/file", {
      method: "POST",
      body,
    });
    const responseDecoded = await response.json();
    if (responseDecoded?.status === "success") {
      alert("Raffle uploaded successfully");
      //reload page
      window.location.reload();
    } else {
      if (responseDecoded?.error?.includes("Unique constraint failed")) {
        alert("Title already exists");
      } else {
        alert("Error uploading raffle");
      }
    }
  };
  return (
    <form onSubmit={uploadToServer}>
      <label htmlFor="title">Unique Title</label>&nbsp;
      <input type="text" required id="title" name="title" placeholder="Title" />
      <br />
      <br />
      <label htmlFor="description">Description</label>&nbsp;
      <br />
      <textarea type="text" style={{ width: "400px", height: "300px" }} id="description" name="description" placeholder="Description"></textarea>
      <br />
      <br />
      <label htmlFor="hoursDuration">Duration in hours</label>&nbsp;
      <input type="text" required id="hoursDuration" name="hoursDuration" placeholder="Duration in hours" defaultValue="24" />
      <br />
      <br />
      <label htmlFor="price">Price</label>&nbsp;
      <input type="text" required id="price" name="price" placeholder="Price in points" defaultValue="5" />
      <br />
      <br />
      <label htmlFor="ticket_cap">Tickets cap</label>&nbsp;
      <input type="text" required id="ticket_cap" name="ticket_cap" placeholder="Max tickets cap" defaultValue="1000" />
      <br />
      <br />
      <label htmlFor="winnersNumber">Number of winners</label>&nbsp;
      <input type="text" required id="winnersNumber" name="winnersNumber" placeholder="Winners number" defaultValue="1" />
      <div>
        <div style={{ maxWidth: "300px", textAlign: "center", margin: "auto" }}>
          <img alt="" src={createObjectURL} style={{ maxWidth: "100%" }} />
        </div>
        <h4>Select Image</h4>
        <p>Please upload only 1 webp image and try to keep filesize as low as possible, less than 100KB, thanks.</p>
        <p>For multiple images contact Thomas.</p>
        <input type="file" name="myImage" onChange={uploadToClient} />
      </div>
      <br />
      <button className="defaultButton" type="submit">
        Upload raffle
      </button>
    </form>
  );
}

function RemoveRaffle() {
  async function removeRaffle(title) {
    fetch(process.env.NEXT_PUBLIC_PREFIX + "/api/helpers/deleteRaffle", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    })
      .then((res) => res.json())
      .then((data) => {
        //if the raffle is deleted, alert the user
        alert(data.message)
      });
  }

  function openPromt() {
    //open a javascript prompt and get the title from the user
    const title = prompt("Please enter the title of the raffle you want to delete");
    // make sure we replace raffle - part and make everything lowercase before finding in database
    removeRaffle(title);
    //send title to backend
  }

  return (
    <div>
      <p>Press button below & copy the exact title from the marketplace and paste into prompt.</p>
      <button className="defaultButton" onClick={openPromt}>
        Delete Raffle
      </button>
    </div>
  );
}

export function AddRafflesTab() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Add raffles</h1>
      <RaffleForm />
    </div>
  );
}

export function RemoveRafflesTab() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Remove raffles</h1>
      <RemoveRaffle />
    </div>
  );
}
