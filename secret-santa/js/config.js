/* =====================================================
   EDIT THIS FILE ONLY: photos, hats and settings
   ===================================================== */

/* 1) SCREEN 1: CEO Sir's first photo ................. ADD YOUR PHOTO */
const WELCOME_PHOTO = {
    src: "images/ceo/welcome.jpg",
    // Santa caps. x, y = where the BOTTOM-CENTRE of the cap sits (% of photo).
    // w = cap width (% of photo). r = tilt in degrees.
    // Use [] if the photo already has a cap.
    hats: []
};

/* 2) SCREEN 2: Team photo ............................ ADD YOUR PHOTO
      Easiest way to place caps: open index.html?edit and tap each head. */
const GROUP_PHOTO = {
    src: "images/group/team.jpg",
    hats: []
};

/* 3) SCREEN 3: CEO memory wall ....................... ADD YOUR PHOTOS
      38 photos: images/ceo/ceo-01.jpg ... ceo-38.jpg
      The LAST one in the list is the "golden" final photo. */
const CEO_PHOTOS = [
    "images/ceo/ceo-01.jpg", "images/ceo/ceo-02.jpg", "images/ceo/ceo-03.jpg",
    "images/ceo/ceo-04.jpg", "images/ceo/ceo-05.jpg", "images/ceo/ceo-06.jpg",
    "images/ceo/ceo-07.jpg", "images/ceo/ceo-08.jpg", "images/ceo/ceo-09.jpg",
    "images/ceo/ceo-10.jpg", "images/ceo/ceo-11.jpg", "images/ceo/ceo-12.jpg",
    "images/ceo/ceo-13.jpg", "images/ceo/ceo-14.jpg", "images/ceo/ceo-15.jpg",
    "images/ceo/ceo-16.jpg", "images/ceo/ceo-17.jpg", "images/ceo/ceo-18.jpg",
    "images/ceo/ceo-19.jpg", "images/ceo/ceo-20.jpg", "images/ceo/ceo-21.jpg",
    "images/ceo/ceo-22.jpg", "images/ceo/ceo-23.jpg", "images/ceo/ceo-24.jpg",
    "images/ceo/ceo-25.jpg", "images/ceo/ceo-26.jpg", "images/ceo/ceo-27.jpg",
    "images/ceo/ceo-28.jpg", "images/ceo/ceo-29.jpg", "images/ceo/ceo-30.jpg",
    "images/ceo/ceo-31.jpg", "images/ceo/ceo-32.jpg", "images/ceo/ceo-33.jpg",
    "images/ceo/ceo-34.jpg", "images/ceo/ceo-35.jpg", "images/ceo/ceo-36.jpg",
    "images/ceo/ceo-37.jpg", "images/ceo/ceo-38.jpg"
];

/* 4) THE CLUE: the unique photo only the Secret Santa has ... ADD YOUR PHOTO */
const SECRET_PHOTO = "images/secret/clue.jpg";

/* 4b) STEP 4: "I am one of these" hint picture (team photo is used if missing) */
const HINT_PHOTO = "images/hint/hint.jpg";

/* 4c) FINAL SCREEN: the Secret Santa's own photo ............. ADD YOUR PHOTO */
const SANTA_PHOTO = "images/santa/me.jpg";

/* 5) SETTINGS */
const SETTINGS = {
    requiredClicks: 10, // total taps, including the golden photo
    scrollSpeed: 45, // pixels per second
    musicFile: "audio/christmas.mp3" // optional; built-in Jingle Bells if missing
};

/* Hints shown after each tap (the last ones build suspense) */
const HINTS = [
    "Ho ho! You found the first clue. Your Christmas surprise journey begins! 🎅",
    "Something special is coming your way. A little positivity and happiness! ✨",
    "Your Santa believes in blessings, positivity and good energy. 🙏",
    "Clue: I am part of Development Team 🤝",
    "Your Santa has a devotional surprise waiting for you. 👀",
    "A reminder from your Secret Santa: Start your day with devotion and positive thoughts. 🙏",
    "Clue: Your gift represents prosperity, goodness and divine blessings. 🐄",
    "The wait is over! Your Secret Santa's gift is a symbol of blessings and prosperity. Guess what it is? 🎁",
    "One final memory left. Catch the GOLDEN photo! ✨"
];