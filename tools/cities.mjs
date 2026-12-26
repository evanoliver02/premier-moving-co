// City pages, built by tools/build-routes.mjs (one page per city, at /movers-<slug>/).
// Picked from the busiest city searches in Desktop > Premier Moving SEO > Page Plan.csv.
// Fields: slug, name, county, kind ('city' or 'county'), intro, areas (neighborhoods, or cities for a county page),
// tips ([title, text] x3, things that are true about moving in that place), nearby (slugs of other city pages).
// To add a city: copy an entry, write its own intro, areas and tips, then run  node tools/build-routes.mjs

export const CITIES = [
  { slug: 'los-angeles', name: 'Los Angeles', county: 'Los Angeles County', kind: 'city',
    intro: 'From hillside homes above Silver Lake to high-rise apartments downtown and houses across the San Fernando Valley, Los Angeles moves come in every shape. We handle full local moves, loading help and moves out of state.',
    areas: ['Downtown LA', 'Hollywood', 'Silver Lake', 'Echo Park', 'Koreatown', 'Westwood', 'Venice', 'Mar Vista', 'Eagle Rock', 'Sherman Oaks', 'North Hollywood', 'San Pedro'],
    tips: [
      ['Hillside streets need a plan', 'Narrow, winding streets in the Hollywood Hills, Silver Lake and Mount Washington can limit where a truck can park. Tell us about access so we bring the right truck and crew.'],
      ['Apartment buildings have move rules', 'Many buildings in Koreatown, Downtown and Westwood ask you to reserve the elevator and move during set hours. Check with your building early and share the time window with us.'],
      ['Start early to beat traffic', 'Traffic on the 405, 101 and 10 can add real time to a move. Early starts keep your day moving and your hourly cost down.'],
    ],
    nearby: ['burbank', 'glendale', 'long-beach', 'santa-clarita'] },

  { slug: 'riverside', name: 'Riverside', county: 'Riverside County', kind: 'city',
    intro: 'Riverside is the heart of the Inland Empire, with historic neighborhoods near downtown, newer communities like Orangecrest and plenty of student moves around UC Riverside. We move homes and apartments across the city every week.',
    areas: ['Downtown Riverside', 'Wood Streets', 'Canyon Crest', 'Orangecrest', 'Mission Grove', 'La Sierra', 'Arlington', 'Magnolia Center', 'University'],
    tips: [
      ['Plan around Inland Empire heat', 'Summer afternoons in Riverside often pass 100 degrees. We like early starts so the heavy lifting is done before the hottest part of the day.'],
      ['Gated communities and gate codes', 'Many newer neighborhoods like Orangecrest and Mission Grove are gated or have HOAs. Share gate codes and any move rules ahead of time.'],
      ['Student move dates fill up', 'Moves around UC Riverside peak in June and September when leases turn over. Book early if your move falls then.'],
    ],
    nearby: ['corona', 'ontario', 'san-bernardino', 'temecula'] },

  { slug: 'orange-county', name: 'Orange County', county: 'Orange County', kind: 'county',
    intro: 'We move families all over Orange County, from master-planned communities in Irvine to beach towns like Huntington Beach and older neighborhoods in Fullerton and Santa Ana. Local moves, loading help and moves out of state.',
    areas: ['Irvine', 'Anaheim', 'Santa Ana', 'Huntington Beach', 'Costa Mesa', 'Newport Beach', 'Fullerton', 'Orange', 'Garden Grove', 'Mission Viejo', 'Lake Forest', 'Tustin'],
    tips: [
      ['HOA move rules are common', 'Many Orange County communities have HOA rules about move hours, truck parking and protecting common areas. Ask your HOA early and share the rules with us.'],
      ['Beach towns mean tight parking', 'In Newport Beach, Huntington Beach and Laguna Beach, parking near the house can be hard, especially in summer. Knowing where the truck can stop saves time.'],
      ['The 5 and 405 get busy', 'Freeway traffic through Orange County can slow a move day. Early starts help keep your hourly cost down.'],
    ],
    nearby: ['irvine', 'costa-mesa', 'huntington-beach', 'long-beach'] },

  { slug: 'san-diego', name: 'San Diego', county: 'San Diego County', kind: 'city',
    intro: 'San Diego moves range from beach cottages in Pacific Beach to condos downtown and family homes in Clairemont and Mira Mesa, plus plenty of military families on the move. We handle local moves, loading help and long-distance moves.',
    areas: ['Downtown', 'North Park', 'Hillcrest', 'Pacific Beach', 'La Jolla', 'Point Loma', 'Mission Valley', 'Clairemont', 'Mira Mesa', 'Kearny Mesa', 'Ocean Beach', 'Rancho Bernardo'],
    tips: [
      ['Beach neighborhoods are tight', 'Pacific Beach, Ocean Beach and Mission Beach have narrow streets and alleys with little parking. Tell us about access so we can plan the truck.'],
      ['Downtown high-rises need reservations', 'Condo and apartment towers downtown usually require a freight elevator reservation and set move hours. Book it early.'],
      ['Military moves', 'Moving for a new assignment? We help Navy and Marine families load, unload and move on tight timelines.'],
    ],
    nearby: ['chula-vista', 'oceanside', 'temecula'] },

  { slug: 'ontario', name: 'Ontario', county: 'San Bernardino County', kind: 'city',
    intro: 'Ontario is one of the fastest-growing cities in the Inland Empire, with brand-new homes in Ontario Ranch and established neighborhoods around downtown. We help with full moves, loading help and moves out of state.',
    areas: ['Ontario Ranch', 'Downtown Ontario', 'Creekside', 'Edenglen', 'Euclid Avenue area', 'Ontario Airport area'],
    tips: [
      ['New homes may not be on the map yet', 'Some streets in Ontario Ranch are so new that GPS can miss them. Send us a pin or cross streets for your new address.'],
      ['Check your HOA rules', 'Most newer Ontario communities have HOAs with rules about truck parking and move times. Ask before moving day.'],
      ['Beat the heat and the 10', 'Ontario summers are hot and the 10 and 15 freeways get busy. Morning starts make for an easier move.'],
    ],
    nearby: ['riverside', 'corona', 'san-bernardino'] },

  { slug: 'irvine', name: 'Irvine', county: 'Orange County', kind: 'city',
    intro: 'Irvine is built around planned villages, apartment communities and a big university, so moves here run on HOA rules and move-in schedules. We make Irvine moves smooth, from Woodbridge to the Great Park.',
    areas: ['Woodbridge', 'Northwood', 'University Park', 'Turtle Rock', 'Great Park', 'Portola Springs', 'Quail Hill', 'Westpark', 'Irvine Spectrum area'],
    tips: [
      ['Village HOAs have rules', 'Most Irvine villages have HOA rules about move hours, truck parking and common areas. Check them before moving day.'],
      ['Apartment communities book move times', 'Many Irvine apartment communities ask residents to schedule move-in and move-out times. Reserve yours early and let us know.'],
      ['UC Irvine move dates', 'Leases near UC Irvine turn over in June and September, and those dates fill fast. Book ahead if you are moving then.'],
    ],
    nearby: ['costa-mesa', 'orange-county', 'huntington-beach'] },

  { slug: 'long-beach', name: 'Long Beach', county: 'Los Angeles County', kind: 'city',
    intro: 'Long Beach mixes beach-side apartments, Craftsman homes and downtown high-rises, and parking is often the trickiest part of the move. We handle it all, from Belmont Shore to Bixby Knolls.',
    areas: ['Downtown', 'Belmont Shore', 'Naples', 'Alamitos Beach', 'Bluff Park', 'Bixby Knolls', 'California Heights', 'Los Altos', 'East Long Beach'],
    tips: [
      ['Parking is the big challenge', 'Street parking in Belmont Shore and Alamitos Beach is very tight. Saving a spot or knowing where the truck can stop makes a big difference.'],
      ['Older buildings, more stairs', 'Many older Long Beach apartment buildings have stairs and no elevator. Tell us the floor so we send the right crew size.'],
      ['Cal State Long Beach moves', 'Student leases turn over in early summer and late August. Book early if your move falls then.'],
    ],
    nearby: ['los-angeles', 'huntington-beach', 'orange-county'] },

  { slug: 'temecula', name: 'Temecula', county: 'Riverside County', kind: 'city',
    intro: 'Temecula has family neighborhoods like Redhawk and Harveston, homes out in Wine Country and plenty of families moving in from the coast. We handle local moves, loading help and moves out of state.',
    areas: ['Old Town', 'Redhawk', 'Harveston', 'Paloma del Sol', 'Wolf Creek', 'Vail Ranch', 'Temeku Hills', 'Wine Country'],
    tips: [
      ['Hot summer afternoons', 'Temecula summers get hot inland. Morning starts keep the crew fresh and your move on schedule.'],
      ['Gated and HOA communities', 'Many Temecula neighborhoods have gates or HOAs. Share gate codes and move rules before moving day.'],
      ['Rural properties need planning', 'Homes in Wine Country and De Luz can have long driveways or gravel roads. Tell us about access so we plan the right truck.'],
    ],
    nearby: ['riverside', 'oceanside', 'corona'] },

  { slug: 'ventura', name: 'Ventura', county: 'Ventura County', kind: 'city',
    intro: 'Ventura moves range from beach houses in Pierpont to hillside homes above downtown and family neighborhoods in East Ventura. We handle full moves, loading help and moves out of state.',
    areas: ['Downtown', 'Midtown', 'Pierpont', 'Ventura Keys', 'Hillside', 'East Ventura', 'Saticoy', 'Montalvo'],
    tips: [
      ['Beach streets are narrow', 'Pierpont and the Ventura Keys have narrow streets and limited parking. Knowing where the truck can stop saves time and money.'],
      ['Hillside homes', 'Homes in the hills above downtown can have steep driveways and stairs. Tell us about access when you book.'],
      ['Ocean air and furniture', 'Coastal fog and salt air are hard on wood furniture. We wrap furniture well for every move.'],
    ],
    nearby: ['santa-clarita', 'los-angeles'] },

  { slug: 'corona', name: 'Corona', county: 'Riverside County', kind: 'city',
    intro: 'Corona sits where the Inland Empire meets Orange County, with hillside communities like Sierra del Oro and Eagle Glen and new homes in South Corona. We handle local moves, loading help and moves out of state.',
    areas: ['South Corona', 'Dos Lagos', 'Eagle Glen', 'Sierra del Oro', 'Corona Ranch', 'Downtown Corona', 'Temescal Valley'],
    tips: [
      ['Plan around the 91', 'The 91 freeway is one of the busiest in the region. We plan start times around traffic, especially for moves to or from Orange County.'],
      ['Hillside HOA communities', 'Sierra del Oro, Eagle Glen and other hillside neighborhoods often have HOA rules and steep driveways. Let us know before moving day.'],
      ['Summer heat', 'Corona summers are hot. Early starts keep everyone safe and on schedule.'],
    ],
    nearby: ['riverside', 'ontario', 'orange-county', 'irvine'] },

  { slug: 'chula-vista', name: 'Chula Vista', county: 'San Diego County', kind: 'city',
    intro: 'Chula Vista has grown fast, from established neighborhoods west of the 805 to master-planned communities in Otay Ranch and Eastlake. We handle local moves, loading help and moves out of state.',
    areas: ['Otay Ranch', 'Eastlake', 'Rancho del Rey', 'Rolling Hills Ranch', 'Third Avenue Village', 'Bonita', 'Sunbow', 'Terra Nova'],
    tips: [
      ['Master-planned HOAs', 'Otay Ranch and Eastlake have HOA rules about move times and truck parking. Ask before moving day.'],
      ['Military families', 'Many Chula Vista families are Navy. We help load, unload and move on assignment timelines.'],
      ['New streets and gates', 'Newer neighborhoods may have gates or streets GPS doesn\'t know yet. Send cross streets and gate codes ahead of time.'],
    ],
    nearby: ['san-diego', 'oceanside'] },

  { slug: 'burbank', name: 'Burbank', county: 'Los Angeles County', kind: 'city',
    intro: 'Burbank has quiet neighborhoods like Magnolia Park, hillside homes in the Burbank Hills and plenty of apartments near the studios. We handle local moves, loading help and moves out of state.',
    areas: ['Magnolia Park', 'Burbank Hills', 'Rancho Equestrian', 'Media District', 'Downtown Burbank', 'Toluca Lake area', 'Burbank Airport area'],
    tips: [
      ['Hillside homes', 'Streets in the Burbank Hills are steep and narrow. Tell us about parking and stairs so we can plan the truck and crew.'],
      ['Apartment move hours', 'Many Burbank apartment buildings set move hours or require elevator reservations. Check with your building early.'],
      ['Moves across the Valley', 'Burbank moves often head to Glendale, North Hollywood or Pasadena. Short local moves like these are often done in a few hours.'],
    ],
    nearby: ['glendale', 'los-angeles', 'santa-clarita'] },

  { slug: 'costa-mesa', name: 'Costa Mesa', county: 'Orange County', kind: 'city',
    intro: 'Costa Mesa mixes older homes on the Eastside and Westside, family neighborhoods in Mesa Verde and plenty of apartments near the colleges. We handle local moves, loading help and moves out of state.',
    areas: ['Eastside', 'Westside', 'Mesa Verde', 'College Park', 'South Coast Metro', 'Mesa del Mar', 'Halecrest'],
    tips: [
      ['Older streets, tight parking', 'Many Eastside and Westside streets are narrow, with cars parked on both sides. Saving a spot for the truck helps a lot.'],
      ['Student apartment moves', 'Apartments near Orange Coast College and Vanguard University turn over in early summer. Book early if your move falls then.'],
      ['Short moves to nearby cities', 'Many Costa Mesa moves go to Newport Beach, Irvine or Huntington Beach. These are often done in a few hours.'],
    ],
    nearby: ['irvine', 'huntington-beach', 'orange-county'] },

  { slug: 'huntington-beach', name: 'Huntington Beach', county: 'Orange County', kind: 'city',
    intro: 'Huntington Beach moves range from homes near downtown and the pier to waterfront houses in Huntington Harbour and family neighborhoods inland. We handle local moves, loading help and moves out of state.',
    areas: ['Downtown', 'Huntington Harbour', 'Seacliff', 'Edwards Hill', 'Huntington Central Park area', 'Sunset Beach', 'Southeast HB', 'Bolsa Chica'],
    tips: [
      ['Summer crowds near the beach', 'Downtown and beach-side streets get crowded in summer, especially on weekends. Weekday or early moves are easier.'],
      ['Harbour homes and narrow streets', 'Huntington Harbour homes can have tight streets and limited parking. Tell us about access before moving day.'],
      ['Salt air and furniture', 'Ocean air is hard on wood and metal furniture. We wrap everything well, inside and out of the truck.'],
    ],
    nearby: ['costa-mesa', 'long-beach', 'irvine', 'orange-county'] },

  { slug: 'glendale', name: 'Glendale', county: 'Los Angeles County', kind: 'city',
    intro: 'Glendale has downtown high-rise apartments, hillside homes in neighborhoods like Adams Hill and Chevy Chase Canyon, and family homes up in Montrose and La Crescenta. We handle local moves, loading help and moves out of state.',
    areas: ['Downtown Glendale', 'Adams Hill', 'Rossmoyne', 'Verdugo Woodlands', 'Chevy Chase Canyon', 'Montrose', 'La Crescenta', 'Glenoaks Canyon'],
    tips: [
      ['Downtown buildings need reservations', 'Apartment towers near the Americana usually require an elevator reservation and set move hours. Book early.'],
      ['Hillside and canyon homes', 'Steep driveways and winding canyon streets are common. Tell us about access so we bring the right truck.'],
      ['Short moves next door', 'Moves between Glendale, Burbank and Pasadena are common and often take just a few hours.'],
    ],
    nearby: ['burbank', 'los-angeles', 'santa-clarita'] },

  { slug: 'santa-clarita', name: 'Santa Clarita', county: 'Los Angeles County', kind: 'city',
    intro: 'Santa Clarita is made up of Valencia, Saugus, Newhall and Canyon Country, with lots of family homes in planned communities. We handle local moves, loading help and moves out of state.',
    areas: ['Valencia', 'Saugus', 'Newhall', 'Canyon Country', 'Stevenson Ranch', 'Castaic', 'Westridge', 'Fair Oaks Ranch'],
    tips: [
      ['Planned communities and HOAs', 'Many Santa Clarita neighborhoods have HOA rules about truck parking and move times. Check before moving day.'],
      ['Hot valley summers', 'Canyon Country and Saugus get hot in summer. Early starts make for a safer, faster move.'],
      ['Moves over the pass', 'Moving between Santa Clarita and the San Fernando Valley means the 5 or the 14. We plan around traffic on these routes.'],
    ],
    nearby: ['burbank', 'glendale', 'los-angeles', 'ventura'] },

  { slug: 'palm-springs', name: 'Palm Springs', county: 'Riverside County', kind: 'city',
    intro: 'Palm Springs moves include mid-century homes in the Movie Colony, condos and gated communities, and plenty of seasonal residents coming and going. We handle local moves, loading help and moves to and from the desert.',
    areas: ['Movie Colony', 'Old Las Palmas', 'Deepwell', 'Racquet Club', 'Indian Canyons', 'Warm Sands', 'Sunrise Park', 'Desert Park Estates'],
    tips: [
      ['Desert heat changes the schedule', 'Summer days in Palm Springs often pass 110 degrees. We start very early and keep heat-sensitive items like candles, electronics and plants out of the hot truck.'],
      ['Seasonal residents', 'Fall and spring are busy as seasonal residents move in and out. Book early for those months.'],
      ['Condos and gated communities', 'Many condo and gated communities have move rules and gate check-in. Share them with us before moving day.'],
    ],
    nearby: ['palm-desert'] },

  { slug: 'palm-desert', name: 'Palm Desert', county: 'Riverside County', kind: 'city',
    intro: 'Palm Desert has country club communities, family neighborhoods and homes near El Paseo, and many residents split their year between the desert and somewhere else. We handle local moves, loading help and moves to and from the desert.',
    areas: ['El Paseo area', 'Palm Desert Country Club', 'University Park', 'Silver Spur', 'Cahuilla Hills', 'Ironwood', 'Bighorn area'],
    tips: [
      ['Country club move rules', 'Country club and gated communities usually require gate check-in and have move hours. Share the details before moving day.'],
      ['Extreme summer heat', 'Summer afternoons are extremely hot. We start early and keep heat-sensitive items out of the truck.'],
      ['Busy in fall and spring', 'Seasonal moves peak in the fall and spring. Book a few weeks ahead for those months.'],
    ],
    nearby: ['palm-springs'] },

  { slug: 'san-bernardino', name: 'San Bernardino', county: 'San Bernardino County', kind: 'city',
    intro: 'San Bernardino runs from neighborhoods near downtown up to the foothills of the San Bernardino Mountains, with plenty of student moves around Cal State San Bernardino. We handle local moves, loading help and moves out of state.',
    areas: ['North End', 'Verdemont', 'Shandin Hills', 'Del Rosa', 'Downtown', 'University District', 'Arrowhead Suburban Farms', 'Muscoy'],
    tips: [
      ['Foothill homes', 'Homes in Verdemont, Shandin Hills and the North End can have steep driveways. Tell us about access when you book.'],
      ['Moving up the mountain?', 'Moves to Lake Arrowhead, Running Springs or Big Bear mean mountain roads and winter weather. Let us know early so we can plan it.'],
      ['Inland heat', 'Summer afternoons get very hot. Early starts keep your move safe and on schedule.'],
    ],
    nearby: ['riverside', 'ontario', 'corona'] },

  { slug: 'oceanside', name: 'Oceanside', county: 'San Diego County', kind: 'city',
    intro: 'Oceanside has beach-side homes near the pier, 55+ communities, family neighborhoods inland and many military families from Camp Pendleton. We handle local moves, loading help and moves out of state.',
    areas: ['Downtown', 'South Oceanside', 'Fire Mountain', 'Rancho del Oro', 'Ocean Hills', 'Mission San Luis Rey area', 'Loma Alta', 'Morro Hills'],
    tips: [
      ['Camp Pendleton moves', 'We help Marine families load, unload and move on assignment timelines, on base and off.'],
      ['Beach-side parking', 'Streets near the pier and in South Oceanside fill up, especially in summer. Knowing where the truck can stop saves time.'],
      ['55+ community rules', 'Communities like Ocean Hills have move rules and gate check-in. Share them with us before moving day.'],
    ],
    nearby: ['san-diego', 'temecula', 'chula-vista'] },
];
