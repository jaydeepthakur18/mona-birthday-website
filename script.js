
// Background Music
const music = document.getElementById("birthdayMusic");
const musicBtn = document.getElementById("musicBtn");

let musicPlaying = false;

// Personal Voice Message
const voiceMessage = document.getElementById("voiceMessage");
const voiceButton = document.getElementById("voiceButton");
const voiceStatus = document.getElementById("voiceStatus");

let voicePlaying = false;

// Cake
const cake = document.getElementById("birthdayCake");
const cutButton = document.getElementById("cutButton");
const blowButton = document.getElementById("blowButton");
const cakeMessage = document.getElementById("cakeMessage");

let cakeCut = false;
let candlesBlown = false;
let letterOpened = false;


// Music Play / Pause
musicBtn.addEventListener("click", async () => {

  if (!musicPlaying) {

    try {
      await music.play();

      musicPlaying = true;
      musicBtn.innerText = "⏸ Pause Music";

    } catch (error) {

      musicBtn.innerText = "🎵 Try Again";

      alert("Please check your birthday.mp3 file in the music folder.");

    }

  } else {

    music.pause();

    musicPlaying = false;
    musicBtn.innerText = "🎵 Play Music";

  }

});


// Personal Voice Message Play / Pause
async function playVoiceMessage() {

  if (!voicePlaying) {

    try {

      await voiceMessage.play();

      voicePlaying = true;

      voiceButton.innerText = "⏸ Pause Voice Message";

      voiceStatus.innerText = "Playing your special message... ❤️";

    } catch (error) {

      voiceStatus.innerText = "Voice recording not found!";

      alert("Please add voice-message.mp3 inside your music folder.");

    }

  } else {

    voiceMessage.pause();

    voicePlaying = false;

    voiceButton.innerText = "▶ Play My Voice Message";

    voiceStatus.innerText = "Message paused. 💗";

  }

}


// Voice Message Ended
voiceMessage.addEventListener("ended", () => {

  voicePlaying = false;

  voiceButton.innerText = "▶ Play My Voice Message";

  voiceStatus.innerText = "Hope you liked my message! ❤️";

});


// Voice Message Error
voiceMessage.addEventListener("error", () => {

  voicePlaying = false;

  voiceButton.innerText = "▶ Play My Voice Message";

  voiceStatus.innerText = "Please check the voice recording file.";

});


// Welcome Surprise
function startSurprise() {

  celebrate();

  createHearts(20);

  document.getElementById("wishes").scrollIntoView({
    behavior: "smooth"
  });

  if (!musicPlaying) {

    music.play().then(() => {

      musicPlaying = true;

      musicBtn.innerText = "⏸ Pause Music";

    }).catch(() => {

      musicBtn.innerText = "🎵 Play Music";

    });

  }

}


// Blow the Candles
function blowCandles() {

  if (candlesBlown) return;

  candlesBlown = true;

  cake.classList.add("blown");

  blowButton.innerText = "✨ Candles Blown!";

  blowButton.disabled = true;

  cakeMessage.innerText =
    "✨ Your wish is made! Happy Birthday Mona! 🎉❤️";

  cakeMessage.classList.remove("hidden");

  celebrate();

  createHearts(40);

}


// Cake Cutting
function cutCake() {

  if (cakeCut) return;

  cakeCut = true;

  cake.classList.add("cut");

  cakeMessage.innerText =
    "🎉 Yay! Happy Birthday Mona! Let's enjoy the cake! 🍰";

  cakeMessage.classList.remove("hidden");

  cutButton.innerText = "Cake Successfully Cut! 🎉";

  cutButton.disabled = true;

  celebrate();

  createHearts(30);

}


// Gift Opening
function openGift(number) {

  const message = document.getElementById("giftMessage" + number);

  const image = document.getElementById("giftImage" + number);

  const box = document.getElementById("giftBox" + number);

  if (!image.classList.contains("hidden")) {
    return;
  }

  box.classList.add("hidden");

  image.classList.remove("hidden");

  image.classList.add("gift-open-animation");

  message.classList.remove("hidden");

  const button = image
    .closest(".gift-card")
    .querySelector("button");

  button.innerText = "Opened! ❤️";

  button.disabled = true;

  celebrate();

  createHearts(25);

}


// Secret Birthday Letter
function openLetter() {

  if (letterOpened) return;

  letterOpened = true;

  const envelope = document.getElementById("envelope");

  envelope.style.transform = "rotateX(180deg) scale(0.8)";

  const letter = document.getElementById("letter");

  celebrate();

  setTimeout(() => {

    letter.classList.remove("hidden");

    typeMessage();

    letter.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

  }, 400);

}


