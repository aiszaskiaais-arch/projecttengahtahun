const loading =
document.getElementById(
    "loadingScreen"
);

if(loading){

    window.onload=()=>{

        setTimeout(()=>{

            loading.style.opacity="0";

            setTimeout(()=>{

                loading.style.display="none";

            },1000);

        },3000);

    };

}

const btn = document.getElementById("openBtn");
const music = document.getElementById("music");
const opening = document.querySelector(".opening");
const main = document.querySelector(".main");

btn.addEventListener("click",()=>{

    // Putar musik jika ada
    if(music){
        music.volume = 1;
        music.play();
    }

    // Sembunyikan opening page
    opening.classList.add("hide");

setTimeout(()=>{

    opening.style.display = "none";

    main.classList.remove(
        "hidden"
    );

    showPhotos();

},1000);

    // Jalankan confetti
    createConfetti();
});

function createConfetti(){

    for(let i=0;i<100;i++){

        const heart=document.createElement("div");

        heart.innerHTML="💕";

        heart.style.position="fixed";
        heart.style.left=Math.random()*100+"vw";
        heart.style.top="-50px";
        heart.style.fontSize=
            Math.random()*20+20+"px";

        heart.style.animation=
            "fall 4s linear forwards";

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },4000);
    }
}

const confettiStyle = document.createElement("style");

confettiStyle.innerHTML = `
@keyframes fall{
    to{
        transform: translateY(120vh) rotate(720deg);
        opacity: 0;
    }
}
`;

document.head.appendChild(confettiStyle);

const title = document.getElementById("typingTitle");

const text = "Dear Cintia 💕";

let index = 0;

function typeWriter(){

    if(index < text.length){

        title.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter,120);
    }
}

setTimeout(typeWriter,1500);

function showPhotos(){

    const photos =
        document.querySelectorAll(
            ".frame"
        );

    photos.forEach(
        (photo,index)=>{

            setTimeout(()=>{

                photo.classList.add(
                    "show"
                );

            },index*300);

        }
    );
}

setInterval(createFloatingHeart,500);

setInterval(
    createSakura,
    700
);

function createFloatingHeart(){

    const heart=document.createElement("div");

    heart.innerHTML="💖";

    heart.style.position="fixed";

    heart.style.left=
        Math.random()*100+"vw";

    heart.style.bottom="-50px";

    heart.style.fontSize=
        Math.random()*20+15+"px";

    heart.style.pointerEvents="none";

    heart.style.animation=
        "heartFly 8s linear forwards";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },8000);
}

