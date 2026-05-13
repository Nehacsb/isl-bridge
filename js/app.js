const cardGlossData = {

    "videos/why_isl.mp4": {
        words: [
            "SIGN",        // available
            "LANGUAGE",    // available
            "IMPORTANT",   // available
            "DEAF",        // available
            "PEOPLE",      // available
            "IT",          // available
            "MAKES",       // missing
            "EDUCATION",   // available
            "MORE",        // available
            "COMFORTABLE", // available
            "PEOPLE",      // available
            "CAN",         // missing
            "LEARN",       // missing
            "ENGLISH",     // available
            "HINDI",       // available
            "ONLINE"       // available
        ],

        status: [
            "green", // SIGN
            "green", // LANGUAGE
            "green", // IMPORTANT
            "green", // DEAF
            "green", // PEOPLE
            "green", // IT
            "red",   // MAKES
            "green", // EDUCATION
            "green", // MORE
            "green", // COMFORTABLE
            "green", // PEOPLE
            "red",   // CAN
            "red",   // LEARN
            "green", // ENGLISH
            "green", // HINDI
            "green"  // ONLINE
        ],

        durations: [
            4, // SIGN
            5, // LANGUAGE
            4, // IMPORTANT
            3, // DEAF
            3, // PEOPLE
            5, // IT
            0, // MAKES
            5, // EDUCATION
            3, // MORE
            4, // COMFORTABLE
            3, // PEOPLE
            0, // CAN
            0, // LEARN
            4, // ENGLISH
            3, // HINDI
            3  // ONLINE
        ]
    },

    "videos/education_demo.mp4": {
        words: [
            "SIGN",
            "LANGUAGE",
            "MAKES",
            "EDUCATION",
            "AVAILABLE",
            "DEAF",
            "PEOPLE",
            "IN",
            "ONLINE",
            "PROJECT",
            "ENVIRONMENTS",
            "THIS",
            "SHOWS",
            "THAT",
            "EDUCATION",
            "SAME",
            "PEOPLE",
            "EVERYWHERE"
        ],

        status: [
            "green", // SIGN
            "green", // LANGUAGE
            "red",   // MAKES
            "green", // EDUCATION
            "green", // AVAILABLE
            "green", // DEAF
            "green", // PEOPLE
            "green", // IN
            "green", // ONLINE
            "green", // PROJECT
            "red",   // ENVIRONMENTS
            "green", // THIS
            "red",   // SHOWS
            "green", // THAT
            "green", // EDUCATION
            "green", // SAME
            "green", // PEOPLE
            "red"    // EVERYWHERE
        ],

        durations: [
            4, // SIGN
            5, // LANGUAGE
            0, // MAKES
            5, // EDUCATION
            5, // AVAILABLE
            3, // DEAF
            2, // PEOPLE
            3, // IN
            4, // ONLINE
            4, // PROJECT
            0, // ENVIRONMENTS
            3, // THIS
            0, // SHOWS
            4, // THAT
            5, // EDUCATION
            4, // SAME
            3, // PEOPLE
            0  // EVERYWHERE
        ]
    },
    "videos/iit_ropar_project.mp4": {
        words: [
            "THIS",
            "PROJECT",
            "USES",
            "SIGN",
            "LANGUAGE",
            "AI",
            "DEAF",
            "PEOPLE",
            "ONLINE",
            "EDUCATION",
            "COMMUNICATION",
            "MORE",
            "AVAILABLE"
        ],

        status: [
            "green", // THIS
            "green", // PROJECT
            "red",   // USES
            "green", // SIGN
            "green", // LANGUAGE
            "green", // AI
            "green", // DEAF
            "green", // PEOPLE
            "green", // ONLINE
            "green", // EDUCATION
            "red",   // COMMUNICATION
            "green", // MORE
            "green"  // AVAILABLE
        ],

        durations: [
            3, // THIS
            4, // PROJECT
            0, // USES
            4, // SIGN
            5, // LANGUAGE
            3, // AI
            3, // DEAF
            4, // PEOPLE
            3, // ONLINE
            6, // EDUCATION
            0, // COMMUNICATION
            3, // MORE
            3  // AVAILABLE
        ]
    },
    "videos/laws_of_motion.mp4": {
        words: [
            "LAWS",
            "OF",
            "MOTION",
            "OBJECTS",
            "MOVE",
            "WHEN",
            "FORCE",
            "ACTS",
            "ON",
            "THEM",
            "MOTION",
            "MASS",
            "SPEED",
            "REACTION",
            "EXPLAIN",
            "THIS",
            "MOTION"
        ],

        status: [
            "green", // LAWS
            "green", // OF
            "green", // MOTION
            "red",   // OBJECTS
            "green", // MOVE
            "green", // WHEN
            "green", // FORCE
            "red",   // ACTS
            "green", // ON
            "green", // THEM
            "green", // MOTION
            "green", // MASS
            "green", // SPEED
            "green", // REACTION
            "green", // EXPLAIN
            "green", // THIS
            "green"  // MOTION
        ],

        durations: [
            5, // LAWS
            5, // OF
            6, // MOTION
            0, // OBJECTS
            3, // MOVE
            2, // WHEN
            3, // FORCE
            0, // ACTS
            2, // ON
            3, // THEM
            6, // MOTION
            4, // MASS
            3, // SPEED
            5, // REACTION
            7, // EXPLAIN
            3, // THIS
            5  // MOTION
        ]
    },
    "videos/newton_third_law.mp4": {
        words: [
            "EVERY",
            "ACTION",
            "HAS",
            "EQUAL",
            "OPPOSITE",
            "REACTION",
            "WHEN",
            "PERSON",
            "PUSH",
            "WATER",
            "BOAT",
            "MOVE"
        ],

        status: [
            "red",   // EVERY
            "green", // ACTION
            "red",   // HAS
            "green", // EQUAL
            "green", // OPPOSITE
            "green", // REACTION
            "green", // WHEN
            "green", // PERSON
            "green",   // PUSH
            "green", // WATER
            "green", // BOAT
            "green"  // MOVE
        ],

        durations: [
            0, // EVERY
            3, // ACTION
            0, // HAS
            3, // EQUAL
            3, // OPPOSITE
            6, // REACTION
            2, // WHEN
            4, // PERSON
            3, // PUSH
            3, // WATER
            4, // BOAT
            3  // MOVE
        ]
    },
    "videos/fingerspelling_example.mp4": {

        words: [

            // Normal gloss
            "WHEN",

            // WORD
            "W", "O", "R", "D",

            // IS
            "I", "S",

            // NOT
            "NOT",

            // AVAILABLE
            "AVAILABLE",

            // WE
            "W", "E",

            // USE
            "U", "S", "E",

            // FINGERSPELLING
            "F", "I", "N", "G", "E", "R", "S",
            "P", "E", "L", "L", "I", "N", "G",

            // EG
            "E", "G",

            // CURIE
            "C", "U", "R", "I", "E"
        ],

        status: [

            // WHEN
            "green",

            // WORD
            "blue", "blue", "blue", "blue",

            // IS
            "blue", "blue",

            // NOT
            "green",

            // AVAILABLE
            "green",

            // WE
            "blue", "blue",

            // USE
            "blue", "blue", "blue",

            // FINGERSPELLING
            "blue", "blue", "blue", "blue", "blue", "blue", "blue",
            "blue", "blue", "blue", "blue", "blue", "blue", "blue",

            // EG
            "blue", "blue",

            // CURIE
            "blue", "blue", "blue", "blue", "blue"
        ],

        durations: [

            // WHEN
            2,

            // WORD
            4, 4, 4, 4,

            // IS
            3, 3,

            // NOT
            4,

            // AVAILABLE
            4,

            // WE
            4, 4,

            // USE
            4, 3, 5,

            // FINGERSPELLING
            4, 4, 4, 4, 5, 3, 3,
            4, 5, 3, 3, 4, 3, 4,

            // EG
            5, 4,

            // CURIE
            4, 4, 3, 3, 4
        ]

    }

};

