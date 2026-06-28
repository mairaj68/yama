/* ==========================================================
   SETTINGS
========================================================== */

const USERNAME = "Yasika";
const PASSWORD = "Yama2968";
const TOTAL_PHOTOS = 35;

const birthdayMessage =
"Today is all about celebrating the most beautiful person in my life ❤️";

const loveLetter = `

My Love yasika 💜,

nee etha padikum pothula na kekura mari padi ok va? apatha oru oru
line ku answer kedaikum unnaku  ok va,
   
Hi di💜,wish you many more happay birthady to you di💜 life long
happy ahh iru na yepnum unkudave tha ipa pesunalum seri pesulanalum
seri naunna pathi mattum tha nenaichitu irrrupa.love you di vena💜🫂💋.

unna ennaku 4 years ahh therium,apala irruthu unna ennaku romba pudikum
therima but natha sonnathu illa.nee na ennaku avalo pudikum therima,
nee nambonu na onnu sollurra oru careless ah boy vanthu ipa unnaga coding 
pottutu irruka ahh apa pathuku avanu unna yevalo pudikum nu,intha project 
unnaga tha pannnitu irruka ,yevalo work irruthalum kedaikura time la la pannitu
irruka athu unagaka mattum thaaa na pannura because nee na ennaku robam 
pudikum. ipadi pannitu irrukurathu unnake theriyathu, nekepala laptap 
la enna pannuranu ethutha pannitu irruka unnaga.

ethuvaraikun na neraiya thada hurt panniruka athi sorry,aparam unna nenairaiya 
irrute panniruka athuku la sorry keka mudiyathu athu agian pannuva😅,

apram nee enta yethavathu kekonuna ipa kelu na un pakathula tha irrruka💜
i really love you di pondati💜🫂💋and today  unnoda nalla maraka kudathu ok va 
💜 apram ennaku pudicha photos la yepadi irruchi nalla,athula unnaga na save panni
vechirutha aparam vera yethathu irrutha pakathula tha irrruka direct ahh keku 
sollura and last ahh onu na onnu tharonum enta vanthu 2968 nu intha code sollu 
na onnu unnau vechiruka.

last year birthday ku na miss you la sona but ipa atha solla matta yana nee yen pakathula
tha irrutha so na unna miss pannala apram lest yesr ipadila irrupamanu therilanu sona 
nabagam irrupa ipa namba onna unnoda bithday celabrate pannuralam la



I  LOVE YOU DI PONDATI💜🫂💋🫂💋🫂💋
I NEED ONE BIG KISS 💋 CAN YOU GIVE ME AFTER THIS MESSAGE.

`;

/* ==========================================================
   ELEMENTS
========================================================== */

const welcomeScreen = document.getElementById("welcomeScreen");
const loginPage = document.getElementById("loginPage");
const mainPage = document.getElementById("mainPage");
const memoriesPage = document.getElementById("memoriesPage");
const feelingsPage = document.getElementById("feelingsPage");

const birthdaySong = document.getElementById("birthdaySong");

/* ==========================================================
   WELCOME SCREEN
========================================================== */

setTimeout(() => {

    welcomeScreen.classList.remove("active");
    loginPage.classList.add("active");

}, 4000);

/* ==========================================================
   LOGIN
========================================================== */

document.getElementById("loginBtn").addEventListener("click", login);

document.addEventListener("keypress", function(e){

    if(e.key === "Enter" && loginPage.classList.contains("active")){
        login();
    }

});

function login(){

    const username =
    document.getElementById("username").value.trim();

    const password =
    document.getElementById("password").value.trim();

    if(username === USERNAME && password === PASSWORD){

        loginPage.classList.remove("active");
        mainPage.classList.add("active");

        birthdaySong.volume = 0.5;

        birthdaySong.play().catch(()=>{});

        typeBirthday();

        createHearts();
        createSparkles();
        createConfetti();

    }

    else{

        document.getElementById("loginError").innerHTML =
        "❌ Wrong Username or Password";

    }

}

/* ==========================================================
   BIRTHDAY TYPING
========================================================== */

function typeBirthday(){

    const target =
    document.getElementById("typingBirthday");

    target.innerHTML = "";

    let i = 0;

    const timer = setInterval(()=>{

        target.innerHTML += birthdayMessage.charAt(i);

        i++;

        if(i >= birthdayMessage.length){

            clearInterval(timer);

        }

    },40);

}

/* ==========================================================
   LOVE LETTER
========================================================== */

function typeLetter(){

    const target =
    document.getElementById("loveLetter");

    target.innerHTML = "";

    let i = 0;

    const timer = setInterval(()=>{

        target.innerHTML += loveLetter.charAt(i);

        i++;

        if(i >= loveLetter.length){

            clearInterval(timer);

        }

    },30);

}

