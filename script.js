const messages = [
    "No 😭",
    "Are you sure? 🥺",
    "Please 💔",
    "Think again 😢",
    "LAST CHANCE 😳"
  ];
  
  let messageIndex = 0;
  
  function handleNoClick() {
    const noButton = document.querySelector(".no-button");
    const yesButton = document.querySelector(".yes-button");
    const character = document.getElementById("character");
    const mouth = document.getElementById("mouth");
  
    // change no text
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
  
    // grow yes button
    const size = parseFloat(getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${size * 1.4}px`;
  
    // move no button
    noButton.style.transform =
      `translate(${Math.random()*200-100}px, ${Math.random()*100-50}px)`;
  
    // sad mouth
    mouth.setAttribute("d", "M80 130 Q100 115 120 130");
  
    // shake head
    character.classList.add("shake");
    setTimeout(() => character.classList.remove("shake"), 600);
  }
  
  function handleYesClick() {
    const character = document.getElementById("character");
    const mouth = document.getElementById("mouth");
  
    // kiss mouth
    mouth.setAttribute("d", "M95 120 Q100 125 105 120");
  
    // kiss animation
    character.classList.add("kiss");
  
    // floating heart
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "💖";
    heart.style.left = "50%";
    heart.style.top = "45%";
    document.body.appendChild(heart);
  
    setTimeout(() => {
      heart.remove();
      window.location.href = "yes_page.html";
    }, 1200);
  }
  