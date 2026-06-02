function showQuestion() {

document.getElementById("welcome-page").style.display = "none";
document.getElementById("question-page").style.display = "flex";

}

function openGift() {

document.getElementById("question-page").style.display = "none";
document.getElementById("main-content").style.display = "block";

// Auto Play Song
const audio = document.getElementById("birthdaySong");

if(audio){
audio.play().catch(error => {
console.log("Autoplay blocked:", error);
});
}

}

const startDate = new Date("2024-04-09");
const today = new Date();

const diffTime = today - startDate;

const days = Math.floor(
diffTime / (1000 * 60 * 60 * 24)
);

window.onload = () => {

const counter = document.getElementById("counter");

if(counter){
counter.innerHTML = `❤️ Together for ${days} days ❤️`;
}

};