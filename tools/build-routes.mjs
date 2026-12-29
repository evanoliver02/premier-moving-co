// Builds one page per moving route, plus the home page's route cards, sitemap.xml and robots.txt.
// Edit the ROUTES list below, then run from the project folder:  node tools/build-routes.mjs
import fs from 'node:fs';
import { GUIDES, GUIDE_NAMES, PRICES } from './guides.mjs';
import { CITIES } from './cities.mjs';

const SITE = 'https://premiermovingusa.com'; // change this if you get your own domain
const PHONE = '909-362-1291';
const CALL = '909-362-1291'; // Call Now buttons and the header phone line

// Mileage is approximate driving distance from Los Angeles.
const ROUTES = [
  { slug: 'california-to-texas', state: 'Texas',
    cities: [['Dallas-Fort Worth', 1435], ['Houston', 1550], ['Austin', 1375], ['San Antonio', 1350]],
    intro: 'Texas is one of the most common destinations for Californians, and most of the trip is a long stretch of I-10 or I-20 across the desert.',
    tips: [
      ['Plan around summer heat', 'Both ends of this route get very hot from June through September. Early-morning loading and unloading keeps your crew and your belongings safer.'],
      ['Protect heat-sensitive items', 'Candles, vinyl records, electronics and some medications can be damaged in a hot truck. Keep them with you in the car when you can.'],
      ['Book early for summer', 'Summer and the end of each month are the busiest times to move. Reaching out a few weeks ahead gives you the best choice of dates.'],
    ] },
  { slug: 'california-to-arizona', state: 'Arizona',
    cities: [['Phoenix', 370], ['Scottsdale', 380], ['Tucson', 490], ['Flagstaff', 470]],
    intro: 'Arizona is a short trip from Southern California, so many Phoenix-area moves can be loaded one day and delivered the next.',
    tips: [
      ['Beat the desert heat', 'Phoenix summers regularly pass 110 degrees. We plan early starts so unloading happens before the worst heat of the day.'],
      ['Keep plants and electronics cool', 'Heat inside a truck builds fast in the desert. Plants, wax and electronics travel better in your air-conditioned car.'],
      ['Flagstaff is a different climate', 'Moving to the high country? Flagstaff gets real winter snow, so winter moves there need a little more flexibility.'],
    ] },
  { slug: 'california-to-nevada', state: 'Nevada',
    cities: [['Las Vegas', 270], ['Henderson', 280], ['Reno', 520], ['Carson City', 490]],
    intro: 'Las Vegas is one of the shortest out-of-state moves from Southern California, while Reno sits on the other side of the Sierra.',
    tips: [
      ['Vegas moves are often quick', 'At around 270 miles, many Las Vegas moves are loaded and delivered within a day or two.'],
      ['Watch the weather for Reno', 'Winter storms can bring chain controls to the mountain passes. We keep an eye on the forecast and plan your dates around it.'],
      ['Plan for summer heat', 'Las Vegas summers are extremely hot, so early-morning unloading is the safest plan.'],
    ] },
  { slug: 'california-to-washington', state: 'Washington',
    cities: [['Seattle', 1135], ['Tacoma', 1100], ['Spokane', 1210], ['Vancouver, WA', 970]],
    intro: 'Most Washington moves head straight up I-5, one of the longest single-highway moves on the West Coast.',
    tips: [
      ['Winter mountain passes', 'The Siskiyou Pass on I-5 near the Oregon border can get snow and chain controls in winter. We build a little flexibility into winter schedules.'],
      ['Keep things dry', 'Western Washington is rainy much of the year. Wrapping furniture and mattresses well matters at the unloading end.'],
      ['Spokane is a different route', 'Eastern Washington moves often take inland routes with their own winter weather. We plan the route around the season.'],
    ] },
  { slug: 'california-to-oregon', state: 'Oregon',
    cities: [['Portland', 965], ['Salem', 920], ['Eugene', 860], ['Bend', 820]],
    intro: 'Oregon is a popular move for Californians looking for a slower pace, and most of the trip runs up I-5 through the Central Valley.',
    tips: [
      ['Plan for the Siskiyou Pass', 'Winter snow can bring chain controls near the California-Oregon border. Winter moves get a backup day in the plan.'],
      ['Protect against rain', 'Portland, Salem and Eugene see a lot of rain. Good wrapping keeps wood furniture and mattresses dry on moving day.'],
      ['Bend means mountain weather', 'Central Oregon gets cold, snowy winters, which can affect access to some neighborhoods.'],
    ] },
  { slug: 'california-to-idaho', state: 'Idaho',
    cities: [['Boise', 850], ['Meridian', 860], ['Nampa', 840], ["Coeur d'Alene", 1200]],
    intro: 'Idaho, especially the Boise area, has drawn a steady stream of Californians looking for more space.',
    tips: [
      ['Winter weather is real', 'Boise and northern Idaho get snow and ice. Winter moves need flexible dates and careful planning for icy driveways.'],
      ['New neighborhoods', 'Many Boise-area moves are into brand-new subdivisions. Sharing your new address early helps us plan truck access.'],
      ['Long stretches between towns', 'Much of this route crosses open country, so we plan stops and timing ahead of the trip.'],
    ] },
  { slug: 'california-to-florida', state: 'Florida',
    cities: [['Orlando', 2510], ['Tampa', 2500], ['Jacksonville', 2400], ['Miami', 2730]],
    intro: 'Florida is a true cross-country move, more than 2,000 miles from coast to coast, so planning ahead makes a big difference.',
    tips: [
      ['Hurricane season', 'Atlantic hurricane season runs June 1 to November 30. We watch the forecast and keep you updated if a storm affects delivery.'],
      ['Humidity and wood furniture', 'Florida humidity is hard on wood and leather. Good wrapping and quick unloading help protect them.'],
      ['Give yourself time', 'A cross-country move takes several days on the road. Plan your travel so you arrive before your belongings do.'],
    ] },
  { slug: 'california-to-tennessee', state: 'Tennessee',
    cities: [['Nashville', 2000], ['Knoxville', 2170], ['Memphis', 1800], ['Chattanooga', 2080]],
    intro: 'Tennessee has become a favorite for families and retirees leaving California, and Nashville leads the way.',
    tips: [
      ['Summer humidity and storms', 'Tennessee summers are hot and humid with afternoon thunderstorms. Wrapping and a dry unloading plan protect your things.'],
      ['Hills and driveways', 'Parts of Knoxville and Chattanooga are hilly. Telling us about steep driveways or narrow roads helps us plan the truck.'],
      ['Plan the long drive', 'This is a multi-day trip, so we set your pickup and delivery windows up front.'],
    ] },
  { slug: 'california-to-colorado', state: 'Colorado',
    cities: [['Denver', 1020], ['Colorado Springs', 1050], ['Fort Collins', 1080], ['Aurora', 1030]],
    intro: 'Colorado moves cross the desert and climb into the Rockies, so the season you move in matters.',
    tips: [
      ['Mountain weather', 'Snow can hit the Front Range from fall through spring. Winter moves get flexible dates and a careful route.'],
      ['Higher altitude', 'Denver sits at a mile high. Unloading takes a little more out of everyone, so we pace the day.'],
      ['Dry air', 'Colorado air is very dry, which can affect pianos and wood instruments. Ask us how to prepare them.'],
    ] },
  { slug: 'california-to-georgia', state: 'Georgia',
    cities: [['Atlanta', 2170], ['Alpharetta', 2190], ['Athens', 2230], ['Savannah', 2420]],
    intro: 'Georgia, led by the Atlanta metro, is one of the busiest long-distance moving destinations in the country.',
    tips: [
      ['Plan for Atlanta traffic', 'Atlanta traffic can slow a delivery day. We plan arrival times around rush hour when we can.'],
      ['Heat, humidity and storms', 'Georgia summers are hot and humid with afternoon thunderstorms. Wrapping furniture well keeps it dry at unloading.'],
      ['A true cross-country trip', 'At more than 2,000 miles, this move takes several days on the road, so we set clear pickup and delivery windows up front.'],
    ] },
  { slug: 'california-to-utah', state: 'Utah',
    cities: [['Salt Lake City', 690], ['Provo', 650], ['St. George', 390], ['Ogden', 725]],
    intro: 'Utah is a straight shot up I-15 from Southern California, with St. George just a few hours past Las Vegas.',
    tips: [
      ['Winter on the Wasatch Front', 'Salt Lake City, Provo and Ogden get snow in winter. Winter moves need flexible dates and a plan for icy driveways.'],
      ['St. George heat', 'Southern Utah summers are desert-hot, so early-morning unloading is the safest plan.'],
      ['Shorter than it looks', 'Most of the trip is one highway, so many Utah moves can be delivered within a few days.'],
    ] },
  { slug: 'california-to-north-carolina', state: 'North Carolina',
    cities: [['Charlotte', 2400], ['Raleigh', 2550], ['Durham', 2540], ['Greensboro', 2480]],
    intro: 'North Carolina, especially Charlotte and the Raleigh-Durham area, is one of the fastest-growing destinations for long-distance moves.',
    tips: [
      ['Humidity and summer storms', 'Hot, humid summers and afternoon storms are common. Good wrapping keeps furniture protected at unloading.'],
      ['Hurricane season on the coast', 'Storms can reach inland North Carolina from June to November. We keep you updated if weather affects delivery.'],
      ['A true cross-country trip', 'With 2,400+ miles to cover, setting clear pickup and delivery windows up front keeps everyone on the same page.'],
    ] },
  { slug: 'california-to-new-york', state: 'New York',
    cities: [['New York City', 2790], ['Buffalo', 2550], ['Rochester', 2620], ['Albany', 2830]],
    intro: 'New York is about as far as a move from Southern California gets, coast to coast across the whole country.',
    tips: [
      ['Plan for city access', 'Many New York City buildings need a reserved elevator, a certificate of insurance and set move-in hours. Ask your building for its rules early and share them with us.'],
      ['Parking takes planning', 'Street parking for a moving truck is hard to find in the city. Knowing where the truck can stop helps delivery day go smoothly.'],
      ['Upstate winters', 'Buffalo, Rochester and Albany get heavy snow. Winter moves upstate need flexible dates and a plan for icy walkways.'],
    ] },
  { slug: 'california-to-south-carolina', state: 'South Carolina',
    cities: [['Charleston', 2470], ['Columbia', 2370], ['Greenville', 2240], ['Myrtle Beach', 2530]],
    intro: 'South Carolina draws Californians with its coastline, mild winters and lower cost of living, from Greenville to Charleston.',
    tips: [
      ['Hurricane season on the coast', 'Charleston and Myrtle Beach can see storms from June through November. We watch the forecast and keep you updated about delivery.'],
      ['Humidity is hard on furniture', 'Hot, humid summers can affect wood and leather. Good wrapping and quick unloading protect them.'],
      ['A true cross-country trip', 'At well over 2,000 miles, this move takes several days on the road, so we set clear pickup and delivery windows up front.'],
    ] },
  { slug: 'california-to-oklahoma', state: 'Oklahoma',
    cities: [['Oklahoma City', 1330], ['Tulsa', 1440], ['Norman', 1320], ['Edmond', 1345]],
    intro: 'Oklahoma is mostly a straight run east on I-40, making Oklahoma City one of the simpler long-distance moves from Southern California.',
    tips: [
      ['Spring storm season', 'Spring brings severe thunderstorms to Oklahoma. We keep an eye on the weather and adjust delivery timing if a storm rolls through.'],
      ['Summer heat on I-40', 'The drive crosses the desert and the plains, both hot in summer. Keep heat-sensitive items with you in the car.'],
      ['Room to spread out', 'Many Oklahoma moves are into larger homes. Tell us which rooms things go to so unloading is quick.'],
    ] },
  { slug: 'california-to-montana', state: 'Montana',
    cities: [['Bozeman', 1060], ['Missoula', 1160], ['Billings', 1200], ['Helena', 1180]],
    intro: 'Montana moves head north on I-15 through Utah and Idaho, ending in some of the most open country in the West.',
    tips: [
      ['Winter comes early', 'Snow can arrive in Montana by October and last into spring. Winter moves get flexible dates and a careful route.'],
      ['Long drives between towns', 'Much of this route crosses open country with few services, so we plan stops and timing before the trip.'],
      ['Rural and mountain driveways', 'Gravel roads and steep driveways are common. Telling us about access ahead of time helps us plan the truck.'],
    ] },
  { slug: 'california-to-alabama', state: 'Alabama',
    cities: [['Birmingham', 2050], ['Huntsville', 2080], ['Mobile', 1950], ['Montgomery', 2080]],
    intro: 'Alabama moves usually head east on I-10 or I-20, with Huntsville, Birmingham and Mobile the most common stops.',
    tips: [
      ['Heat, humidity and storms', 'Alabama summers are hot and humid with afternoon storms. Wrapping furniture well keeps it dry at unloading.'],
      ['Gulf Coast hurricane season', 'Mobile can see storms from June through November. We keep you updated if weather affects delivery.'],
      ['Plan the long drive', 'At around 2,000 miles, this is a multi-day trip, so we set your pickup and delivery windows up front.'],
    ] },
  { slug: 'california-to-missouri', state: 'Missouri',
    cities: [['Kansas City', 1620], ['St. Louis', 1840], ['Springfield', 1600], ['Columbia', 1740]],
    intro: 'Missouri sits right in the middle of the country, with Kansas City and St. Louis at either end of the state.',
    tips: [
      ['Four real seasons', 'Missouri has cold, icy winters and hot, humid summers. Spring and fall are the easiest times to move.'],
      ['Spring storms', 'Severe thunderstorms are common in spring. We watch the forecast and adjust delivery timing when needed.'],
      ['Older homes and stairs', 'Many St. Louis and Kansas City homes have narrow stairways and basements. Let us know so we bring the right crew.'],
    ] },
  { slug: 'california-to-new-mexico', state: 'New Mexico',
    cities: [['Albuquerque', 790], ['Santa Fe', 850], ['Las Cruces', 780], ['Rio Rancho', 800]],
    intro: 'New Mexico is a fairly short long-distance move from Southern California, with Albuquerque about a day and a half away by truck.',
    tips: [
      ['High desert climate', 'Albuquerque and Santa Fe sit at high altitude, with hot summer days and cold winter nights. Plan unloading for the cooler part of the day.'],
      ['Santa Fe winters', 'Santa Fe gets real snow in winter. Winter moves there need a little more flexibility on dates.'],
      ['Dry air', 'Very dry air can affect pianos and wood instruments. Ask us how to prepare them for the move.'],
    ] },
];

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const miles = n => n.toLocaleString('en-US');
const ICON_PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.81.35 1.6.68 2.34a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.74-1.25a2 2 0 0 1 2.11-.45c.74.33 1.53.56 2.34.68A2 2 0 0 1 22 16.92z"/></svg>';
const ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';
const SERVICE = ['Moves to any state', 'Loading &amp; unloading', 'Furniture wrapped &amp; protected', 'Reliable scheduling', 'One point of contact', 'Personalized moving plan'];

