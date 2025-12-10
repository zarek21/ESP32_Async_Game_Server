var character = document.getElementById("character");
var block = document.getElementById("block");
var counter = 0;

function jump() {
  if (character.classList == "animate") {
    return;
  }
  character.classList.add("animate");
  setTimeout(function () {
    character.classList.remove("animate");
  }, 300);
}

var checkDead = setInterval(function () {
  let characterTop = parseInt(
    window.getComputedStyle(character).getPropertyValue("top")
  );
  let blockLeft = parseInt(
    window.getComputedStyle(block).getPropertyValue("left")
  );
  if (blockLeft < 20 && blockLeft > -20 && characterTop >= 130) {
    block.style.animation = "none";
    alert("Game Over. score: " + Math.floor(counter / 100));
    counter = 0;
    block.style.animation = "block 1s infinite linear";
  } else {
    counter++;
    document.getElementById("scoreSpan").innerHTML = Math.floor(counter / 100);
  }
}, 10);

var lastButtonState = "1";
var isRequesting = false;

async function checkHardwareButton() {
  if (isRequesting) return;

  isRequesting = true;

  try {
    const response = await fetch("/salto", {
      cache: "no-cache",
      headers: { Connection: "keep-alive" },
    });

    const text = await response.text();
    const currentButtonState = text.trim();

    if (currentButtonState === "0" && lastButtonState === "1") {
      jump();
    }
    lastButtonState = currentButtonState;
  } catch (e) {
  } finally {
    isRequesting = false;
    setTimeout(checkHardwareButton, 5);
  }
}
checkHardwareButton();