// Typing Animation
function typeMessage() {

  const text = `On your special day, I just want to say that you deserve all the happiness in the world.

May every dream of yours come true. May your life always be full of smiles, beautiful memories and wonderful surprises.

Keep shining, Mona! Never change your beautiful smile.

Once again, a very Happy Birthday! ❤️`;

  const element = document.getElementById("typedMessage");

  let index = 0;

  element.textContent = "";

  function typing() {

    if (index < text.length) {

      element.textContent += text.charAt(index);

      index++;

      setTimeout(typing, 35);

    }

  }

  typing();

}


// Floating Hearts
function createHeart(x, y) {

  const heart = document.createElement("div");

  heart.className = "floating-heart";

  heart.innerText = ["💗", "💕", "💖", "❤️"][
    Math.floor(Math.random() * 4)
  ];

  heart.style.left = x + "px";

  heart.style.top = y + "px";

  heart.style.fontSize = (15 + Math.random() * 18) + "px";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 1600);

}


function createHearts(count) {

  for (let i = 0; i < count; i++) {

    setTimeout(() => {

      createHeart(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight
      );

    }, i * 60);

  }

}


// Mouse Heart Effects
let lastHeartTime = 0;

document.addEventListener("mousemove", (event) => {

  const now = Date.now();

  if (now - lastHeartTime > 100) {

    createHeart(event.clientX, event.clientY);

    lastHeartTime = now;

  }

});


// Mobile Touch Hearts
document.addEventListener("touchmove", (event) => {

  const touch = event.touches[0];

  createHeart(touch.clientX, touch.clientY);

}, { passive: true });


// Glowing Cursor
const cursorGlow = document.getElementById("cursorGlow");

document.addEventListener("mousemove", (event) => {

  cursorGlow.style.left = event.clientX + "px";

  cursorGlow.style.top = event.clientY + "px";

});


// Sparkle Effects
function createSparkle(x, y) {

  const sparkle = document.createElement("div");

  sparkle.className = "sparkle";

  sparkle.innerText = "✨";

  sparkle.style.left = x + "px";

  sparkle.style.top = y + "px";

  document.body.appendChild(sparkle);

  setTimeout(() => sparkle.remove(), 900);

}


document.addEventListener("click", (event) => {

  createSparkle(event.clientX, event.clientY);

});


// Confetti Animation
const canvas = document.getElementById("confettiCanvas");

const ctx = canvas.getContext("2d");

let confettiPieces = [];

let confettiAnimation = null;


function resizeCanvas() {

  const ratio = window.devicePixelRatio || 1;

  canvas.width = window.innerWidth * ratio;

  canvas.height = window.innerHeight * ratio;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

}


resizeCanvas();

window.addEventListener("resize", resizeCanvas);


function celebrate() {

  confettiPieces = [];

  for (let i = 0; i < 180; i++) {

    confettiPieces.push({

      x: Math.random() * window.innerWidth,

      y: -Math.random() * window.innerHeight,

      size: Math.random() * 8 + 4,

      speed: Math.random() * 4 + 2,

      rotation: Math.random() * 360,

      color: [
        "#ff69a6",
        "#ffcae0",
        "#ffd700",
        "#c77dff",
        "#ffffff"
      ][Math.floor(Math.random() * 5)]

    });

  }

  if (confettiAnimation) {

    cancelAnimationFrame(confettiAnimation);

  }

  animateConfetti();

}


function animateConfetti() {

  ctx.clearRect(
    0,
    0,
    window.innerWidth,
    window.innerHeight
  );

  confettiPieces.forEach((piece) => {

    ctx.save();

    ctx.translate(piece.x, piece.y);

    ctx.rotate(piece.rotation * Math.PI / 180);

    ctx.fillStyle = piece.color;

    ctx.fillRect(
      -piece.size / 2,
      -piece.size / 2,
      piece.size,
      piece.size
    );

    ctx.restore();

    piece.y += piece.speed;

    piece.rotation += 4;

    piece.x += Math.sin(piece.y / 30) * 1.5;

  });


  confettiPieces = confettiPieces.filter(
    piece => piece.y < window.innerHeight + 20
  );


  if (confettiPieces.length > 0) {

    confettiAnimation = requestAnimationFrame(animateConfetti);

  } else {

    ctx.clearRect(
      0,
      0,
      window.innerWidth,
      window.innerHeight
    );

    confettiAnimation = null;

  }

}


// Grand Finale
function grandFinale() {

  celebrate();

  createHearts(50);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}
