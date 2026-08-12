let fullName = document.getElementById("fullName");
let phoneNumber = document.getElementById("phoneNumber");
let emailAddress = document.getElementById("emailAddress");
let address = document.getElementById("address");
let group = document.getElementById("group");
let notes = document.getElementById("notes");
let isFavorite = document.getElementById("isFavorite");
let isEmergency = document.getElementById("isEmergency");
let btnAdd = document.getElementById("btnAddContact");
let contactsList = document.getElementById("contactsList");
let contactPhoto = document.getElementById("contactPhoto");
let statTotal = document.getElementById("statTotal");
let statFavorites = document.getElementById("statFavorites");
let statEmergency = document.getElementById("statEmergency");
let emptyState = document.getElementById("emptyState");
let searchInput = document.getElementById("searchInput");
let favoritesList = document.getElementById("favoritesList");
let emergencyList = document.getElementById("emergencyList");
let mood = "create";
let menisyIndex;

let contacts = getContact();
function getContact() {
  if (localStorage.getItem("contacts")) {
    return JSON.parse(localStorage.getItem("contacts"));
  } else {
    return [];
  }
}

function addContact() {
  if (validationName() && validationNumber() && validationEmail()) {
    let contact = {
      fullName: fullName.value,
      phoneNumber: phoneNumber.value,
      emailAddress: emailAddress.value,
      address: address.value,
      group: group.value,
      notes: notes.value,
      isFavorite: isFavorite.checked,
      isEmergency: isEmergency.checked,
      contactPhoto: contactPhoto.value,
    };
    if (mood === "create") {
      contacts.push(contact);
      Swal.fire({
        title: "Adedd Successfuly",
        icon: "success",
        draggable: true,
      });
    } else {
      contacts[menisyIndex] = contact;
      mood = "create";
      btnAdd.textContent = "Add Contact";

      Swal.fire({
        title: "updated successfuly",
        icon: "success",
        draggable: true,
      });
    }
    localStorage.setItem("contacts", JSON.stringify(contacts));
    displayContact();
    clearData();
    displayCounters();
  }
}

// site heroo
displayContact();
function displayContact() {
  let cartona = "";
  for (let i = 0; i < contacts.length; i++) {
    cartona += `
    <div class="col-12 col-md-6 col-lg-4">
    <div class="contact-card">
      
      <div class="card-header-section">
        <div class="avatar-wrapper">
          <div class="avatar-icon ">${letters(contacts[i].fullName)}</div>
          
        </div>

        <div class="user-main-info">
          <h3 class="user-name">${contacts[i].fullName}</h3>
          <p class="user-phone">
            <i class="fa-solid fa-phone"></i>
            <span>${contacts[i].phoneNumber}</span>
          </p>
        </div>
      </div>

      <div class="card-body-section">
        <div class="info-item">
          <i class="fa-solid fa-envelope icon-purple"></i>
          <span>${contacts[i].emailAddress}</span>
        </div>

        <div class="info-item">
          <i class="fa-solid fa-location-dot icon-green"></i>
          <span>${contacts[i].address}</span>
        </div>
        
        <div class="tags-wrapper">
          <span class="group-tag">${contacts[i].group}</span>

         ${
           contacts[i].isFavorite
             ? `<span class="emergency-tag bg-warning-subtle text-warning">
        <i class="fa-solid fa-star"></i> 
        Favorite
      </span>`
             : ``
         }
${
  contacts[i].isEmergency
    ? `<span class="emergency-tag bg-danger-subtle text-danger">
        <i class="fa-solid fa-heart-pulse"></i> 
        Emergency
      </span>`
    : ``
}
        </div>
      </div>

      <div class="card-footer-section">
        <div class="quick-actions">
          <a href="+201096222952"title="Call Contact" class="action-btn call-btn">
            <i  class="fa-solid fa-phone"></i>
          </a>
          <a href="saifaldeinali27@gmail.com" title="Send Email" class="action-btn email-btn">
            <i  class="fa-solid fa-envelope"></i>
          </a>
        </div>

        <div class="manage-actions">
          <button title="Favorite" class="action-icon fav-btn">
            <i class="fa-regular fa-star"></i>
          </button>
          <button title="Emergency" class="action-icon emergency-btn active">
            <i class="fa-solid fa-heart-pulse"></i>
          </button>
          <button type="button" data-bs-toggle="modal"
              data-bs-target="#addContactModal"
              onclick="setUpdate(${i})" title="Edit Contact" class="action-icon edit-btn">
            <i class="fa-solid fa-pen"></i>
          </button>
          <button onclick="deleteContact(${i})" title="Delete Contact" class="action-icon delete-btn">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>

    </div>
  </div>
    `;
  }
  document.getElementById("contactsList").innerHTML = cartona;
  displayCounters();
  document.getElementById("contactsCount").textContent = contacts.length;
  if (contacts.length === 0) {
    emptyState.classList.remove("d-none");
  } else {
    emptyState.classList.add("d-none");
  }
}

