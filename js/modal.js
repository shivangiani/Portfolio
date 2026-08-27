
// Get the modal container, modal body, and close button
const modalContainer = document.getElementById("project-modal");
const modalBody = document.querySelector(".modal-body");
const closeButton = document.querySelector(".close-modal");

// Add event listener to the close button
closeButton.addEventListener("click", () => {
  modalContainer.style.display = "none";
});

// Function to open modal with image
function modal(card_id) {
  // Get the card with the matching id
  const card = ux_object.find(item => item.id === card_id);
  
  // Check if the card exists
  if (card) {
    // Set the modal body's src attribute to the card's image URL
    console.log('yes');
    modalContainer.style.display = "flex";
    modalBody.style.display = "flex";
    modalBody.style.justifyContent = "center";
    modalBody.style.alignItems = "center";
    modalBody.innerHTML = `<img src="${card.url}" style="max-width: 100%; height: auto;">`;
  }
}

const ux_object = [
    { code: "01", id: "fitness_app", url: '/img/wrk_img/uximg/fitness_case_study.png' },
    { code: "02", id: "smart_factory", url: "url2" },
    { code: "03", id: "EMS", url: "url3" },
    { code: "04", id: "Uno_minda_app", url: "url4" },
    { code: "05", id: "KYD_form", url: "url5" },
    { code: "06", id: "", url: "url6" },
    { code: "07", id: "fsdc", url: "/img/wrk_img/uximg/FSDCTemplate.png" }
];
