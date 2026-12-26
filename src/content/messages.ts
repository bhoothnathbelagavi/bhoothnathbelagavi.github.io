import type { Locale } from '@/types/content';

export type Messages = {
  meta: {
    homeTitle: string;
    homeDescription: string;
    catalogueTitle: string;
    catalogueDescription: string;
    siteName: string;
  };
  nav: {
    home: string;
    explore: string;
    catalogue: string;
    planVisit: string;
    language: string;
    menu: string;
    closeMenu: string;
    skipToContent: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    exploreCta: string;
    visitCta: string;
    pause: string;
    play: string;
    sceneLabel: string;
    morning: string;
    afternoon: string;
    evening: string;
    night: string;
    panoramaAlt: string;
    fallbackNote: string;
  };
  intro: {
    eyebrow: string;
    heading: string;
    line: string;
    body: string;
    couples: string;
    friends: string;
    families: string;
    travellers: string;
  };
  discover: {
    eyebrow: string;
    heading: string;
    intro: string;
    templeTitle: string;
    templeBody: string;
    sceneryTitle: string;
    sceneryBody: string;
    villagesTitle: string;
    villagesBody: string;
    goldenTitle: string;
    goldenBody: string;
    photoPlaceholder: string;
  };
  visit: {
    eyebrow: string;
    heading: string;
    intro: string;
    locationTitle: string;
    locationBody: string;
    directionsCta: string;
    accessTitle: string;
    accessBody: string;
    accessRoad: string;
    accessParking: string;
    accessWalk: string;
    feesTitle: string;
    feesBody: string;
    feeTwoWheeler: string;
    feeFourWheeler: string;
    feePedestrian: string;
    feeHours: string;
    facilitiesTitle: string;
    facilitiesBody: string;
    facilityWashroom: string;
    facilityWater: string;
    facilityShade: string;
    facilityNetwork: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    mapTitle: string;
    mapPlaceholder: string;
    openMap: string;
  };
  sbgs: {
    eyebrow: string;
    heading: string;
    tagline: string;
    body: string;
    nearEntrance: string;
    independent: string;
    storefrontAlt: string;
  };
  categories: {
    eyebrow: string;
    heading: string;
    intro: string;
    exploreCta: string;
    note: string;
    items: {
      coldDrinks: { name: string; description: string };
      iceCreams: { name: string; description: string };
      snacks: { name: string; description: string };
      biscuits: { name: string; description: string };
      chocolates: { name: string; description: string };
    };
  };
  social: {
    eyebrow: string;
    heading: string;
    body: string;
    instagram: string;
    facebook: string;
    whatsapp: string;
    note: string;
  };
  footer: {
    businessName: string;
    tagline: string;
    independent: string;
    contact: string;
    directions: string;
    social: string;
    language: string;
    disclaimer: string;
    copyright: string;
    madeWith: string;
  };
  catalogue: {
    title: string;
    description: string;
    statusHeading: string;
    statusBody: string;
    note: string;
    categoriesHeading: string;
    categoriesIntro: string;
    comingSoon: string;
    backHome: string;
  };
  common: {
    learnMore: string;
    openInMaps: string;
    placeholderImage: string;
  };
};