/* ==========================================================
   NAVIGATION
========================================================== */

document.getElementById("memoriesBtn").onclick = function(){

    mainPage.classList.remove("active");
    memoriesPage.classList.add("active");

    startGallery();

};

document.getElementById("feelingsBtn").onclick = function(){

    mainPage.classList.remove("active");
    feelingsPage.classList.add("active");

    typeLetter();

};

document.getElementById("backHome1").onclick = function(){

    clearInterval(galleryTimer);

    memoriesPage.classList.remove("active");
    mainPage.classList.add("active");

};

document.getElementById("backHome2").onclick = function(){

    feelingsPage.classList.remove("active");
    mainPage.classList.add("active");

};
/* ==========================================================
   MEMORIES GALLERY
========================================================== */

let currentPhoto = 1;
let galleryTimer;

function startGallery() {

    clearInterval(galleryTimer);

    const img = document.getElementById("memoryImage");
    const counter = document.getElementById("photoIndex");
    const progress = document.getElementById("progress");

    currentPhoto = 1;

    img.src = "1.jpg";
    counter.innerHTML = "1";

    progress.style.transition = "none";
    progress.style.width = "0%";

    setTimeout(() => {
        progress.style.transition = "width 5s linear";
        progress.style.width = "100%";
    }, 50);

    galleryTimer = setInterval(() => {

        img.style.opacity = "0";
        img.style.transform = "scale(1.05)";
        img.style.filter = "blur(8px)";

        progress.style.transition = "none";
        progress.style.width = "0%";

        setTimeout(() => {

            currentPhoto++;

            if (currentPhoto > TOTAL_PHOTOS) {
                currentPhoto = 1;
            }

            img.src = currentPhoto + ".jpg";

            counter.innerHTML = currentPhoto;

            img.onload = function () {

                img.style.opacity = "1";
                img.style.transform = "scale(1)";
                img.style.filter = "blur(0px)";

            };

            progress.style.transition = "width 5s linear";
            progress.style.width = "100%";

        }, 600);

    }, 5000);

}

/* ==========================================================
   FULLSCREEN VIEWER
========================================================== */

const viewer = document.getElementById("fullscreenViewer");
const fullImage = document.getElementById("fullscreenImage");

document.getElementById("memoryImage").onclick = function () {

    viewer.style.display = "flex";

    fullImage.src = this.src;

};

document.getElementById("closeViewer").onclick = function () {

    viewer.style.display = "none";

};

viewer.onclick = function (e) {

    if (e.target === viewer) {

        viewer.style.display = "none";

    }

};

/* ==========================================================
   LOVE LETTER
========================================================== */

function typeLetter() {

    const target = document.getElementById("loveLetter");

    target.innerHTML = "";

    let i = 0;

    const timer = setInterval(() => {

        target.innerHTML += loveLetter.charAt(i);

        i++;

        if (i >= loveLetter.length) {

            clearInterval(timer);

        }

    }, 35);

}

/* ==========================================================
   LOVE TIMER
========================================================== */

const startDate = new Date("2025-01-01");

function updateLoveTimer() {

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;

    const minutes = Math.floor(diff / (1000 * 60)) % 60;

    document.getElementById("loveTimer").innerHTML =
        `${days} Days ❤️ ${hours} Hours ❤️ ${minutes} Minutes`;

}

setInterval(updateLoveTimer, 1000);

updateLoveTimer();
/* ==========================================================
   FLOATING HEARTS
========================================================== */

function createHearts() {

    setInterval(() => {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = ["❤️","💜","💖","💕"][Math.floor(Math.random()*4)];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize = (18 + Math.random() * 25) + "px";

        heart.style.animationDuration = (5 + Math.random() * 5) + "s";

        document.getElementById("heartsContainer").appendChild(heart);

        setTimeout(() => {
            heart.remove();
        },10000);

    },600);

}

/* ==========================================================
   SPARKLES
========================================================== */

function createSparkles() {

    setInterval(() => {

        const sparkle = document.createElement("div");

        sparkle.className = "sparkle";

        sparkle.style.left = Math.random()*window.innerWidth+"px";
        sparkle.style.top = Math.random()*window.innerHeight+"px";

        document.getElementById("sparkles").appendChild(sparkle);

        setTimeout(()=>{
            sparkle.remove();
        },2000);

    },250);

}

/* ==========================================================
   CONFETTI
========================================================== */

