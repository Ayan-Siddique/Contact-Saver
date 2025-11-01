const addBtn = document.querySelector("#add-btn");
const closeBtn = document.querySelector("#btn-close");
const formContainer = document.querySelector("#form-container");
const cardContainer = document.querySelector(".card-container");
const nameInput = document.querySelector("#name");
const phoneInput = document.querySelector("#phone");
const relationInput = document.querySelector("#relation");
const imageInput = document.querySelector("#image");
const form = document.querySelector("form");
const searchBox = document.querySelector("#search")

let contacts = JSON.parse(localStorage.getItem("contact")) || [];

addBtn.addEventListener("click", () => {
  formContainer.classList.toggle("hidden");
});

closeBtn.addEventListener("click", () => {
  formContainer.classList.toggle("hidden");
});

const showContact = (arr) => {
  let newCard = "";
  if (arr.length <= 0) {
    cardContainer.innerHTML = `<h1>No Contact Found</h1>`;
  } else {
    arr.forEach(({ userName, phone, relation, pic }) => {
      newCard += `
        <div class="card" style="background-image:url(${pic});">
        <div class="card-content">
        <h3>${userName}</h3>
        <p>${relation} | <a href="tel: +91-${phone}">${phone}</a></p>
        </div>
      </div>
        `;
    });

    cardContainer.innerHTML = newCard;
  }
};

const addContact = () => {
  let newContact = {
    userName: nameInput.value,
    phone: phoneInput.value,
    relation: relationInput.value,
    pic: imageInput.value,
  };

  contacts = [...contacts, newContact];
  localStorage.setItem("contact", JSON.stringify(contacts));
  nameInput.value = "";
  phoneInput.value = "";
  relationInput.value = "";
  imageInput.value = "";
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addContact();
  showContact(contacts);
  formContainer.classList.toggle("hidden");
});

const searchContact = (seacrchQuerry)=>{
  return contacts.filter(({userName, phone})=>
    userName.toLowerCase().includes(seacrchQuerry.toLowerCase()) || phone.includes(seacrchQuerry)
  )
}

searchBox.addEventListener("input", (e)=>{
  let query = e.target.value
  let searchResult = searchContact(query)
  if(searchResult.length != 0){
    showContact(searchResult)
  }else{
   cardContainer.innerHTML = `<h1>No Contact Found</h1>` 
  }
})

showContact(contacts);

