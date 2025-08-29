// function make for click count;

function countMachine(clickerPoint, countPoint) {
  const clickPoints = document.getElementsByClassName(clickerPoint);
  const clickReceivedPoint = document.getElementsByClassName(countPoint);
  let count = 0;
  for (let clickPoint of clickPoints) {
    clickPoint.addEventListener("click", function () {
      count++;
      clickReceivedPoint[0].innerText = count;
    });
  }
}

const heartClickCount = countMachine("life-clickers", "life");
const copyClickCount = countMachine("card-copy-btn", "copy-btn");

// call btn area
const cardCallBtns = document.getElementsByClassName("card-call-btn");

for (let cardCallBtn of cardCallBtns) {
  cardCallBtn.addEventListener("click", function () {
    const title1 = cardCallBtn.parentNode.parentNode.childNodes[5].innerText;
    const title2 = cardCallBtn.parentNode.parentNode.childNodes[7].innerText;

    const coinBox = document.querySelector(".coin");
    let totalCoin = parseInt(coinBox.innerText);
    if (totalCoin >= 20) {
      alert("📞" + title1 + " " + title2);
      totalCoin = totalCoin - 20;
      coinBox.innerText = totalCoin;

      const now = new Date();
      const timeString = now.toLocaleTimeString();

      const cardContainer = document.getElementById("card-container-l");
      const newCard = document.createElement("div");
      newCard.classList.add("clear-card");
      newCard.innerHTML = `
      <div class="flex justify-between items-center bg-gray-100 mt-2 p-3 rounded-lg ">
          <div>
            <h2 class="text-gray-500">${title1}</h2>
            <h2 class="text-gray-500">${title2}</h2>
          </div>
          <div class="text-gray-500">${timeString}</div>
        </div>
      `;
      cardContainer.append(newCard);
    } else {
      alert("Not enough coins");
    }
    const cardContainer = document.getElementById("card-container-l");
    document
      .getElementById("card-clear-btn")
      .addEventListener("click", function () {
        const clearCard = cardContainer.querySelectorAll(".clear-card");
        for (const card of clearCard) {
          card.remove();
        }
      });
    console.log(totalCoin);
  });
}

// copy alart section
const hotlinesCops = document.getElementsByClassName("card-copy-btn");
for (const hotlinesCop of hotlinesCops) {
  hotlinesCop.addEventListener("click", function () {
    const copytitle1 =
      hotlinesCop.parentNode.parentNode.childNodes[7].innerText;
    alert("নাম্বার কপি করা হয়েছে :" + copytitle1);
    navigator.clipboard.writeText(copytitle1);
  });
}
