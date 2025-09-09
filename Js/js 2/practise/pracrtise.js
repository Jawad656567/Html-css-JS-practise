let button=document.querySelector("button");

button.addEventListener("click",()=>{
    alert("Button clicked!");
})


// Ensure this script is linked to your HTML file



document.addEventListener('DOMContentLoaded', () => {

    const thumbnails = document.querySelectorAll('.thumbnail');

    const displayedImage = document.getElementById('displayedImage');



    thumbnails.forEach(thumbnail => {

        thumbnail.addEventListener('click', () => {

            // Remove active class from all thumbnails

            thumbnails.forEach(t => t.classList.remove('active'));



            // Add active class to the clicked thumbnail

            thumbnail.classList.add('active');



            // Update the displayed image source

            displayedImage.src = thumbnail.src;

        });

    });

});