function page(r) {
  const title = `California to ${r.state} Movers | Premier Moving Co.`;
  const desc = `Moving from California to ${r.state}? Premier Moving Co. moves families to ${r.cities.slice(0, 2).map(c => c[0]).join(', ')} and more. Call Derek for a free quote.`;
  const others = ROUTES.filter(o => o !== r).map(o => `<a href="../${o.slug}/">California to ${esc(o.state)}</a>`).join('\n        ');
  const faqs = [
    [`How long does a move from California to ${r.state} take?`, `It depends on the distance, the size of your home and your dates. ${r.state} is roughly ${miles(Math.min(...r.cities.map(c => c[1])))} to ${miles(Math.max(...r.cities.map(c => c[1])))} miles from Los Angeles. Derek will give you a clear pickup and delivery plan with your quote.`],
    [`How much does it cost to move to ${r.state}?`, 'Every move is priced on its own: home size, distance, date and any extra help like packing. Call or text Derek, or send the quote form, for a free, no-pressure price.'],
    ['Do you move from other states too?', `Yes. We move people state to state anywhere in the country, not only from California. Moving to ${r.state} from somewhere else? Just ask.`],
  ];
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return shell({ title, desc, slug: r.slug, ld: [faqLd], main: `<section class="page-hero on-dark">
  <div class="wrap">
    <p class="crumbs"><a href="../">Home</a> / <a href="../#routes">Popular Routes</a> / California to ${esc(r.state)}</p>
    <div class="eyebrow">State-to-State Moving</div>
    <h1>California to ${esc(r.state)} Movers</h1>
    <p class="lead">${esc(r.intro)} Premier Moving Co. is a family-owned mover that makes the trip simple, organized and well-communicated.</p>
    <div class="actions">
      <a href="tel:${CALL}" class="btn-cta">${ICON_PHONE} Call Now: ${CALL}</a>
      <a href="../#quote" class="text-link">Or get a free quote online</a>
    </div>
  </div>
</section>

<section class="route-body">
  <div class="wrap split">
    <div>
      <h2>Popular cities we move to in ${esc(r.state)}</h2>
      <table class="city-table">
        <thead><tr><th scope="col">City</th><th scope="col">From Los Angeles</th></tr></thead>
        <tbody>
          ${r.cities.map(([c, m]) => `<tr><td>${esc(c)}</td><td>About ${miles(m)} miles</td></tr>`).join('\n          ')}
        </tbody>
      </table>
      <p class="small-note">Driving distances are approximate. Moving somewhere else in ${esc(r.state)}? We go anywhere in the state.</p>
    </div>
    <div>
      <h2>What to know about this move</h2>
      <ul class="tips">
        ${r.tips.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('\n        ')}
      </ul>
    </div>
  </div>
</section>

<section class="service on-dark">
  <div class="wrap oos-grid">
    <div>
      <div class="eyebrow">Our Specialty</div>
      <h2>Your move to ${esc(r.state)}, handled from start to finish</h2>
      <ul class="check-list">
        ${SERVICE.map(s => `<li>${ICON_CHECK}${s}</li>`).join('\n        ')}
      </ul>
    </div>
    <div class="route-card">
      <div class="eyebrow">How We Move You</div>
      <ol class="route-line">
        <li class="route-stop"><div class="rlabel">Step 1</div><div class="rplace">Personalized Moving Plan</div><p class="rdesc">Built around your dates, home size and destination</p></li>
        <li class="route-stop"><div class="rlabel">Step 2</div><div class="rplace">Direct Team Communication</div><p class="rdesc">A clear point of contact from booking to delivery</p></li>
        <li class="route-stop end"><div class="rlabel">Step 3</div><div class="rplace">Careful Delivery in ${esc(r.state)}</div><p class="rdesc">Unloaded and placed with the same care as day one</p></li>
      </ol>
    </div>
  </div>
</section>

<section class="faq">
  <div class="wrap">
    <div class="sec-head">
      <div class="eyebrow">Questions</div>
      <h2>Moving to ${esc(r.state)}: common questions</h2>
    </div>
    <div class="faq-list">
      ${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n      ')}
    </div>
    <div class="sec-head" style="margin:56px auto 18px">
      <h2 style="font-size:1.4rem">Other routes we move</h2>
    </div>
    <div class="more-routes">
        ${others}
    </div>
  </div>
</section>

<section class="final-cta on-dark" aria-labelledby="finalCtaTitle">
  <div class="wrap">
    <h2 id="finalCtaTitle">Moving to ${esc(r.state)}? Talk to Derek Today.</h2>
    <p>Get a free, no-pressure quote for your move.</p>
    <a href="tel:${CALL}" class="btn-cta">${ICON_PHONE} Call Now: ${CALL}</a>
    <p class="alt">Prefer to text? <a href="sms:${PHONE}">Text Derek</a> or <a href="../#quote">fill out the quote form</a>.</p>
  </div>
</section>
` });
}

