// fetching add form so we can show it and hide it
var addForm = document.getElementById("addForm");
// fetching form body to be able to reset it later
var formBody = document.getElementById("formBody");
// fetching add form elements
var formImage = document.getElementById("formImage");
var formName = document.getElementById("formName");
var formPhone = document.getElementById("formPhone");
var formEmail = document.getElementById("formEmail");
var formAddress = document.getElementById("formAddress");
var formGroup = document.getElementById("formGroup");
var formText = document.getElementById("formText");
var isFav = document.getElementById("isFav");
var isEm = document.getElementById("isEm");
// declearing lists to populate later
var allContacts = JSON.parse(localStorage.getItem("contacts")) || [];
var favContacts = JSON.parse(localStorage.getItem("favContacts")) || [];
var emContacts = JSON.parse(localStorage.getItem("emContacts")) || [];
// declearing counts so we can fill
var allCount = document.getElementById("allCount");
var favCount = document.getElementById("favCount");
var emCount = document.getElementById("emCount");
// show count on all contacts on the top of contact layout
var allConcNum = document.getElementById("allConcNum");
allConcNum.innerHTML = allContacts.length;
// fetching dashboards
var userLayout = document.getElementById("userLayout");
// creating empty contact variable so we can access it anywhere
var contactToBeUpdated;
// getting add and update button
var addAndUpdateButton = document.getElementById("addAndUpdateButton");
// regex
var nameRegex = /^[a-zA-Z ]{2,50}$/;
var phoneRegex = /^(\+2|2)?01[0125][0-9]{8}$/;
var mailRegex = /^[\w\-]*@[a-zA-Z0-9\-]*\.[a-zA-Z]{2,}$/;
// fetch image div so we can make it change it real time when adding photo
var liveImageDiv = document.getElementById("live-image");
// bg array so it can be picked randmoally
var bgArray = [
    "line-linear",
    "line-linear-warn",
    "line-linear-prime",
    "line-linear-impo",
    "line-linear-green",
];

function updateCounts() {
    allCount.innerHTML = allContacts.length;
    favCount.innerHTML = favContacts.length;
    emCount.innerHTML = emContacts.length;
}

formImage.onchange = function () {
    var reader = new FileReader();
    reader.readAsDataURL(formImage.files[0]);
    reader.onload = function () {
        liveImageDiv.innerHTML = `
        <div class="rem-6-rec flex-center rounded-circle overflow-hidden">
            <img class="handle-image-object" src="${reader.result}">
        </div>
        `;
    };
};

function liveCheckName(el) {
    if (nameRegex.test(formName.value)) {
        el.classList.remove("name-is-wrong");
    } else {
        el.classList.add("name-is-wrong");
    }
}

function liveCheckPhone(el) {
    if (phoneRegex.test(formPhone.value)) {
        el.classList.remove("phone-is-wrong");
    } else {
        el.classList.add("phone-is-wrong");
    }
}

function liveCheckEmail(el) {
    if (mailRegex.test(formEmail.value)) {
        el.classList.remove("email-is-wrong");
    } else {
        el.classList.add("email-is-wrong");
    }
}

function toggleAddForm() {
    addForm.classList.toggle("d-none");
    document.body.classList.toggle("overflow-hidden");
}

function handleAddContact() {
    toggleAddForm();
    liveImageDiv.innerHTML = `<i
                            class="fa-solid fa-user text-white rem-6-rec flex-center rounded-circle line-linear-prime fs-1"></i>`;
    addAndUpdateButton.setAttribute("onclick", `addContact()`);
    addAndUpdateButton.innerHTML = `<i class="fa-solid fa-check"></i> Save Contact`;
    formBody.reset();
}

function confirmDeletingContact(id) {
    swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
    }).then((result) => {
        if (result.isConfirmed) {
            deleteContact(id);
            Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success",
            });
        }
    });
}

