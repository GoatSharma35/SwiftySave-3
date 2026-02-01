/**
 * SwiftySave – configuration and content data.
 * Edit topics, search behavior, and copy here; app.js contains only executable logic.
 *
 * Topic structure:
 *   - id: string (URL fragment, e.g. 'choking')
 *   - title: string
 *   - subtitle: string
 *   - icon: string (emoji)
 *   - keywords: string[] (for search)
 *   - sections: Section[]
 *
 * Section structure (each detail page is built from these sections):
 *   - title: string (section heading)
 *   - type?: 'warning' | 'emergency' (optional; affects styling)
 *   - items: string[] (bullet list)
 */
window.SwiftySaveConfig = {
  /** Minimum characters before search runs */
  searchMinLength: 2,
  /** Max Levenshtein distance for autocorrect (per word) */
  autocorrectThreshold: 2,
  /** Max Levenshtein distance for similar/fuzzy search (per word or phrase) */
  fuzzyMatchThreshold: 2,
  /** Minimum word length to attempt autocorrect */
  autocorrectMinWordLength: 3,
  /** Default topic icon when not set */
  defaultIcon: '🩹',
  /** Message when search returns no results */
  noResultsMessage: 'No results. Try "bleeding", "choking", "CPR", or "burns".',
  /** Location message prefix for Share Location */
  locationMessagePrefix: 'Emergency! My location: ',
  /** Google Maps URL template for location (lat, lng) */
  mapsUrlTemplate: 'https://www.google.com/maps?q={lat},{lng}',

  /** Sidebar nav: hierarchy of topic groups. Each group has label and topicIds (ids from topics + 'home' | 'rating'). */
  navGroups: [
    { label: null, topicIds: ['home'] },
    { label: 'Supplies', topicIds: ['first-aid-supplies'] },
    { label: 'Wounds & injuries', topicIds: ['cuts', 'burns', 'sprains', 'fractures'] },
    { label: 'Bleeding & breathing', topicIds: ['nosebleeds', 'choking', 'cpr', 'anaphylaxis', 'breathing-problems'] },
    { label: 'Other injuries', topicIds: ['eye-injuries', 'insect-bites'] },
    { label: 'Environment', topicIds: ['poisoning', 'heat-cold'] },
    { label: 'You', topicIds: ['profile', 'rating'] }
  ],
  /** Title and icon for non-topic nav links (home, rating) */
  navSpecials: {
    home: { title: 'Home', icon: '🏠' },
    rating: { title: 'Rate & feedback', icon: '⭐' }
  },

  topics: [
    {
      id: 'first-aid-supplies',
      title: 'First Aid Supplies',
      subtitle: 'Essential supplies for emergency preparedness',
      icon: '🩹',
      keywords: ['first aid kit', 'bandages', 'gauze', 'antiseptic', 'emergency supplies', 'checklist', 'thermometer', 'gloves'],
      sections: [
        { type: 'warning', title: 'Important notes', items: ['Check expiration dates every 6 months', 'Keep kit in cool, dry place away from direct sunlight', 'Consider kits for home, car, and workplace', 'Customize for your family', 'Train family on kit location and basic first aid'] },
        { title: 'Wound care', items: ['Adhesive bandages (various sizes)', 'Sterile gauze pads (2x2, 3x3, 4x4 inches)', 'Medical tape', 'Elastic bandages (ACE wraps)', 'Triangular bandages', 'Butterfly bandages', 'Non-stick sterile pads', 'Rolled gauze'] },
        { title: 'Medications & ointments', items: ['Pain relievers (ibuprofen, acetaminophen, aspirin)', 'Antihistamine (Benadryl)', 'Anti-diarrheal', 'Hydrocortisone cream (1%)', 'Antibiotic ointment', 'Burn gel or aloe vera', 'Calamine lotion', 'Activated charcoal (for poisoning)'] },
        { title: 'Tools & equipment', items: ['Scissors (medical grade)', 'Tweezers', 'Digital thermometer', 'Disposable gloves (latex-free)', 'CPR face mask', 'Instant cold packs', 'Emergency blanket', 'Flashlight with extra batteries', 'Safety pins'] },
        { title: 'Cleaning supplies', items: ['Antiseptic wipes', 'Alcohol pads', 'Hydrogen peroxide', 'Hand sanitizer', 'Antibacterial soap', 'Saline solution (for eyes)'] },
        { title: 'Documentation & extras', items: ['Emergency contact numbers', 'First aid manual', 'List of family medications/allergies', 'Pen and paper', 'Emergency cash', 'Prescription medications (as needed)'] }
      ]
    },
    {
      id: 'cuts',
      title: 'Cuts & Wounds',
      subtitle: 'Step-by-step wound care',
      icon: '🩹',
      keywords: ['cut', 'wound', 'bleeding', 'laceration', 'gash', 'scrape', 'abrasion', 'puncture'],
      sections: [
        { title: 'For minor cuts', items: ['Clean your hands – wash thoroughly with soap and water', 'Stop the bleeding – apply gentle pressure with a clean cloth', 'Clean the wound – rinse with clean water; remove debris with tweezers cleaned with alcohol', 'Apply antibiotic – thin layer of antibiotic ointment if available', 'Cover the wound – use a sterile bandage or adhesive bandage', 'Change the dressing – keep wound clean and dry; change bandage daily'] },
        { type: 'warning', title: 'Seek medical help if', items: ['Cut is deeper than 1/4 inch', "Bleeding won't stop after 10 minutes of direct pressure", 'Cut has jagged or gaping edges', 'Signs of infection (increased pain, redness, swelling, pus)', "You can't clean the wound properly"] }
      ]
    },
    {
      id: 'burns',
      title: 'Burns',
      subtitle: 'Cool, clean, and protect',
      icon: '🔥',
      keywords: ['burn', 'scald', 'fire', 'heat', 'chemical burn', 'electrical burn', 'steam', 'sunburn'],
      sections: [
        { title: 'For minor burns (1st & 2nd degree)', items: ['Cool the burn – hold under cool (not cold) running water for 10–20 minutes', 'Remove jewelry – take off rings, bracelets before swelling begins', "Don't break blisters – if blisters form, don't pop them", 'Apply moisturizer – use aloe vera or moisturizer while skin is damp', 'Cover loosely – use sterile gauze bandage; don\'t wrap tightly', 'Take pain reliever – ibuprofen or acetaminophen can help'] },
        { type: 'warning', title: "Don't do this", items: ["Don't use ice, butter, or oil", "Don't break blisters", "Don't remove clothing stuck to burn", "Don't use cotton balls on wound"] },
        { type: 'emergency', title: 'Call 911 for', items: ['Burns larger than 3 inches across', 'Burns on face, hands, feet, genitals, or major joints', '3rd degree burns (white, charred, or leathery skin)', 'Chemical or electrical burns', 'Signs of infection'] }
      ]
    },
    {
      id: 'sprains',
      title: 'Sprains & Strains',
      subtitle: 'Treatment for sprains, strains, and joint injuries',
      icon: '🦶',
      keywords: ['sprain', 'strain', 'twisted ankle', 'pulled muscle', 'joint pain', 'swelling', 'ankle', 'wrist'],
      sections: [
        { title: 'RICE method', items: ['Rest – avoid using the injured area', 'Ice – apply cold pack for 15–20 minutes every 2–3 hours (wrap in cloth)', 'Compression – use elastic bandage to reduce swelling; don\'t wrap too tightly', 'Elevation – keep injured area above heart when possible'] },
        { type: 'warning', title: 'Seek medical help if', items: ['Severe pain or swelling', 'Unable to bear weight or move joint', 'Numbness or tingling', 'Joint looks deformed', 'No improvement after 2–3 days'] }
      ]
    },
    {
      id: 'fractures',
      title: 'Fractures & Broken Bones',
      subtitle: 'Emergency care for suspected fractures',
      icon: '🦴',
      keywords: ['fracture', 'broken bone', 'break', 'bone injury', 'deformed limb', 'compound fracture'],
      sections: [
        { title: 'Do', items: ['Call 911 for severe injury or if person cannot move', 'Keep person still; don\'t try to realign bone', 'Stop any bleeding – apply pressure with clean cloth', 'Apply ice to reduce swelling (wrap in cloth)', 'Immobilize the area – use splint or sling if trained; otherwise keep still'] },
        { type: 'emergency', title: 'Call 911 for', items: ['Bone protruding through skin', 'Heavy bleeding', 'Injury to head, neck, or back', 'Person unresponsive or having difficulty breathing', 'Deformed or unstable limb'] }
      ]
    },
    {
      id: 'choking',
      title: 'Choking Emergency',
      subtitle: 'Act fast – every second counts',
      icon: '🚨',
      keywords: ['choking', "can't breathe", 'heimlich', 'airway blocked', 'food stuck', 'gasping', 'suffocating'],
      sections: [
        { title: 'Signs of choking', items: ['Cannot speak, cough, or breathe', 'High-pitched sounds when trying to breathe', 'Hands clutching at throat', 'Face turns red, then blue', 'Loss of consciousness'] },
        { title: 'Adults & children over 1 year', items: ['Ask "Are you choking?" – if they can\'t speak, act immediately', 'Call 911 – or have someone else call', 'Give 5 back blows – lean person forward; hit firmly between shoulder blades', 'Give 5 abdominal thrusts – stand behind; hands above navel; thrust inward and upward', 'Alternate – 5 back blows, 5 abdominal thrusts until object comes out', 'If unconscious – start CPR'] },
        { title: 'Infants under 1 year', items: ['Support head and neck – hold baby face-down on your forearm', 'Give 5 back blows – heel of hand between shoulder blades', 'Turn baby over – support head; face-up on forearm', 'Give 5 chest thrusts – 2 fingers on center of chest, just below nipples', 'Alternate until object comes out or baby becomes unconscious'] },
        { type: 'warning', title: 'Important', items: ['Never do abdominal thrusts on infants under 1 year', 'If pregnant or obese, use chest thrusts instead of abdominal thrusts', 'Seek medical attention even if object is removed', 'Consider taking a first aid class'] }
      ]
    },
    {
      id: 'nosebleeds',
      title: 'Nosebleeds',
      subtitle: 'Simple steps to stop the bleeding',
      icon: '🩸',
      keywords: ['nosebleed', 'nose bleeding', 'bloody nose', 'nasal bleeding', 'epistaxis'],
      sections: [
        { title: 'Step-by-step treatment', items: ['Stay calm – keep person upright and calm', 'Lean forward – tilt head slightly forward (not back)', 'Pinch nostrils – thumb and index finger on soft part of nose', 'Hold 10–15 minutes – continuous pressure; breathe through mouth', 'Check – release pressure gently', 'If still bleeding – repeat pressure for another 10–15 minutes'] },
        { title: 'After bleeding stops', items: ["Don't blow nose for at least 12 hours", 'Avoid picking nose', 'Use saline spray to keep passages moist', 'Apply petroleum jelly inside nostrils'] },
        { type: 'warning', title: "Don't do this", items: ["Don't tilt head back", "Don't stuff tissues up nose", "Don't lie down flat", "Don't swallow blood"] },
        { type: 'emergency', title: 'Seek medical help if', items: ["Bleeding doesn't stop after 30 minutes of pressure", 'Nosebleed follows head injury', 'Dizzy or weak', 'Frequent nosebleeds (more than once a week)', 'Taking blood-thinning medication'] }
      ]
    },
    {
      id: 'eye-injuries',
      title: 'Eye Injuries',
      subtitle: 'Emergency treatment for eye injuries',
      icon: '👁️',
      keywords: ['eye injury', 'eye pain', 'something in eye', 'eye trauma', 'chemical in eye', 'scratched cornea'],
      sections: [
        { title: 'Foreign object in eye', items: ['Wash hands before touching eye', 'Don\'t rub the eye', 'Flush with clean water or saline – use cup or gentle stream', 'Pull upper lid over lower lid to help tears flush object out', 'If object doesn\'t come out or pain continues – seek medical care'] },
        { title: 'Chemical in eye', items: ['Flush immediately with lukewarm water for at least 15–20 minutes', 'Hold head so affected eye is lower; water runs away from other eye', 'Call Poison Control (1-800-222-1222) or 911', 'Remove contact lenses if present'] },
        { type: 'emergency', title: 'Seek emergency care for', items: ['Chemical burn', 'Cut or puncture', 'Object embedded in eye', 'Sudden vision changes', 'Severe pain'] }
      ]
    },
    {
      id: 'insect-bites',
      title: 'Insect Bites & Stings',
      subtitle: 'Treatment for bites and stings',
      icon: '🐝',
      keywords: ['insect bite', 'bee sting', 'wasp sting', 'spider bite', 'tick bite', 'swelling', 'itching'],
      sections: [
        { title: 'General care', items: ['Move to safe area – away from bees/wasps if needed', 'Remove stinger – scrape with credit card or fingernail; don\'t pinch', 'Wash with soap and water', 'Apply cold pack to reduce swelling', 'Use antihistamine or hydrocortisone for itching'] },
        { title: 'Tick bite', items: ['Remove tick with fine-tipped tweezers – grasp close to skin, pull steadily', 'Clean area with soap and water', 'Save tick in bag for testing if needed', 'Watch for rash or fever – see doctor if they develop'] },
        { type: 'emergency', title: 'Call 911 for severe reaction', items: ['Difficulty breathing', 'Swelling of face or throat', 'Dizziness or fainting', 'Rapid pulse', 'Hives all over body'] }
      ]
    },
    {
      id: 'cpr',
      title: 'CPR (Cardiopulmonary Resuscitation)',
      subtitle: 'Life-saving emergency procedure',
      icon: '❤️',
      keywords: ['cpr', 'cardiac arrest', 'heart stopped', 'unconscious', 'not breathing', 'chest compressions', 'rescue breathing'],
      sections: [
        { type: 'emergency', title: 'When to use CPR', items: ['Person is unconscious and not breathing normally', 'No pulse can be detected', 'Not responsive to verbal or physical stimuli'] },
        { title: 'CPR steps for adults', items: ['Call 911 immediately – or have someone else call', 'Position person on back on firm, flat surface', 'Tilt head back – lift chin to open airway', 'Place hands – heel of one hand on center of chest between nipples; other hand on top', 'Push hard and fast – at least 2 inches deep at 100–120 beats per minute', 'Let chest recoil fully between compressions', 'Give 30 compressions, then 2 rescue breaths', 'Continue until help arrives'] },
        { title: 'Rescue breathing', items: ['Tilt head back – lift chin', 'Pinch nose closed – create seal over mouth', 'Give 2 breaths – each 1 second; watch chest rise', 'Return to compressions'] },
        { title: 'Hands-only CPR', items: ['If not trained in rescue breathing, continuous compressions are still effective', 'Place hands on center of chest', 'Push hard and fast, at least 2 inches deep', "Don't stop until help arrives", 'Push to rhythm of "Stayin\' Alive" (100–120 BPM)'] },
        { type: 'warning', title: 'Important', items: ["Don't be afraid to push hard – broken ribs can heal; cardiac arrest is fatal", 'Switch with another person every 2 minutes', 'Continue until EMS arrives or person starts breathing', 'Get proper CPR training from certified instructors'] },
        { title: 'Children (1–8 years)', items: ['Use one or two hands for compressions', 'Compress about 2 inches or 1/3 chest depth', 'Gentler rescue breaths', 'Same ratio: 30 compressions, 2 breaths'] },
        { title: 'Infants (under 1 year)', items: ['Use 2 fingers for compressions', 'Compress about 1.5 inches', 'Cover mouth AND nose for rescue breaths', 'Same ratio: 30 compressions, 2 breaths'] }
      ]
    },
    {
      id: 'anaphylaxis',
      title: 'Anaphylaxis & Severe Allergic Reactions',
      subtitle: 'Emergency treatment for severe allergic reactions',
      icon: '⚠️',
      keywords: ['allergic reaction', 'anaphylaxis', 'epipen', 'hives', 'throat closing', 'food allergy', 'nut allergy'],
      sections: [
        { type: 'emergency', title: 'Signs of anaphylaxis', items: ['Difficulty breathing or wheezing', 'Swelling of face, lips, tongue, or throat', 'Rapid pulse', 'Dizziness or fainting', 'Hives or widespread rash', 'Nausea or vomiting'] },
        { title: 'What to do', items: ['Call 911 immediately', 'Use EpiPen or epinephrine auto-injector if available – inject in outer thigh', 'Have person lie down; raise legs if possible', 'If no improvement in 5 minutes, second dose if available', 'Stay with person until EMS arrives'] },
        { type: 'warning', title: 'Important', items: ['Use EpiPen even if unsure – side effects are manageable', 'Always seek emergency care after using epinephrine', 'Person should carry epinephrine if they have known severe allergies'] }
      ]
    },
    {
      id: 'breathing-problems',
      title: 'Breathing Problems & Asthma',
      subtitle: 'Emergency care for breathing difficulties',
      icon: '🫁',
      keywords: ['breathing problems', 'asthma attack', 'shortness of breath', 'wheezing', 'inhaler', 'respiratory distress'],
      sections: [
        { title: 'Asthma attack', items: ['Stay calm – help person stay calm', 'Sit upright – don\'t lie down', 'Use rescue inhaler (e.g. albuterol) – 1–2 puffs; repeat per doctor\'s instructions', 'Loosen tight clothing', 'Call 911 if no improvement or no inhaler'] },
        { type: 'emergency', title: 'Call 911 if', items: ['Lips or nails turning blue', 'Unable to speak in full sentences', 'Inhaler not helping', 'Severe distress or collapse'] }
      ]
    },
    {
      id: 'poisoning',
      title: 'Poisoning Emergency',
      subtitle: 'Quick action saves lives',
      icon: '☠️',
      keywords: ['poisoning', 'poison', 'overdose', 'toxic', 'ingested chemicals', 'poison control'],
      sections: [
        { type: 'emergency', title: 'Call Poison Control immediately', items: ['Poison Control: 1-800-222-1222', 'Or call 911 for severe symptoms (unconscious, not breathing, seizures)'] },
        { title: 'Signs of poisoning', items: ['Nausea and vomiting', 'Diarrhea', 'Abdominal pain', 'Difficulty breathing', 'Confusion or drowsiness', 'Seizures', 'Burns around mouth', 'Strange odor on breath'] },
        { title: 'Immediate steps', items: ['Assess safety – is the area safe?', 'Check breathing and consciousness – start CPR if needed', 'Call Poison Control – 1-800-222-1222', 'Identify the poison – save container/packaging', 'Follow Poison Control instructions', 'Monitor vital signs'] },
        { title: 'Swallowed poisons', items: ['DO NOT induce vomiting unless Poison Control says so', 'Remove remaining substance from mouth', 'Give water or milk only if conscious and can swallow', 'Keep person calm and upright if conscious'] },
        { title: 'Skin contact', items: ['Remove contaminated clothing', 'Flush with water for 15–20 minutes', 'Remove jewelry before swelling', "Don't use ointments unless instructed"] },
        { title: 'Inhaled poisons', items: ['Get to fresh air immediately', 'Loosen tight clothing', 'Check breathing – start rescue breathing if needed', "Don't enter contaminated area without protection"] },
        { type: 'warning', title: 'Never', items: ["Don't induce vomiting with corrosive substances", "Don't give activated charcoal unless instructed", "Don't give food or drink to unconscious person", "Don't assume small amounts are harmless", "Don't delay calling for help"] }
      ]
    },
    {
      id: 'heat-cold',
      title: 'Heat & Cold Exposure',
      subtitle: 'Treatment for heat and cold emergencies',
      icon: '🌡️',
      keywords: ['heat stroke', 'heat exhaustion', 'hypothermia', 'frostbite', 'overheating', 'dehydration', 'sunstroke'],
      sections: [
        { title: 'Heat exhaustion', items: ['Move to cool place', 'Lie down; raise legs slightly', 'Loosen clothing', 'Drink cool water (not alcohol)', 'Apply cool, wet cloths'] },
        { type: 'emergency', title: 'Heat stroke – call 911', items: ['Hot, dry skin or heavy sweating', 'Confusion or loss of consciousness', 'Rapid pulse', 'High body temperature', 'While waiting: move to shade, cool with water or ice packs (armpits, neck, groin)'] },
        { title: 'Hypothermia', items: ['Move to warm, dry place', 'Remove wet clothing', 'Warm center of body first – chest, neck, head', 'Use blankets, skin-to-skin if needed', 'Warm drinks if person is alert (no alcohol)'] },
        { title: 'Frostbite', items: ['Get out of cold', "Don't rub affected area", 'Warm gradually with warm (not hot) water', 'Don\'t use direct heat', 'Seek medical care'] }
      ]
    },
    {
      id: 'profile',
      title: 'Medical Profile',
      subtitle: 'Personal medical information and emergency contacts',
      icon: '📋',
      keywords: ['medical profile', 'emergency contacts', 'medical history', 'medications', 'allergies', 'blood type', 'ICE'],
      sections: [
        { title: 'What to keep handy', items: ['Emergency contact names and phone numbers', 'List of current medications and doses', 'Known allergies (medications, foods, insects)', 'Blood type if known', 'Chronic conditions (diabetes, heart disease, etc.)', 'Doctor and pharmacy information'] },
        { title: 'ICE (In Case of Emergency)', items: ['Add "ICE" contacts in your phone', 'Consider medical ID bracelet or card in wallet', 'Keep a printed summary at home and with family'] }
      ]
    }
  ]
};
