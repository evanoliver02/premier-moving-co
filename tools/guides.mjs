// Service and guide pages, built by tools/build-routes.mjs.
// Each page targets one keyword topic from the keyword map (Desktop > Premier Moving SEO > Page Plan.csv).
// Hourly prices come from local-booking.js so they always match the booking form.
//
// Fields: slug, title (browser tab / Google), desc (Google snippet), crumb, eyebrow, h1, lead,
// booking (true = show the online booking form), sections (each { h2, html }), faqs ([question, answer]),
// related (slugs of other pages to link), ctaTitle, ctaText.
import fs from 'node:fs';

// Read the live hourly rates and minimum from the booking form settings
// (read from the real settings block, not the example in the comment above it)
const lbFile = fs.readFileSync(new URL('../local-booking.js', import.meta.url), 'utf8');
const lb = lbFile.slice(lbFile.indexOf('var LOCAL_BOOKING'));
const RATES = Object.fromEntries([...lb.match(/RATES:\s*\{([^}]*)\}/)[1].matchAll(/(\d+)\s*:\s*(\d+)/g)].map(m => [m[1], +m[2]]));
const MIN = +lb.match(/MIN_HOURS:\s*(\d+)/)[1];
const r2 = RATES[2], r3 = RATES[3], r4 = RATES[4];
export const PRICES = { RATES, MIN };

const rateTable = `<table class="city-table rate-table">
        <thead><tr><th scope="col">Crew</th><th scope="col">Hourly rate</th><th scope="col">${MIN}-hour minimum</th></tr></thead>
        <tbody>
          ${Object.entries(RATES).filter(([, v]) => v > 0).map(([n, v]) => `<tr><td>${n} movers</td><td>$${v}/hour</td><td>$${v * MIN}</td></tr>`).join('\n          ')}
        </tbody>
      </table>`;