export const messages: Record<Locale, Messages> = {
  en: {
    meta: {
      homeTitle: 'Bhootnath near Belagavi | A peaceful place to visit',
      homeDescription:
        'Discover Bhootnath near Belagavi, Karnataka — a scenic spot for sunrise, sunset, views and quiet time with loved ones. Plan your visit and find Shree Bhoothnath General Stores near the entrance.',
      catalogueTitle: 'Shop Catalogue | Shree Bhoothnath General Stores',
      catalogueDescription:
        'Browse product categories available at Shree Bhoothnath General Stores, near the entrance to Bhootnath Temple hill, Belagavi.',
      siteName: 'Bhootnath'
    },
    nav: {
      home: 'Home',
      explore: 'Explore Bhootnath',
      catalogue: 'Shop Catalogue',
      planVisit: 'Plan a visit',
      language: 'Language',
      menu: 'Open menu',
      closeMenu: 'Close menu',
      skipToContent: 'Skip to content'
    },
    hero: {
      eyebrow: 'Near Belagavi, Karnataka',
      heading: 'A quiet hill. A warm welcome.',
      description:
        'Bhootnath is a place to pause, breathe, and spend a little time with the people who matter — with wide views, gentle breezes, and the comfort of a local store near the entrance.',
      exploreCta: 'Explore Bhootnath',
      visitCta: 'Plan your visit',
      pause: 'Pause panorama',
      play: 'Play panorama',
      sceneLabel: 'Scene',
      morning: 'Morning',
      afternoon: 'Afternoon',
      evening: 'Evening',
      night: 'Night',
      panoramaAlt: 'Panoramic view of the Bhootnath landscape',
      fallbackNote: 'A panoramic photo of Bhootnath will appear here when original images are added.'
    },
    intro: {
      eyebrow: 'A little escape',
      heading: 'A little distance from the everyday.',
      line: 'A little closer to the people who matter.',
      body:
        'Whether you come with someone special, a group of friends, your family, or on a journey of your own — Bhootnath offers a simple, peaceful place to slow down and take in the view.',
      couples: 'Couples',
      friends: 'Friends',
      families: 'Families',
      travellers: 'Travellers'
    },
    discover: {
      eyebrow: 'Discover Bhootnath',
      heading: 'Nature, views, and a moment of calm',
      intro:
        'Set among natural boulders and open skies near Belagavi, Bhootnath is loved for its scenery, its quiet corners, and the feeling of being gently away from the rush.',
      templeTitle: 'Bhootnath Temple',
      templeBody:
        'A temple set among natural boulders, giving the hill its name and its peaceful, grounded character.',
      sceneryTitle: 'Scenery & landscape',
      sceneryBody:
        'Open views, rocky hilltops, and the kind of landscape that invites you to linger a little longer.',
      villagesTitle: 'Nearby villages & views',
      villagesBody:
        'From the top, you can take in the surrounding countryside and glimpses of nearby villages.',
      goldenTitle: 'Sunrise & sunset',
      goldenBody:
        'The hill is a beautiful spot for golden light — whether you come early for sunrise or stay for sunset.',
      photoPlaceholder: 'Original Bhootnath photograph will be added here.'
    },
    visit: {
      eyebrow: 'Plan your visit',
      heading: 'Know before you go',
      intro:
        'A few helpful notes based on local observations. Conditions can change, so please confirm details locally when you arrive.',
      locationTitle: 'Location & directions',
      locationBody:
        'Bhootnath is near Belagavi, Karnataka. Shree Bhoothnath General Stores is located immediately near the entrance to Bhootnath Temple hill — a handy landmark as you arrive.',
      directionsCta: 'Get directions on Google Maps',
      accessTitle: 'Getting there',
      accessBody: 'The approach is connected by road, with an uphill stretch to reach the top.',
      accessRoad: 'The uphill cemented road is somewhat steep but generally manageable.',
      accessParking: 'Parking is available near the top.',
      accessWalk: 'Two-wheelers and four-wheelers can travel uphill; pedestrian access is also possible.',
      feesTitle: 'Indicative entry charges',
      feesBody:
        'Reported by local visitors (not official). Charges are managed by local committee members or operators and may change.',
      feeTwoWheeler: '₹20 — two-wheelers',
      feeFourWheeler: '₹50 — four-wheelers',
      feePedestrian: 'Free — pedestrian access',
      feeHours: 'Reported collection hours: around 7:00 AM – 7:00 PM',
      facilitiesTitle: 'Facilities & what to carry',
      facilitiesBody:
        'Facilities are limited. It’s a good idea to come prepared, especially on warm days.',
      facilityWashroom: 'Public washrooms are not known to be available.',
      facilityWater: 'Drinking water availability is uncertain — carry your own.',
      facilityShade: 'Shade is limited; some shaded areas and benches are available.',
      facilityNetwork: 'Mobile network connectivity is available.',
      disclaimerTitle: 'A friendly note',
      disclaimerBody:
        'Access arrangements, charges, hours, and facilities are managed locally and may change without notice. This website is independently operated by Shree Bhoothnath General Stores and is not an official source. Please confirm current arrangements locally before your visit.',
      mapTitle: 'Find Bhootnath on the map',
      mapPlaceholder: 'Map loads when you choose to view it.',
      openMap: 'Open in Google Maps'
    },
    sbgs: {
      eyebrow: 'Near the entrance',
      heading: 'Make your little outing a little sweeter.',
      tagline: 'A small stop for a warm welcome.',
      body:
        'Shree Bhoothnath General Stores is a local general store located immediately near the entrance to Bhootnath Temple hill. Pick up refreshments and snacks before you head up, or treat yourself on the way back.',
      nearEntrance: 'Right near the entrance to Bhootnath Temple hill',
      independent: 'Independently operated local store',
      storefrontAlt: 'Illustrated depiction of Shree Bhoothnath General Stores near the entrance'
    },
    categories: {
      eyebrow: 'What you’ll find',
      heading: 'Little treats for the way',
      intro:
        'A small selection of refreshments and everyday essentials — perfect for a hill visit. Availability may vary.',
      exploreCta: 'Explore catalogue',
      note: 'Category illustrations are for guidance only and do not promise exact product availability.',
      items: {
        coldDrinks: { name: 'Cold drinks', description: 'Chilled sips for a warm day.' },
        iceCreams: { name: 'Ice creams', description: 'A sweet little reward.' },
        snacks: { name: 'Snacks & namkeen', description: 'Crunchy bites to share.' },
        biscuits: { name: 'Biscuits', description: 'Easy favourites for everyone.' },
        chocolates: { name: 'Chocolates', description: 'A small treat to make it sweeter.' }
      }
    },
    social: {
      eyebrow: 'Stay connected',
      heading: 'Say hello',
      body: 'For a quick question or a friendly hello before your visit, reach out to Shree Bhoothnath General Stores on WhatsApp.',
      instagram: 'Instagram',
      facebook: 'Facebook',
      whatsapp: 'WhatsApp',
      note: 'Links open the business’s official messaging or social pages directly.'
    },
    footer: {
      businessName: 'Shree Bhoothnath General Stores',
      tagline: 'Near the entrance to Bhootnath Temple hill, Belagavi, Karnataka.',
      independent:
        'This website is independently operated by Shree Bhoothnath General Stores. It is not affiliated with the temple committee, government, or any access-management authority.',
      contact: 'Contact',
      directions: 'Directions',
      social: 'Social',
      language: 'Language',
      disclaimer:
        'Visitor information is based on local observations and may change. Please confirm access, charges, and facilities locally.',
      copyright: '© {year} Shree Bhoothnath General Stores. All rights reserved.',
      madeWith: 'Made with care for visitors to Bhootnath.'
    },
    catalogue: {
      title: 'Shop Catalogue',
      description:
        'A look at what you can pick up at Shree Bhoothnath General Stores, right near the entrance to Bhootnath Temple hill.',
      statusHeading: 'The catalogue is being prepared',
      statusBody:
        'We’re putting together a helpful list of products and categories. In the meantime, you’re welcome to visit the store near the entrance for refreshments and everyday essentials.',
      note: 'Product availability may vary. The catalogue will be updated here when ready.',
      categoriesHeading: 'Browse by category',
      categoriesIntro: 'These categories give you a quick idea of what the store usually carries.',
      comingSoon: 'Full product list coming soon',
      backHome: 'Back to home'
    },
    common: {
      learnMore: 'Learn more',
      openInMaps: 'Open in Google Maps',
      placeholderImage: 'Placeholder image — original photo to be added'
    }
  },
  kn: {
    meta: {
      homeTitle: 'ಬೆಳಗಾವಿ ಸಮೀಪದ ಭೂತನಾಥ | ಭೇಟಿ ನೀಡಲು ಒಂದು ಶಾಂತ ಸ್ಥಳ',
      homeDescription:
        'ಬೆಳಗಾವಿ, ಕರ್ನಾಟಕದ ಸಮೀಪದ ಭೂತನಾಥವನ್ನು ಅನ್ವೇಷಿಸಿ — ಸೂರ್ಯೋದಯ, ಸೂರ್ಯಾಸ್ತ, ದೃಶ್ಯಗಳು ಮತ್ತು ಪ್ರೀತಿಪಾತ್ರರೊಂದಿಗೆ ಶಾಂತ ಸಮಯಕ್ಕೆ ಸೂಕ್ತ ಸ್ಥಳ. ನಿಮ್ಮ ಭೇಟಿಯನ್ನು ಯೋಜಿಸಿ ಮತ್ತು ಪ್ರವೇಶದ ಬಳಿ ಶ್ರೀ ಭೂತನಾಥ ಜನರಲ್ ಸ್ಟೋರ್ಸ್ ಅನ್ನು ಕಂಡುಕೊಳ್ಳಿ.',
      catalogueTitle: 'ಅಂಗಡಿ ಸೂಚಿಪಟ್ಟಿ | ಶ್ರೀ ಭೂತನಾಥ ಜನರಲ್ ಸ್ಟೋರ್ಸ್',
      catalogueDescription:
        'ಬೆಳಗಾವಿಯ ಭೂತನಾಥ ದೇವಸ್ಥಾನ ಗುಡ್ಡದ ಪ್ರವೇಶದ ಬಳಿ ಇರುವ ಶ್ರೀ ಭೂತನಾಥ ಜನರಲ್ ಸ್ಟೋರ್ಸ್‌ನ ಉತ್ಪನ್ನ ವರ್ಗಗಳನ್ನು ನೋಡಿ.',
      siteName: 'ಭೂತನಾಥ'
    },
    nav: {
      home: 'ಮುಖಪುಟ',
      explore: 'ಭೂತನಾಥವನ್ನು ಅನ್ವೇಷಿಸಿ',
      catalogue: 'ಅಂಗಡಿ ಸೂಚಿಪಟ್ಟಿ',
      planVisit: 'ಭೇಟಿ ಯೋಜಿಸಿ',
      language: 'ಭಾಷೆ',
      menu: 'ಮೆನು ತೆರೆಯಿರಿ',
      closeMenu: 'ಮೆನು ಮುಚ್ಚಿರಿ',
      skipToContent: 'ವಿಷಯಕ್ಕೆ ಹೋಗಿ'
    },
    hero: {
      eyebrow: 'ಬೆಳಗಾವಿ, ಕರ್ನಾಟಕದ ಸಮೀಪ',
      heading: 'ಶಾಂತ ಗುಡ್ಡ. ಉಷ್ಣ ಸ್ವಾಗತ.',
      description:
        'ಭೂತನಾಥವು ನಿಂತು ಉಸಿರಾಡಲು, ಪ್ರೀತಿಪಾತ್ರರೊಂದಿಗೆ ಸ್ವಲ್ಪ ಸಮಯ ಕಳೆಯಲು ಒಂದು ಸ್ಥಳ — ವಿಶಾಲ ದೃಶ್ಯಗಳು, ಮೃದುವಾದ ಗಾಳಿ, ಮತ್ತು ಪ್ರವೇಶದ ಬಳಿ ಒಂದು ಸ್ಥಳೀಯ ಅಂಗಡಿಯ ಸೌಕರ್ಯ.',
      exploreCta: 'ಭೂತನಾಥವನ್ನು ಅನ್ವೇಷಿಸಿ',
      visitCta: 'ನಿಮ್ಮ ಭೇಟಿಯನ್ನು ಯೋಜಿಸಿ',
      pause: 'ಪನೋರಮಾ ನಿಲ್ಲಿಸಿ',
      play: 'ಪನೋರಮಾ ಚಾಲನೆ ಮಾಡಿ',
      sceneLabel: 'ದೃಶ್ಯ',
      morning: 'ಬೆಳಗ್ಗೆ',
      afternoon: 'ಮಧ್ಯಾಹ್ನ',
      evening: 'ಸಂಜೆ',
      night: 'ರಾತ್ರಿ',
      panoramaAlt: 'ಭೂತನಾಥ ಭೂದೃಶ್ಯದ ಪನೋರಮಿಕ್ ನೋಟ',
      fallbackNote: 'ಮೂಲ ಚಿತ್ರಗಳನ್ನು ಸೇರಿಸಿದಾಗ ಭೂತನಾಥದ ಪನೋರಮಿಕ್ ಫೋಟೋ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.'
    },
    intro: {
      eyebrow: 'ಒಂದು ಸಣ್ಣ ವಿರಾಮ',
      heading: 'ದೈನಂದಿನ ಜೀವನದಿಂದ ಸ್ವಲ್ಪ ದೂರ.',
      line: 'ಮುಖ್ಯವಾದವರೊಂದಿಗೆ ಸ್ವಲ್ಪ ಹತ್ತಿರ.',
      body:
        'ನೀವು ವಿಶೇಷ ವ್ಯಕ್ತಿಯೊಂದಿಗೆ ಬಂದರೂ, ಸ್ನೇಹಿತರ ಗುಂಪಿನೊಂದಿಗೆ ಬಂದರೂ, ಕುಟುಂಬದೊಂದಿಗೆ ಬಂದರೂ, ಅಥವಾ ಒಬ್ಬರೇ ಪ್ರಯಾಣಿಸಿದರೂ — ಭೂತನಾಥವು ನಿಧಾನವಾಗಿ ನಿಂತು ದೃಶ್ಯವನ್ನು ಆಸ್ವಾದಿಸಲು ಶಾಂತ ಸ್ಥಳವನ್ನು ನೀಡುತ್ತದೆ.',
      couples: 'ಜೋಡಿಗಳು',
      friends: 'ಸ್ನೇಹಿತರು',
      families: 'ಕುಟುಂಬಗಳು',
      travellers: 'ಪ್ರಯಾಣಿಕರು'
    },
    discover: {
      eyebrow: 'ಭೂತನಾಥವನ್ನು ಅನ್ವೇಷಿಸಿ',
      heading: 'ಪ್ರಕೃತಿ, ದೃಶ್ಯಗಳು, ಮತ್ತು ಶಾಂತಿಯ ಕ್ಷಣ',
      intro:
        'ಬೆಳಗಾವಿಯ ಸಮೀಪ ನೈಸರ್ಗಿಕ ಬಂಡೆಗಳು ಮತ್ತು ತೆರೆದ ಆಕಾಶದ ನಡುವೆ ಇರುವ ಭೂತನಾಥ, ಅದರ ಸೌಂದರ್ಯ, ಶಾಂತ ಮೂಲೆಗಳು ಮತ್ತು ಅವಸರದಿಂದ ದೂರವಾದ ಅನುಭವಕ್ಕಾಗಿ ಪ್ರಿಯವಾಗಿದೆ.',
      templeTitle: 'ಭೂತನಾಥ ದೇವಸ್ಥಾನ',
      templeBody:
        'ನೈಸರ್ಗಿಕ ಬಂಡೆಗಳ ನಡುವೆ ಇರುವ ದೇವಸ್ಥಾನ, ಗುಡ್ಡಕ್ಕೆ ಅದರ ಹೆಸರು ಮತ್ತು ಶಾಂತ ಸ್ವಭಾವವನ್ನು ನೀಡುತ್ತದೆ.',
      sceneryTitle: 'ದೃಶ್ಯ ಮತ್ತು ಭೂದೃಶ್ಯ',
      sceneryBody:
        'ತೆರೆದ ನೋಟಗಳು, ಬಂಡೆಯ ಗುಡ್ಡಗಳು, ಮತ್ತು ಇನ್ನಷ್ಟು ಸಮಯ ಉಳಿಯಲು ಆಹ್ವಾನಿಸುವ ಭೂದೃಶ್ಯ.',
      villagesTitle: 'ಹತ್ತಿರದ ಹಳ್ಳಿಗಳು ಮತ್ತು ನೋಟಗಳು',
      villagesBody:
        'ಮೇಲಿನಿಂದ ಸುತ್ತಮುತ್ತಲಿನ ಗ್ರಾಮೀಣ ಪ್ರದೇಶ ಮತ್ತು ಹತ್ತಿರದ ಹಳ್ಳಿಗಳ ನೋಟಗಳನ್ನು ನೋಡಬಹುದು.',
      goldenTitle: 'ಸೂರ್ಯೋದಯ ಮತ್ತು ಸೂರ್ಯಾಸ್ತ',
      goldenBody:
        'ಸುವರ್ಣ ಬೆಳಕಿಗೆ ಈ ಗುಡ್ಡವು ಸುಂದರ ಸ್ಥಳ — ಸೂರ್ಯೋದಯಕ್ಕೆ ಬೇಗ ಬಂದರೂ ಅಥವಾ ಸೂರ್ಯಾಸ್ತಕ್ಕಾಗಿ ಉಳಿದರೂ.',
      photoPlaceholder: 'ಭೂತನಾಥದ ಮೂಲ ಫೋಟೋವನ್ನು ಇಲ್ಲಿ ಸೇರಿಸಲಾಗುತ್ತದೆ.'
    },
    visit: {
      eyebrow: 'ನಿಮ್ಮ ಭೇಟಿಯನ್ನು ಯೋಜಿಸಿ',
      heading: 'ಹೋಗುವ ಮೊದಲು ತಿಳಿದುಕೊಳ್ಳಿ',
      intro:
        'ಸ್ಥಳೀಯ ಅವಲೋಕನಗಳ ಆಧಾರದ ಮೇಲೆ ಕೆಲವು ಸಹಾಯಕ ಟಿಪ್ಪಣಿಗಳು. ಪರಿಸ್ಥಿತಿಗಳು ಬದಲಾಗಬಹುದು, ಆದ್ದರಿಂದ ಬಂದ ನಂತರ ಸ್ಥಳೀಯವಾಗಿ ವಿವರಗಳನ್ನು ದೃಢಪಡಿಸಿ.',
      locationTitle: 'ಸ್ಥಳ ಮತ್ತು ದಿಕ್ಕುಗಳು',
      locationBody:
        'ಭೂತನಾಥವು ಬೆಳಗಾವಿ, ಕರ್ನಾಟಕದ ಸಮೀಪದಲ್ಲಿದೆ. ಶ್ರೀ ಭೂತನಾಥ ಜನರಲ್ ಸ್ಟೋರ್ಸ್ ಭೂತನಾಥ ದೇವಸ್ಥಾನ ಗುಡ್ಡದ ಪ್ರವೇಶದ ಬಳಿ ಇದೆ — ನೀವು ಬಂದಾಗ ಸುಲಭ ಗುರುತು.',
      directionsCta: 'Google Maps ನಲ್ಲಿ ದಿಕ್ಕುಗಳು ಪಡೆಯಿರಿ',
      accessTitle: 'ಅಲ್ಲಿಗೆ ಹೇಗೆ ಹೋಗುವುದು',
      accessBody: 'ರಸ್ತೆ ಸಂಪರ್ಕವಿದೆ, ಮೇಲ್ಭಾಗಕ್ಕೆ ಹೋಗಲು ಏರಿಕೆಯ ಭಾಗವಿದೆ.',
      accessRoad: 'ಏರಿಕೆಯ ಸಿಮೆಂಟ್ ರಸ್ತೆ ಸ್ವಲ್ಪ ಇಳಿಜಾರಾಗಿದೆ ಆದರೆ ಸಾಮಾನ್ಯವಾಗಿ ನಿರ್ವಹಿಸಬಹುದು.',
      accessParking: 'ಮೇಲ್ಭಾಗದ ಬಳಿ ಪಾರ್ಕಿಂಗ್ ಲಭ್ಯವಿದೆ.',
      accessWalk: 'ಎರಡುಚಕ್ರ ಮತ್ತು ನಾಲ್ಕುಚಕ್ರ ವಾಹನಗಳು ಮೇಲಕ್ಕೆ ಹೋಗಬಹುದು; ಕಾಲ್ನಡಿಗೆಯ ಪ್ರವೇಶವೂ ಸಾಧ್ಯ.',
      feesTitle: 'ಸೂಚಕ ಪ್ರವೇಶ ಶುಲ್ಕ',
      feesBody:
        'ಸ್ಥಳೀಯ ಭೇಟಿದಾರರು ತಿಳಿಸಿದ ಮಾಹಿತಿ (ಅಧಿಕೃತವಲ್ಲ). ಶುಲ್ಕವನ್ನು ಸ್ಥಳೀಯ ಸಮಿತಿ ಸದಸ್ಯರು ಅಥವಾ ನಿರ್ವಾಹಕರು ನಿರ್ವಹಿಸುತ್ತಾರೆ ಮತ್ತು ಬದಲಾಗಬಹುದು.',
      feeTwoWheeler: '₹20 — ಎರಡುಚಕ್ರ ವಾಹನಗಳು',
      feeFourWheeler: '₹50 — ನಾಲ್ಕುಚಕ್ರ ವಾಹನಗಳು',
      feePedestrian: 'ಉಚಿತ — ಕಾಲ್ನಡಿಗೆ ಪ್ರವೇಶ',
      feeHours: 'ವರದಿಯಾದ ಸಂಗ್ರಹ ಸಮಯ: ಸುಮಾರು ಬೆಳಗ್ಗೆ 7:00 – ಸಂಜೆ 7:00',
      facilitiesTitle: 'ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಏನು ತರಬೇಕು',
      facilitiesBody:
        'ಸೌಲಭ್ಯಗಳು ಸೀಮಿತ. ವಿಶೇಷವಾಗಿ ಬಿಸಿಲಿನ ದಿನಗಳಲ್ಲಿ ಸಿದ್ಧವಾಗಿ ಬರುವುದು ಉತ್ತಮ.',
      facilityWashroom: 'ಸಾರ್ವಜನಿಕ ಶೌಚಾಲಯಗಳು ಲಭ್ಯವಿರುವುದು ತಿಳಿದಿಲ್ಲ.',
      facilityWater: 'ಕುಡಿಯುವ ನೀರಿನ ಲಭ್ಯತೆ ಅನಿಶ್ಚಿತ — ನಿಮ್ಮದೇ ನೀರು ತರಿರಿ.',
      facilityShade: 'ನೆರಳು ಸೀಮಿತ; ಕೆಲವು ನೆರಳಿನ ಪ್ರದೇಶಗಳು ಮತ್ತು ಬೆಂಚುಗಳು ಲಭ್ಯವಿವೆ.',
      facilityNetwork: 'ಮೊಬೈಲ್ ನೆಟ್‌ವರ್ಕ್ ಸಂಪರ್ಕ ಲಭ್ಯವಿದೆ.',
      disclaimerTitle: 'ಒಂದು ಸ್ನೇಹಪರ ಸೂಚನೆ',
      disclaimerBody:
        'ಪ್ರವೇಶ ವ್ಯವಸ್ಥೆಗಳು, ಶುಲ್ಕಗಳು, ಸಮಯ ಮತ್ತು ಸೌಲಭ್ಯಗಳನ್ನು ಸ್ಥಳೀಯವಾಗಿ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಸೂಚನೆ ಇಲ್ಲದೆ ಬದಲಾಗಬಹುದು. ಈ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ಶ್ರೀ ಭೂತನಾಥ ಜನರಲ್ ಸ್ಟೋರ್ಸ್ ಸ್ವತಂತ್ರವಾಗಿ ನಿರ್ವಹಿಸುತ್ತದೆ ಮತ್ತು ಇದು ಅಧಿಕೃತ ಮೂಲವಲ್ಲ. ನಿಮ್ಮ ಭೇಟಿಗೆ ಮೊದಲು ಸ್ಥಳೀಯವಾಗಿ ಪ್ರಸ್ತುತ ವ್ಯವಸ್ಥೆಗಳನ್ನು ದೃಢಪಡಿಸಿ.',
      mapTitle: 'ನಕ್ಷೆಯಲ್ಲಿ ಭೂತನಾಥವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ',
      mapPlaceholder: 'ನೀವು ನೋಡಲು ಆಯ್ಕೆ ಮಾಡಿದಾಗ ನಕ್ಷೆ ಲೋಡ್ ಆಗುತ್ತದೆ.',
      openMap: 'Google Maps ನಲ್ಲಿ ತೆರೆಯಿರಿ'
    },
    sbgs: {
      eyebrow: 'ಪ್ರವೇಶದ ಬಳಿ',
      heading: 'ನಿಮ್ಮ ಸಣ್ಣ ಪ್ರವಾಸವನ್ನು ಸ್ವಲ್ಪ ಮಧುರವಾಗಿಸಿ.',
      tagline: 'ಉಷ್ಣ ಸ್ವಾಗತಕ್ಕಾಗಿ ಒಂದು ಸಣ್ಣ ನಿಲುಗಡೆ.',
      body:
        'ಶ್ರೀ ಭೂತನಾಥ ಜನರಲ್ ಸ್ಟೋರ್ಸ್ ಭೂತನಾಥ ದೇವಸ್ಥಾನ ಗುಡ್ಡದ ಪ್ರವೇಶದ ಬಳಿ ಇರುವ ಸ್ಥಳೀಯ ಜನರಲ್ ಸ್ಟೋರ್ ಆಗಿದೆ. ಮೇಲಕ್ಕೆ ಹೋಗುವ ಮೊದಲು ತಾಜಾ ಪಾನೀಯಗಳು ಮತ್ತು ತಿಂಡಿಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ, ಅಥವಾ ಹಿಂತಿರುಗುವಾಗ ನಿಮಗೆ ಒಂದು ಸಣ್ಣ ಉಡುಗೊರೆ ನೀಡಿ.',
      nearEntrance: 'ಭೂತನಾಥ ದೇವಸ್ಥಾನ ಗುಡ್ಡದ ಪ್ರವೇಶದ ಬಳಿ',
      independent: 'ಸ್ವತಂತ್ರವಾಗಿ ನಿರ್ವಹಿಸುವ ಸ್ಥಳೀಯ ಅಂಗಡಿ',
      storefrontAlt: 'ಪ್ರವೇಶದ ಬಳಿ ಇರುವ ಶ್ರೀ ಭೂತನಾಥ ಜನರಲ್ ಸ್ಟೋರ್ಸ್‌ನ ಚಿತ್ರಣ'
    },
    categories: {
      eyebrow: 'ನೀವು ಏನು ಕಾಣಬಹುದು',
      heading: 'ದಾರಿಗಾಗಿ ಸಣ್ಣ ಉಡುಗೊರೆಗಳು',
      intro:
        'ಗುಡ್ಡದ ಭೇಟಿಗೆ ಸೂಕ್ತವಾದ ತಾಜಾ ಪಾನೀಯಗಳು ಮತ್ತು ದೈನಂದಿನ ಅಗತ್ಯಗಳ ಸಣ್ಣ ಆಯ್ಕೆ. ಲಭ್ಯತೆ ಬದಲಾಗಬಹುದು.',
      exploreCta: 'ಸೂಚಿಪಟ್ಟಿಯನ್ನು ನೋಡಿ',
      note: 'ವರ್ಗ ಚಿತ್ರಣಗಳು ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಮಾತ್ರ; ನಿಖರ ಉತ್ಪನ್ನ ಲಭ್ಯತೆಯನ್ನು ಭರವಸೆ ನೀಡುವುದಿಲ್ಲ.',
      items: {
        coldDrinks: { name: 'ತಂಪು ಪಾನೀಯಗಳು', description: 'ಬಿಸಿಲಿನ ದಿನಕ್ಕೆ ತಂಪಾದ ಪಾನೀಯ.' },
        iceCreams: { name: 'ಐಸ್ ಕ್ರೀಮ್‌ಗಳು', description: 'ಒಂದು ಸಿಹಿ ಸಣ್ಣ ಉಡುಗೊರೆ.' },
        snacks: { name: 'ತಿಂಡಿಗಳು ಮತ್ತು ನಮಕೀನ್', description: 'ಹಂಚಿಕೊಳ್ಳಲು कुरಕುರೇ ತಿಂಡಿಗಳು.' },
        biscuits: { name: 'ಬಿಸ್ಕತ್ತುಗಳು', description: 'ಎಲ್ಲರಿಗೂ ಇಷ್ಟವಾದ ಸುಲಭ ಆಯ್ಕೆ.' },
        chocolates: { name: 'ಚಾಕೊಲೇಟ್‌ಗಳು', description: 'ಸಣ್ಣ ಸಿಹಿ ಸಂತೋಷ.' }
      }
    },
    social: {
      eyebrow: 'ಸಂಪರ್ಕದಲ್ಲಿರಿ',
      heading: 'ನಮಸ್ಕಾರ ಹೇಳಿ',
      body: 'ನಿಮ್ಮ ಭೇಟಿಯ ಮೊದಲು ಸಣ್ಣ ಪ್ರಶ್ನೆ ಅಥವಾ ಸ್ನೇಹಪರ ಸಂದೇಶಕ್ಕಾಗಿ ಶ್ರೀ ಭೂತನಾಥ ಜನರಲ್ ಸ್ಟೋರ್ಸ್‌ಗೆ WhatsApp ನಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ.',
      instagram: 'Instagram',
      facebook: 'Facebook',
      whatsapp: 'WhatsApp',
      note: 'ಲಿಂಕ್‌ಗಳು ವ್ಯಾಪಾರದ ಅಧಿಕೃತ ಸಂದೇಶ ಅಥವಾ ಸಾಮಾಜಿಕ ಪುಟಗಳನ್ನು ನೇರವಾಗಿ ತೆರೆಯುತ್ತವೆ.'
    },
    footer: {
      businessName: 'ಶ್ರೀ ಭೂತನಾಥ ಜನರಲ್ ಸ್ಟೋರ್ಸ್',
      tagline: 'ಭೂತನಾಥ ದೇವಸ್ಥಾನ ಗುಡ್ಡದ ಪ್ರವೇಶದ ಬಳಿ, ಬೆಳಗಾವಿ, ಕರ್ನಾಟಕ.',
      independent:
        'ಈ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ಶ್ರೀ ಭೂತನಾಥ ಜನರಲ್ ಸ್ಟೋರ್ಸ್ ಸ್ವತಂತ್ರವಾಗಿ ನಿರ್ವಹಿಸುತ್ತದೆ. ಇದು ದೇವಸ್ಥಾನ ಸಮಿತಿ, ಸರ್ಕಾರ ಅಥವಾ ಯಾವುದೇ ಪ್ರವೇಶ-ನಿರ್ವಹಣಾ ಪ್ರಾಧಿಕಾರದೊಂದಿಗೆ ಸಂಬಂಧಿಸಿಲ್ಲ.',
      contact: 'ಸಂಪರ್ಕ',
      directions: 'ದಿಕ್ಕುಗಳು',
      social: 'ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮ',
      language: 'ಭಾಷೆ',
      disclaimer:
        'ಭೇಟಿದಾರರ ಮಾಹಿತಿ ಸ್ಥಳೀಯ ಅವಲೋಕನಗಳ ಆಧಾರಿತವಾಗಿದೆ ಮತ್ತು ಬದಲಾಗಬಹುದು. ದಯವಿಟ್ಟು ಪ್ರವೇಶ, ಶುಲ್ಕಗಳು ಮತ್ತು ಸೌಲಭ್ಯಗಳನ್ನು ಸ್ಥಳೀಯವಾಗಿ ದೃಢಪಡಿಸಿ.',
      copyright: '© {year} ಶ್ರೀ ಭೂತನಾಥ ಜನರಲ್ ಸ್ಟೋರ್ಸ್. ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
      madeWith: 'ಭೂತನಾಥಕ್ಕೆ ಬರುವ ಭೇಟಿದಾರರಿಗಾಗಿ ಕಾಳಜಿಯಿಂದ ತಯಾರಿಸಲಾಗಿದೆ.'
    },
    catalogue: {
      title: 'ಅಂಗಡಿ ಸೂಚಿಪಟ್ಟಿ',
      description:
        'ಭೂತನಾಥ ದೇವಸ್ಥಾನ ಗುಡ್ಡದ ಪ್ರವೇಶದ ಬಳಿ ಇರುವ ಶ್ರೀ ಭೂತನಾಥ ಜನರಲ್ ಸ್ಟೋರ್ಸ್‌ನಲ್ಲಿ ನೀವು ಏನು ಪಡೆಯಬಹುದು ಎಂಬ ಒಂದು ನೋಟ.',
      statusHeading: 'ಸೂಚಿಪಟ್ಟಿ ಸಿದ್ಧವಾಗುತ್ತಿದೆ',
      statusBody:
        'ನಾವು ಉತ್ಪನ್ನಗಳು ಮತ್ತು ವರ್ಗಗಳ ಉಪಯುಕ್ತ ಪಟ್ಟಿಯನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತಿದ್ದೇವೆ. ಈ ಮಧ್ಯೆ, ತಾಜಾ ಪಾನೀಯಗಳು ಮತ್ತು ದೈನಂದಿನ ಅಗತ್ಯಗಳಿಗಾಗಿ ಪ್ರವೇಶದ ಬಳಿ ಇರುವ ಅಂಗಡಿಗೆ ಸ್ವಾಗತ.',
      note: 'ಉತ್ಪನ್ನ ಲಭ್ಯತೆ ಬದಲಾಗಬಹುದು. ಸಿದ್ಧವಾದಾಗ ಸೂಚಿಪಟ್ಟಿಯನ್ನು ಇಲ್ಲಿ ನವೀಕರಿಸಲಾಗುತ್ತದೆ.',
      categoriesHeading: 'ವರ್ಗದ ಮೂಲಕ ನೋಡಿ',
      categoriesIntro: 'ಅಂಗಡಿಯಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ ಲಭ್ಯವಿರುವ ವಸ್ತುಗಳ ಬಗ್ಗೆ ಈ ವರ್ಗಗಳು ತ್ವರಿತ ಕಲ್ಪನೆ ನೀಡುತ್ತವೆ.',
      comingSoon: 'ಪೂರ್ಣ ಉತ್ಪನ್ನ ಪಟ್ಟಿ ಶೀಘ್ರದಲ್ಲೇ',
      backHome: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ'
    },
    common: {
      learnMore: 'ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ',
      openInMaps: 'Google Maps ನಲ್ಲಿ ತೆರೆಯಿರಿ',
      placeholderImage: 'ಪ್ಲೇಸ್‌ಹೋಲ್ಡರ್ ಚಿತ್ರ — ಮೂಲ ಫೋಟೋವನ್ನು ಸೇರಿಸಲಾಗುತ್ತದೆ'
    }
  },
  hi: {
    meta: {
      homeTitle: 'बेलगावी के पास भूतनाथ | घूमने के लिए एक शांत जगह',
      homeDescription:
        'बेलगावी, कर्नाटक के पास भूतनाथ को जानें — सूर्योदय, सूर्यास्त, सुंदर दृश्यों और अपनों के साथ शांत समय के लिए एक सुंदर स्थान। अपनी यात्रा की योजना बनाएं और प्रवेश द्वार के पास श्री भूतनाथ जनरल स्टोर्स खोजें।',
      catalogueTitle: 'दुकान सूची | श्री भूतनाथ जनरल स्टोर्स',
      catalogueDescription:
        'बेलगावी में भूतनाथ मंदिर पहाड़ी के प्रवेश द्वार के पास स्थित श्री भूतनाथ जनरल स्टोर्स की उत्पाद श्रेणियाँ देखें।',
      siteName: 'भूतनाथ'
    },
    nav: {
      home: 'मुख्य पृष्ठ',
      explore: 'भूतनाथ देखें',
      catalogue: 'दुकान सूची',
      planVisit: 'यात्रा की योजना',
      language: 'भाषा',
      menu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
      skipToContent: 'सामग्री पर जाएँ'
    },
    hero: {
      eyebrow: 'बेलगावी, कर्नाटक के पास',
      heading: 'एक शांत पहाड़ी। एक गर्मजोशी भरा स्वागत।',
      description:
        'भूतनाथ एक ऐसी जगह है जहाँ आप रुकें, साँस लें और अपने खास लोगों के साथ कुछ समय बिताएँ — खुले दृश्य, हल्की हवा और प्रवेश द्वार के पास स्थानीय दुकान की सुविधा के साथ।',
      exploreCta: 'भूतनाथ देखें',
      visitCta: 'अपनी यात्रा की योजना बनाएं',
      pause: 'पैनोरमा रोकें',
      play: 'पैनोरमा चलाएँ',
      sceneLabel: 'दृश्य',
      morning: 'सुबह',
      afternoon: 'दोपहर',
      evening: 'शाम',
      night: 'रात',
      panoramaAlt: 'भूतनाथ के परिदृश्य का पैनोरमिक दृश्य',
      fallbackNote: 'मूल तस्वीरें जोड़ने पर यहाँ भूतनाथ का पैनोरमिक फोटो दिखाई देगा।'
    },
    intro: {
      eyebrow: 'एक छोटा सा विराम',
      heading: 'रोज़मर्रा की भागदौड़ से थोड़ी दूरी।',
      line: 'जो ज़रूरी हैं, उनके थोड़े और करीब।',
      body:
        'चाहे आप किसी खास व्यक्ति के साथ आएँ, दोस्तों के समूह के साथ, परिवार के साथ, या अकेले यात्रा पर — भूतनाथ एक सादा और शांत स्थान देता है जहाँ आप धीमे होकर दृश्य का आनंद ले सकते हैं।',
      couples: 'जोड़े',
      friends: 'दोस्त',
      families: 'परिवार',
      travellers: 'यात्री'
    },
    discover: {
      eyebrow: 'भूतनाथ देखें',
      heading: 'प्रकृति, दृश्य और सुकून का पल',
      intro:
        'बेलगावी के पास प्राकृतिक चट्टानों और खुले आसमान के बीच बसा भूतनाथ अपने सुंदर दृश्यों, शांत कोनों और भागदौड़ से दूर होने के एहसास के लिए पसंद किया जाता है।',
      templeTitle: 'भूतनाथ मंदिर',
      templeBody:
        'प्राकृतिक चट्टानों के बीच स्थित मंदिर, जो इस पहाड़ी को उसका नाम और शांत स्वभाव देता है।',
      sceneryTitle: 'दृश्य और परिदृश्य',
      sceneryBody:
        'खुले नज़ारे, पथरीली पहाड़ियाँ और ऐसा परिदृश्य जो आपको कुछ पल और ठहरने के लिए बुलाए।',
      villagesTitle: 'आस-पास के गाँव और नज़ारे',
      villagesBody:
        'ऊपर से आप आसपास के ग्रामीण क्षेत्र और पास के गाँवों की झलक देख सकते हैं।',
      goldenTitle: 'सूर्योदय और सूर्यास्त',
      goldenBody:
        'सुनहरी रोशनी के लिए यह पहाड़ी खूबसूरत जगह है — चाहे आप सूर्योदय के लिए जल्दी आएँ या सूर्यास्त तक रुकें।',
      photoPlaceholder: 'भूतनाथ की मूल तस्वीर यहाँ जोड़ी जाएगी।'
    },
    visit: {
      eyebrow: 'अपनी यात्रा की योजना बनाएं',
      heading: 'जाने से पहले जान लें',
      intro:
        'स्थानीय अनुभवों के आधार पर कुछ उपयोगी बातें। परिस्थितियाँ बदल सकती हैं, इसलिए पहुँचने पर स्थानीय स्तर पर जानकारी की पुष्टि करें।',
      locationTitle: 'स्थान और दिशा-निर्देश',
      locationBody:
        'भूतनाथ बेलगावी, कर्नाटक के पास है। श्री भूतनाथ जनरल स्टोर्स भूतनाथ मंदिर पहाड़ी के प्रवेश द्वार के ठीक पास स्थित है — पहुँचने पर एक आसान पहचान।',
      directionsCta: 'Google Maps पर दिशा-निर्देश पाएँ',
      accessTitle: 'वहाँ कैसे पहुँचें',
      accessBody: 'सड़क से पहुँचा जा सकता है, और ऊपर तक जाने के लिए चढ़ाई वाला हिस्सा है।',
      accessRoad: 'ऊपर जाने वाली सीमेंटेड सड़क थोड़ी ढलानदार है, लेकिन आम तौर पर manageable है।',
      accessParking: 'ऊपर के पास पार्किंग उपलब्ध है।',
      accessWalk: 'दो-पहिया और चार-पहिया वाहन ऊपर जा सकते हैं; पैदल भी जा सकते हैं।',
      feesTitle: 'संकेतात्मक प्रवेश शुल्क',
      feesBody:
        'स्थानीय आगंतुकों द्वारा बताया गया (आधिकारिक नहीं)। शुल्क स्थानीय समिति सदस्यों या संचालकों द्वारा प्रबंधित किया जाता है और बदल सकता है।',
      feeTwoWheeler: '₹20 — दो-पहिया वाहन',
      feeFourWheeler: '₹50 — चार-पहिया वाहन',
      feePedestrian: 'निःशुल्क — पैदल प्रवेश',
      feeHours: 'बताया गया शुल्क समय: लगभग सुबह 7:00 – शाम 7:00',
      facilitiesTitle: 'सुविधाएँ और क्या साथ लाएँ',
      facilitiesBody:
        'सुविधाएँ सीमित हैं। खासकर गर्म दिनों में तैयार होकर आना अच्छा रहेगा।',
      facilityWashroom: 'सार्वजनिक शौचालय उपलब्ध होने की जानकारी नहीं है।',
      facilityWater: 'पीने के पानी की उपलब्धता अनिश्चित है — अपना पानी साथ लाएँ।',
      facilityShade: 'छाया सीमित है; कुछ छायादार जगहें और बेंच उपलब्ध हैं।',
      facilityNetwork: 'मोबाइल नेटवर्क कनेक्टिविटी उपलब्ध है।',
      disclaimerTitle: 'एक मित्रवत सूचना',
      disclaimerBody:
        'प्रवेश व्यवस्था, शुल्क, समय और सुविधाएँ स्थानीय स्तर पर प्रबंधित होती हैं और बिना सूचना बदली जा सकती हैं। यह वेबसाइट श्री भूतनाथ जनरल स्टोर्स द्वारा स्वतंत्र रूप से संचालित है और यह कोई आधिकारिक स्रोत नहीं है। कृपया यात्रा से पहले स्थानीय स्तर पर वर्तमान व्यवस्था की पुष्टि करें।',
      mapTitle: 'मानचित्र पर भूतनाथ खोजें',
      mapPlaceholder: 'जब आप देखना चाहें, तब मानचित्र लोड होगा।',
      openMap: 'Google Maps में खोलें'
    },
    sbgs: {
      eyebrow: 'प्रवेश द्वार के पास',
      heading: 'अपनी छोटी सी सैर को थोड़ा और मीठा बनाइए।',
      tagline: 'गर्मजोशी भरे स्वागत के लिए एक छोटा सा ठहराव।',
      body:
        'श्री भूतनाथ जनरल स्टोर्स भूतनाथ मंदिर पहाड़ी के प्रवेश द्वार के ठीक पास स्थित एक स्थानीय जनरल स्टोर है। ऊपर जाने से पहले ठंडे पेय और नाश्ता ले लें, या लौटते समय खुद को एक छोटा सा treat दें।',
      nearEntrance: 'भूतनाथ मंदिर पहाड़ी के प्रवेश द्वार के ठीक पास',
      independent: 'स्वतंत्र रूप से संचालित स्थानीय दुकान',
      storefrontAlt: 'प्रवेश द्वार के पास श्री भूतनाथ जनरल स्टोर्स का चित्रण'
    },
    categories: {
      eyebrow: 'आपको क्या मिलेगा',
      heading: 'रास्ते के लिए छोटी-छोटी चीज़ें',
      intro:
        'पहाड़ी यात्रा के लिए उपयुक्त ठंडे पेय और रोज़मर्रा की ज़रूरी चीज़ों का छोटा चयन। उपलब्धता बदल सकती है।',
      exploreCta: 'सूची देखें',
      note: 'श्रेणी चित्र केवल मार्गदर्शन के लिए हैं; ये सटीक उत्पाद उपलब्धता का वादा नहीं करते।',
      items: {
        coldDrinks: { name: 'ठंडे पेय', description: 'गर्म दिन के लिए ठंडी घूँट।' },
        iceCreams: { name: 'आइसक्रीम', description: 'एक मीठा छोटा तोहफ़ा।' },
        snacks: { name: 'नाश्ता और नमकीन', description: 'साझा करने के लिए कुरकुरे स्नैक्स।' },
        biscuits: { name: 'बिस्कुट', description: 'सबके लिए आसान पसंद।' },
        chocolates: { name: 'चॉकलेट', description: 'थोड़ी सी मिठास।' }
      }
    },
    social: {
      eyebrow: 'जुड़े रहें',
      heading: 'नमस्ते कहें',
      body: 'अपनी यात्रा से पहले किसी छोटे सवाल या दोस्ताना संदेश के लिए श्री भूतनाथ जनरल स्टोर्स से WhatsApp पर संपर्क करें।',
      instagram: 'Instagram',
      facebook: 'Facebook',
      whatsapp: 'WhatsApp',
      note: 'लिंक सीधे व्यवसाय के आधिकारिक मैसेजिंग या सोशल पेज खोलते हैं।'
    },
    footer: {
      businessName: 'श्री भूतनाथ जनरल स्टोर्स',
      tagline: 'भूतनाथ मंदिर पहाड़ी के प्रवेश द्वार के पास, बेलगावी, कर्नाटक।',
      independent:
        'यह वेबसाइट श्री भूतनाथ जनरल स्टोर्स द्वारा स्वतंत्र रूप से संचालित है। यह मंदिर समिति, सरकार या किसी भी पहुँच-प्रबंधन प्राधिकरण से संबद्ध नहीं है।',
      contact: 'संपर्क',
      directions: 'दिशा-निर्देश',
      social: 'सोशल मीडिया',
      language: 'भाषा',
      disclaimer:
        'आगंतुक जानकारी स्थानीय अवलोकनों पर आधारित है और बदल सकती है। कृपया प्रवेश, शुल्क और सुविधाओं की पुष्टि स्थानीय स्तर पर करें।',
      copyright: '© {year} श्री भूतनाथ जनरल स्टोर्स। सर्वाधिकार सुरक्षित।',
      madeWith: 'भूतनाथ आने वाले यात्रियों के लिए स्नेह से बनाया गया।'
    },
    catalogue: {
      title: 'दुकान सूची',
      description:
        'भूतनाथ मंदिर पहाड़ी के प्रवेश द्वार के पास स्थित श्री भूतनाथ जनरल स्टोर्स में आप क्या ले सकते हैं, इसकी एक झलक।',
      statusHeading: 'सूची तैयार की जा रही है',
      statusBody:
        'हम उत्पादों और श्रेणियों की एक उपयोगी सूची तैयार कर रहे हैं। तब तक, ठंडे पेय और रोज़मर्रा की ज़रूरी चीज़ों के लिए प्रवेश द्वार के पास दुकान पर आपका स्वागत है।',
      note: 'उत्पाद उपलब्धता बदल सकती है। तैयार होने पर सूची यहाँ अपडेट की जाएगी।',
      categoriesHeading: 'श्रेणी के अनुसार देखें',
      categoriesIntro: 'ये श्रेणियाँ आपको जल्दी समझ देती हैं कि दुकान में आमतौर पर क्या मिलता है।',
      comingSoon: 'पूरी उत्पाद सूची जल्द आ रही है',
      backHome: 'मुख्य पृष्ठ पर वापस जाएँ'
    },
    common: {
      learnMore: 'और जानें',
      openInMaps: 'Google Maps में खोलें',
      placeholderImage: 'प्लेसहोल्डर छवि — मूल फोटो जोड़ी जाएगी'
    }
  },
  mr: {
    meta: {
      homeTitle: 'बेळगावीजवळ भूतनाथ | भेट देण्यासाठी शांत ठिकाण',
      homeDescription:
        'बेळगावी, कर्नाटकजवळील भूतनाथ शोधा — सूर्योदय, सूर्यास्त, सुंदर दृश्ये आणि आपल्यांसोबत शांत वेळ घालवण्यासाठी एक सुंदर ठिकाण. आपल्या भेटीचे नियोजन करा आणि प्रवेशद्वाराजवळ श्री भूतनाथ जनरल स्टोअर्स शोधा.',
      catalogueTitle: 'दुकान सूची | श्री भूतनाथ जनरल स्टोअर्स',
      catalogueDescription:
        'बेळगावी येथील भूतनाथ मंदिर टेकडीच्या प्रवेशद्वाराजवळ असलेल्या श्री भूतनाथ जनरल स्टोअर्समधील उत्पादन श्रेणी पहा.',
      siteName: 'भूतनाथ'
    },
    nav: {
      home: 'मुख्यपृष्ठ',
      explore: 'भूतनाथ एक्सप्लोर करा',
      catalogue: 'दुकान सूची',
      planVisit: 'भेटीचे नियोजन',
      language: 'भाषा',
      menu: 'मेनू उघडा',
      closeMenu: 'मेनू बंद करा',
      skipToContent: 'मजकुरावर जा'
    },
    hero: {
      eyebrow: 'बेळगावी, कर्नाटकजवळ',
      heading: 'एक शांत टेकडी. एक ऊबदार स्वागत.',
      description:
        'भूतनाथ हे थांबण्यासाठी, श्वास घेण्यासाठी आणि आपल्या माणसांसोबत थोडा वेळ घालवण्यासाठी एक ठिकाण आहे — विस्तीर्ण दृश्ये, मंद वारा आणि प्रवेशद्वाराजवळ स्थानिक दुकानाची सोय.',
      exploreCta: 'भूतनाथ एक्सप्लोर करा',
      visitCta: 'तुमच्या भेटीचे नियोजन करा',
      pause: 'पॅनोरामा थांबवा',
      play: 'पॅनोरामा सुरू करा',
      sceneLabel: 'दृश्य',
      morning: 'सकाळ',
      afternoon: 'दुपार',
      evening: 'संध्याकाळ',
      night: 'रात्र',
      panoramaAlt: 'भूतनाथ परिसराचे पॅनोरमिक दृश्य',
      fallbackNote: 'मूळ प्रतिमा जोडल्यावर येथे भूतनाथचा पॅनोरमिक फोटो दिसेल.'
    },
    intro: {
      eyebrow: 'एक छोटा विराम',
      heading: 'दैनंदिन धावपळीपासून थोडे अंतर.',
      line: 'महत्त्वाच्या माणसांच्या थोडे अधिक जवळ.',
      body:
        'तुम्ही खास व्यक्तीसोबत आलात, मित्रांच्या गटासोबत, कुटुंबासोबत किंवा एकटेच प्रवासात — भूतनाथ तुम्हाला थोडे थांबून दृश्यांचा आनंद घेण्यासाठी एक साधे आणि शांत ठिकाण देते.',
      couples: 'जोडपी',
      friends: 'मित्र',
      families: 'कुटुंबे',
      travellers: 'प्रवासी'
    },
    discover: {
      eyebrow: 'भूतनाथ एक्सप्लोर करा',
      heading: 'निसर्ग, दृश्ये आणि शांततेचा क्षण',
      intro:
        'बेळगावीजवळ नैसर्गिक खडक आणि मोकळ्या आकाशामध्ये वसलेला भूतनाथ, त्याच्या सौंदर्यासाठी, शांत कोपऱ्यांसाठी आणि धावपळीपासून दूर असल्याच्या अनुभवासाठी आवडला जातो.',
      templeTitle: 'भूतनाथ मंदिर',
      templeBody:
        'नैसर्गिक खडकांमध्ये वसलेले मंदिर, जे या टेकडीला तिचे नाव आणि शांत स्वभाव देते.',
      sceneryTitle: 'दृश्य आणि परिसर',
      sceneryBody:
        'मोकळी दृश्ये, खडकाळ टेकड्या आणि अजून थोडा वेळ थांबावेसे वाटणारा परिसर.',
      villagesTitle: 'जवळची गावे आणि दृश्ये',
      villagesBody:
        'वरून आसपासचा ग्रामीण परिसर आणि जवळच्या गावांची झलक पाहता येते.',
      goldenTitle: 'सूर्योदय आणि सूर्यास्त',
      goldenBody:
        'सोनेरी प्रकाशासाठी ही टेकडी सुंदर ठिकाण आहे — सूर्योदयासाठी लवकर आलात तरी किंवा सूर्यास्तापर्यंत थांबलात तरी.',
      photoPlaceholder: 'भूतनाथचा मूळ फोटो येथे जोडला जाईल.'
    },
    visit: {
      eyebrow: 'तुमच्या भेटीचे नियोजन करा',
      heading: 'जाण्यापूर्वी जाणून घ्या',
      intro:
        'स्थानिक निरीक्षणांवर आधारित काही उपयुक्त सूचना. परिस्थिती बदलू शकते, त्यामुळे पोहोचल्यावर स्थानिक पातळीवर माहितीची खात्री करा.',
      locationTitle: 'स्थान आणि दिशा',
      locationBody:
        'भूतनाथ बेळगावी, कर्नाटकजवळ आहे. श्री भूतनाथ जनरल स्टोअर्स भूतनाथ मंदिर टेकडीच्या प्रवेशद्वाराजवळच आहे — पोहोचताना एक सोपा खुणेचा ठाव.',
      directionsCta: 'Google Maps वर दिशा मिळवा',
      accessTitle: 'तिथे कसे पोहोचाल',
      accessBody: 'रस्त्याने जाता येते, आणि वर पोहोचण्यासाठी चढाचा भाग आहे.',
      accessRoad: 'वर जाणारा सिमेंट रस्ता थोडा चढणारा आहे, पण सामान्यतः व्यवस्थित आहे.',
      accessParking: 'वरच्या बाजूला पार्किंग उपलब्ध आहे.',
      accessWalk: 'दुचाकी आणि चारचाकी वाहने वर जाऊ शकतात; पायीही जाता येते.',
      feesTitle: 'सूचक प्रवेश शुल्क',
      feesBody:
        'स्थानिक अभ्यागतांनी सांगितलेली माहिती (अधिकृत नाही). शुल्क स्थानिक समिती सदस्य किंवा चालक यांच्याकडून व्यवस्थापित केले जाते आणि बदलू शकते.',
      feeTwoWheeler: '₹20 — दुचाकी',
      feeFourWheeler: '₹50 — चारचाकी',
      feePedestrian: 'मोफत — पायी प्रवेश',
      feeHours: 'सांगितलेली शुल्क वेळ: साधारण सकाळी 7:00 – संध्याकाळी 7:00',
      facilitiesTitle: 'सुविधा आणि काय सोबत न्यावे',
      facilitiesBody:
        'सुविधा मर्यादित आहेत. विशेषतः उष्ण दिवसांत तयारीनिशी येणे चांगले.',
      facilityWashroom: 'सार्वजनिक स्वच्छतागृहे उपलब्ध असल्याची माहिती नाही.',
      facilityWater: 'पिण्याच्या पाण्याची उपलब्धता अनिश्चित आहे — आपले पाणी सोबत ठेवा.',
      facilityShade: 'सावली मर्यादित आहे; काही सावलीची ठिकाणे आणि बाक उपलब्ध आहेत.',
      facilityNetwork: 'मोबाइल नेटवर्क उपलब्ध आहे.',
      disclaimerTitle: 'एक मैत्रीपूर्ण सूचना',
      disclaimerBody:
        'प्रवेश व्यवस्था, शुल्क, वेळा आणि सुविधा स्थानिक पातळीवर व्यवस्थापित केल्या जातात आणि पूर्वसूचना न देता बदलू शकतात. ही वेबसाइट श्री भूतनाथ जनरल स्टोअर्सद्वारे स्वतंत्रपणे चालवली जाते आणि हा अधिकृत स्रोत नाही. कृपया भेटीपूर्वी स्थानिक पातळीवर सध्याची व्यवस्था तपासा.',
      mapTitle: 'नकाशावर भूतनाथ शोधा',
      mapPlaceholder: 'तुम्ही पाहण्याचे निवडल्यावर नकाशा लोड होईल.',
      openMap: 'Google Maps मध्ये उघडा'
    },
    sbgs: {
      eyebrow: 'प्रवेशद्वाराजवळ',
      heading: 'तुमची छोटी सहल थोडी अधिक गोड करा.',
      tagline: 'ऊबदार स्वागतासाठी एक छोटा थांबा.',
      body:
        'श्री भूतनाथ जनरल स्टोअर्स हे भूतनाथ मंदिर टेकडीच्या प्रवेशद्वाराजवळ असलेले स्थानिक जनरल स्टोअर आहे. वर जाण्यापूर्वी थंड पेये आणि स्नॅक्स घ्या, किंवा परतताना स्वतःला एक छोटी ट्रीट द्या.',
      nearEntrance: 'भूतनाथ मंदिर टेकडीच्या प्रवेशद्वाराजवळच',
      independent: 'स्वतंत्रपणे चालवलेले स्थानिक दुकान',
      storefrontAlt: 'प्रवेशद्वाराजवळील श्री भूतनाथ जनरल स्टोअर्सचे चित्रण'
    },
    categories: {
      eyebrow: 'तुम्हाला काय मिळेल',
      heading: 'वाटेतल्या छोट्या गोड गोष्टी',
      intro:
        'टेकडीच्या भेटीसाठी योग्य थंड पेये आणि दैनंदिन गरजेच्या वस्तूंची छोटी निवड. उपलब्धता बदलू शकते.',
      exploreCta: 'सूची पहा',
      note: 'श्रेणीतील चित्रे केवळ मार्गदर्शनासाठी आहेत; अचूक उत्पादन उपलब्धतेचे वचन नाही.',
      items: {
        coldDrinks: { name: 'थंड पेये', description: 'गरम दिवसासाठी थंड घोट.' },
        iceCreams: { name: 'आईस्क्रीम', description: 'एक गोड छोटी मेजवानी.' },
        snacks: { name: 'स्नॅक्स आणि नमकीन', description: 'वाटण्यासाठी कुरकुरीत स्नॅक्स.' },
        biscuits: { name: 'बिस्किटे', description: 'सर्वांसाठी सोपी आवड.' },
        chocolates: { name: 'चॉकलेट', description: 'थोडी गोड सरप्राईज.' }
      }
    },
    social: {
      eyebrow: 'जोडलेले रहा',
      heading: 'नमस्कार म्हणा',
      body: 'तुमच्या भेटीपूर्वी छोट्या प्रश्नासाठी किंवा मैत्रीपूर्ण संदेशासाठी श्री भूतनाथ जनरल स्टोअर्सशी WhatsApp वर संपर्क करा.',
      instagram: 'Instagram',
      facebook: 'Facebook',
      whatsapp: 'WhatsApp',
      note: 'लिंक्स थेट व्यवसायाचे अधिकृत मेसेजिंग किंवा सोशल पेज उघडतात.'
    },
    footer: {
      businessName: 'श्री भूतनाथ जनरल स्टोअर्स',
      tagline: 'भूतनाथ मंदिर टेकडीच्या प्रवेशद्वाराजवळ, बेळगावी, कर्नाटक.',
      independent:
        'ही वेबसाइट श्री भूतनाथ जनरल स्टोअर्सद्वारे स्वतंत्रपणे चालवली जाते. ती मंदिर समिती, सरकार किंवा कोणत्याही प्रवेश-व्यवस्थापन प्राधिकरणाशी संलग्न नाही.',
      contact: 'संपर्क',
      directions: 'दिशा',
      social: 'सोशल मीडिया',
      language: 'भाषा',
      disclaimer:
        'अभ्यागत माहिती स्थानिक निरीक्षणांवर आधारित आहे आणि बदलू शकते. कृपया प्रवेश, शुल्क आणि सुविधांची स्थानिक पातळीवर खात्री करा.',
      copyright: '© {year} श्री भूतनाथ जनरल स्टोअर्स. सर्व हक्क राखीव.',
      madeWith: 'भूतनाथला येणाऱ्या अभ्यागतांसाठी काळजीपूर्वक तयार केले.'
    },
    catalogue: {
      title: 'दुकान सूची',
      description:
        'भूतनाथ मंदिर टेकडीच्या प्रवेशद्वाराजवळ असलेल्या श्री भूतनाथ जनरल स्टोअर्समध्ये तुम्हाला काय मिळू शकते याची एक झलक.',
      statusHeading: 'सूची तयार होत आहे',
      statusBody:
        'आम्ही उत्पादने आणि श्रेणींची एक उपयुक्त यादी तयार करत आहोत. तोपर्यंत, थंड पेये आणि दैनंदिन गरजेच्या वस्तूंसाठी प्रवेशद्वाराजवळील दुकानात तुमचे स्वागत आहे.',
      note: 'उत्पादन उपलब्धता बदलू शकते. तयार झाल्यावर सूची येथे अपडेट केली जाईल.',
      categoriesHeading: 'श्रेणीनुसार पहा',
      categoriesIntro: 'या श्रेणी तुम्हाला दुकानात सामान्यतः काय मिळते याची झटपट कल्पना देतात.',
      comingSoon: 'पूर्ण उत्पादन यादी लवकरच येत आहे',
      backHome: 'मुख्यपृष्ठावर परत जा'
    },
    common: {
      learnMore: 'अधिक जाणून घ्या',
      openInMaps: 'Google Maps मध्ये उघडा',
      placeholderImage: 'प्लेसहोल्डर प्रतिमा — मूळ फोटो जोडला जाईल'
    }
  }
};

export function getMessages(locale: Locale): Messages {
  return messages[locale] ?? messages.en;
}