function clearData() {
  fullName.value = "";
  phoneNumber.value = "";
  emailAddress.value = "";
  address.value = "";
  group.value = "";
  notes.value = "";
  isFavorite.checked = false;
  isEmergency.checked = false;
}

function letters(fullName) {
  let contactName = fullName.trim().split(" ");
  let firstLetter = contactName[0][0].toUpperCase();
  let lastLetter = "";

  lastLetter = contactName[contactName.length - 1][0].toUpperCase();
  return firstLetter + lastLetter;
}

function counters() {
  let totalCounts = contacts.length;

  let favoratCount = 0;
  let emergencyCount = 0;

  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].isFavorite) {
      favoratCount++;
    }
    if (contacts[i].isEmergency) {
      emergencyCount++;
    }
  }
  return {
    totalCounts: contacts.length,
    favoratCount: favoratCount,
    emergencyCount: emergencyCount,
  };
}

function displayCounters() {
  let stats = counters();
  statTotal.textContent = stats.totalCounts;
  statFavorites.textContent = stats.favoratCount;
  statEmergency.textContent = stats.emergencyCount;
}

function deleteContact(i) {
  const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-success",
      cancelButton: "btn btn-danger",
    },
    buttonsStyling: false,
  });
  swalWithBootstrapButtons
    .fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
      reverseButtons: true,
    })
    .then((result) => {
      if (result.isConfirmed) {
        contacts.splice(i, 1);
        localStorage.contacts = JSON.stringify(contacts);
        displayContact();
        displayCounters();

        swalWithBootstrapButtons.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
      } else if (result.dismiss === Swal.DismissReason.cancel)
        swalWithBootstrapButtons.fire({
          title: "Cancelled",
          text: "Cancelled",
          icon: "error",
        });
    });
}