const modalOverlay =
    document.getElementById("modal-overlay");
const expandedCard = document.getElementById("expanded-card");

const cardTitle = document.getElementById("card-title");
const cardDescription = document.getElementById("card-description");
const cardVideo = document.getElementById("card-video");

const flipSound = document.getElementById("flipSound");

function scrollToExplore() {
    document.getElementById("explore")
        .scrollIntoView({ behavior: "smooth" });
}

function openCard(title, description, videoPath) {

    flipSound.currentTime = 0;
    flipSound.play();

    cardTitle.innerText = title;
    cardDescription.innerText = description;

    cardVideo.src = videoPath;
    cardVideo.load();
    cardVideo.play();
    const glossData = cardGlossData[videoPath];

    if (glossData) {

        animateGloss(
            glossData.words,
            glossData.status,
            glossData.durations
        );

    }

    expandedCard.classList.remove("hidden");
    modalOverlay.classList.remove("hidden");

    expandedCard.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function closeCard() {

    flipSound.currentTime = 0;
    flipSound.play();

    expandedCard.classList.add("hidden");
    modalOverlay.classList.add("hidden");

    cardVideo.pause();
}


function animateGloss(words, status, durations) {

    const container =
        document.getElementById("gloss-track");

    container.innerHTML = "";

    let wordElements = [];

    let timingMap = [];

    let runningTime = 0;

    words.forEach((word, index) => {

        const span =
            document.createElement("span");

        span.className = "gloss-word";

        span.innerText = word;

        if (status[index] === "red") {
            span.classList.add("missing");
        }

        container.appendChild(span);

        wordElements.push(span);

        timingMap.push({
            start: runningTime,
            end: runningTime + durations[index]
        });

        if (durations[index] > 0) {
            runningTime += durations[index];
        }

    });

    cardVideo.ontimeupdate = function () {

        const currentTime =
            cardVideo.currentTime;

        wordElements.forEach(
            (element, index) => {

                if (status[index] === "red") {
                    return;
                }

                const timing =
                    timingMap[index];

                if (
                    currentTime >= timing.start &&
                    currentTime < timing.end
                ) {

                    element.classList.add(
                        "active"
                    );

                } else {

                    element.classList.remove(
                        "active"
                    );

                }

            });

    };

}