function createConfetti(){

    for(let i=0;i<120;i++){

        const c=document.createElement("div");

        c.style.position="fixed";
        c.style.left=Math.random()*100+"%";
        c.style.top="-20px";
        c.style.width="8px";
        c.style.height="16px";
        c.style.opacity=".9";

        c.style.background=
        ["#ff66cc","#bb66ff","#ffffff","#ffd700"]
        [Math.floor(Math.random()*4)];

        c.style.transition="transform 4s linear, top 4s linear";

        document.getElementById("confettiContainer").appendChild(c);

        requestAnimationFrame(()=>{

            c.style.top="110vh";

            c.style.transform=
            `translateX(${Math.random()*300-150}px)
             rotate(${Math.random()*720}deg)`;

        });

        setTimeout(()=>{
            c.remove();
        },4200);

    }

}

/* ==========================================================
   FIREWORKS
========================================================== */

function createFirework(x,y){

    const container=document.getElementById("fireworksContainer");

    for(let i=0;i<24;i++){

        const p=document.createElement("div");

        p.style.position="absolute";
        p.style.width="6px";
        p.style.height="6px";
        p.style.borderRadius="50%";

        p.style.background=
        ["#fff","#ff66cc","#bb66ff","#ffd700"]
        [Math.floor(Math.random()*4)];

        p.style.left=x+"px";
        p.style.top=y+"px";

        container.appendChild(p);

        const angle=(Math.PI*2*i)/24;
        const distance=70+Math.random()*80;

        requestAnimationFrame(()=>{

            p.style.transition="all 1s ease-out";

            p.style.transform=
            `translate(${Math.cos(angle)*distance}px,
            ${Math.sin(angle)*distance}px)`;

            p.style.opacity="0";

        });

        setTimeout(()=>{

            p.remove();

        },1200);

    }

}

setInterval(()=>{

    createFirework(

        Math.random()*window.innerWidth,

        80+Math.random()*250

    );

},3500);

/* ==========================================================
   BALLOONS
========================================================== */

function createBalloon(){

    const b=document.createElement("div");

    b.innerHTML="🎈";

    b.style.position="fixed";

    b.style.left=Math.random()*100+"%";

    b.style.bottom="-80px";

    b.style.fontSize=(28+Math.random()*18)+"px";

    document.body.appendChild(b);

    requestAnimationFrame(()=>{

        b.style.transition="transform 12s linear";

        b.style.transform=
        `translateY(-120vh)
         translateX(${Math.random()*100-50}px)`;

    });

    setTimeout(()=>{

        b.remove();

    },12000);

}

setInterval(createBalloon,5000);
/* ==========================================================
   ROSE PETALS
========================================================== */

function createRose() {

    const rose = document.createElement("div");

    rose.className = "rose";

    rose.innerHTML = "🌹";

    rose.style.left = Math.random() * 100 + "%";

    rose.style.animationDuration =
        (6 + Math.random() * 5) + "s";

    document
        .getElementById("roseContainer")
        .appendChild(rose);

    setTimeout(() => {

        rose.remove();

    }, 11000);

}

setInterval(createRose, 2000);

/* ==========================================================
   GALAXY STARS
========================================================== */

const stars = document.getElementById("stars");

for (let i = 0; i < 70; i++) {

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";

    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay =
        Math.random() * 3 + "s";

    stars.appendChild(star);

}

/* ==========================================================
   CURSOR SPARKLES
========================================================== */

document.addEventListener("mousemove", function (e) {

    const spark = document.createElement("div");

    spark.className = "cursorSpark";

    spark.style.left = e.clientX + "px";

    spark.style.top = e.clientY + "px";

    document.body.appendChild(spark);

    setTimeout(() => {

        spark.remove();

    }, 800);

});

/* ==========================================================
   SURPRISE POPUP
========================================================== */

document.getElementById("surpriseBtn").onclick = function () {

    document.getElementById("proposalPopup").style.display = "flex";

};

document.getElementById("yesBtn").onclick = function () {

    document.getElementById("proposalPopup").style.display = "none";

    createConfetti();

    setTimeout(() => {

        alert("❤️ I Love You di❤️");

    }, 300);

};

/* Close popup by clicking outside */

document.getElementById("proposalPopup").onclick = function (e) {

    if (e.target.id === "proposalPopup") {

        this.style.display = "none";

    }

};

/* ==========================================================
   PRELOAD MEMORY PHOTOS
========================================================== */

for (let i = 1; i <= TOTAL_PHOTOS; i++) {

    const img = new Image();

    img.src = i + ".jpg";

}

/* ==========================================================
   PREVENT IMAGE DRAG
========================================================== */

document.querySelectorAll("img").forEach(img => {

    img.draggable = false;

});

/* ==========================================================
   START EFFECTS
========================================================== */

console.log("❤️ Premium Birthday Website Loaded Successfully ❤️");