function deleteContact(id) {
    // console.log(id);
    allContacts = allContacts.filter(function (contact) {
        return contact.id !== id;
    });
    localStorage.setItem("contacts", JSON.stringify(allContacts));
    populateMain();
    populateFav();
    populateEm();
    // reomve the delelted contact from the count
    allConcNum.innerHTML = allContacts.length;
}

function prepUpdate(id) {
    // console.log("prepupdate fire");
    contactToBeUpdated = allContacts.find(function (contact) {
        return contact.id === id;
    });
    formName.value = contactToBeUpdated.name;
    formPhone.value = contactToBeUpdated.phone;
    formEmail.value = contactToBeUpdated.email;
    formAddress.value = contactToBeUpdated.address;
    formGroup.value = contactToBeUpdated.group;
    formText.value = contactToBeUpdated.text;
    isFav.checked = contactToBeUpdated.isFav;
    isEm.checked = contactToBeUpdated.isEm;
    toggleAddForm();
    addAndUpdateButton.setAttribute("onclick", `updateContact()`);
    addAndUpdateButton.innerHTML = `<i class="fa-solid fa-pen"></i> Update Contact`;
}

function updateContact() {
    if (validateForm()) {
        return;
    }
    if (formImage.files[0]) {
        var reader = new FileReader();
        reader.readAsDataURL(formImage.files[0]);
        reader.onload = function () {
            contactToBeUpdated.image = reader.result;
            handleUpdateContact();
        };
    } else {
        handleUpdateContact();
    }
    Swal.fire({
        title: "Updated!",
        text: "Contact was updated successfully",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
    });
}

function handleUpdateContact() {
    contactToBeUpdated.name = formName.value;
    contactToBeUpdated.phone = formPhone.value;
    contactToBeUpdated.email = formEmail.value;
    contactToBeUpdated.address = formAddress.value;
    contactToBeUpdated.group = formGroup.value;
    contactToBeUpdated.text = formText.value;
    contactToBeUpdated.isFav = isFav.checked;
    contactToBeUpdated.isEm = isEm.checked;
    formBody.reset();
    toggleAddForm();
    localStorage.setItem("contacts", JSON.stringify(allContacts));
    populateMain();
    addAndUpdateButton.setAttribute("onclick", `addContact()`);
    addAndUpdateButton.innerHTML = `<i class="fa-solid fa-check"></i> Save Contact`;
    populateFav();
    populateEm();
    updateCounts();
}

function toggleFav(el, id) {
    el.classList.toggle("text-warn");
    el.classList.toggle("is-fav");
    if (el.classList.contains("fa-solid")) {
        el.classList.replace("fa-solid", "fa-regular");
    } else {
        el.classList.replace("fa-regular", "fa-solid");
    }
    var contact = allContacts.find(function (contact) {
        return contact.id === id;
    });
    contact.isFav = !contact.isFav;
    localStorage.setItem("contacts", JSON.stringify(allContacts));
    populateFav();
    updateCounts();
}

function toggleEm(el, id) {
    el.classList.toggle("text-impo");
    el.classList.toggle("is-em");
    document.getElementById("em" + id).classList.toggle("d-none");
    if (el.classList.contains("fa-solid")) {
        el.classList.replace("fa-solid", "fa-regular");
        el.classList.replace("fa-heart-pulse", "fa-heart");
    } else {
        el.classList.replace("fa-regular", "fa-solid");
        el.classList.replace("fa-heart", "fa-heart-pulse");
    }
    var contact = allContacts.find(function (contact) {
        return contact.id === id;
    });
    contact.isEm = !contact.isEm;
    localStorage.setItem("contacts", JSON.stringify(allContacts));
    populateEm();
    updateCounts();
}