// Shared page frame: head, header, footer and mobile call bar
function shell({ title, desc, slug, ld, main, scripts = '' }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}/${slug}/">
<meta name="theme-color" content="#4A1017">
<link rel="icon" type="image/png" href="../logo.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Premier Moving Co.">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../styles.css">
<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};</script>
<script defer src="/_vercel/insights/script.js"></script>
${ld.map(j => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>

<header id="siteHeader">
  <div class="topbar">
    <div class="topbar-inner">
      <a href="tel:${CALL}" class="topbar-link topbar-phone">${ICON_PHONE}<span>${CALL}</span><span class="nav-quote">&ldquo;Speak with Derek today!&rdquo;</span></a>
      <a href="mailto:pmovingco@gmail.com" class="topbar-link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h16v16H4z"/><path d="M4 6l8 7 8-7"/></svg><span>pmovingco@gmail.com</span></a>
    </div>
  </div>
  <div class="nav-row">
    <a href="../" class="logo"><img src="../logo.png" width="284" height="284" alt="" class="logo-img"><span class="logo-text">PREMIER <span>MOVING CO.</span></span></a>
    <button class="menu-btn" id="menuBtn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks">
      <svg class="icon-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      <svg class="icon-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <div class="nav-right">
      <nav class="nav-links" id="navLinks" aria-label="Main">
        <a href="../realtor-rewards/">Realtor Rewards</a>
        <a href="../#routes">Popular Routes</a>
        <a href="../southern-california-local-movers/">Local Moves</a>
        <a href="../#reviews">Reviews</a>
      </nav>
      <a href="tel:${CALL}" class="btn-cta small">${ICON_PHONE} Call Now</a>
    </div>
  </div>
</header>

<main>
${main}</main>

<footer>
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        <img src="../logo.png" width="284" height="284" alt="" loading="lazy">
        <div>Premier Moving Co.<small>Local Southern California moves and state-to-state moves anywhere in the country</small></div>
      </div>
      <div class="footer-col">
        <h3>Explore</h3>
        <ul>
          <li><a href="../realtor-rewards/">Realtor Rewards</a></li>
          <li><a href="../#routes">Popular Routes</a></li>
          <li><a href="../southern-california-local-movers/">Local Moves</a></li>
          <li><a href="../#reviews">Reviews</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3>Services</h3>
        <ul>
          <li><a href="../moving-labor/">Moving Labor</a></li>
          <li><a href="../truck-loading-help/">Truck Loading Help</a></li>
          <li><a href="../long-distance-movers/">Long Distance Moving</a></li>
          <li><a href="../moving-cost/">Moving Cost</a></li>
          <li><a href="../moving-out-of-california/">Moving Out of California</a></li>
          <li><a href="../pods-loading-help/">PODS Loading Help</a></li>
          <li><a href="../packing-and-furniture-protection/">Packing Services</a></li>
          <li><a href="../apartment-movers/">Apartment Movers</a></li>
          <li><a href="../same-day-movers/">Same-Day Movers</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3>Contact</h3>
        <ul>
          <li><a href="tel:${CALL}">${CALL}</a></li>
          <li><a href="mailto:pmovingco@gmail.com">pmovingco@gmail.com</a></li>
        </ul>
      </div>
    </div>
    <p class="footer-bottom">&copy; <span id="yr">2026</span> Premier Moving Co. All rights reserved.</p>
  </div>
</footer>

<div class="mobile-bar">
  <a href="tel:${CALL}" class="btn-cta">${ICON_PHONE} Call Now</a>
</div>

<script>
  (function(){
    var header = document.getElementById('siteHeader');
    function setHeaderHeight(){ document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px'); }
    setHeaderHeight();
    window.addEventListener('resize', setHeaderHeight);
    var menuBtn = document.getElementById('menuBtn');
    var navLinks = document.getElementById('navLinks');
    function setOpen(open){
      navLinks.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      setHeaderHeight();
    }
    menuBtn.addEventListener('click', function(){ setOpen(!navLinks.classList.contains('open')); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && navLinks.classList.contains('open')){ setOpen(false); menuBtn.focus(); } });
    window.addEventListener('resize', function(){ if(window.innerWidth > 1000) setOpen(false); });
    document.getElementById('yr').textContent = new Date().getFullYear();
  })();
</script>
${scripts}</body>
</html>
`;
}

// Southern California local moving page
const LOCAL_SLUG = 'southern-california-local-movers';
const AREAS = [
  ['Los Angeles County', 'Los Angeles, Long Beach, Pasadena, Pomona, Santa Clarita'],
  ['Orange County', 'Anaheim, Irvine, Santa Ana, Huntington Beach, Fullerton'],
  ['Riverside County', 'Riverside, Corona, Eastvale, Temecula, Murrieta'],
  ['San Bernardino County', 'Rancho Cucamonga, Ontario, Fontana, Upland, Redlands'],
  ['San Diego County', 'San Diego, Oceanside, Escondido, Carlsbad, Chula Vista'],
  ['Ventura County', 'Ventura, Oxnard, Thousand Oaks, Simi Valley, Camarillo'],
];
const LOCAL_SERVICES = ['Home &amp; apartment moves', 'Loading &amp; unloading help', 'Rental trucks, PODS &amp; containers', 'Furniture wrapped &amp; protected', 'Reliable, on-time crews', 'One point of contact'];

function localPage() {
  const title = 'Southern California Local Movers | Premier Moving Co.';
  const desc = 'Local movers across Southern California: home and apartment moves plus loading and unloading help. Family-owned Premier Moving Co. Call Derek for your quote today.';
  const callBtn = `<a href="tel:${CALL}" class="btn-cta">${ICON_PHONE} Call Derek for Your Quote Today</a>`;
  const faqs = [
    ['Do you do local moves in Southern California?', 'Yes. We handle local moves anywhere in Southern California, from Los Angeles and Orange County to the Inland Empire, San Diego and Ventura County.'],
    ['Can you just load or unload my rental truck or container?', 'Yes. If you already have a rental truck, PODS or storage container, our crew can load it, unload it, or both. Call Derek to set it up.'],
    ['How much does a local move cost?', 'It depends on the size of your home, how many movers you need and how long the job takes. Call Derek for your free, no-pressure quote today.'],
    ['How soon can you move me?', 'Call as early as you can, especially for weekends and the end of the month. When our schedule allows, we can often help on short notice too.'],
  ];
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const bizLd = { '@context': 'https://schema.org', '@type': 'MovingCompany', name: 'Premier Moving Co.', url: `${SITE}/${LOCAL_SLUG}/`, telephone: `+1-${CALL}`, email: 'pmovingco@gmail.com', image: `${SITE}/logo.png`,
    areaServed: AREAS.map(([county]) => ({ '@type': 'AdministrativeArea', name: `${county}, CA` })) };
  return shell({ title, desc, slug: LOCAL_SLUG, ld: [bizLd, faqLd], main: `<section class="page-hero page-hero-compact on-dark">
  <div class="wrap">
    <p class="crumbs"><a href="../">Home</a> / Local Moves</p>
    <div class="eyebrow">Southern California Local Moving</div>
    <h1>Local Movers in Southern California</h1>
    <p class="lead">Family-owned movers for full local moves, or just loading and unloading your truck.</p>
    <div class="actions">
      ${callBtn}
      <a href="#book" class="text-link">Or book online in 2 minutes</a>
    </div>
  </div>
</section>

<section class="local-band" id="book">
  <div class="wrap">
    <div class="local-head">
      <div class="local-head-text">
        <h2>Book Local Moving Help</h2>
        <p>Pick a service and a date. Derek will call or text to confirm.</p>
      </div>
    </div>
    <!-- Step-by-step booking form, built by local-booking.js (hourly rates are set at the top of that file) -->
    <div data-local-booking></div>
    <noscript><p class="routes-note">Call or text Derek at <a href="tel:${CALL}">${CALL}</a> to book local moving help.</p></noscript>
  </div>
</section>
<script src="../local-booking.js" defer></script>
<script src="../referral.js" defer></script>

<section class="route-body">
  <div class="wrap split">
    <div>
      <h2>Where we move locally</h2>
      <table class="city-table">
        <thead><tr><th scope="col">County</th><th scope="col">Including</th></tr></thead>
        <tbody>
          ${AREAS.map(([c, list]) => `<tr><td>${esc(c)}</td><td>${esc(list)}</td></tr>`).join('\n          ')}
        </tbody>
      </table>
      <h3 class="sub-h">Popular cities</h3>
      <ul class="area-chips links">
        ${CITIES.map(c => `<li><a href="../${citySlug(c)}/">${esc(c.name)}</a></li>`).join('')}
      </ul>
      <p class="small-note">Don't see your city? If it's in Southern California, we can help. Just ask.</p>
    </div>
    <div>
      <h2>Local moves made simple</h2>
      <ul class="tips">
        <li><b>Full local moves</b><span>We load your home, wrap and protect your furniture, and unload and place everything at your new place.</span></li>
        <li><b>Loading &amp; unloading help</b><span>Already have a rental truck, PODS or storage container? Our crew can load it, unload it, or both.</span></li>
        <li><b>One call gets it booked</b><span>Tell Derek where you're moving from and to, and he'll give you a clear, no-pressure quote.</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="service on-dark">
  <div class="wrap oos-grid">
    <div>
      <div class="eyebrow">What We Do</div>
      <h2>Your local move, handled with care</h2>
      <ul class="check-list">
        ${LOCAL_SERVICES.map(s => `<li>${ICON_CHECK}${s}</li>`).join('\n        ')}
      </ul>
    </div>
    <div class="route-card">
      <div class="eyebrow">How It Works</div>
      <ol class="route-line">
        <li class="route-stop"><div class="rlabel">Step 1</div><div class="rplace">Call Derek</div><p class="rdesc">Tell us your addresses, home size and moving date</p></li>
        <li class="route-stop"><div class="rlabel">Step 2</div><div class="rplace">Get Your Quote</div><p class="rdesc">A clear, no-pressure price for your move</p></li>
        <li class="route-stop end"><div class="rlabel">Step 3</div><div class="rplace">Moving Day</div><p class="rdesc">Our crew loads, moves and unloads with care</p></li>
      </ol>
    </div>
  </div>
</section>

<section class="faq">
  <div class="wrap">
    <div class="sec-head">
      <div class="eyebrow">Questions</div>
      <h2>Local moving: common questions</h2>
    </div>
    <div class="faq-list">
      ${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n      ')}
    </div>
    <div class="sec-head" style="margin:56px auto 18px">
      <h2 style="font-size:1.4rem">Moving out of state instead?</h2>
    </div>
    <div class="more-routes">
        ${ROUTES.map(o => `<a href="../${o.slug}/">California to ${esc(o.state)}</a>`).join('\n        ')}
    </div>
  </div>
</section>

<section class="final-cta on-dark" aria-labelledby="finalCtaTitle">
  <div class="wrap">
    <h2 id="finalCtaTitle">Moving Locally? Call Derek for Your Quote Today.</h2>
    <p>Free, no-pressure quotes for local moves anywhere in Southern California.</p>
    ${callBtn}
    <p class="alt">Prefer to text? <a href="sms:${PHONE}">Text Derek</a> or <a href="../#quote">fill out the quote form</a>.</p>
  </div>
</section>
` });
}

fs.mkdirSync(LOCAL_SLUG, { recursive: true });
fs.writeFileSync(`${LOCAL_SLUG}/index.html`, localPage());

// Route pages
for (const r of ROUTES) {
  fs.mkdirSync(r.slug, { recursive: true });
  fs.writeFileSync(`${r.slug}/index.html`, page(r));
}

// Service and guide pages (content in tools/guides.mjs)
const stripTags = h => h.replace(/<[^>]+>/g, '');
function guidePage(g) {
  const url = `${SITE}/${g.slug}/`;
  const provider = { '@type': 'MovingCompany', name: 'Premier Moving Co.', url: SITE + '/', telephone: '+1-909-362-1291', image: SITE + '/logo.png' };
  const ld = [
    g.article
      ? { '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.desc, url, image: SITE + '/logo.png', author: { '@type': 'Organization', name: 'Premier Moving Co.' }, publisher: { '@type': 'Organization', name: 'Premier Moving Co.', logo: { '@type': 'ImageObject', url: SITE + '/logo.png' } }, dateModified: new Date().toISOString().slice(0, 10) }
      : { '@context': 'https://schema.org', '@type': 'Service', name: g.h1, description: g.desc, url, provider, areaServed: { '@type': 'State', name: 'California' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: g.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: stripTags(a) } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: g.crumb, item: url }] },
  ];
  const routeLinks = ROUTES.map(r => `<a href="../${r.slug}/">California to ${esc(r.state)}</a>`).join('\n        ');
  const booking = g.booking ? `
<section class="local-band" id="book">
  <div class="wrap">
    <div class="local-head">
      <div class="local-head-text">
        <h2>Book Online in 2 Minutes</h2>
        <p>Pick a service and a date. Derek will call or text to confirm.</p>
      </div>
    </div>
    <div data-local-booking></div>
    <noscript><p class="routes-note">Call or text Derek at <a href="tel:${PHONE}">${PHONE}</a> to book.</p></noscript>
  </div>
</section>
<script src="../local-booking.js" defer></script>
<script src="../referral.js" defer></script>
` : '';
  return shell({ title: g.title, desc: g.desc, slug: g.slug, ld, main: `<section class="page-hero page-hero-compact on-dark">
  <div class="wrap">
    <p class="crumbs"><a href="../">Home</a> / ${esc(g.crumb)}</p>
    <div class="eyebrow">${esc(g.eyebrow)}</div>
    <h1>${esc(g.h1)}</h1>
    <p class="lead">${esc(g.lead)}</p>
    <div class="actions">
      <a href="tel:${CALL}" class="btn-cta">${ICON_PHONE} Call Derek: ${CALL}</a>
      ${g.booking ? '<a href="#book" class="text-link">Or book online in 2 minutes</a>' : `<a href="sms:${PHONE}" class="text-link">Or text Derek for a quote</a>`}
    </div>
  </div>
</section>
${booking}
<section class="route-body">
  <div class="wrap prose">
${g.sections.map(sec => `    <h2>${esc(sec.h2)}</h2>${sec.html.replace('ROUTE_LINKS', routeLinks)}`).join('\n')}
  </div>
</section>

<section class="faq">
  <div class="wrap">
    <div class="sec-head">
      <div class="eyebrow">Questions</div>
      <h2>Common questions</h2>
    </div>
    <div class="faq-list">
      ${g.faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('\n      ')}
    </div>
    <div class="sec-head" style="margin:56px auto 18px">
      <h2 style="font-size:1.4rem">Related pages</h2>
    </div>
    <div class="more-routes">
        ${g.related.map(sl => `<a href="../${sl}/">${esc(GUIDE_NAMES[sl] || sl)}</a>`).join('\n        ')}
    </div>
  </div>
</section>

<section class="final-cta on-dark" aria-labelledby="finalCtaTitle">
  <div class="wrap">
    <h2 id="finalCtaTitle">${esc(g.ctaTitle)}</h2>
    <p>${esc(g.ctaText)}</p>
    <a href="tel:${CALL}" class="btn-cta">${ICON_PHONE} Call Now: ${CALL}</a>
    <p class="alt">Prefer to text? <a href="sms:${PHONE}">Text Derek</a> or <a href="../#quote">fill out the quote form</a>.</p>
  </div>
</section>
` });
}
for (const g of GUIDES) {
  fs.mkdirSync(g.slug, { recursive: true });
  fs.writeFileSync(`${g.slug}/index.html`, guidePage(g));
}


// City pages (content in tools/cities.mjs)
const CITY_BY = Object.fromEntries(CITIES.map(c => [c.slug, c]));
function citySlug(c) { return 'movers-' + c.slug; }
const SERVICE_LINKS = [['moving-labor', 'Hourly moving labor'], ['truck-loading-help', 'Truck loading help'], ['pods-loading-help', 'PODS & container loading'], ['packing-and-furniture-protection', 'Packing & furniture wrapping'], ['apartment-movers', 'Apartment moves'], ['same-day-movers', 'Same-day moves'], ['long-distance-movers', 'Long distance moves']];
function cityPage(c) {
  const slug = citySlug(c), url = `${SITE}/${slug}/`;
  const where = c.kind === 'county' ? c.name : `${c.name}, CA`;
  const { RATES, MIN } = PRICES;
  const r2 = RATES[2], r3 = RATES[3], r4 = RATES[4];
  const title = `Movers in ${where} | Premier Moving Co.`;
  const desc = `Local movers in ${where}: full moves, truck and PODS loading help and moves out of state. 2 movers from $${r2}/hr. Book online or call Derek: ${CALL}.`;
  const areaWord = c.kind === 'county' ? 'cities' : 'neighborhoods';
  const someAreas = c.areas.slice(0, 4).join(', ');
  const faqs = [
    [`How much do movers cost in ${c.name}?`, `Our ${c.name} moving crews are $${r2}/hour for 2 movers, $${r3}/hour for 3 movers and $${r4}/hour for 4 movers, with a ${MIN}-hour minimum. Derek confirms your price by text before moving day.`],
    [`Which ${areaWord} do you serve in ${c.name}?`, `All of ${c.name}, including )} and ${c.areas[c.areas.length - 1]}.`],
    [`Can you just load or unload my rental truck or PODS in ${c.name}?`, 'Yes. If you already have a rental truck, PODS or other moving container, our crew can load it, unload it, or both, billed by the hour.'],
    [`Do you move people from ${c.name} to other states?`, 'Yes. We load your home, wrap and protect your furniture, and deliver and unload at your new home in any state. Call Derek for a free quote.'],
  ];
  const ld = [
    { '@context': 'https://schema.org', '@type': 'MovingCompany', name: 'Premier Moving Co.', url, telephone: `+1-${CALL}`, email: 'pmovingco@gmail.com', image: `${SITE}/logo.png`, priceRange: '$',
      areaServed: c.kind === 'county' ? { '@type': 'AdministrativeArea', name: `${c.name}, CA` } : { '@type': 'City', name: c.name, containedInPlace: { '@type': 'AdministrativeArea', name: `${c.county}, CA` } } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Local Moves', item: `${SITE}/${LOCAL_SLUG}/` }, { '@type': 'ListItem', position: 3, name: `Movers in ${c.name}`, item: url }] },
  ];
  const nearby = c.nearby.map(s => CITY_BY[s]).filter(Boolean);
  const others = CITIES.filter(o => o !== c && !c.nearby.includes(o.slug));
  const callBtn = `<a href="tel:${CALL}" class="btn-cta">${ICON_PHONE} Call Derek: ${CALL}</a>`;
  return shell({ title, desc, slug, ld, main: `<section class="page-hero page-hero-compact on-dark">
  <div class="wrap">
    <p class="crumbs"><a href="../">Home</a> / <a href="../${LOCAL_SLUG}/">Local Moves</a> / ${esc(c.name)}</p>
    <div class="eyebrow">${esc(c.county)} Movers</div>
    <h1>Movers in ${esc(where)}</h1>
    <p class="lead">Family-owned movers serving ${esc(someAreas)} and all of ${esc(c.name)}. 2 movers from $${r2}/hour.</p>
    <div class="actions">
      ${callBtn}
      <a href="#book" class="text-link">Or book online in 2 minutes</a>
    </div>
  </div>
</section>

<section class="local-band" id="book">
  <div class="wrap">
    <div class="local-head">
      <div class="local-head-text">
        <h2>Book Your ${esc(c.name)} Move</h2>
        <p>Pick a service and a date. Derek will call or text to confirm.</p>
      </div>
    </div>
    <div data-local-booking></div>
    <noscript><p class="routes-note">Call or text Derek at <a href="tel:${CALL}">${CALL}</a> to book.</p></noscript>
  </div>
</section>
<script src="../local-booking.js" defer></script>
<script src="../referral.js" defer></script>

<section class="route-body">
  <div class="wrap split">
    <div>
      <h2>Moving in ${esc(c.name)}</h2>
      <p>${esc(c.intro)}</p>
      <h3 class="sub-h">${c.kind === 'county' ? 'Cities we serve' : 'Neighborhoods we serve'}</h3>
      <ul class="area-chips">
        ${c.areas.map(a => `<li>${esc(a)}</li>`).join('')}
      </ul>
      <h3 class="sub-h">${esc(c.name)} moving rates</h3>
      <table class="city-table rate-table">
        <thead><tr><th scope="col">Crew</th><th scope="col">Hourly rate</th><th scope="col">${MIN}-hour minimum</th></tr></thead>
        <tbody>
          ${Object.entries(RATES).filter(([, v]) => v > 0).map(([n, v]) => `<tr><td>${n} movers</td><td>$${v}/hour</td><td>$${v * MIN}</td></tr>`).join('\n          ')}
        </tbody>
      </table>
    </div>
    <div>
      <h2>Tips for moving in ${esc(c.name)}</h2>
      <ul class="tips">
        ${c.tips.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('\n        ')}
      </ul>
      <h3 class="sub-h">Services in ${esc(c.name)}</h3>
      <ul class="area-chips links">
        ${SERVICE_LINKS.map(([s, n]) => `<li><a href="../${s}/">${esc(n)}</a></li>`).join('')}
      </ul>
    </div>
  </div>
</section>

<section class="faq">
  <div class="wrap">
    <div class="sec-head">
      <div class="eyebrow">Questions</div>
      <h2>Moving in ${esc(c.name)}: common questions</h2>
    </div>
    <div class="faq-list">
      ${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n      ')}
    </div>
    <div class="sec-head" style="margin:56px auto 18px">
      <h2 style="font-size:1.4rem">Nearby areas we serve</h2>
    </div>
    <div class="more-routes">
        ${nearby.map(o => `<a href="../${citySlug(o)}/">Movers in ${esc(o.name)}</a>`).join('\n        ')}
        ${others.slice(0, 4).map(o => `<a href="../${citySlug(o)}/">Movers in ${esc(o.name)}</a>`).join('\n        ')}
        <a href="../${LOCAL_SLUG}/">All of Southern California</a>
    </div>
    <div class="sec-head" style="margin:40px auto 18px">
      <h2 style="font-size:1.4rem">Moving out of state from ${esc(c.name)}?</h2>
    </div>
    <div class="more-routes">
        ${ROUTES.slice(0, 8).map(o => `<a href="../${o.slug}/">${esc(c.name)} to ${esc(o.state)}</a>`).join('\n        ')}
        <a href="../long-distance-movers/">Any other state</a>
    </div>
  </div>
</section>

<section class="final-cta on-dark" aria-labelledby="finalCtaTitle">
  <div class="wrap">
    <h2 id="finalCtaTitle">Moving in ${esc(c.name)}? Call Derek Today.</h2>
    <p>Free, no-pressure quotes for local and long-distance moves.</p>
    <a href="tel:${CALL}" class="btn-cta">${ICON_PHONE} Call Now: ${CALL}</a>
    <p class="alt">Prefer to text? <a href="sms:${PHONE}">Text Derek</a> or <a href="../#quote">fill out the quote form</a>.</p>
  </div>
</section>
` });
}
for (const c of CITIES) {
  fs.mkdirSync(citySlug(c), { recursive: true });
  fs.writeFileSync(`${citySlug(c)}/index.html`, cityPage(c));
}

// Realtor Rewards page: sign-up form, and each agent's QR code (referral.js)
const REWARDS_SLUG = 'realtor-rewards';
const REWARDS_SECTION = `<section class="how rewards on-dark" id="realtor-rewards">
  <div class="wrap rewards-grid">
    <div class="rewards-pitch">
      <div class="rewards-top">
        <img src="../logo.png" alt="" width="96" height="96">
        <div class="eyebrow">Premier Moving Co.<br>Realtor Rewards</div>
      </div>
      <h1>Realtors, get paid for every referral.</h1>
      <div class="rewards-amounts">
        <div class="rewards-amount">
          <b>$300&ndash;$1,000</b>
          <span>per out-of-state move</span>
        </div>
        <div class="rewards-amount local">
          <b>$50&ndash;$200</b>
          <span>per local move</span>
        </div>
      </div>
      <ol class="rewards-points">
        <li><span><strong>Sign up free</strong> and get your own QR code</span></li>
        <li><span><strong>Share it</strong> with clients who are moving</span></li>
        <li><span><strong>Get paid</strong> when they book with us</span></li>
      </ol>
      <p class="rewards-small">Commission is paid for every booked move and depends on the size of the move. Questions? Call or text Derek at <a href="tel:909-362-1291">909-362-1291</a>.</p>
    </div>

    <form class="quote-form rewards-form" id="rewardsForm" action="https://formsubmit.co/pmovingco@gmail.com" method="POST">
      <h2>Join Realtor Rewards</h2>
      <p class="form-intro">Sign up and Derek will reach out with how it works.</p>
      <input type="hidden" name="_subject" value="New Realtor Rewards sign-up">
      <input type="hidden" name="_template" value="table">
      <input type="hidden" name="_next" id="rewardsNext" value="https://premiermovingusa.com/realtor-rewards/?sent=1">
      <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="form-grid">
        <div class="form-field">
          <label for="rName">Your name</label>
          <input id="rName" name="Agent name" type="text" autocomplete="name" required>
        </div>
        <div class="form-field">
          <label for="rBrokerage">Brokerage</label>
          <input id="rBrokerage" name="Brokerage" type="text" autocomplete="organization" required>
        </div>
        <div class="form-field">
          <label for="rPhone">Phone number</label>
          <input id="rPhone" name="Phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="(555) 555-5555" required>
        </div>
        <div class="form-field">
          <label for="rEmail">Email</label>
          <input id="rEmail" name="Email" type="email" autocomplete="email" required>
        </div>
        <div class="form-field">
          <label for="rArea">Area you serve</label>
          <input id="rArea" name="Area served" type="text" placeholder="City or county" required>
        </div>
        <div class="form-field">
          <label for="rNow">Client moving? <span class="opt">(optional)</span></label>
          <select id="rNow" name="Client moving now">
            <option value="">Choose one</option>
            <option>Yes, out of state</option>
            <option>Yes, local move</option>
            <option>Not right now</option>
          </select>
        </div>
      </div>
      <button type="submit" class="btn-cta" id="rewardsSubmit">Sign Me Up</button>
      <p class="form-note">By signing up, you agree that we may call, text or email you about the program.</p>
      <p class="form-status" id="rewardsStatus" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>
`;
function rewardsPage() {
  const title = 'Realtor Rewards: Earn Up to $1,000 per Referral';
  const desc = 'Realtors earn $300-$1,000 per out-of-state move and $50-$200 per local move their clients book. Sign up free and get your own referral QR code.';
  return shell({ title, desc, slug: REWARDS_SLUG, ld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, url: `${SITE}/${REWARDS_SLUG}/`, description: desc, isPartOf: { '@id': `${SITE}/#website` } }], main: REWARDS_SECTION,
    scripts: '<script src="../local-booking.js" defer></script>\n<script src="../qrcode.js" defer></script>\n<script src="../referral.js" defer></script>\n' });
}
fs.mkdirSync(REWARDS_SLUG, { recursive: true });
fs.writeFileSync(`${REWARDS_SLUG}/index.html`, rewardsPage());