function setUpdate(i) {
  fullName.value = contacts[i].fullName;
  phoneNumber.value = contacts[i].phoneNumber;
  emailAddress.value = contacts[i].emailAddress;
  address.value = contacts[i].address;
  group.value = contacts[i].group;
  notes.value = contacts[i].notes;
  isFavorite.checked = contacts[i].isFavorite;
  isEmergency.checked = contacts[i].isEmergency;
  menisyIndex = i;
  mood = "update";
  btnAdd.textContent = "Update Contact";
}
function searchData() {
  let searchBag = searchInput.value;
  let cartona = "";
  for (let i = 0; i < contacts.length; i++) {
    if (
      contacts[i].fullName.toLowerCase().includes(searchBag.toLowerCase()) ||
      contacts[i].phoneNumber.toLowerCase().includes(searchBag.toLowerCase()) ||
      contacts[i].emailAddress
        .toLowerCase()
        .includes(searchBag.toLowerCase()) ||
      contacts[i].notes.toLowerCase().includes(searchBag.toLowerCase()) ||
      contacts[i].address.toLowerCase().includes(searchBag.toLowerCase()) ||
      contacts[i].group.toLowerCase().includes(searchBag.toLowerCase())
    ) {
      cartona += `
    <div class="col-12 col-md-6 col-lg-4">
    <div class="contact-card">
      
      <div class="card-header-section">
        <div class="avatar-wrapper">
          <div class="avatar-icon ">${letters(contacts[i].fullName)}</div>
          
        </div>

        <div class="user-main-info">
          <h3 class="user-name">${contacts[i].fullName}</h3>
          <p class="user-phone">
            <i class="fa-solid fa-phone"></i>
            <span>${contacts[i].phoneNumber}</span>
          </p>
        </div>
      </div>

      <div class="card-body-section">
        <div class="info-item">
          <i class="fa-solid fa-envelope icon-purple"></i>
          <span>${contacts[i].emailAddress}</span>
        </div>

        <div class="info-item">
          <i class="fa-solid fa-location-dot icon-green"></i>
          <span>${contacts[i].address}</span>
        </div>
        
        <div class="tags-wrapper">
          <span class="group-tag">${contacts[i].group}</span>

         ${
           contacts[i].isFavorite
             ? `<span class="emergency-tag bg-warning-subtle text-warning">
        <i class="fa-solid fa-star"></i> 
        Favorite
      </span>`
             : ``
         }
${
  contacts[i].isEmergency
    ? `<span class="emergency-tag bg-danger-subtle text-danger">
        <i class="fa-solid fa-heart-pulse"></i> 
        Emergency
      </span>`
    : ``
}
        </div>
      </div>

      <div class="card-footer-section">
        <div class="quick-actions">
          <a href="+201096222952"title="Call Contact" class="action-btn call-btn">
            <i  class="fa-solid fa-phone"></i>
          </a>
          <a href="saifaldeinali27@gmail.com" title="Send Email" class="action-btn email-btn">
            <i  class="fa-solid fa-envelope"></i>
          </a>
        </div>

        <div class="manage-actions">
          <button title="Favorite" class="action-icon fav-btn">
            <i class="fa-regular fa-star"></i>
          </button>
          <button title="Emergency" class="action-icon emergency-btn active">
            <i class="fa-solid fa-heart-pulse"></i>
          </button>
          <button type="button" data-bs-toggle="modal"
              data-bs-target="#addContactModal"
              onclick="setUpdate(${i})" title="Edit Contact" class="action-icon edit-btn">
            <i class="fa-solid fa-pen"></i>
          </button>
          <button onclick="deleteContact(${i})" title="Delete Contact" class="action-icon delete-btn">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>

    </div>
  </div>
    `;
    }
  }
  document.getElementById("contactsList").innerHTML = cartona;
}
function validationName() {
  let msgName = document.getElementById("msgName");
  let regex = /^[a-zA-Z\u0600-\u06FF\s]{2,50}$/;
  let validName = fullName.value;
  if (validName === "") {
    msgName.classList.add("d-none");
    fullName.classList.remove("is-valid", "is-invalid");
    return false;
  } else if (regex.test(validName)) {
    fullName.classList.add("is-valid");
    fullName.classList.remove("is-invalid");
    msgName.classList.add("d-none");
    return true;
  } else {
    fullName.classList.add("is-invalid");
    fullName.classList.remove("is-valid");
    msgName.classList.remove("d-none");
    fullName.onblur = function () {
      msgName.classList.add("d-none");
    };
    return false;
  }
}
function validationNumber() {
  let msgNumber = document.getElementById("msgNumber");
  let regex = /^01[0125][0-9]{8}$/;
  let validNumber = phoneNumber.value;
  if (validNumber === "") {
    msgNumber.classList.add("d-none");
    phoneNumber.classList.remove("is-valid", "is-invalid");
    return false;
  } else if (regex.test(validNumber)) {
    phoneNumber.classList.add("is-valid");
    phoneNumber.classList.remove("is-invalid");
    msgNumber.classList.add("d-none");
    return true;
  } else {
    phoneNumber.classList.add("is-invalid");
    phoneNumber.classList.remove("is-valid");
    msgNumber.classList.remove("d-none");
    phoneNumber.onblur = function () {
      msgNumber.classList.add("d-none");
    };
    return false;
  }
}
function validationEmail() {
  let msgEmail = document.getElementById("msgEmail");
  let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  let validEmail = emailAddress.value;
  if (validEmail === "") {
    msgEmail.classList.add("d-none");
    emailAddress.classList.remove("is-valid", "is-invalid");
    return false;
  } else if (regex.test(validEmail)) {
    emailAddress.classList.add("is-valid");
    emailAddress.classList.remove("is-invalid");
    msgEmail.classList.add("d-none");
    return true;
  } else {
    emailAddress.classList.add("is-invalid");
    emailAddress.classList.remove("is-valid");
    msgEmail.classList.remove("d-none");
    emailAddress.onblur = function () {
      msgEmail.classList.add("d-none");
    };
    return false;
  }
}
