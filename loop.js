// // resize vh for mobile
// mobileResize();

// function mobileResize() {
//     let vh = window.innerHeight * 0.01;
//     document.documentElement.style.setProperty('--vh', `${vh}px`);
// }

// window.addEventListener('resize', () => {
//     mobileResize();
// });

// click to initiate sound

let notes = Tone.Frequency("C3").harmonize([0, 4, 7, 12, 16, 19, 24]);
let polySynth = new Tone.PolySynth(Tone.Synth).toDestination();

document.body.addEventListener("click", () => {
    Tone.start();
});

// start counting

let count = 0;
let categories = [
    "EON",
    "ERA",
    "PERIOD",
    "EPOCH",
    "AGE",
    "MILLENIUM",
    "CENTURY",
    "DECADE",
    "YEAR",
    "SEASON",
    "MONTH",
    "WEEKDAY",
    "DAY",
    "CYCLE",
    "HOUR",
    "MINUTE",
    "SECOND",
    "DECISECOND",
    "CENTISECOND",
    "MILLISECOND"
];

let statements = [
    "Phanerozoic",
    "Cenozoic",
    "Quaternary",
    "Holocene",
    "Meghalayan",
    "3<sup>rd</sup>",
    "21<sup>st</sup>",
    "2020s",
    "2026",
    "Spring",
    "May",
    "Thursday",
    "21<sup>st</sup>",
    "P.M.",
    "1",
    "45",
    "0",
    "0",
    "0",
    "0"
];

let credits = [
    "A CLOCK FOR EVERYTHING",
    "2026&nbsp;&nbsp;&nbsp;&nbsp;MAY 21ST&nbsp;&nbsp;&nbsp;&nbsp;1:45 PM",
    "DESIGN CENTER&nbsp;&nbsp;&nbsp;&nbsp;206",
    "RISD GRAPHIC DESIGN&nbsp;&nbsp;&nbsp;&nbsp;DEGREE PROJECT",
    "BY&nbsp;&nbsp;&nbsp;&nbsp;MAGGIE XIAN",
    "ADVISED BY&nbsp;&nbsp;&nbsp;&nbsp;ANTHER KILEY",
    ""
];

let overlay = document.querySelector(".overlay");

function countTime() {
    let categoryValue = document.querySelector(".category");
    let statementValue = document.querySelector(".statement");

    const timer = setInterval(() => {
        categoryValue.innerHTML = categories[count];
        statementValue.innerHTML = statements[count];

        if (Tone.context.state === "running") {
            let randomNote = notes[Math.floor(Math.random() * notes.length)];
            polySynth.triggerAttackRelease(randomNote, "1m");
        }
        console.log(count);
        count++;

        if (count >= (categories.length)) {
            // clearInterval(timer);

            // let endCredit = document.querySelector(".end-credit");
            // let count2 = 0;

            // overlay.style.display = "block";
            // categoryValue.innerHTML = "";
            // statementValue.innerHTML = "";
            // endCredit.innerHTML = credits[count2];
            // count2++;

            // const timer2 = setInterval(() => {
            //     endCredit.innerHTML = credits[count2];
            //     count2++;

            //     if (count2 >= credits.length) {
            //         clearInterval(timer2);
            //     }
            // }, 2000);
            count = 0;
        }
    }, 1000);

}

countTime();