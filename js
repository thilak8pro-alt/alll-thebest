const items = [
  "🩷 &nbsp; &nbsp; All The Best",
  "Roshni💕",
  "🩷 &nbsp; &nbsp; All The Best",
  "Roshni💕",
];

const GIF_URL = "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExdnBxNHVuN3hmNXQ4YnN0OHBsZTV6aDBsamUybjVjeXhma3ptZHh5MiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/G9DBNAwQlgYeogsyJD/giphy.gif";

const horizontalTextScroll = document.querySelectorAll(".text-scroll");
const verticalTextScroll = document.querySelectorAll(".vertical-text-scroll");

function initializeItems() {
  horizontalTextScroll.forEach((scrollItem) => {
    scrollItem.innerHTML = "";
  });

  verticalTextScroll.forEach((scrollItem) => {
    scrollItem.innerHTML = "";
  });
}

function addItemToScrolls(text) {
  // Populate Horizontal Tracks
  horizontalTextScroll.forEach((scrollItem) => {
    const textItem = document.createElement("span");
    textItem.classList.add("text-item");
    textItem.innerHTML = text;
    scrollItem.appendChild(textItem);

    const gif = createGif(false);
    scrollItem.appendChild(gif);
  });

  // Populate Vertical Tracks
  verticalTextScroll.forEach((scrollItem) => {
    const textItem = document.createElement("span");
    textItem.classList.add("vertical-text-item");
    const firstWord = text.split(" ")[0];
    textItem.textContent = firstWord;
    scrollItem.appendChild(textItem);

    const gif = createGif(true);
    scrollItem.appendChild(gif);
  });
}

function createGif(isVertical = false) {
  const img = document.createElement("img");
  img.src = GIF_URL;
  img.alt = "Animated GIF";
  img.classList.add(isVertical ? "vertical-gif-item" : "gif-item");
  return img;
}

// Initialize and populate items on page load
initializeItems();
items.forEach((item) => {
  addItemToScrolls(item);
});
