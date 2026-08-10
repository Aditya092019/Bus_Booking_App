let bookings = [];

function handleSubmit(event){
    event.preventDefault();

    const userDetails = {
        name : event.target.name.value,
        email : event.target.email.value,
        phone : event.target.phone.value,
        bustype : event.target.bus.value
    }
    console.log(userDetails);

    
    axios.post("https://crudcrud.com/api/cfefe2edf3f34f5ca66a1b8ae609ef06/busBooking", userDetails)
    .then(response => {
        bookings.push(response.data);
        showBusService(response.data)})
    .catch(error=> {
        console.log(error);
    })
    
    document.getElementById('name').value = "";
    document.getElementById('email').value = "";
    document.getElementById('phone').value = "";
    document.getElementById('bus').value = "";
    
    
}

window.addEventListener("DOMContentLoaded", ()=>{
    axios.get("https://crudcrud.com/api/cfefe2edf3f34f5ca66a1b8ae609ef06/busBooking")
    .then(response=>{
        bookings = response.data;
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
        axios.delete(`https://crudcrud.com/api/cfefe2edf3f34f5ca66a1b8ae609ef06/busBooking/${userDetails._id}`)
    })

    editBtn.addEventListener("click", (event)=> {
        ul.removeChild(event.target.parentElement);
        axios.delete(`https://crudcrud.com/api/cfefe2edf3f34f5ca66a1b8ae609ef06/busBooking/${userDetails._id}`);
        document.getElementById('name').value = userDetails.name;
        document.getElementById('email').value = userDetails.email;
        document.getElementById('phone').value = userDetails.phone;
        document.getElementById('bus').value = userDetails.bustype;
    })
}

