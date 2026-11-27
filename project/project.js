let clicks = 0;
const cookie = document.getElementById("cookie");
const clicksDisplay = document.getElementById("clicks");
const clickButton = document.getElementById("click-button");
const upgradeList = document.getElementById("upgrade-list");

let upgrades = [
  { name: "Upgrade 1", cost: 10, multiplier: 2, bought: false, button: document.getElementById("upgrade-1-button") },
  { name: "Upgrade 2", cost: 20, multiplier: 3, bought: false, button: document.getElementById("upgrade-2-button") }
];

function updateClicksDisplay() {
  clicksDisplay.textContent = `${clicks} clicks`;
}

function updateUpgradeMenu() {
  upgrades.forEach((upgrade) => {
    if (!upgrade.bought && clicks >= upgrade.cost) {
      upgrade.button.removeAttribute("disabled");
    } else {
      upgrade.button.setAttribute("disabled", "disabled");
    }
  });
}

function buyUpgrade(upgrade) {
  if (!upgrade.bought && clicks >= upgrade.cost) {
    clicks -= upgrade.cost;
    upgrade.bought = true;
    upgrade.cost *= 2;
    updateClicksDisplay();
    updateUpgradeMenu();
  }
}

function handleClick() {
  clicks++;
  upgrades.forEach((upgrade) => {
    if (upgrade.bought) {
      clicks += upgrade.multiplier;
    }
  });
  updateClicksDisplay();
  updateUpgradeMenu();
}

clickButton.addEventListener("click", handleClick);

upgrades.forEach((upgrade) => {
  upgrade.button.addEventListener("click", () => buyUpgrade(upgrade));
});

updateClicksDisplay();
updateUpgradeMenu();