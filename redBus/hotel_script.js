document.getElementById("searchHotel")
?.addEventListener("click",()=>{

    const city =
    document.getElementById("city").value;

    const checkin =
    document.getElementById("checkin").value;

    const checkout =
    document.getElementById("checkout").value;

    if(
        city==="" ||
        checkin==="" ||
        checkout==="")
    {
        alert(
        "Please fill all details"
        );
        return;
    }

    alert(
`Hotel Search

City: ${city}
Check-In: ${checkin}
Check-Out: ${checkout}`
    );

});

let rooms = 1;
let adults = 2;
let children = 0;

const modal =
document.getElementById("guestModal");

document
.getElementById("openGuest")
.onclick = () => {

    modal.style.display = "block";

};

document
.getElementById("roomPlus")
.onclick = () => {

    rooms++;

    roomCount.innerText = rooms;

};

document
.getElementById("roomMinus")
.onclick = () => {

    if(rooms>1){

        rooms--;

        roomCount.innerText = rooms;

    }

};

document
.getElementById("adultPlus")
.onclick = () => {

    adults++;

    adultCount.innerText = adults;

};

document
.getElementById("adultMinus")
.onclick = () => {

    if(adults>1){

        adults--;

        adultCount.innerText = adults;

    }

};

document
.getElementById("childPlus")
.onclick = () => {

    children++;

    childCount.innerText = children;

};

document
.getElementById("childMinus")
.onclick = () => {

    if(children>0){

        children--;

        childCount.innerText = children;

    }

};

document
.getElementById("applyGuest")
.onclick = () => {

    document
    .getElementById("guestSummary")
    .innerText =

    `${rooms} Room • ${adults} Adults`;

    modal.style.display = "none";

};
document
.getElementById("closeGuest")
.onclick = () => {

    document
    .getElementById("guestModal")
    .style.display = "none";

};
window.onclick = function(e){

    const modal =
    document.getElementById("guestModal");

    if(e.target === modal){

        modal.style.display = "none";

    }

};