function populateMain(concArr = allContacts) {
    if (concArr.length) {
        var htmlMarkup = "";
        for (var i = 0; i < concArr.length; i++) {
            var image;
            if (concArr[i].image) {
                image = `<img src="${concArr[i].image}" alt="${concArr[i].name}" class="handle-image-object rounded-4">`;
            } else {
                var nameArray = concArr[i].name.split(" ");
                var initials = [];
                for (var j = 0; j < nameArray.length; j++) {
                    initials.push(nameArray[j][0]);
                }
                image = `${initials[0]}${initials[2] || initials[1] || ""}`;
            }
            htmlMarkup += `
                <div class="col-sm-6 d-flex">
                                <div class="inner flex-fill">
                                    <div class="contact-card h-100 rounded-4 border overflow-hidden d-flex flex-column justify-content-between">
                                        <!-- info side in card -->
                                        <div class="card-info p-3 pb-2 bg-white border-bottom h-100">
                                            <!-- the photo with name and number -->
                                            <div class="contact-card_top flex-start mb-2">
                                                <div
                                                    class="rem-4-rec position-relative me-2">
                                                    <div class="rounded-4 flex-center text-white ${
                                                        concArr[i].bg
                                                    } overflow-hidden text-uppercase contact-image w-100 h-100">
                                                        ${image}
                                                    </div>
                                                </div>
                                                <div>
                                                    <h2 class="text-soft-black mb-1 fs-6 fw-bold">${
                                                        concArr[i].name
                                                    }</h2>
                                                    <span class="d-flex align-items-center small">
                                                        <i
                                                            class="fa-solid fa-phone text-accent flex-center rem-1-rec bg-body-dark smaller-text rounded-1 me-2"></i>
                                                        ${concArr[i].phone}
                                                    </span>
                                                </div>
                                            </div>
                                            <!-- contact mail, location and group -->
                                            ${
                                                concArr[i].email &&
                                                `<span class="d-flex align-items-center small mb-2" >
                                                <i
                                                    class="fa-solid fa-envelope text-accent flex-center rem-a2-rec bg-body-dark small-text rounded-2 me-2"></i>
                                                ${concArr[i].email}
                                            </span>`
                                            }
                                            ${
                                                concArr[i].address &&
                                                `
                                                    <span class="d-flex align-items-center small mb-2">
                                                <i
                                                    class="fa-solid fa-location-pin text-success flex-center rem-a2-rec bg-body-dark small-text rounded-2 me-2"></i>
                                                ${concArr[i].address}
                                            </span>
                                                `
                                            }
                                            <div class="flex-start">
                                                ${
                                                    concArr[i].group &&
                                                    `
                                                <p
                                                class="text-success flex-center py-1 px-2 bg-body-dark smaller-text rounded-2 w-fit fw-bold mb-0">
                                                ${concArr[i].group}</p>
                                                `
                                                }
                                                <p
                                                class="text-impo flex-center py-1 px-2 bg-body-dark smaller-text rounded-2 w-fit fw-bold ms-1 mb-0 ${
                                                    !concArr[i].isEm
                                                        ? "d-none"
                                                        : ""
                                                }" id="${"em" + concArr[i].id}">
                                                <i class="fa-solid fa-heart-pulse me-2"></i> Emergency</p>
                                            </div>
                                            
                                        </div>
                                        <!-- action side in card -->
                                        <div class="card-actions flex-between p-3 bg-body-light">
                                            <div class="actions_start d-flex">
                                                <a href="tel:${
                                                    concArr[i].phone
                                                }">
                                                    <i
                                                        class="fa-solid fa-phone text-success flex-center rem-2-rec small rounded-2 me-2 hover-darken" aria-label="call" title="call"></i>
                                                </a>
                                                
                                                ${
                                                    concArr[i].email &&
                                                    `
                                                    <a href="mailto:${concArr[i].email}">
                                                    <i
                                                    class="fa-solid fa-envelope text-accent flex-center rem-2-rec small rounded-2 me-2 hover-warn hover-darken" aria-label="mail" title="mail"></i>
                                                    </a>
                                                    `
                                                }
                                            </div>
                                            <div class="actions_end d-flex text-muted">
                                                <i
                                                    class="${
                                                        (concArr[i].isFav &&
                                                            "fa-solid text-warn is-fav") ||
                                                        "fa-regular"
                                                    } fa-star flex-center rem-2-rec small rounded-2 me-2 hover-darken hover-warn" aria-label="faviorates" title="faviorates" onclick="toggleFav(this,${
                concArr[i].id
            })">
                                                </i>
                                                <i
                                                    class="${
                                                        (concArr[i].isEm &&
                                                            "fa-solid fa-heart-pulse text-impo is-em") ||
                                                        "fa-regular fa-heart"
                                                    } flex-center rem-2-rec small rounded-2 me-2 hover-darken hover-impo" aria-label="emergancy" title="emergancy" onclick="toggleEm(this,${
                concArr[i].id
            })"></i>
                                                <i
                                                    class="fa-solid fa-pen flex-center rem-2-rec small rounded-2 me-2 hover-darken hover-accent" aria-label="update" title="update" onclick="prepUpdate(${
                                                        concArr[i].id
                                                    })"></i>
                                                <i
                                                    class="fa-solid fa-trash flex-center rem-2-rec small rounded-2 me-2 hover-darken hover-impo" aria-label="delete" title="delete" onclick="confirmDeletingContact(${
                                                        concArr[i].id
                                                    })"></i>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
            `;
        }
        userLayout.innerHTML = htmlMarkup;
        updateCounts();
        populateFav();
        populateEm();
    } else {
        userLayout.innerHTML = `
            <div class="p-5 flex-center flex-column mt-3">
                <i
                    class="fa-solid fa-address-book rem-5-rec rounded-4 fs-3 bg-body-light flex-center text-lighted mb-3"></i>
                <p class="mb-0">No contacts found</p>
                <p class="text-lighted">Click "Add Contact" to get started</p>
            </div>
        `;
        updateCounts();
        populateFav();
        populateEm();
    }
}

