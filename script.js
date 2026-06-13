const API_URL = "https://6a2d42572edd4cb330d0f127.mockapi.io/api/pb/contacts";

// Load Contacts
async function loadContacts() {
    try {
        const response = await fetch(API_URL);
        const contacts = await response.json();

        displayContacts(contacts);

    } catch (error) {
        alert(error.message);
    }
}

// Display Contacts
function displayContacts(contacts) {
    const contactList = document.getElementById("contactList");
    contactList.innerHTML = "";

    contacts.forEach(contact => {


        contactList.innerHTML += `

            <div class="contact-card">

                <img src="./images/profilePic.webp" alt="Profile">

                    <div class="details">
                        <h4>${contact.name}</h4>
                        <p>${contact.phone}</p>

                    </div>

                    <button class="edit"
                        onclick="editContact('${contact.id}', '${contact.name}', '${contact.phone}')">

                    </button>

                    <button class="delete"
                        onclick="deleteContact('${contact.id}')">

                    </button>

                </div>

        `;
    });
}

// Add or Update Contact
async function saveContact() {
    const id = document.getElementById("contactId").value;
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!name || !phone) {
        alert("Please enter all fields");
        return;
    }
    if (phone.length != 10) {
        alert("Please enter a valid 10-digit phone number");
        return;
    }

    const contact = {
        id,
        name,
        phone
    };

    try {
        let response;

        if (id) {
            response = await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(contact)
            });
        } else {
            response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(contact)
            });
        }

        if (!response.ok) {
            throw new Error("Failed to save contact");
        }
        else {
            alert("Contact Saved");
        }

        clearForm();
        loadContacts();

    } catch (error) {
        alert(error.message);
    }
}



// Edit Contact
function editContact(id, name, phone) {
    showSection('add')

    document.getElementById("contactId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("phone").value = phone;
}

// Delete Contact
async function deleteContact(id) {
    if (!confirm("Delete this contact?")) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete contact");
        }

        loadContacts();

    } catch (error) {
        alert(error.message);
    }
}

// Search Contact
async function searchContact() {
    const keyword = document.getElementById("search").value.toLowerCase();

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to search contacts");
        }

        const contacts = await response.json();

        const filtered = contacts.filter(contact =>
            contact.name.toLowerCase().includes(keyword) ||
            contact.phone.includes(keyword)
        );
        if (filtered == "") {
            alert("No contacts found.")
            return
        }

        displayContacts(filtered);

    } catch (error) {
        alert(error.message);
    }
}

// Clear Form
function clearForm() {
    document.getElementById("contactId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
}
//Show Sections
function showSection(id) {
    document.querySelectorAll("main section").forEach(section => {
        section.style.display = "none";
    });

    document.getElementById(id).style.display = "block";
}

loadContacts();