export const GUIDES = [
  {
    slug: 'moving-labor',
    title: `Hourly Moving Labor & Moving Help in SoCal | From $${r2}/hr`,
    desc: `Need moving help by the hour? Premier Moving Co. crews load, unload and move heavy furniture across Southern California. 2 movers $${r2}/hr. Book online or call Derek.`,
    crumb: 'Moving Labor',
    eyebrow: 'Hourly Moving Help',
    h1: 'Moving Labor & Moving Help by the Hour',
    lead: `Strong, careful movers for loading, unloading and heavy lifting anywhere in Southern California. 2 movers from $${r2}/hour.`,
    booking: true,
    sections: [
      { h2: 'Hourly moving help, priced up front', html: `
      <p>Not every move needs a full-service moving company. If you have your own rental truck, PODS container or just a few heavy pieces, you can hire our crew by the hour and only pay for the time you use.</p>
      ${rateTable}
      <p class="small-note">Your price is confirmed by Derek by text before moving day. Book online in about 2 minutes, or call <a href="tel:909-362-1291">909-362-1291</a>.</p>` },
      { h2: 'What our moving labor crews do', html: `
      <ul class="tips">
        <li><b>Load your truck or container</b><span>We load U-Haul, Penske and Budget trucks, PODS, U-Box and other moving containers, packed tight so nothing shifts on the road.</span></li>
        <li><b>Unload at your new place</b><span>We unload and carry everything to the right rooms, so you are not stuck doing it after a long drive.</span></li>
        <li><b>Wrap and protect furniture</b><span>We wrap furniture with moving blankets and protect corners before anything goes in the truck.</span></li>
        <li><b>Heavy items and in-home moves</b><span>Couches, dressers, safes, appliances, or rearranging rooms and moving things up and down stairs.</span></li>
      </ul>` },
      { h2: 'When hourly moving help makes sense', html: `
      <p>Hiring moving labor only is usually the most affordable way to move when you are happy to drive the truck yourself. It is popular for apartment moves, moves into storage, and state-to-state moves where you rent a truck or container and need help at one or both ends.</p>
      <p>If you would rather have us handle everything, including the truck, see our <a href="../southern-california-local-movers/">local moving</a> and <a href="../long-distance-movers/">long distance moving</a> services.</p>` },
    ],
    faqs: [
      ['How much does moving labor cost?', `Our hourly moving help is $${r2}/hour for 2 movers, $${r3}/hour for 3 movers and $${r4}/hour for 4 movers, with a ${MIN}-hour minimum. Derek confirms your price by text before moving day.`],
      ['How much do movers cost just to load a truck?', `Most truck loading jobs with 2 movers start at $${r2 * MIN} for the ${MIN}-hour minimum. A one-bedroom apartment often takes 2 to 3 hours; larger homes take longer or need a bigger crew.`],
      ['How many movers do I need?', 'Two movers are enough for most studios and one-bedroom apartments. Three or four movers make larger homes, heavy furniture and long carries go much faster.'],
      ['Do you bring a truck?', 'For moving labor jobs, you provide the truck or container and we provide the crew. If you need a truck too, choose our full move option when you book.'],
      ['What areas do you cover?', 'We provide moving help across Los Angeles, Orange, Riverside, San Bernardino, San Diego and Ventura counties.'],
    ],
    related: ['truck-loading-help', 'moving-cost', 'southern-california-local-movers'],
    ctaTitle: 'Need Moving Help? Call Derek Today.',
    ctaText: `Hourly crews across Southern California. 2 movers from $${r2}/hour.`,
  },

  {
    slug: 'moving-cost',
    title: 'How Much Do Movers Cost in California? Hourly Rates Explained',
    desc: `How much do movers cost per hour in California? See real hourly rates (2 movers $${r2}/hr), what changes the price, and how long moves usually take.`,
    crumb: 'Moving Cost',
    eyebrow: 'Moving Cost Guide',
    h1: 'How Much Do Movers Cost in California?',
    lead: 'Real hourly prices, what affects the cost of your move, and how to keep it down.',
    booking: true,
    sections: [
      { h2: 'Our hourly moving rates', html: `
      <p>Most local moves in California are priced by the hour, based on how many movers you need and how long the job takes. Here are our current rates:</p>
      ${rateTable}
      <p class="small-note">Prices are for our crews. Derek confirms your final price by text before moving day, so there are no surprises.</p>` },
      { h2: 'How long does a move take?', html: `
      <table class="city-table">
        <thead><tr><th scope="col">Home size</th><th scope="col">Typical crew</th><th scope="col">Typical time</th></tr></thead>
        <tbody>
          <tr><td>Studio or 1 bedroom</td><td>2 movers</td><td>2 to 4 hours</td></tr>
          <tr><td>2 bedroom</td><td>2 to 3 movers</td><td>3 to 5 hours</td></tr>
          <tr><td>3 bedroom</td><td>3 movers</td><td>5 to 7 hours</td></tr>
          <tr><td>4+ bedroom</td><td>4 movers</td><td>6 hours or more</td></tr>
        </tbody>
      </table>
      <p class="small-note">These are general ranges. Stairs, long walks to the truck and how ready you are on moving day all change the time.</p>` },
      { h2: 'What changes the cost of a move', html: `
      <ul class="tips">
        <li><b>How much you are moving</b><span>More furniture and boxes means more time. Getting rid of things before the move is the easiest way to save.</span></li>
        <li><b>Stairs, elevators and long carries</b><span>Upper floors and long walks from the door to the truck add time to every trip.</span></li>
        <li><b>Being packed and ready</b><span>Boxes packed, taped and labeled before the crew arrives can save hours.</span></li>
        <li><b>Day and time of year</b><span>Weekends, summer and the end of the month are the busiest times, so book early for those dates.</span></li>
        <li><b>Distance</b><span>Moving out of state is priced differently. See our <a href="../long-distance-movers/">long distance moving</a> page for how state-to-state moves work.</span></li>
      </ul>` },
    ],
    faqs: [
      ['How much do movers cost per hour in California?', `Our rates are $${r2}/hour for 2 movers, $${r3}/hour for 3 movers and $${r4}/hour for 4 movers, with a ${MIN}-hour minimum.`],
      ['How much do movers cost for a 1 bedroom apartment?', `With 2 movers, a 1 bedroom apartment usually takes 2 to 4 hours, which is about $${r2 * 2} to $${r2 * 4} at our rates. Stairs and distance to the truck can change that.`],
      ['How much do movers cost to load a truck only?', `Loading only starts at $${r2 * MIN} with 2 movers for the ${MIN}-hour minimum. See our <a href="../truck-loading-help/">truck loading help</a> page.`],
      ['Should I tip movers?', 'Tipping is never required, but many customers tip their crew for hard work, especially on long or difficult moves.'],
      ['How do I get an exact price?', 'Book online or call Derek at 909-362-1291. Derek confirms your price by text before moving day.'],
    ],
    related: ['moving-labor', 'long-distance-moving-cost', 'southern-california-local-movers'],
    ctaTitle: 'Want an Exact Price? Call Derek Today.',
    ctaText: 'Clear hourly pricing, confirmed by text before your move.',
  },

  {
    slug: 'long-distance-movers',
    title: 'Long Distance & State-to-State Movers From California',
    desc: 'Moving out of state? Premier Moving Co. handles long distance and state-to-state moves from Southern California to anywhere in the country. Call Derek for a free quote.',
    crumb: 'Long Distance Moving',
    eyebrow: 'State-to-State Moving',
    h1: 'Long Distance & State-to-State Movers From California',
    lead: 'Family-owned movers taking Southern California families to new homes in every state.',
    booking: false,
    sections: [
      { h2: 'Two ways to move out of state', html: `
      <ul class="tips">
        <li><b>Full state-to-state move</b><span>We load your home in Southern California, wrap and protect your furniture, and deliver and unload at your new home. Call Derek for a free quote.</span></li>
        <li><b>You drive, we load and unload</b><span>Renting a truck or using PODS? Our crew loads it here and can unload it at your destination, priced by the hour. See <a href="../truck-loading-help/">truck loading help</a>.</span></li>
      </ul>` },
      { h2: 'How a long distance move works', html: `
      <ol class="steps-list">
        <li><b>Call or text Derek.</b> Tell us where you are moving from and to, your home size and your dates.</li>
        <li><b>Get your quote.</b> A clear, no-pressure price for your move.</li>
        <li><b>Moving day.</b> Our crew wraps, protects and loads everything with care.</li>
        <li><b>Delivery.</b> We unload and place everything at your new home.</li>
      </ol>` },
      { h2: 'Popular routes from California', html: `
      <p>Most of our long distance moves go to these states. Each page has distances, timing and tips for that route.</p>
      <div class="more-routes left">ROUTE_LINKS</div>
      <p class="small-note">Moving somewhere else? We move to every state. Just ask.</p>` },
    ],
    faqs: [
      ['Do you move to any state?', 'Yes. We handle state-to-state moves from Southern California to anywhere in the country.'],
      ['How much does a long distance move cost?', 'It depends on how far you are going, how much you are moving and your dates. See our <a href="../long-distance-moving-cost/">long distance moving cost</a> guide, or call Derek for a free quote.'],
      ['How far ahead should I book?', 'Reach out a few weeks ahead if you can, especially for summer and the end of the month. We can sometimes help on shorter notice.'],
      ['Can you just load my rental truck or PODS for a move out of state?', `Yes. Many customers drive their own truck and hire us to load and unload by the hour, from $${r2}/hour for 2 movers.`],
      ['Do you also move people into California?', 'Our crews are based in Southern California. Call Derek to talk through moves coming into the area.'],
    ],
    related: ['moving-out-of-california', 'long-distance-moving-cost', 'truck-loading-help'],
    ctaTitle: 'Moving Out of State? Call Derek Today.',
    ctaText: 'Free, no-pressure quotes for state-to-state moves.',
  },

  {
    slug: 'truck-loading-help',
    title: `Help Loading a U-Haul or PODS | Movers From $${r2}/hr`,
    desc: `Need help loading or unloading a U-Haul, rental truck or PODS in Southern California? Hourly loading crews, 2 movers $${r2}/hr. Book online in 2 minutes.`,
    crumb: 'Truck Loading Help',
    eyebrow: 'Loading & Unloading Help',
    h1: 'Help Loading Your U-Haul, Rental Truck or PODS',
    lead: `You rent the truck or container, we do the heavy lifting. Hourly crews across Southern California from $${r2}/hour.`,
    booking: true,
    sections: [
      { h2: 'Loading and unloading help, by the hour', html: `
      <p>Renting your own truck or moving container saves money, but loading it well is hard work and makes a big difference. A badly loaded truck wastes space and lets furniture shift and break on the road. Our crews load tight, stack heavy items low and wrap furniture so it arrives the way it left.</p>
      ${rateTable}` },
      { h2: 'What we load and unload', html: `
      <ul class="tips">
        <li><b>Rental trucks</b><span>U-Haul, Penske, Budget and other rental trucks and trailers, any size.</span></li>
        <li><b>PODS and moving containers</b><span>PODS, U-Box, 1-800-PACK-RAT and other portable containers. Containers need careful packing because they can be moved around in transit.</span></li>
        <li><b>Storage units</b><span>Loading into or out of a storage unit, before or after your move.</span></li>
        <li><b>Both ends of the move</b><span>Choose loading and unloading when you book and we help at both addresses in Southern California.</span></li>
      </ul>` },
      { h2: 'Tips before our crew arrives', html: `
      <ul class="check-list dark">
        <li>Have boxes packed, taped and labeled by room</li>
        <li>Take apart beds and tables if you can, and bag the screws</li>
        <li>Reserve a parking spot close to your door for the truck or container</li>
        <li>Keep valuables, medications and important papers with you</li>
        <li>Pick a truck big enough: a little extra space is better than not enough</li>
      </ul>` },
    ],
    faqs: [
      ['How much does it cost to hire help loading a moving truck?', `Our loading help is $${r2}/hour for 2 movers, $${r3}/hour for 3 movers and $${r4}/hour for 4 movers, with a ${MIN}-hour minimum ($${r2 * MIN} with 2 movers).`],
      ['How long does it take to load a moving truck?', 'With 2 movers, a 1 bedroom apartment usually takes about 2 to 3 hours to load. A 3 bedroom home usually needs 3 movers and 4 to 6 hours.'],
      ['Do you load PODS and other containers?', 'Yes. We load and unload PODS, U-Box and other portable moving containers, and pack them so nothing shifts in transit.'],
      ['Do I need to rent the truck first?', 'Yes. For loading help, you rent the truck or container and we provide the crew. Book us for a time shortly after your truck pickup.'],
      ['Can you unload my truck in another state?', 'Our loading help covers Southern California. For moves out of state, call Derek to talk about help at your destination or a full state-to-state move.'],
    ],
    related: ['moving-labor', 'long-distance-movers', 'moving-cost'],
    ctaTitle: 'Need Help Loading? Call Derek Today.',
    ctaText: `Hourly loading crews from $${r2}/hour across Southern California.`,
  },

  {
    slug: 'moving-out-of-california',
    title: 'Moving Out of California: Checklist, DMV, Taxes & Costs',
    desc: 'Moving out of California? A simple checklist for your move: what to do with your car registration and driver license, state taxes, utilities, and how to plan the move itself.',
    crumb: 'Moving Out of California',
    eyebrow: 'Moving Guide',
    h1: 'Moving Out of California: Your Checklist',
    lead: 'What to handle before and after you leave, from the DMV and taxes to moving day.',
    booking: false,
    article: true,
    sections: [
      { h2: '6 to 8 weeks before you move', html: `
      <ul class="check-list dark">
        <li>Decide how you will move: full-service movers, or a rental truck or PODS with hired help</li>
        <li>Get quotes and book your moving date, especially for summer or the end of the month</li>
        <li>Sell, donate or throw away what you do not want to move. Less stuff means a cheaper move</li>
        <li>If you rent, check your lease for move-out notice and inspection rules</li>
        <li>Start collecting boxes, tape and packing supplies</li>
      </ul>` },
      { h2: '2 to 4 weeks before you move', html: `
      <ul class="check-list dark">
        <li>File a change of address with USPS</li>
        <li>Schedule utilities, internet and trash to stop at your old home and start at your new one</li>
        <li>Transfer prescriptions and request copies of medical, school and vet records</li>
        <li>Update your address with your bank, employer, insurance and subscriptions</li>
        <li>Pack rooms you do not use every day first, and label boxes by room</li>
      </ul>` },
      { h2: 'Your car, driver license and the DMV', html: `
      <p>Once you move, your new state will expect you to get a local driver license and register your car there. Most states give you a short window after you become a resident, often around 30 to 60 days, but it varies, so check your new state's DMV website.</p>
      <p>You will usually need proof of your new address, your California title or registration, and proof of insurance in your new state. Some states also require a vehicle inspection. After your car is registered in your new state, you do not need to renew your California registration. Remember to update your car insurance to your new address.</p>` },
      { h2: 'California state taxes when you move', html: `
      <p>The year you move, you usually file California taxes as a part-year resident, reporting income earned while you lived in California. California uses Form 540NR for part-year residents. Keep records showing when you moved, such as your lease or home purchase, new driver license date and utility start dates.</p>
      <p class="small-note">This is general information, not tax advice. Talk to a tax professional about your situation.</p>` },
      { h2: 'Moving day', html: `
      <ul class="check-list dark">
        <li>Keep a bag with medications, documents, chargers, clothes and valuables with you</li>
        <li>Make sure the truck can park close to your door</li>
        <li>Walk through every room, closet and cabinet before you leave</li>
        <li>Plan around heat if you are heading to Arizona, Nevada or Texas in summer</li>
      </ul>
      <p>Where are Californians moving? Some of the most popular routes are <a href="../california-to-texas/">Texas</a>, <a href="../california-to-arizona/">Arizona</a>, <a href="../california-to-nevada/">Nevada</a>, <a href="../california-to-idaho/">Idaho</a>, <a href="../california-to-florida/">Florida</a> and <a href="../california-to-tennessee/">Tennessee</a>.</p>` },
    ],
    faqs: [
      ['Is there a penalty for moving out of California?', 'No. There is no penalty for leaving California. You file a part-year resident tax return for the year you move and handle your license and car registration in your new state.'],
      ['How long do I have to change my driver license after moving?', 'It depends on your new state, but many give you about 30 to 60 days after you become a resident. Check your new state\'s DMV website.'],
      ['How much does it cost to move out of California?', 'It depends on distance, how much you are moving and whether you use full-service movers or a rental truck with hired help. See our <a href="../long-distance-moving-cost/">long distance moving cost</a> guide.'],
      ['What is the cheapest way to move out of California?', `Usually renting a truck or container and hiring movers by the hour to load it. Our loading crews start at $${r2}/hour for 2 movers.`],
      ['When is the best time to move?', 'Weekdays and the middle of the month are usually easier to book than weekends and month-end. Fall and winter are less busy than summer.'],
    ],
    related: ['long-distance-movers', 'truck-loading-help', 'long-distance-moving-cost'],
    ctaTitle: 'Moving Out of California? Call Derek Today.',
    ctaText: 'Free, no-pressure quotes for your state-to-state move.',
  },

  {
    slug: 'long-distance-moving-cost',
    title: 'How Much Does It Cost to Move Out of State From California?',
    desc: 'What does a long distance move from California cost? The main things that set the price of a state-to-state move, your options from cheapest to full service, and how to save.',
    crumb: 'Long Distance Moving Cost',
    eyebrow: 'Moving Cost Guide',
    h1: 'How Much Does It Cost to Move Out of State From California?',
    lead: 'What sets the price of a state-to-state move, and how to choose the option that fits your budget.',
    booking: false,
    sections: [
      { h2: 'What sets the price of a long distance move', html: `
      <ul class="tips">
        <li><b>How much you are moving</b><span>The size of your home and how much furniture you have is the biggest factor. Selling or donating before you move lowers the cost.</span></li>
        <li><b>Distance</b><span>A move to Las Vegas or Phoenix costs far less than a move to Florida or North Carolina, because of fuel, drive time and days on the road.</span></li>
        <li><b>Your dates</b><span>Summer, weekends and the end of the month are the busiest and most in demand. Flexible dates can help.</span></li>
        <li><b>Access at both homes</b><span>Stairs, elevators and long walks to the truck add labor time at each end.</span></li>
        <li><b>Extra services</b><span>Packing, furniture wrapping and storage add to the price, but protect your belongings.</span></li>
      </ul>` },
      { h2: 'Your options, from lowest cost to full service', html: `
      <table class="city-table">
        <thead><tr><th scope="col">Option</th><th scope="col">What you do</th><th scope="col">What we do</th></tr></thead>
        <tbody>
          <tr><td>Rental truck + hourly loading help</td><td>Rent and drive the truck</td><td>Load it in SoCal, from $${r2}/hour</td></tr>
          <tr><td>PODS or container + loading help</td><td>Book the container</td><td>Load it carefully so nothing shifts</td></tr>
          <tr><td>Full state-to-state move</td><td>Nothing heavy</td><td>Load, move, deliver and unload</td></tr>
        </tbody>
      </table>
      <p>Renting a truck and hiring movers by the hour is usually the cheapest. A full-service move costs more but saves you the drive and the heavy lifting at both ends. See <a href="../truck-loading-help/">truck loading help</a> or <a href="../long-distance-movers/">long distance moving</a>.</p>` },
      { h2: 'How to save on a move out of state', html: `
      <ul class="check-list dark">
        <li>Get rid of what you do not need before you get quotes</li>
        <li>Pack boxes yourself ahead of time</li>
        <li>Pick a weekday in the middle of the month if you can</li>
        <li>Book early, especially for summer</li>
        <li>Ask for one clear price up front</li>
      </ul>` },
    ],
    faqs: [
      ['How much does it cost to move out of state from California?', 'It depends on how much you are moving, how far you are going and your dates. Call Derek at 909-362-1291 for a free quote for your exact move.'],
      ['What is the cheapest way to move out of state?', `Usually renting a truck or container and hiring movers by the hour to load it. Our crews start at $${r2}/hour for 2 movers.`],
      ['Is it cheaper to use PODS or a rental truck?', 'It depends on distance and how much you are moving. Trucks are often cheaper for shorter trips, while containers save you the drive. Either way, we can load it for you.'],
      ['How can I get an exact price?', 'Call or text Derek with your addresses, home size and dates, and he will give you a clear, no-pressure quote.'],
    ],
    related: ['long-distance-movers', 'moving-out-of-california', 'moving-cost'],
    ctaTitle: 'Want a Price for Your Move? Call Derek Today.',
    ctaText: 'Free, no-pressure quotes for state-to-state moves.',
  },
];

// Short names used in "related pages" links and the footer
export const GUIDE_NAMES = {
  'moving-labor': 'Moving Labor',
  'moving-cost': 'Moving Cost',
  'long-distance-movers': 'Long Distance Moving',
  'truck-loading-help': 'Truck Loading Help',
  'moving-out-of-california': 'Moving Out of California',
  'long-distance-moving-cost': 'Long Distance Moving Cost',
  'southern-california-local-movers': 'Local Moves',
};
