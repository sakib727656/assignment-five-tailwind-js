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
    } else {
      alert("Not enough coins");
    }
    console.log(totalCoin);
  });
}
