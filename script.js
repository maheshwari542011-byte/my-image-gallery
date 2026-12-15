// Step 1: Store all images

const images = [

    {
        src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000",
        caption: "Beautiful Landscape"
    },

    {
        src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000",
        caption: "Peaceful Lake"
    },

    {
        src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1000",
        caption: "Mountain View"
    },

    {
        src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000",
        caption: "Beautiful Sunrise"
    }

];


// Step 2: Get HTML elements

const galleryImage = document.getElementById("galleryImage");

const imageNumber = document.getElementById("imageNumber");

const caption = document.getElementById("caption");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");

const playBtn = document.getElementById("playBtn");

const dotsContainer = document.getElementById("dotsContainer");


// Step 3: Create current image variable

let currentIndex = 0;

let slideshow = null;


// Step 4: Display image function

function displayImage() {

    galleryImage.src = images[currentIndex].src;

    caption.textContent = images[currentIndex].caption;

    imageNumber.textContent =
        `Image ${currentIndex + 1} of ${images.length}`;

    // Update active navigation dot

    const dots = document.querySelectorAll(".dot");

    dots.forEach((dot, index) => {

        dot.classList.toggle(
            "active",
            index === currentIndex
        );

    });

}


// Step 5: Next image function

function nextImage() {

    currentIndex++;

    if (currentIndex >= images.length) {

        currentIndex = 0;

    }

    displayImage();

}


// Step 6: Previous image function

function previousImage() {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = images.length - 1;

    }

    displayImage();

}


// Step 7: Add button click events

nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", previousImage);


// Step 8: Create navigation dots

images.forEach((image, index) => {

    const dot = document.createElement("button");

    dot.classList.add("dot");

    dot.setAttribute("aria-label", `Show image ${index + 1}`);

    dot.addEventListener("click", () => {

        currentIndex = index;

        displayImage();

    });

    dotsContainer.appendChild(dot);

});


// Step 9: Play and Pause slideshow

playBtn.addEventListener("click", function() {

    if (slideshow === null) {

        slideshow = setInterval(nextImage, 3000);

        playBtn.textContent = "⏸ Pause Slideshow";

    }

    else {

        clearInterval(slideshow);

        slideshow = null;

        playBtn.textContent = "▶ Play Slideshow";

    }

});


// Step 10: Display first image when page loads

displayImage();