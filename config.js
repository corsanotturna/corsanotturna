/*
  Corsa Notturna site settings
  ----------------------------
  This is the only file you need to edit to update the site.
  Leave a link as "" and the button or link for it stays hidden.
*/
window.CORSA = {

  // Your Ko-fi page, for example "https://ko-fi.com/corsanotturna"
  kofi: "https://ko-fi.com/corsanotturna",

  // A contact email, for example "hello@yourdomain.com"
  email: "sadmin@corsanotturna.com",

  // Your Formspree form link, for example "https://formspree.io/f/abcd1234".
  // While this is "", the contact form stays hidden.
  contactForm: "",

  // Your social pages (full links)
  social: {
    youtube: "",
    tiktok: "https://www.tiktok.com/@corsanotturna",
    instagram: "",
    discord: ""
  },

  // Your dashboards. While this list is empty, the site shows a
  // "coming soon" message. To add one, copy the example in README.md
  // between the [ and ] below.
  dashes: [
    {
      name: "Esagono Verde CM2",
      device: "MOZA CM2 dash, 1280×720",
      description: "Everything you need during the race, on one clean screen. A qualifying page keeps your delta, best lap and time left in the session in view.",
      features: [
        "Shift lights, gear and speed, with the gear turning red in neutral",
        "Position out of the number of cars",
        "Gaps to the cars ahead and behind, with their positions",
        "Current lap, predicted lap and lap count",
        "Live delta, green when you're gaining and yellow when you're losing",
        "Fuel in gallons, with laps of fuel left that keeps counting after a garage visit",
        "Laps left turns yellow, then red, with a LOW FUEL warning in the gear hexagon",
        "TC, ABS, brake bias and engine map",
        "Flag alerts, including a green flag at the start, and a pit limiter alert",
        "Qualifying page with a lap progress bar"
      ],
      pages: [
        { label: "Race", image: "img/dashes/esagono-verde-cm2-race.png" },
        { label: "Qualifying", image: "img/dashes/esagono-verde-cm2-qualifying.png" },
        { label: "Yellow flag", image: "img/dashes/esagono-verde-cm2-flag.png" }
      ],
      download: "downloads/esagono-verde-cm2.mzdash",
      downloadLabel: "Download for CM2",
      size: "894 KB",
      version: "1.2",
      updated: "December 8, 2026",
      history: [
        { version: "1.2", date: "December 8, 2026", note: "Lap count on the race page, the number of cars next to your position, positions on the gap boxes, green lap progress markers and a green flag alert" },
        { version: "1.1", date: "November 26, 2026", note: "Fuel in gallons, laps left that turns yellow then red, a LOW FUEL warning, a refreshed gear hexagon and a flag on the qualifying page" },
        { version: "1.0", date: "November 23, 2026", note: "First release" }
      ]
    },
    {
      name: "Esagono Verde KS Pro",
      device: "MOZA KS Pro wheel, 780×248",
      description: "The Esagono Verde look on your KS Pro wheel, with a big gear in the green hexagon, speed on the left and TC and ABS on the right. A pit page has your fuel, and tail lights in the corners light up when you brake.",
      features: [
        "Shift lights that fill green, then yellow, then red",
        "Big gear in the hexagon, with a red N in neutral",
        "Speed in mph, TC and ABS on the main page",
        "LOW FUEL warning in the hexagon that turns yellow, then red",
        "Tail lights in the bottom corners that light up one by one when you brake",
        "Pit limiter strip across the shift lights",
        "Pit page with fuel in gallons, gallons per lap and laps of fuel left",
        "Laps left turns yellow, then red"
      ],
      pages: [
        { label: "Main", image: "img/dashes/esagono-verde-ks-pro-main.png" },
        { label: "Braking", image: "img/dashes/esagono-verde-ks-pro-brake.png" },
        { label: "Pit", image: "img/dashes/esagono-verde-ks-pro-pit.png" }
      ],
      download: "downloads/esagono-verde-ks-pro.mzdash",
      downloadLabel: "Download for KS Pro",
      size: "698 KB",
      version: "1.0",
      updated: "November 25, 2026",
      history: [
        { version: "1.0", date: "November 25, 2026", note: "First release" }
      ]
    },
    {
      name: "Biturbo KS Pro",
      device: "MOZA KS Pro wheel, 780×248",
      description: "A bold wheel dash with a big gear readout in the middle and the numbers you check most on either side. Switch to the pit page for fuel when it's time to stop.",
      features: [
        "Shift lights that fill teal, then silver, then red",
        "Big gear readout, with a red N in neutral",
        "Speed in mph with a fuel bar underneath",
        "Live delta, TC, ABS and brake bias",
        "Orange pit limiter alert that flashes once when you switch it on",
        "Pit page with fuel in gallons, gallons per lap and laps of fuel left",
        "Laps left turns yellow, then red, with a LOW FUEL warning"
      ],
      pages: [
        { label: "Main", image: "img/dashes/biturbo-ks-pro-main.png" },
        { label: "Pit", image: "img/dashes/biturbo-ks-pro-pit.png" }
      ],
      download: "downloads/biturbo-ks-pro.mzdash",
      downloadLabel: "Download for KS Pro",
      size: "622 KB",
      version: "1.0",
      updated: "November 25, 2026",
      history: [
        { version: "1.0", date: "November 25, 2026", note: "First release" }
      ]
    },
    {
      name: "Rosso CM2",
      device: "MOZA CM2 dash, 1280×720",
      description: "A classic yellow rev dial in the middle, with your timing on the left and fuel, car settings and gaps on the right. The dial glows red at the shift point and amber in the pit lane.",
      features: [
        "Yellow rev dial with a red trail that glows at the shift point",
        "Big gear and speed in mph in the middle of the dial",
        "Position, lap, current, last, best and predicted lap",
        "Live delta with a gauge from -1 to +1 beside it",
        "Fuel in gallons, gallons per lap and a fuel gauge from F to E",
        "Laps of fuel left that turns amber, then red",
        "TC, TC2, ABS, brake bias and gaps to the cars ahead and behind",
        "Engine map dial that lights up the current setting",
        "Pit limiter alert that lights the dial and the PIT button",
        "Flag alerts under the dial"
      ],
      pages: [
        { label: "Race", image: "img/dashes/rosso-cm2-race.png" },
        { label: "Shift point", image: "img/dashes/rosso-cm2-shift.png" },
        { label: "Pit limiter", image: "img/dashes/rosso-cm2-pit.png" }
      ],
      download: "downloads/rosso-cm2.mzdash",
      downloadLabel: "Download for CM2",
      size: "308 KB",
      version: "1.0",
      updated: "November 30, 2026",
      history: [
        { version: "1.0", date: "November 30, 2026", note: "First release" }
      ]
    },
    {
      name: "Tricolore SCV12",
      device: "MOZA ESSENZA SCV12 wheel, 4.3-inch screen",
      description: "A bold wheel dash with an outlined gear and speed in the middle and the tricolore running top to bottom. Everything you need for a stint fits on one screen.",
      features: [
        "Shift lights built into the bands across the top",
        "Big outlined gear with speed in mph underneath",
        "Position and laps completed out of the race total",
        "Current lap, last lap and predicted lap",
        "Live delta with a bar, green when you're faster and red when you're slower",
        "Fuel in gallons with a fuel bar, fuel per lap and laps of fuel left",
        "Gaps to the cars ahead and behind, with their positions",
        "TC, TC2, ABS, brake bias and engine map",
        "Pit limiter alert with hazard stripes across the top"
      ],
      pages: [
        { label: "Race", image: "img/dashes/tricolore-scv12-race.png" },
        { label: "Pit limiter", image: "img/dashes/tricolore-scv12-pit.png" }
      ],
      download: "downloads/tricolore-scv12.mzdash",
      downloadLabel: "Download for SCV12",
      size: "132 KB",
      version: "1.0",
      updated: "November 27, 2026",
      history: [
        { version: "1.0", date: "November 27, 2026", note: "First release" }
      ]
    }
  ]
};