// Home page cards, between the ROUTE CARDS markers in index.html
const cards = ROUTES.map(r => `      <a class="route-link" href="${r.slug}/">
        <span class="from">California to</span>
        <span class="to">${esc(r.state)}</span>
        <span class="cities">${r.cities.slice(0, 3).map(c => esc(c[0])).join(', ')}</span>
        <span class="go">See this route &rarr;</span>
      </a>`).join('\n');
const home = fs.readFileSync('index.html', 'utf8');
const start = '<!-- ROUTE CARDS START (built by tools/build-routes.mjs) -->', end = '<!-- ROUTE CARDS END -->';
const a = home.indexOf(start), b = home.indexOf(end);
if (a < 0 || b < a) throw new Error('index.html is missing the ROUTE CARDS markers');
fs.writeFileSync('index.html', home.slice(0, a + start.length) + '\n' + cards + '\n      ' + home.slice(b));

// Home page city links, between the CITY LINKS markers
{
  const home2 = fs.readFileSync('index.html', 'utf8');
  const s2 = '<!-- CITY LINKS START (built by tools/build-routes.mjs) -->', e2 = '<!-- CITY LINKS END -->';
  const a2 = home2.indexOf(s2), b2 = home2.indexOf(e2);
  if (a2 < 0 || b2 < a2) throw new Error('index.html is missing the CITY LINKS markers');
  const links = CITIES.map(c => `      <li><a href="${citySlug(c)}/">${esc(c.name)}</a></li>`).join('\n');
  fs.writeFileSync('index.html', home2.slice(0, a2 + s2.length) + '\n' + links + '\n      ' + home2.slice(b2));
}

// Sitemap and robots.txt so Google finds every page
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['', LOCAL_SLUG + '/', REWARDS_SLUG + '/', ...CITIES.map(c => citySlug(c) + '/'), ...GUIDES.map(g => g.slug + '/'), ...ROUTES.map(r => r.slug + '/')].map(p => `  <url><loc>${SITE}/${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built the local moving page, ${GUIDES.length} service/guide pages, ${ROUTES.length} route pages, home page cards, sitemap.xml and robots.txt.`);