function searchForConc(elValue) {
    var searchedList = allContacts.filter(function (contact) {
        return (
            contact.name.toLowerCase().includes(elValue.toLowerCase()) ||
            contact.phone.toLowerCase().includes(elValue.toLowerCase()) ||
            contact.email.toLowerCase().includes(elValue.toLowerCase())
        );
    });
    console.log(searchedList);
    populateMain(searchedList);
}

function addContact() {
    if (validateForm()) {
        return;
    }
    if (checkPhoneDuble()) {
        return;
    }
    if (formImage.files[0]) {
        var reader = new FileReader();
        reader.readAsDataURL(formImage.files[0]);
        reader.onload = function () {
            var contact = {
                image: reader.result,
            };
            handleContact(contact);
        };
    } else {
        var contact = {
            image: null,
        };
        handleContact(contact);
    }
    Swal.fire({
        title: "Added!",
        text: "Contact was added successfully",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
    });
    // add the added contact to count
    allConcNum.innerHTML = allContacts.length;
}

function validateForm() {
    if (!formName.value) {
        Swal.fire({
            icon: "error",
            title: "Missing Name",
            text: "Please enter a name for the contact!",
        });
        return true;
    } else if (!nameRegex.test(formName.value)) {
        Swal.fire({
            icon: "error",
            title: "Invalid Name",
            text: "Name should contain only letters and spaces (2-50 characters)",
        });
        return true;
    }
    if (!formPhone.value) {
        Swal.fire({
            icon: "error",
            title: "Missing Name",
            text: "Please enter a name for the contact!",
        });
        return true;
    } else if (!phoneRegex.test(formPhone.value)) {
        Swal.fire({
            icon: "error",
            title: "Invalid Phone",
            text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
        });
        return true;
    }
    if (formEmail.value && !mailRegex.test(formEmail.value)) {
        Swal.fire({
            icon: "error",
            title: "Invalid Email",
            text: "Please enter a valid email address",
        });
        return true;
    }
}

function checkPhoneDuble() {
    var isAlreadyThere = allContacts.find(function (contact) {
        return contact.phone === formPhone.value;
    });
    if (isAlreadyThere) {
        Swal.fire({
            icon: "error",
            title: "Duplicate Phone Number",
            text: `A contact with this phone number already exists: ${isAlreadyThere.name}`,
        });
        return true;
    }
}

