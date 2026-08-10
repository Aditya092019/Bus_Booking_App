
function handleSubmit(event){
    event.preventDefault();

    const userDetails = {
        name : event.target.name.value,
        email : event.target.email.value,
        phone : event.target.phone.value,
        bustype : event.target.bus.value
    }
    console.log(userDetails);

    
    axios.post("https://crudcrud.com/api/be36685deadb4f8c94119e51910d2c66/busBooking", userDetails)
    .then(response => showBusService(response.data))
    .catch(error=> {
        // document.body.innerHTML = document.body.innerHTML + "Something went wrong";
        console.log(error);
    })
    
    document.getElementById('name').value = "";
    document.getElementById('email').value = "";
    document.getElementById('phone').value = "";
    document.getElementById('bus').value = "";
    
    // console.log(userDetails);
}

window.addEventListener("DOMContentLoaded", ()=>{
    axios.get("https://crudcrud.com/api/be36685deadb4f8c94119e51910d2c66/busBooking")
    .then(response=>{
        for(let i=0; i<response.data.length; i++){
            showBusService(response.data[i]);
        }
    })
    .catch(err => console.log(err))

    document.querySelector(".filter select")
    .addEventListener("change", filterBookings);

})

function filterBookings(event) {
    const selectedBus = event.target.value;
    if (selectedBus === "All") {
        displayBookings(bookings);
    } else {
        const filteredBookings = bookings.filter(booking => {
            return booking.bustype === selectedBus;
        });
        displayBookings(filteredBookings);
    }
}
    
    // DISPLAY BOOKINGS
function displayBookings(data) {    
    const ul = document.querySelector("#ul");
    ul.innerHTML = "";
    data.forEach(userDetails => {
        showBusService(userDetails);
    });
}


function showBusService(userDetails){
    const li = document.createElement('li');
    const str = document.createTextNode(`${userDetails.name} ${userDetails.email} ${userDetails.phone} ${userDetails.bustype}`);
    li.appendChild(str);
    const deleteBtn = document.createElement('button');
    const del = document.createTextNode("Delete");
    deleteBtn.appendChild(del);
    li.appendChild(deleteBtn);

    const editBtn = document.createElement('button');
    const edit = document.createTextNode("Edit");
    editBtn.appendChild(edit);
    li.appendChild(editBtn);
    
    const ul = document.querySelector('#ul');
    ul.appendChild(li);

    deleteBtn.addEventListener("click", (event)=>{
        ul.removeChild(event.target.parentElement);
        axios.delete(`https://crudcrud.com/api/be36685deadb4f8c94119e51910d2c66/busBooking/${userDetails._id}`)
    })

    editBtn.addEventListener("click", (event)=> {
        ul.removeChild(event.target.parentElement);
        axios.delete(`https://crudcrud.com/api/be36685deadb4f8c94119e51910d2c66/busBooking/${userDetails._id}`);
        document.getElementById('name').value = event.target.name.value;
        document.getElementById('email').value = event.target.email.value;
        document.getElementById('phone').value = event.target.phone.value;
        document.getElementById('bus').value = event.target.bus.value;
    })
}

