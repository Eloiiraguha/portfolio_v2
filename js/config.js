/* ==========================================================
   SITE SETTINGS. Start here: most everyday edits are in this file.
   (Page text lives in index.html, colors and layout in css/styles.css.)
   ========================================================== */

/* Contact buttons. Leave cv empty until you add a file, e.g. cv:"cv.pdf".
   photo: optional real photo file, e.g. photo:"photo.jpg". It is shown over the cartoon portrait. */
const CONFIG={email:"iraguhaeloi40@gmail.com",linkedin:"https://www.linkedin.com/in/iraguha-eloi-94700a376/",phone:"+250784687150",cv:"",photo:""};

/* Cartoon portrait colors (any CSS color). skin2 is the darker shade used on the neck and nose. */
const AVATAR={skin:'#7a4e33',skin2:'#5e3b26',hair:'#0e0c0b',shirt:'#b9bdea'};

/* Code widget: each item is one line typed out on screen */
const CODE_LINES=['# my values','values = [','    "consistency",','    "good service",','    "research",',']','','deliver(work, values)'];

/* Troubleshooting demo: one row per part. "fix" is the message shown when that part is the fault. */
const DIAG=[
 {part:'Power supply',fix:'Adjusted supply and re-measured voltage'},
 {part:'Cables and connectors',fix:'Reseated and tested connectors'},
 {part:'Network link',fix:'Replaced the faulty patch cable'},
 {part:'Fingerprint scanner',fix:'Cleaned and recalibrated the sensor'},
 {part:'Software and drivers',fix:'Reinstalled the driver'}
];

/* Space probe planets. x and y place the planet (0 to 1), r is its size, c is [light color, dark color] */
const PLANETS=[
 {n:'Telecommunications',x:.2,y:.3,r:.06,c:['#ffd68a','#c47a12']},
 {n:'Broadcasting',x:.76,y:.24,r:.045,c:['#a6f3f6','#1d8f96']},
 {n:'Digital identity',x:.3,y:.76,r:.055,c:['#ffb3c4','#b83a5a']},
 {n:'Software',x:.8,y:.72,r:.07,c:['#c9c0ff','#5a4bd1']},
 {n:'Electronics',x:.5,y:.5,r:.06,c:['#b8f5b0','#2e9d4a']}
];

/* 3D globe: your home location and the cities that receive signal arcs ([latitude, longitude]) */
const HOME={lat:-1.94,lon:30.06};
const CITIES=[[51.5,-.12],[40.7,-74],[25.2,55.3],[19.1,72.9],[1.35,103.8],[-23.5,-46.6],[-1.29,36.8],[6.5,3.4]];

/* Packet Catcher game tuning: lives, and how often packets fall (smaller number = faster) */
const GAME={lives:3,spawnEvery:50,minSpawn:16};