function handleContact(contact) {
    contact.id = Date.now();
    contact.name = formName.value;
    contact.phone = formPhone.value;
    contact.email = formEmail.value;
    contact.address = formAddress.value;
    contact.group = formGroup.value;
    contact.text = formText.value;
    contact.bg = bgArray[Math.floor(Math.random() * bgArray.length)];
    contact.isFav = isFav.checked;
    contact.isEm = isEm.checked;
    allContacts.push(contact);
    formBody.reset();
    toggleAddForm();
    localStorage.setItem("contacts", JSON.stringify(allContacts));
    populateMain();
    populateFav();
    populateEm();
    updateCounts();
}

function populateFav() {
    favContacts = allContacts.filter(function (contact) {
        return contact.isFav;
    });
    if (favContacts.length !== 0) {
        console.log("fire fav", favContacts);
        var htmlFav = favContacts.map(function (contact) {
            var image;
            if (contact.image) {
                image = `<img src="${contact.image}" alt="${contact.name}" class="handle-image-object">`;
            } else {
                var nameArray = contact.name.split(" ");
                var initials = [];
                for (var j = 0; j < nameArray.length; j++) {
                    initials.push(nameArray[j][0]);
                }
                image = `${initials[0]}${initials[2] || initials[1] || ""}`;
            }
            return `
            <div class="p-2 bg-muted flex-between mb-2 rounded-3">
                <div class="flex-start">
                    <div
                        class="rem-a3-rec rounded-3 flex-center text-white ${contact.bg} me-2 overflow-hidden text-uppercase">
                        ${image}
                    </div>
                    <div>
                        <h2 class="text-soft-black mb-1 fs-6 fw-bold">${contact.name}</h2>
                        <span class="d-flex align-items-center small">
                            ${contact.phone}
                        </span>
                    </div>
                </div>
                <i
                class="fa-solid fa-phone text-accent flex-center rem-a2-rec bg-body-dark rounded-2 hover-green-bg"></i>
            </div>
        `;
        });
        document.getElementById("favDash").innerHTML = htmlFav.join("");
    } else {
        document.getElementById("favDash").innerHTML = `
            <div class="py-5 text-center ">
                <p>No favorites yet</p>
            </div>
        `;
    }
}

function populateEm() {
    emContacts = allContacts.filter(function (contact) {
        return contact.isEm;
    });
    if (emContacts.length !== 0) {
        var htmlEm = emContacts.map(function (contact) {
            var image;
            if (contact.image) {
                image = `<img src="${contact.image}" alt="${contact.name}" class="handle-image-object">`;
            } else {
                var nameArray = contact.name.split(" ");
                var initials = [];
                for (var j = 0; j < nameArray.length; j++) {
                    initials.push(nameArray[j][0]);
                }
                image = `${initials[0]}${initials[2] || initials[1] || ""}`;
            }
            return `
            <div class="p-2 bg-muted flex-between mb-2 rounded-3">
                <div class="flex-start">
                    <div
                        class="rem-a3-rec rounded-3 flex-center text-white ${contact.bg} me-2 overflow-hidden text-uppercase">
                        ${image}
                    </div>
                    <div>
                        <h2 class="text-soft-black mb-1 fs-6 fw-bold">${contact.name}</h2>
                        <span class="d-flex align-items-center small">
                            ${contact.phone}
                        </span>
                    </div>
                </div>
                <i
                class="fa-solid fa-phone text-accent flex-center rem-a2-rec bg-body-dark rounded-2 hover-impo-bg"></i>
            </div>
        `;
        });
        document.getElementById("emDash").innerHTML = htmlEm.join("");
    } else {
        document.getElementById("emDash").innerHTML = `
            <div class="py-5 text-center ">
                <p>No emergency contacts</p>
            </div>
        `;
    }
}

populateMain();
populateFav();
populateEm();
updateCounts();
