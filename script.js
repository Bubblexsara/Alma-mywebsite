function openRecipe(title, description) {
    // Select the modal elements
    const modal = document.getElementById("recipeModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDescription");

    // Set the content
    modalTitle.innerText = title;
    modalDesc.innerText = description;

    // Show the modal
    modal.style.display = "block";
}

function closeModal() {
    document.getElementById("recipeModal").style.display = "none";
}

// Close the modal if the user clicks anywhere outside of the box
window.onclick = function(event) {
    const modal = document.getElementById("recipeModal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}