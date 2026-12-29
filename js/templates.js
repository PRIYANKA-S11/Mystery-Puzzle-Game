/* ==========================================================================
   THE LAST CLUE — Infinite Mystery Case System
   Structured Scenario Templates, Character Pools, Riddles, Codes & Achievements
   All text uses simple, clear English.
   ========================================================================== */

(function (global) {
  'use strict';

  /* ---------------- 10+ Mystery Scenario Families ---------------- */
  const SCENARIOS = [
    {
      id: 'missing_diamond',
      type: 'Theft',
      titles: ['The Missing Blue Diamond', 'The Starlight Diamond Heist', 'The Vanished Royal Gem'],
      badge: 'Missing Diamond',
      itemNames: ['Blue Diamond', 'Starlight Diamond', 'Royal Crown Diamond'],
      victims: ['Mr. Henry Carter', 'Lady Sophia Green', 'Mr. Daniel Brooks'],
      placeNames: ['Greenwood Villa', 'Silver Hall', 'Diamond House'],
      summaryTemplate: '{item} disappeared from a locked safe in {place} at {time}. Find the clues and catch the thief.',
      methods: [
        { id: 'fake_key', label: 'Copied safe key', short: 'a copied key', clueName: 'Copied Brass Key', icon: 'key_study', detail: 'This fresh key matches the locked safe. Only one suspect had access to the mold.' },
        { id: 'cut_glass', label: 'Glass cutter tool', short: 'a glass cutter', clueName: 'Sharp Glass Cutter', icon: 'dagger_clue', detail: 'Fine glass dust sits on the handle. It matches the broken display case.' },
        { id: 'code_note', label: 'Stolen safe password', short: 'a stolen code', clueName: 'Torn Code Slip', icon: 'torn_ledger', detail: 'A small note with the safe numbers written in secret ink.' },
      ],
      motives: [
        { id: 'big_debt', label: 'To pay off a huge debt', short: 'unpaid bank debts', proofText: 'an overdue bank bill' },
        { id: 'sell_gem', label: 'To sell the diamond secretly', short: 'a secret buyer deal', proofText: 'a secret buyer message' },
        { id: 'payback', label: 'To punish the owner', short: 'anger after losing a job', proofText: 'an angry firing letter' },
      ],
      targetIcon: 'diamond_gem',
      roomTheme: [
        { key: 'foyer', name: 'Main Entrance', shortName: 'Entrance', image: 'assets/images/foyer.jpg', filter: 'brightness(0.95) saturate(1.06)' },
        { key: 'library', name: 'Record Room', shortName: 'Records', image: 'assets/images/library.jpg', filter: 'brightness(0.94) hue-rotate(-8deg)' },
        { key: 'dining', name: 'Guest Hall', shortName: 'Hall', image: 'assets/images/dining.jpg', filter: 'brightness(0.95)' },
        { key: 'conservatory', name: 'Garden Room', shortName: 'Garden', image: 'assets/images/conservatory.jpg', filter: 'brightness(0.95) saturate(1.1)' },
        { key: 'study', name: 'Safe Room', shortName: 'Safe Room', image: 'assets/images/study.jpg', filter: 'brightness(0.95)' },
      ],
    },
    {
      id: 'abandoned_mansion',
      type: 'Murder',
      titles: ['Murder in the Old Mansion', 'Midnight at Oakwood House', 'The Locked Room Crime'],
      badge: 'Mansion Mystery',
      itemNames: ['family ring', 'secret ledger', 'gold pocket watch'],
      victims: ['Mr. Arthur King', 'Lord Martin Cole', 'Mr. Richard Bell'],
      placeNames: ['Oakwood Mansion', 'Blackstone Manor', 'Hollow Hill House'],
      summaryTemplate: '{victim} was found dead inside a locked room at {place} around {time}. Uncover the truth before dawn.',
      methods: [
        { id: 'poison_tea', label: 'Poison in evening tea', short: 'poisoned tea', clueName: 'Poisoned Tea Cup', icon: 'brandy_glass', detail: 'A bitter drop sits at the bottom of the cup. It stopped {victim} in minutes.' },
        { id: 'bitter_vial', label: 'Sleeping drops from a vial', short: 'a bitter vial', clueName: 'Empty Drop Vial', icon: 'aconite_vial', detail: 'This glass bottle smells strong and sharp. The cap was opened tonight.' },
        { id: 'heavy_candlestick', label: 'Fall from a heavy object', short: 'a brass strike', clueName: 'Dented Brass Mark', icon: 'pocket_watch', detail: 'A fresh dent sits right next to where {victim} fell.' },
      ],
      motives: [
        { id: 'hide_theft', label: 'To hide stolen money', short: 'missing house funds', proofText: 'a missing money ledger' },
        { id: 'stop_will', label: 'To stop a new will', short: 'a changed family will', proofText: 'a torn will draft' },
        { id: 'old_secret', label: 'To keep an old secret safe', short: 'an old hidden mistake', proofText: 'a secret warning letter' },
      ],
      targetIcon: 'pocket_watch',
      roomTheme: [
        { key: 'foyer', name: 'Grand Foyer', shortName: 'Foyer', image: 'assets/images/foyer.jpg', filter: 'brightness(0.92)' },
        { key: 'library', name: 'Old Library', shortName: 'Library', image: 'assets/images/library.jpg', filter: 'brightness(0.93)' },
        { key: 'dining', name: 'Dining Hall', shortName: 'Dining', image: 'assets/images/dining.jpg', filter: 'brightness(0.93)' },
        { key: 'conservatory', name: 'Glass Garden', shortName: 'Garden', image: 'assets/images/conservatory.jpg', filter: 'brightness(0.93)' },
        { key: 'study', name: 'Locked Study', shortName: 'Study', image: 'assets/images/study.jpg', filter: 'brightness(0.93)' },
      ],
    },
    {
      id: 'missing_professor',
      type: 'Disappearance',
      titles: ['The Missing Professor', 'Where Did Dr. Reed Go?', 'Empty Desk at the College'],
      badge: 'Missing Person',
      itemNames: ['research notebook', 'lab formula', 'map file'],
      victims: ['Prof. Thomas Reed', 'Dr. Hannah Ward', 'Prof. Alan Price'],
      placeNames: ['Westfield College', 'Northgate Hall', 'Elm Street Academy'],
      summaryTemplate: '{victim} vanished right before a big speech at {place} at {time}. Find out who made the professor disappear.',
      methods: [
        { id: 'locked_door', label: 'Trapped in a side room', short: 'a fake note lure', clueName: 'Fake Meeting Note', icon: 'blackmail_letter', detail: 'A note told {victim} to wait alone at the back gate at {time}.' },
        { id: 'fake_trip', label: 'Fake train ticket plan', short: 'a fake trip story', clueName: 'Unused Train Ticket', icon: 'ticket_stub', detail: 'Someone bought a one-way ticket using {victim}’s name, but the train was empty.' },
        { id: 'stolen_glasses', label: 'Taken during a blackout', short: 'a power switch trick', clueName: 'Broken Glasses', icon: 'glasses_clue', detail: 'Found near the back stairs right after the lights went out.' },
      ],
      motives: [
        { id: 'steal_work', label: 'To steal the research paper', short: 'credit for a new book', proofText: 'a copied paper draft' },
        { id: 'hide_cheating', label: 'To hide test cheating', short: 'fear of being caught cheating', proofText: 'an altered score sheet' },
        { id: 'stop_truth', label: 'To stop a public report', short: 'fear of a bad report', proofText: 'a draft warning email' },
      ],
      targetIcon: 'glasses_clue',
      roomTheme: [
        { key: 'foyer', name: 'College Lobby', shortName: 'Lobby', image: 'assets/images/foyer.jpg', filter: 'brightness(0.97) saturate(0.92) hue-rotate(8deg)' },
        { key: 'library', name: 'Reading Library', shortName: 'Library', image: 'assets/images/library.jpg', filter: 'brightness(0.98)' },
        { key: 'dining', name: 'Faculty Hall', shortName: 'Faculty', image: 'assets/images/dining.jpg', filter: 'brightness(0.95) hue-rotate(12deg)' },
        { key: 'conservatory', name: 'Botany Glasshouse', shortName: 'Botany', image: 'assets/images/conservatory.jpg', filter: 'brightness(0.96)' },
        { key: 'study', name: 'Professor Office', shortName: 'Office', image: 'assets/images/study.jpg', filter: 'brightness(0.97)' },
      ],
    },
    {
      id: 'stolen_painting',
      type: 'Art Theft',
      titles: ['The Stolen Painting', 'Empty Frame in the Gallery', 'The Midnight Art Swap'],
      badge: 'Art Theft',
      itemNames: ['Sunset Painting', 'Golden Harbor Canvas', 'Old Queen Portrait'],
      victims: ['Gallery Owner Paul Hill', 'Curator Helen Moss', 'Collector Victor Shaw'],
      placeNames: ['Crown Art Gallery', 'Riverview Hall', 'Harbor Art House'],
      summaryTemplate: 'The famous {item} vanished from {place} at {time}. Someone left a cheap copy behind. Catch the art thief.',
      methods: [
        { id: 'frame_swap', label: 'Swapped with a fake copy', short: 'a quick frame swap', clueName: 'Paint Smudge Cloth', icon: 'handkerchief', detail: 'Wet blue paint on the cloth matches the cheap fake painting on the wall.' },
        { id: 'alarm_off', label: 'Turned off the alarm box', short: 'a disabled alarm', clueName: 'Alarm Code Card', icon: 'hotel_keycard', detail: 'This card turned off the room alarm for ten minutes at {time}.' },
        { id: 'crate_sneak', label: 'Hidden in a shipping box', short: 'a fake delivery box', clueName: 'Shipping Receipt', icon: 'gatehouse_receipt', detail: 'A box was marked as empty and rushed out the side door.' },
      ],
      motives: [
        { id: 'auction_cash', label: 'To sell it for fast cash', short: 'need for quick money', proofText: 'a secret auction slip' },
        { id: 'hide_fake', label: 'To hide an earlier fake sale', short: 'fear of a fake-art scandal', proofText: 'an art check report' },
        { id: 'jealousy', label: 'Jealousy over a rival’s fame', short: 'jealousy of the painter', proofText: 'a jealous diary page' },
      ],
      targetIcon: 'painting_frame',
      roomTheme: [
        { key: 'foyer', name: 'Gallery Entry', shortName: 'Entry', image: 'assets/images/foyer.jpg', filter: 'brightness(0.98) contrast(1.06)' },
        { key: 'library', name: 'Art Archive', shortName: 'Archive', image: 'assets/images/library.jpg', filter: 'brightness(0.95) saturate(0.9)' },
        { key: 'dining', name: 'Main Gallery', shortName: 'Gallery', image: 'assets/images/dining.jpg', filter: 'brightness(0.98) saturate(1.1)' },
        { key: 'conservatory', name: 'Sculpture Court', shortName: 'Court', image: 'assets/images/conservatory.jpg', filter: 'brightness(0.96)' },
        { key: 'study', name: 'Curator Room', shortName: 'Curator', image: 'assets/images/study.jpg', filter: 'brightness(0.96)' },
      ],
    },
    {
      id: 'hotel_mystery',
      type: 'Hotel Crime',
      titles: ['Mystery at the Grand Hotel', 'Secret of Room 402', 'Midnight Guest at the Palace Hotel'],
      badge: 'Hotel Mystery',
      itemNames: ['VIP guest case', 'silver lockbox', 'passport folder'],
      victims: ['Guest Mr. Sam Perry', 'Singer Ms. Nora Bell', 'Diplomat Mr. Owen Gray'],
      placeNames: ['Grand Palace Hotel', 'Moonlight Hotel', 'Harbor View Hotel'],
      summaryTemplate: 'A locked room at {place} was broken into at {time}. The {item} is missing. Check every guest story carefully.',
      methods: [
        { id: 'master_card', label: 'Used a staff master card', short: 'a spare staff card', clueName: 'Staff Keycard', icon: 'hotel_keycard', detail: 'The door log shows this exact card opened the room at {time}.' },
        { id: 'window_climb', label: 'Entered from the balcony', short: 'a balcony door latch', clueName: 'Bent Balcony Latch', icon: 'trellis_latch', detail: 'Wet footprints lead from the outside garden balcony right inside.' },
        { id: 'bag_switch', label: 'Switched bags in the lobby', short: 'a bag switch trick', clueName: 'Luggage Tag Stub', icon: 'ticket_stub', detail: 'Two bags looked the same, and one tag was ripped off fast.' },
      ],
      motives: [
        { id: 'find_file', label: 'To take secret papers inside', short: 'wanting the secret papers', proofText: 'a phone call log' },
        { id: 'gamble_debt', label: 'To pay a gambling debt', short: 'heavy gambling losses', proofText: 'an unpaid hotel bill' },
        { id: 'cover_track', label: 'To hide a fake identity', short: 'hiding a false name', proofText: 'a second passport page' },
      ],
      targetIcon: 'hotel_keycard',
      roomTheme: [
        { key: 'foyer', name: 'Hotel Lobby', shortName: 'Lobby', image: 'assets/images/foyer.jpg', filter: 'brightness(0.98) sepia(0.14)' },
        { key: 'library', name: 'Guest Lounge', shortName: 'Lounge', image: 'assets/images/library.jpg', filter: 'brightness(0.96) sepia(0.1)' },
        { key: 'dining', name: 'Hotel Cafe', shortName: 'Cafe', image: 'assets/images/dining.jpg', filter: 'brightness(0.98) sepia(0.15)' },
        { key: 'conservatory', name: 'Roof Garden', shortName: 'Garden', image: 'assets/images/conservatory.jpg', filter: 'brightness(0.95) hue-rotate(-10deg)' },
        { key: 'study', name: 'Room 402', shortName: 'Rm 402', image: 'assets/images/study.jpg', filter: 'brightness(0.95) sepia(0.12)' },
      ],
    },
    {
      id: 'missing_jewellery',
      type: 'Jewellery Theft',
      titles: ['The Missing Pearl Necklace', 'Lost Gold of the Party', 'The Jewellery Box Mystery'],
      badge: 'Missing Jewellery',
      itemNames: ['Pearl Necklace', 'Ruby Bracelet', 'Emerald Tiara'],
      victims: ['Mrs. Grace Miller', 'Aunt Clara Lane', 'Lady Julia Ford'],
      placeNames: ['Rosewood Villa', 'Maple Court', 'Pearl House'],
      summaryTemplate: 'During a quiet dinner at {place}, the priceless {item} disappeared at {time}. Find the clue that points to the thief.',
      methods: [
        { id: 'lights_out', label: 'Took it during a short blackout', short: 'a planned blackout', clueName: 'Rubber Glove Pair', icon: 'leather_glove', detail: 'Dark gloves used to flip the fuse box without leaving marks.' },
        { id: 'velvet_bag', label: 'Slipped into a coat pocket', short: 'a quick pocket grab', clueName: 'Loose Pearl Bead', icon: 'pearl_necklace', detail: 'One pearl snapped off and fell right near the suspect’s coat.' },
        { id: 'fake_pin', label: 'Replaced with glass beads', short: 'a glass bead swap', clueName: 'Fake Glass Stone', icon: 'ruby_hairpin', detail: 'This cheap fake piece was hidden under a flower pot.' },
      ],
      motives: [
        { id: 'shop_debt', label: 'To save a failing shop', short: 'failing business bills', proofText: 'a shop closing notice' },
        { id: 'family_fight', label: 'Believed they owned it', short: 'a family promise fight', proofText: 'an old family note' },
        { id: 'fast_trip', label: 'To buy a ticket away', short: 'a secret plan to leave', proofText: 'a packed bag receipt' },
      ],
      targetIcon: 'pearl_necklace',
      roomTheme: [
        { key: 'foyer', name: 'Party Hall', shortName: 'Party', image: 'assets/images/foyer.jpg', filter: 'brightness(0.97) saturate(1.12)' },
        { key: 'library', name: 'Reading Room', shortName: 'Reading', image: 'assets/images/library.jpg', filter: 'brightness(0.96)' },
        { key: 'dining', name: 'Dinner Table', shortName: 'Dinner', image: 'assets/images/dining.jpg', filter: 'brightness(0.99) saturate(1.15)' },
        { key: 'conservatory', name: 'Flower House', shortName: 'Flowers', image: 'assets/images/conservatory.jpg', filter: 'brightness(0.98) saturate(1.12)' },
        { key: 'study', name: 'Dressing Room', shortName: 'Room', image: 'assets/images/study.jpg', filter: 'brightness(0.96)' },
      ],
    },
    {
      id: 'lab_incident',
      type: 'Lab Incident',
      titles: ['Secret Lab Incident', 'The Missing Blue Formula', 'Midnight in Lab 4'],
      badge: 'Lab Mystery',
      itemNames: ['blue serum bottle', 'lab data drive', 'energy formula'],
      victims: ['Chief Scientist Dr. Patel', 'Lead Chemist Dr. Novak', 'Director Ms. Lin'],
      placeNames: ['Redwood Research Lab', 'Hilltop Science Center', 'Beacon Lab'],
      summaryTemplate: 'An alarm rang inside {place} at {time}. The {item} is gone from the locked desk. Decode the lab clues!',
      methods: [
        { id: 'badge_swipe', label: 'Used a stolen ID badge', short: 'an ID badge swipe', clueName: 'Copied Lab Badge', icon: 'radio_badge', detail: 'The security door recorded this ID at {time}, just before the alarm.' },
        { id: 'smoke_trick', label: 'Spilled safe smoke liquid', short: 'a smoke distraction', clueName: 'Blue Lab Flask', icon: 'lab_flask', detail: 'This empty flask filled the hallway with fog so no one could see.' },
        { id: 'usb_copy', label: 'Copied files in two minutes', short: 'a secret phone photo', clueName: 'Phone Camera Shot', icon: 'camera_clue', detail: 'A blurry photo of the formula screen matches this device lens.' },
      ],
      motives: [
        { id: 'rival_lab', label: 'Paid by a rival company', short: 'a rival lab offer', proofText: 'a rival job email' },
        { id: 'fix_mistake', label: 'To hide a bad test result', short: 'a failed lab report', proofText: 'a hidden test sheet' },
        { id: 'fame', label: 'Wanted all the credit', short: 'desire for sole credit', proofText: 'an unsigned patent form' },
      ],
      targetIcon: 'lab_flask',
      roomTheme: [
        { key: 'foyer', name: 'Security Gate', shortName: 'Gate', image: 'assets/images/foyer.jpg', filter: 'brightness(0.92) hue-rotate(140deg) saturate(0.7)' },
        { key: 'library', name: 'Data Archive', shortName: 'Data', image: 'assets/images/library.jpg', filter: 'brightness(0.92) hue-rotate(135deg) saturate(0.72)' },
        { key: 'dining', name: 'Break Hall', shortName: 'Hall', image: 'assets/images/dining.jpg', filter: 'brightness(0.92) hue-rotate(145deg) saturate(0.65)' },
        { key: 'conservatory', name: 'Bio Greenhouse', shortName: 'Bio Lab', image: 'assets/images/conservatory.jpg', filter: 'brightness(0.96) hue-rotate(35deg)' },
        { key: 'study', name: 'Main Lab 4', shortName: 'Lab 4', image: 'assets/images/study.jpg', filter: 'brightness(0.93) hue-rotate(140deg) saturate(0.72)' },
      ],
    },
    {
      id: 'museum_robbery',
      type: 'Museum Robbery',
      titles: ['The Museum Robbery', 'Night Thief at City Museum', 'The Lost Golden Mask'],
      badge: 'Museum Heist',
      itemNames: ['Golden Sun Mask', 'Ancient Bronze Coin', 'Old King Crown'],
      victims: ['Director Mr. Ben Harris', 'Guard Chief Ms. Davis', 'Historian Dr. Clark'],
      placeNames: ['City History Museum', 'Royal Stone Museum', 'Bridgeport Museum'],
      summaryTemplate: 'After closing hours at {place}, the priceless {item} vanished at {time}. Trace the clues left behind.',
      methods: [
        { id: 'roof_hatch', label: 'Slipped through a side hatch', short: 'an unlocked side hatch', clueName: 'Dirty Mud Sample', icon: 'mud_sample', detail: 'Rare clay from the museum yard stuck right onto the suspect’s boot.' },
        { id: 'camera_loop', label: 'Turned off camera power', short: 'a stopped camera', clueName: 'Camera Power Log', icon: 'security_log', detail: 'The camera went dark from {time} until ten minutes later.' },
        { id: 'guard_key', label: 'Borrowed the night ring key', short: 'a borrowed night key', clueName: 'Night Key Register', icon: 'key_log', detail: 'One entry was rubbed out, leaving only the initials behind.' },
      ],
      motives: [
        { id: 'collector_pay', label: 'Hired by a secret buyer', short: 'a huge secret payment', proofText: 'a cash deposit slip' },
        { id: 'museum_debt', label: 'To pay off personal debts', short: 'personal money trouble', proofText: 'a late loan letter' },
        { id: 'anger_boss', label: 'Angry at the director', short: 'a fight over pay', proofText: 'a complaint folder' },
      ],
      targetIcon: 'radio_badge',
      roomTheme: [
        { key: 'foyer', name: 'Museum Hall', shortName: 'Hall', image: 'assets/images/foyer.jpg', filter: 'brightness(0.95) contrast(1.06)' },
        { key: 'library', name: 'History Room', shortName: 'History', image: 'assets/images/library.jpg', filter: 'brightness(0.94)' },
        { key: 'dining', name: 'Display Wing', shortName: 'Wing', image: 'assets/images/dining.jpg', filter: 'brightness(0.95) saturate(0.92)' },
        { key: 'conservatory', name: 'Stone Courtyard', shortName: 'Yard', image: 'assets/images/conservatory.jpg', filter: 'brightness(0.92) saturate(0.82)' },
        { key: 'study', name: 'Vault Office', shortName: 'Vault', image: 'assets/images/study.jpg', filter: 'brightness(0.94)' },
      ],
    },
    {
      id: 'mysterious_disappearance',
      type: 'Disappearance',
      titles: ['The Mysterious Disappearance', 'Gone Before Sunrise', 'The Vanished Traveler'],
      badge: 'Disappearance',
      itemNames: ['travel bag', 'silver compass', 'red diary'],
      victims: ['Traveler Mr. Leo Foster', 'Writer Ms. Amy Kent', 'Pilot Mr. Jack Turner'],
      placeNames: ['Pinecrest Lodge', 'Lakewood Inn', 'Mistvale House'],
      summaryTemplate: '{victim} left {place} without saying goodbye at {time}. Only a few strange clues remain behind.',
      methods: [
        { id: 'fake_call', label: 'Lured out by a fake message', short: 'a fake phone message', clueName: 'Mystery Phone Note', icon: 'phone_clue', detail: 'A message sent at {time} asked {victim} to meet outside alone.' },
        { id: 'map_trick', label: 'Sent down the wrong trail', short: 'a tampered map', clueName: 'Marked Compass', icon: 'compass_clue', detail: 'The compass dial was stuck on purpose near the side door.' },
        { id: 'car_keys', label: 'Hid the car keys', short: 'missing car keys', clueName: 'Spare Car Tag', icon: 'gatehouse_receipt', detail: 'Someone signed out the spare car right after {time}.' },
      ],
      motives: [
        { id: 'stop_story', label: 'To stop a news story', short: 'a tell-all book', proofText: 'a book chapter draft' },
        { id: 'old_promise', label: 'To keep a hidden secret', short: 'an old unpaid promise', proofText: 'a faded torn photo' },
        { id: 'take_money', label: 'To claim a joint fund', short: 'control of shared cash', proofText: 'a bank transfer form' },
      ],
      targetIcon: 'compass_clue',
      roomTheme: [
        { key: 'foyer', name: 'Lodge Front', shortName: 'Front', image: 'assets/images/foyer.jpg', filter: 'brightness(0.95) sepia(0.18)' },
        { key: 'library', name: 'Map Study', shortName: 'Maps', image: 'assets/images/library.jpg', filter: 'brightness(0.94) sepia(0.12)' },
        { key: 'dining', name: 'Common Room', shortName: 'Common', image: 'assets/images/dining.jpg', filter: 'brightness(0.95) sepia(0.14)' },
        { key: 'conservatory', name: 'Pine Terrace', shortName: 'Terrace', image: 'assets/images/conservatory.jpg', filter: 'brightness(0.95)' },
        { key: 'study', name: 'Guest Room 7', shortName: 'Rm 7', image: 'assets/images/study.jpg', filter: 'brightness(0.94) sepia(0.12)' },
      ],
    },
    {
      id: 'secret_inheritance',
      type: 'Inheritance',
      titles: ['The Secret Inheritance', 'Missing Will of Elm Manor', 'The Hidden Family Fortune'],
      badge: 'Secret Will',
      itemNames: ['signed family will', 'gold trust deed', 'estate box key'],
      victims: ['Grandfather Edward Ross', 'Aunt Beatrice Hall', 'Uncle George White'],
      placeNames: ['Elm Manor', 'Cedar Estate', 'Westbrook House'],
      summaryTemplate: 'The true {item} disappeared right after {time} inside {place}. Someone wants the fortune all to themselves.',
      methods: [
        { id: 'fire_burn', label: 'Tried to burn the old page', short: 'a half-burnt page', clueName: 'Half-Burnt Letter', icon: 'burnt_letter', detail: 'The corner of the paper survived the fireplace ash.' },
        { id: 'wax_swap', label: 'Replaced with a fake will', short: 'a wax-seal fake', clueName: 'Fake Will Scroll', icon: 'will_scroll', detail: 'The wax seal is cold and crooked—stamped with the wrong ring.' },
        { id: 'safe_steal', label: 'Hid the deed folder', short: 'a hidden folder', clueName: 'Brown Case Folder', icon: 'folder_file', detail: 'Found tucked away behind an old wall panel.' },
      ],
      motives: [
        { id: 'cut_out', label: 'Left out of the new will', short: 'losing the inheritance', proofText: 'a final will copy' },
        { id: 'house_sell', label: 'Wanted to sell the house', short: 'a secret sale offer', proofText: 'a buyer contract' },
        { id: 'hide_debt', label: 'To cover family debt', short: 'hidden unpaid bills', proofText: 'an overdue loan bill' },
      ],
      targetIcon: 'will_scroll',
      roomTheme: [
        { key: 'foyer', name: 'Estate Foyer', shortName: 'Foyer', image: 'assets/images/foyer.jpg', filter: 'brightness(0.94) sepia(0.08)' },
        { key: 'library', name: 'Family Library', shortName: 'Library', image: 'assets/images/library.jpg', filter: 'brightness(0.94) sepia(0.08)' },
        { key: 'dining', name: 'Meeting Hall', shortName: 'Hall', image: 'assets/images/dining.jpg', filter: 'brightness(0.94) sepia(0.08)' },
        { key: 'conservatory', name: 'Estate Garden', shortName: 'Garden', image: 'assets/images/conservatory.jpg', filter: 'brightness(0.95)' },
        { key: 'study', name: 'Lawyer Study', shortName: 'Study', image: 'assets/images/study.jpg', filter: 'brightness(0.95)' },
      ],
    },
  ];

  /* ---------------- 24 Diverse Suspect Character Identities ---------------- */
  const SUSPECT_POOL = [
    { id: 's_maya', name: 'Maya Brooks', role: 'Assistant', trait: 'Quiet, careful, fast thinker', look: { bgColor: '#233b3b', skin: '#d8a684', skinShade: '#b38160', hairColor: '#1b1416', outfitColor: '#1d4d44', accentColor: '#f5d88c', hairStyle: 'bun', accessory: 'brooch' } },
    { id: 's_liam', name: 'Liam Carter', role: 'Driver', trait: 'Calm, sharp eyes, speaks little', look: { bgColor: '#24304a', skin: '#e8c4a6', skinShade: '#c2997b', hairColor: '#3a271c', outfitColor: '#1f2937', accentColor: '#94a3b8', hairStyle: 'short', beard: 'mustache', accessory: 'tie' } },
    { id: 's_nora', name: 'Nora Hayes', role: 'Curator', trait: 'Polite, smart, proud of her work', look: { bgColor: '#3d243b', skin: '#eccbb3', skinShade: '#c69e83', hairColor: '#5c2c1d', outfitColor: '#581c3a', accentColor: '#f5d88c', hairStyle: 'long', glasses: true, accessory: 'scarf' } },
    { id: 's_omar', name: 'Omar Malik', role: 'Accountant', trait: 'Neat, nervous under pressure', look: { bgColor: '#1f2f42', skin: '#c89572', skinShade: '#9e6f50', hairColor: '#17171d', outfitColor: '#273449', accentColor: '#d4af37', hairStyle: 'short', glasses: true, beard: 'beard', accessory: 'tie' } },
    { id: 's_claire', name: 'Claire West', role: 'Reporter', trait: 'Bold, curious, asks tough questions', look: { bgColor: '#3b2c1e', skin: '#e6c2a5', skinShade: '#bf987b', hairColor: '#7a4f25', outfitColor: '#4c3222', accentColor: '#e69d3b', hairStyle: 'wave', accessory: 'scarf' } },
    { id: 's_ethan', name: 'Ethan Cole', role: 'Security Guard', trait: 'Strong, watchful, follows rules', look: { bgColor: '#1b2b38', skin: '#ddb596', skinShade: '#b58d70', hairColor: '#2b221e', outfitColor: '#1e3a5f', accentColor: '#f5d88c', hairStyle: 'short', stern: true, accessory: 'tie' } },
    { id: 's_priya', name: 'Priya Nair', role: 'Scientist', trait: 'Logical, direct, hates delays', look: { bgColor: '#1d3632', skin: '#c28b68', skinShade: '#9a684a', hairColor: '#121216', outfitColor: '#233c4d', accentColor: '#5ed4a5', hairStyle: 'long', glasses: true, accessory: 'brooch' } },
    { id: 's_david', name: 'David Ross', role: 'Lawyer', trait: 'Smooth talker, watches every word', look: { bgColor: '#2e2438', skin: '#e8c7ac', skinShade: '#c29d81', hairColor: '#4c4f59', outfitColor: '#1b2230', accentColor: '#c2364a', hairStyle: 'balding', glasses: true, stern: true, accessory: 'tie' } },
    { id: 's_rosa', name: 'Rosa Diaz', role: 'Chef', trait: 'Warm, observant, knows everyone', look: { bgColor: '#3d2128', skin: '#d4a07e', skinShade: '#ab795a', hairColor: '#1b1414', outfitColor: '#333b4a', accentColor: '#f5d88c', hairStyle: 'bun', accessory: 'scarf' } },
    { id: 's_felix', name: 'Felix Ward', role: 'Art Dealer', trait: 'Charming, sly, loves money', look: { bgColor: '#36212c', skin: '#e5c1a3', skinShade: '#be9778', hairColor: '#4a2b1d', outfitColor: '#3b1d2a', accentColor: '#d4af37', hairStyle: 'wave', beard: 'mustache', accessory: 'tie' } },
    { id: 's_june', name: 'June Park', role: 'Receptionist', trait: 'Friendly, remembers every time', look: { bgColor: '#203242', skin: '#ecd0b9', skinShade: '#c6a58b', hairColor: '#14151c', outfitColor: '#2b3b55', accentColor: '#93c5fd', hairStyle: 'long', accessory: 'brooch' } },
    { id: 's_arthur', name: 'Arthur Reed', role: 'Doctor', trait: 'Calm voice, keeps secrets well', look: { bgColor: '#292442', skin: '#e2bfa3', skinShade: '#ba9578', hairColor: '#5c6270', outfitColor: '#1c2436', accentColor: '#9b6ee6', hairStyle: 'short', glasses: true, accessory: 'tie' } },
    { id: 's_lucy', name: 'Lucy Ford', role: 'Niece', trait: 'Quick mood, clever, proud', look: { bgColor: '#1c3b34', skin: '#e9c8af', skinShade: '#c29e83', hairColor: '#2e1d16', outfitColor: '#154d3e', accentColor: '#c2364a', hairStyle: 'bun', accessory: 'brooch' } },
    { id: 's_sam', name: 'Sam Bennett', role: 'Mechanic', trait: 'Honest, direct, muddy boots', look: { bgColor: '#2b2d38', skin: '#dfb899', skinShade: '#b89072', hairColor: '#3c291c', outfitColor: '#374151', accentColor: '#e69d3b', hairStyle: 'short', beard: 'beard', accessory: 'scarf' } },
    { id: 's_eva', name: 'Eva Novak', role: 'Librarian', trait: 'Careful reader, notices tiny details', look: { bgColor: '#2c263b', skin: '#ebd0bc', skinShade: '#c6a68f', hairColor: '#523426', outfitColor: '#373056', accentColor: '#f5d88c', hairStyle: 'bun', glasses: true, accessory: 'brooch' } },
    { id: 's_noah', name: 'Noah Price', role: 'Photographer', trait: 'Patient, carries a camera everywhere', look: { bgColor: '#1f2d38', skin: '#d8ad8d', skinShade: '#b28769', hairColor: '#201c1a', outfitColor: '#202b38', accentColor: '#38bdf8', hairStyle: 'wave', accessory: 'scarf' } },
    { id: 's_tina', name: 'Tina Bell', role: 'Manager', trait: 'Strict, busy, hates mistakes', look: { bgColor: '#3a2229', skin: '#d09b79', skinShade: '#a87657', hairColor: '#191416', outfitColor: '#4c1d2e', accentColor: '#f5d88c', hairStyle: 'long', stern: true, accessory: 'brooch' } },
    { id: 's_jack', name: 'Jack Turner', role: 'Business Rival', trait: 'Loud, bold, always competing', look: { bgColor: '#3d1e28', skin: '#e4be9f', skinShade: '#bc9577', hairColor: '#4f281a', outfitColor: '#1f2430', accentColor: '#c2364a', hairStyle: 'short', beard: 'beard', stern: true, accessory: 'tie' } },
    { id: 's_helen', name: 'Helen Gray', role: 'Housekeeper', trait: 'Loyal, tireless, keeps the keys', look: { bgColor: '#2a303d', skin: '#e6c6ab', skinShade: '#be9b80', hairColor: '#6b7280', outfitColor: '#252b36', accentColor: '#d4af37', hairStyle: 'bun', accessory: 'brooch' } },
    { id: 's_dev', name: 'Dev Sharma', role: 'Tech Expert', trait: 'Fast with codes, calm under stress', look: { bgColor: '#1c2f42', skin: '#c48f6c', skinShade: '#9c6b4b', hairColor: '#15151a', outfitColor: '#1e293b', accentColor: '#38bdf8', hairStyle: 'short', glasses: true, accessory: 'tie' } },
    { id: 's_amy', name: 'Amy Kent', role: 'Neighbor', trait: 'Watches the street every night', look: { bgColor: '#28362e', skin: '#eccbb4', skinShade: '#c6a086', hairColor: '#6e4327', outfitColor: '#2d4a3a', accentColor: '#f5d88c', hairStyle: 'wave', accessory: 'scarf' } },
    { id: 's_paul', name: 'Paul Green', role: 'Night Clerk', trait: 'Sleepy, honest, logs every guest', look: { bgColor: '#272f40', skin: '#e1bc9f', skinShade: '#b99376', hairColor: '#3d332c', outfitColor: '#283447', accentColor: '#e69d3b', hairStyle: 'balding', accessory: 'tie' } },
    { id: 's_zoe', name: 'Zoe Lane', role: 'Jeweler', trait: 'Sharp eye for fake stones', look: { bgColor: '#2c223c', skin: '#e8c4aa', skinShade: '#c29c80', hairColor: '#1d161b', outfitColor: '#3b2452', accentColor: '#f5d88c', hairStyle: 'long', accessory: 'brooch' } },
    { id: 's_leo', name: 'Leo Foster', role: 'Historian', trait: 'Knows old maps and hidden doors', look: { bgColor: '#2e2b20', skin: '#ddb598', skinShade: '#b58d72', hairColor: '#4c3e32', outfitColor: '#3b3326', accentColor: '#d4af37', hairStyle: 'short', glasses: true, beard: 'mustache', accessory: 'tie' } },
  ];

  /* ---------------- 18 Simple-English Riddles ---------------- */
  const RIDDLES = [
    { id: 'r_clock', prompt: 'I have hands that cannot hold, and a face that never speaks. I show the time all day long. What am I?', accepted: ['clock', 'watch'], hint1: 'You look at it to check the hour.', hint2: 'It has 5 letters and hangs on a wall.', hint3: 'Answer: CLOCK' },
    { id: 'r_key', prompt: 'I am small and made of metal. I have teeth, but I never bite. I open locked doors. What am I?', accepted: ['key'], hint1: 'You carry it in your pocket.', hint2: 'A 3-letter word that unlocks locks.', hint3: 'Answer: KEY' },
    { id: 'r_map', prompt: 'I have cities without houses, rivers without water, and roads without cars. What am I?', accepted: ['map'], hint1: 'Travelers use me to find the way.', hint2: 'A 3-letter flat paper guide.', hint3: 'Answer: MAP' },
    { id: 'r_shadow', prompt: 'I follow you in the sun, copy every move, and disappear in the dark. What am I?', accepted: ['shadow'], hint1: 'You see it on the ground when light shines.', hint2: '6 letters, starts with S.', hint3: 'Answer: SHADOW' },
    { id: 'r_mirror', prompt: 'If you smile at me, I smile back. If you look away, I show the room. What am I?', accepted: ['mirror'], hint1: 'It hangs in a hallway or bathroom.', hint2: '6 letters, starts with M.', hint3: 'Answer: MIRROR' },
    { id: 'r_candle', prompt: 'I am tall when I am young, and short when I am old. I give light at night. What am I?', accepted: ['candle'], hint1: 'It melts as it burns.', hint2: '6 letters, starts with C.', hint3: 'Answer: CANDLE' },
    { id: 'r_book', prompt: 'I have many pages and tell long stories, but I am not alive and cannot talk. What am I?', accepted: ['book'], hint1: 'You find hundreds of these in a library.', hint2: '4 letters, starts with B.', hint3: 'Answer: BOOK' },
    { id: 'r_echo', prompt: 'I speak without a mouth and hear without ears. I repeat your voice in an empty hall. What am I?', accepted: ['echo'], hint1: 'Call out in a cave and you hear me.', hint2: '4 letters, starts with E.', hint3: 'Answer: ECHO' },
    { id: 'r_glove', prompt: 'I have five fingers, yet I have no bones and no skin. You wear me in winter. What am I?', accepted: ['glove'], hint1: 'It keeps your hand warm.', hint2: '5 letters, starts with G.', hint3: 'Answer: GLOVE' },
    { id: 'r_envelope', prompt: 'I start with an E and end with an E, and usually hold a single letter inside. What am I?', accepted: ['envelope'], hint1: 'You put a stamp on me to mail a note.', hint2: '8 letters, starts with ENV.', hint3: 'Answer: ENVELOPE' },
    { id: 'r_bottle', prompt: 'I have a neck, but no head. I hold water, tea, or medicine. What am I?', accepted: ['bottle'], hint1: 'Often made of glass with a cap.', hint2: '6 letters, starts with B.', hint3: 'Answer: BOTTLE' },
    { id: 'r_stamp', prompt: 'I travel all around the world, yet I always stay in one small corner. What am I?', accepted: ['stamp'], hint1: 'Stuck on the corner of a letter.', hint2: '5 letters, starts with S.', hint3: 'Answer: STAMP' },
    { id: 'r_secret', prompt: 'If you have me, you want to share me. If you share me, I am gone. What am I?', accepted: ['secret'], hint1: 'Detectives try to uncover me.', hint2: '6 letters, starts with S.', hint3: 'Answer: SECRET' },
    { id: 'r_footsteps', prompt: 'The more of them you take, the more of them you leave behind in the mud. What are they?', accepted: ['footsteps', 'steps', 'footprints'], hint1: 'Your shoes make them when you walk.', hint2: 'Ends with STEPS (or PRINTS).', hint3: 'Answer: FOOTSTEPS' },
    { id: 'r_door', prompt: 'I stay closed to keep secrets safe, and I open when you turn my handle. What am I?', accepted: ['door'], hint1: 'Every room has at least one.', hint2: '4 letters, starts with D.', hint3: 'Answer: DOOR' },
    { id: 'r_window', prompt: 'I let you see straight through a brick wall into the rainy night. What am I?', accepted: ['window'], hint1: 'Made of clear glass.', hint2: '6 letters, starts with W.', hint3: 'Answer: WINDOW' },
    { id: 'r_lamp', prompt: 'You press my switch to chase away the dark inside a room. What am I?', accepted: ['lamp', 'light'], hint1: 'Sits on a desk in the study.', hint2: '4 letters, starts with L.', hint3: 'Answer: LAMP' },
    { id: 'r_ring', prompt: 'I am a small circle of gold. I have no beginning and no end. What am I?', accepted: ['ring'], hint1: 'You wear me on a finger.', hint2: '4 letters, starts with R.', hint3: 'Answer: RING' },
  ];

  /* ---------------- 24 Cipher / Password Words ---------------- */
  const CODE_WORDS = [
    { word: 'CLUE', hint: 'A helpful fact in a mystery.' },
    { word: 'SAFE', hint: 'A strong box that holds gems.' },
    { word: 'LOCK', hint: 'Keeps a door closed tight.' },
    { word: 'GOLD', hint: 'A shiny yellow metal.' },
    { word: 'TIME', hint: 'Shown by a clock.' },
    { word: 'NOTE', hint: 'A short written message.' },
    { word: 'MASK', hint: 'Hides someone’s face.' },
    { word: 'DOOR', hint: 'Way into a room.' },
    { word: 'TRAP', hint: 'A clever trick to catch someone.' },
    { word: 'CASE', hint: 'A mystery to solve.' },
    { word: 'RING', hint: 'Found on a finger.' },
    { word: 'CODE', hint: 'Secret letters or numbers.' },
    { word: 'TRUTH', hint: 'The opposite of a lie.' },
    { word: 'PROOF', hint: 'Evidence that shows guilt.' },
    { word: 'KEYPAD', hint: 'Number buttons on a door.' },
    { word: 'SHADOW', hint: 'Dark shape on the floor.' },
    { word: 'ALIBI', hint: 'Proof you were somewhere else.' },
    { word: 'WATCH', hint: 'Small clock on a chain.' },
    { word: 'LETTER', hint: 'Paper note in an envelope.' },
    { word: 'VAULT', hint: 'Big locked room for money.' },
    { word: 'GARDEN', hint: 'Place with plants and glass.' },
    { word: 'NIGHT', hint: 'When the moon is up.' },
    { word: 'GLASS', hint: 'Clear breakable window piece.' },
    { word: 'VENOM', hint: 'A dangerous poison.' },
  ];

  /* ---------------- Innocent Alibi Clue Props ---------------- */
  const INNOCENT_EVIDENCE = [
    { name: 'Store Receipt', icon: 'gatehouse_receipt', place: 'corner shop', note: 'Time-stamped receipt proves {name} was shopping away from the crime at {time}.' },
    { name: 'Bus Ticket', icon: 'ticket_stub', place: 'bus station', note: 'Stamped bus ticket places {name} across town right at {time}.' },
    { name: 'Phone Call Log', icon: 'phone_clue', place: 'front desk', note: 'A 10-minute phone call shows {name} was speaking elsewhere at {time}.' },
    { name: 'Clean Gloves', icon: 'leather_glove', place: 'hall table', note: 'These gloves belong to {name}. They are completely clean and dry.' },
    { name: 'Camera Photo', icon: 'camera_clue', place: 'side hall', note: 'A timestamped photo clearly shows {name} sitting in another room at {time}.' },
    { name: 'Visitor Badge', icon: 'radio_badge', place: 'gate desk', note: 'The desk log shows {name} signed out ten minutes before {time}.' },
  ];

  /* ---------------- Room Hotspot Position Presets ---------------- */
  const HOTSPOT_SLOTS = {
    foyer: [
      { x: 20, y: 74 }, { x: 42, y: 81 }, { x: 84, y: 69 },
      { x: 39, y: 54 }, { x: 52, y: 44 }, { x: 66, y: 62 },
    ],
    library: [
      { x: 16, y: 79 }, { x: 51, y: 84 }, { x: 74, y: 72 },
      { x: 34, y: 42 }, { x: 62, y: 60 }, { x: 82, y: 50 },
    ],
    dining: [
      { x: 12, y: 65 }, { x: 74, y: 65 }, { x: 84, y: 79 },
      { x: 45, y: 60 }, { x: 59, y: 41 }, { x: 29, y: 72 },
    ],
    conservatory: [
      { x: 13, y: 64 }, { x: 42, y: 79 }, { x: 81, y: 56 },
      { x: 25, y: 63 }, { x: 55, y: 61 }, { x: 69, y: 44 },
    ],
    study: [
      { x: 19, y: 79 }, { x: 33, y: 68 }, { x: 87, y: 78 },
      { x: 50, y: 40 }, { x: 39, y: 55 }, { x: 72, y: 56 },
    ],
  };

  /* ---------------- Memory Puzzle Symbol Sets ---------------- */
  const MEMORY_SYMBOLS = [
    { id: 'diamond_gem', label: 'Diamond' },
    { id: 'key_study', label: 'Key' },
    { id: 'pocket_watch', label: 'Watch' },
    { id: 'lab_flask', label: 'Flask' },
    { id: 'magnifier_clue', label: 'Lens' },
    { id: 'camera_clue', label: 'Camera' },
    { id: 'ruby_hairpin', label: 'Pin' },
    { id: 'compass_clue', label: 'Compass' },
  ];

  /* ---------------- Achievements Catalog ---------------- */
  const ACHIEVEMENTS = [
    { id: 'first_case', icon: '🕵', title: 'First Case Closed', desc: 'Solve Case 001.' },
    { id: 'cases_3', icon: '⭐', title: 'Rising Detective', desc: 'Solve 3 mystery cases.' },
    { id: 'cases_5', icon: '🏅', title: 'Rookie Graduated', desc: 'Solve 5 cases and reach Easy mode.' },
    { id: 'cases_10', icon: '🎖', title: 'Veteran Sleuth', desc: 'Solve 10 cases and reach Medium mode.' },
    { id: 'cases_20', icon: '🏆', title: 'Master Investigator', desc: 'Solve 20 cases and reach Hard mode.' },
    { id: 'cases_30', icon: '👑', title: 'Very Hard Legend', desc: 'Solve 30 cases.' },
    { id: 'cases_50', icon: '💎', title: 'Expert Detective', desc: 'Solve 50 cases and reach Expert mode.' },
    { id: 'no_hints', icon: '🧠', title: 'Sharp Mind', desc: 'Solve any case without using a hint.' },
    { id: 'clean_record', icon: '🛡', title: 'Clean Record', desc: 'Solve a case with all 3 seals left.' },
    { id: 'streak_3', icon: '🔥', title: 'Hot Streak', desc: 'Solve 3 cases in a row with no Game Over.' },
    { id: 'score_5k', icon: '✨', title: 'Score Hunter', desc: 'Reach 5,000 total career points.' },
    { id: 'score_15k', icon: '🌟', title: 'Gold Badge', desc: 'Reach 15,000 total career points.' },
    { id: 'five_scenarios', icon: '📚', title: 'World Traveler', desc: 'Solve 5 different mystery types.' },
    { id: 'ten_scenarios', icon: '🌍', title: 'All-Case Master', desc: 'Solve all 10 mystery scenario types.' },
  ];

  /* ---------------- Difficulty Curve (Exact User Tiers) ---------------- */
  function getDifficultyForCase(caseNumber) {
    if (caseNumber <= 5) {
      return {
        tier: 'very_easy',
        label: 'Very Easy',
        color: '#8af2ca',
        rooms: 2,
        suspects: 3,
        clues: 4,
        puzzles: 3,
        hintCost: 0,
        memoryLen: 3,
        cipherShift: 1,
        timelineLen: 3,
        bonusMultiplier: 1,
      };
    }
    if (caseNumber <= 10) {
      return {
        tier: 'easy',
        label: 'Easy',
        color: '#93c5fd',
        rooms: 3,
        suspects: 4,
        clues: 6,
        puzzles: 4,
        hintCost: 15,
        memoryLen: 4,
        cipherShift: 1,
        timelineLen: 3,
        bonusMultiplier: 1.2,
      };
    }
    if (caseNumber <= 20) {
      return {
        tier: 'medium',
        label: 'Medium',
        color: '#f5d88c',
        rooms: 4,
        suspects: 4,
        clues: 8,
        puzzles: 6,
        hintCost: 25,
        memoryLen: 4,
        cipherShift: 2,
        timelineLen: 4,
        bonusMultiplier: 1.5,
      };
    }
    if (caseNumber <= 30) {
      return {
        tier: 'hard',
        label: 'Hard',
        color: '#f59e0b',
        rooms: 4,
        suspects: 5,
        clues: 10,
        puzzles: 7,
        hintCost: 30,
        memoryLen: 5,
        cipherShift: 2,
        timelineLen: 4,
        bonusMultiplier: 1.8,
      };
    }
    if (caseNumber <= 50) {
      return {
        tier: 'very_hard',
        label: 'Very Hard',
        color: '#fb7185',
        rooms: 5,
        suspects: 5,
        clues: 12,
        puzzles: 8,
        hintCost: 35,
        memoryLen: 5,
        cipherShift: 3,
        timelineLen: 5,
        bonusMultiplier: 2.2,
      };
    }
    return {
      tier: 'expert',
      label: 'Expert',
      color: '#c084fc',
      rooms: 5,
      suspects: 6,
      clues: 15,
      puzzles: 10,
      hintCost: 40,
      memoryLen: 6,
      cipherShift: 3,
      timelineLen: 5,
      bonusMultiplier: 2.8,
    };
  }

  function formatCaseNumber(n) {
    return `Case ${String(n).padStart(3, '0')}`;
  }

  global.GameTemplates = {
    SCENARIOS,
    SUSPECT_POOL,
    RIDDLES,
    CODE_WORDS,
    INNOCENT_EVIDENCE,
    HOTSPOT_SLOTS,
    MEMORY_SYMBOLS,
    ACHIEVEMENTS,
    getDifficultyForCase,
    formatCaseNumber,
  };
})(window);
