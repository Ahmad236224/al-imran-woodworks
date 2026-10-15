import { stock } from "@/data/assets";
import type { JournalArticle } from "@/types/catalogue";

/**
 * JOURNAL
 *
 * General, educational writing about doors, kitchens, materials and care. Articles must stay
 * accurate and non-promotional: they make no claims about Al-Imran's own specifications, prices,
 * lead times, warranties or completed work. Reading time is derived from the text.
 */

type Draft = Omit<JournalArticle, "readingMinutes">;

function wordCount(sections: Draft["sections"]): number {
  const text = sections.flatMap((s) => [s.heading ?? "", ...s.paragraphs, ...(s.list ?? [])]).join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

const article = (a: Draft): JournalArticle => ({ ...a, readingMinutes: Math.max(1, Math.round(wordCount(a.sections) / 220)) });

export const articles: JournalArticle[] = [
  article({
    slug: "choosing-an-entrance-door",
    title: "Choosing an entrance door: solid, semi-solid, MDF, fiber and PVC compared",
    dek: "Five ways of building a door, and what each one asks of the place it hangs. A plain guide to the trade terms, with honest strengths and limits.",
    category: "Doors",
    cover: stock("door-contemporary-single"),
    date: "2026-10-15",
    sections: [
      {
        paragraphs: [
          "Most door decisions begin with appearance: a colour, a pattern, a feeling for the front of the house. That is the right place to start. But two doors that look alike can be built in very different ways, and the way a door is built decides how it behaves in sun, rain, dust and years of daily use.",
          "The terms used in the trade — solid, semi-solid, MDF, fiber, PVC — describe construction rather than style. Here is what each one usually means, and the questions worth asking before you choose.",
        ],
      },
      {
        heading: "Solid wood",
        paragraphs: [
          "A solid door is made from timber throughout: stiles, rails and panels cut from wood rather than board. It is the traditional choice for a main entrance, and it allows deep carving, heavy mouldings and a substantial, quiet weight when it closes.",
          "Solid timber is also a living material. It takes on and gives off moisture with the seasons, so it moves — swelling a little in humid months and shrinking in dry ones. Good joinery allows for this, panels are left free to float in their frames, and every face and edge is sealed. The species, how well the timber was dried, and the quality of the finish matter as much as the word \"solid\" itself.",
        ],
      },
      {
        heading: "Semi-solid",
        paragraphs: [
          "\"Semi-solid\" is used loosely. It usually describes a door with a solid timber frame and an engineered core or panels — board, or a combination of timber and board — finished to look and feel like a solid door.",
          "Done well, the combination is useful: the engineered parts are more stable than solid timber, and the solid frame gives strength where hinges and locks are fixed. Because the term covers many constructions, always ask exactly what is inside the door, and how the edges are protected.",
        ],
      },
      {
        heading: "MDF",
        paragraphs: [
          "Medium-density fibreboard is made from fine wood fibres bonded with resin and pressed into dense, even sheets. It has no grain, which makes it stable and very smooth. It takes paint and lacquer beautifully, and it can be CNC-routed into crisp geometric patterns that would be difficult to cut in solid timber.",
          "Its weakness is water. Untreated MDF swells if moisture reaches it, particularly at cut edges, and a swollen edge does not recover. For that reason MDF doors are generally best indoors, fully sealed on every face and edge. If one is proposed for a sheltered external position, ask about moisture-resistant board and how the finish will be maintained.",
        ],
      },
      {
        heading: "Fiber",
        paragraphs: [
          "In the door trade, \"fiber\" usually refers to doors moulded from glass-fibre-reinforced plastic, sometimes called FRP. They are formed in moulds, so the panel pattern is part of the door's surface, and they are often finished to resemble timber or a painted door.",
          "Fiber doors are not troubled by water in the way wood and board are, which is why they are often chosen for bathrooms and other damp rooms. They are generally lighter and less costly than a solid door. The trade-off is in character and repair: the surface cannot be planed, re-carved or refinished like wood, and the range of designs is set by the moulds available.",
        ],
      },
      {
        heading: "PVC",
        paragraphs: [
          "PVC doors are made from extruded plastic profiles, sometimes with a foam-filled or reinforced core. They are light, simple to clean and not affected by water, so they are commonly used for bathrooms, kitchens and utility spaces.",
          "PVC is less suited to positions where a door must carry a sense of arrival, and darker colours in strong, direct sun can be prone to fading and movement. Ask how a particular door is reinforced at the hinge and lock positions if it will see heavy use.",
        ],
      },
      {
        heading: "Exposure decides more than style",
        paragraphs: [
          "Before choosing a construction, look honestly at where the door will hang. A main door under a deep porch lives a very different life from one that faces the afternoon sun with no shelter, or one that catches driving rain every monsoon. The more exposed the position, the more the construction and the finish have to do.",
          "Interior doors face gentler conditions, so the choice there is often about weight, sound, appearance and budget. Wet rooms are the exception: they reward materials that are indifferent to water.",
        ],
      },
      {
        heading: "Questions worth asking",
        paragraphs: ["Whichever construction you lean towards, a few questions will tell you a great deal about the door you are being offered."],
        list: [
          "What is the door made of, layer by layer — including the core and the edges?",
          "How is the frame built, and what is it fixed to?",
          "What finish is applied, and is every face and edge sealed, including the top and bottom?",
          "Is this construction suitable for the exposure of this particular opening?",
          "How should the finish be cared for, and how is it renewed or repaired later?",
        ],
      },
      {
        paragraphs: [
          "There is no single right answer. A carved solid door, a crisp routed MDF door and a practical fiber door can each be the right choice in the right place. The important thing is that the construction is chosen deliberately, for the opening it will serve.",
        ],
      },
    ],
    related: ["measuring-a-door-opening", "caring-for-wooden-doors", "understanding-surface-finishes"],
    publication: "published",
  }),

  article({
    slug: "how-to-brief-a-bespoke-kitchen",
    title: "How to brief a bespoke kitchen",
    dek: "A good kitchen begins with a good brief. What to think through, measure and gather before the first conversation with a maker.",
    category: "Kitchens",
    cover: stock("kitchen-island"),
    date: "2026-10-15",
    sections: [
      {
        paragraphs: [
          "A bespoke kitchen is made for one room and one household. That is its whole value, and it means the maker can only be as precise as the brief allows. The clearer you are about how you live, the better the drawings will be — and the fewer surprises there will be later.",
          "You do not need technical language or finished plans. You need to have thought through a handful of things, and to bring them to the first conversation.",
        ],
      },
      {
        heading: "Start with how you cook",
        paragraphs: [
          "Describe a normal week rather than an ideal one. Who cooks, and how often? Is there one cook or several at once? Do you cook with a lot of oil, steam and heat, and do you make large meals for guests? Is there a second, working kitchen elsewhere in the house?",
          "These answers shape almost everything: how much worktop you need beside the hob, where the extraction goes, which surfaces must tolerate heat and grease, and whether an island helps the room or simply gets in the way.",
        ],
      },
      {
        heading: "Understand the room",
        paragraphs: [
          "Note what is fixed and what can move. Windows, doors, columns and beams set the boundaries. Water supply, drainage, gas and electrical points can often be moved in a renovation, but it is easier and less costly to know early whether they will.",
          "Measure the walls, the ceiling height and the positions of windows and doors, and photograph every wall straight-on. Even rough measurements and clear photographs make the first discussion far more useful. Your maker will still survey the room properly before anything is made.",
        ],
      },
      {
        heading: "Take an inventory of what you store",
        paragraphs: [
          "Storage is where bespoke work earns its keep. Walk through your current kitchen and list what lives there: everyday crockery, large pots, bulk dry goods, small appliances, cleaning supplies. Note what you would like to see and what you would rather hide.",
          "Tall larder units, deep drawers for pans, internal organisers and appliance cupboards can all be planned around this list. Without it, cabinets are sized by guesswork.",
        ],
      },
      {
        heading: "Decide on appliances early",
        paragraphs: [
          "Appliances fix dimensions. A built-in oven, an integrated refrigerator or a particular hob each needs a specific opening, ventilation and access to power or gas. Choosing them late often means reworking drawings.",
          "If you have not chosen exact models yet, decide at least on the type and approximate size of each one, and whether it will be freestanding or built in.",
        ],
      },
      {
        heading: "Separate structure from surface",
        paragraphs: [
          "A kitchen has two layers of decision. The carcass is the box of each cabinet: its board, its thickness, how it is joined and how its edges are protected. The surface is what you see and touch: shutters, handles, worktops and their finish.",
          "It helps to discuss them separately. A modest-looking carcass that is well made will outlast a striking finish on a weak box. Ask what each part is made of and how the areas around the sink and dishwasher are protected from water.",
        ],
      },
      {
        heading: "Be open about budget and priorities",
        paragraphs: [
          "Sharing a budget range early is not a weakness in negotiation; it lets your maker suggest where money is best spent. Decide in advance what matters most to you. For some it is the worktop, for others the storage, for others a single beautiful wall of tall units.",
        ],
      },
      {
        heading: "What to bring to the first conversation",
        paragraphs: ["A useful brief fits on a page or two. Bring as much of the following as you can."],
        list: [
          "A sketch of the room with rough measurements, ceiling height, and window and door positions.",
          "Straight-on photographs of every wall, plus the existing services: sink, gas, sockets.",
          "A short description of how you cook and who uses the kitchen.",
          "Your storage inventory, and a note of what should be hidden or on display.",
          "Appliance choices, or at least their types and sizes.",
          "Reference images of kitchens you like — and, just as usefully, ones you do not.",
          "Your timeline, and your budget range if you are comfortable sharing it.",
        ],
      },
      {
        paragraphs: [
          "A brief is a starting point, not a contract. It will change as the design develops. But a kitchen that begins with clear thinking about daily life almost always ends better than one that begins with a picture.",
        ],
      },
    ],
    related: ["understanding-surface-finishes", "measuring-a-door-opening", "choosing-an-entrance-door"],
    publication: "published",
  }),

  article({
    slug: "measuring-a-door-opening",
    title: "Measuring an opening for a new door",
    dek: "How to take measurements that make a first conversation useful — and why a maker will still check everything on site before production.",
    category: "Doors",
    cover: stock("door-arched-corridor"),
    date: "2026-10-15",
    sections: [
      {
        paragraphs: [
          "Few walls are perfectly square, and few openings are the size the drawings say they are. Careful measurements at the start save time and help a maker give you an accurate first idea of what is possible.",
          "These measurements are for planning. Whoever makes your door should still measure the opening themselves before production — but arriving with good numbers makes every conversation clearer.",
        ],
      },
      {
        heading: "What you will need",
        paragraphs: [
          "A steel tape measure, a pencil and paper, a spirit level if you have one, and a phone for photographs. Measure in millimetres if you can; it removes the ambiguity of fractions. Ask someone to hold the other end of the tape for the longer dimensions.",
        ],
      },
      {
        heading: "First, know what you are measuring",
        paragraphs: [
          "If you are replacing a door and keeping the existing frame, you are measuring the inside of the frame — the space the door leaf must fill. If the frame is being replaced too, or the opening is new, you are measuring the structural opening in the wall: masonry to masonry, with any old frame removed.",
          "Say which one you have measured. It is the most common source of confusion, and the difference can be several centimetres.",
        ],
      },
      {
        heading: "Width: measure three times",
        paragraphs: [
          "Measure the width at the top, the middle and the bottom of the opening. Walls lean and frames bow, so the three figures are often different. Write all three down. The smallest figure is the one that limits the door, but the spread between them tells your maker how true the opening is.",
        ],
      },
      {
        heading: "Height: measure from the finished floor",
        paragraphs: [
          "Measure the height on the left, in the middle and on the right. Measure from the finished floor level — the surface you will actually walk on.",
          "If flooring has not yet been laid, or tiles or stone will be added, note the expected finished thickness. A door sized to a bare screed can end up scraping a new marble floor.",
        ],
      },
      {
        heading: "Depth and squareness",
        paragraphs: [
          "Measure the thickness of the wall, including plaster on both sides. This decides the depth of the frame and of any architrave or lining.",
          "To check whether the opening is square, measure both diagonals, corner to corner. If they are equal, the opening is square. If they differ noticeably, mention it: it will affect how the frame is fitted.",
        ],
      },
      {
        heading: "Which way should it open?",
        paragraphs: [
          "Decide whether the door should open inwards or outwards, and which side the hinges should be on. Stand on the side the door will open towards and note whether the hinges are on your left or right.",
          "Check what the door will meet as it swings: a wall, a light switch, a radiator or a piece of furniture. Look at the floor too. A rug, a step or a change of level can stop a door from opening fully.",
        ],
      },
      {
        heading: "Photographs that help",
        paragraphs: ["A few photographs explain an opening better than any sketch."],
        list: [
          "The whole opening, straight-on, from both sides.",
          "Close views of the top corners and the floor at each side.",
          "The wall around the opening, showing switches, sockets and nearby walls.",
          "The tape measure in place across the width, so the numbers can be read.",
          "For an entrance, the outside: porch, canopy, steps and how much sun and rain it receives.",
        ],
      },
      {
        heading: "A simple record",
        paragraphs: [
          "Draw a quick rectangle and write the figures around it: three widths, three heights, wall depth, both diagonals, the hinge side and the opening direction. Add whether you measured inside the frame or the structural opening, and the finished floor allowance.",
          "That single page, with photographs, is enough for a meaningful first conversation. The final measurements belong to the maker, taken on site. Your notes simply mean that conversation starts in the right place.",
        ],
      },
    ],
    related: ["choosing-an-entrance-door", "caring-for-wooden-doors", "how-to-brief-a-bespoke-kitchen"],
    publication: "published",
  }),

  article({
    slug: "caring-for-wooden-doors",
    title: "Caring for wooden doors through hot summers and monsoon humidity",
    dek: "Wood responds to the air around it. A seasonal guide to keeping doors and their finishes in good order through heat, dust and damp.",
    category: "Care",
    cover: stock("door-minimal-shadow"),
    date: "2026-10-15",
    sections: [
      {
        paragraphs: [
          "Timber is never entirely still. It absorbs moisture from humid air and releases it when the air is dry, swelling and shrinking a little as it does. In a climate with long, intensely hot summers and a humid monsoon, that movement is part of a door's life.",
          "Good construction and a sound finish manage this movement. Care keeps them doing their job. None of what follows is complicated, but timing matters.",
        ],
      },
      {
        heading: "Why doors stick in the monsoon",
        paragraphs: [
          "When humidity rises, timber takes on moisture and grows slightly across its grain. A door that closed easily in May may brush its frame in August. In most cases this is seasonal and reverses as the air dries.",
          "Resist the urge to plane a sticking door in the middle of the wet season. Wood removed now may leave an obvious gap in winter. If a door still binds once the weather has settled, have it looked at then — and make sure any freshly cut edge is sealed again straight away.",
        ],
      },
      {
        heading: "Summer: heat, light and dust",
        paragraphs: [
          "Strong sun is the hardest test for a finish. Ultraviolet light fades colour and breaks down varnishes and lacquers over time, and dark finishes facing the sun absorb a great deal of heat. A door that faces the afternoon sun without shelter will need more attention than one under a porch.",
          "Where you can, give an exposed entrance some shade — a canopy, a deeper reveal, or planting. Dry heat also shrinks timber, so small gaps at panel edges may appear in summer. This is normal movement, not a defect, provided the finish around them stays intact.",
        ],
      },
      {
        heading: "Cleaning, gently",
        paragraphs: [
          "Dust is abrasive. Wipe doors regularly with a soft, dry or barely damp cloth, working with the grain. For marks, use a little mild soap in water on a well-wrung cloth, then dry the surface.",
        ],
        list: [
          "Avoid soaking a door or letting water run down its surface.",
          "Avoid harsh household cleaners, solvents, bleach and abrasive pads, which can dull or strip a finish.",
          "Avoid furniture polishes containing silicone unless the maker recommends them; they can make later refinishing difficult.",
          "Wipe up water splashes promptly, especially near the bottom edge.",
        ],
      },
      {
        heading: "Watch the edges",
        paragraphs: [
          "Most trouble begins where you cannot easily see it: the bottom edge, the top edge and the end grain at joints. These surfaces take up moisture fastest. When a door is first hung, or after any adjustment, every edge should be sealed, not just the visible faces.",
          "Once or twice a year, look closely at the lower part of an entrance door, where rain splashes and floors are washed. Early signs of a failing finish — a whitening, cracking or lifting surface — are far easier to deal with than swollen or stained wood.",
        ],
      },
      {
        heading: "Renewing the finish",
        paragraphs: [
          "No exterior finish lasts forever. How often it needs renewing depends on the finish itself and on the exposure of the door. Ask your maker what was applied and how it should be maintained; the right product and method depend on the original finish, and mixing systems can cause problems.",
          "Interior doors ask far less. A clean and an occasional inspection are usually enough for many years.",
        ],
      },
      {
        heading: "Hinges, locks and the frame",
        paragraphs: [
          "Hardware works hard on a heavy door. Check that hinge screws are tight, because a loose hinge lets a door drop and rub against the frame. A little suitable lubricant on hinges and lock mechanisms keeps them smooth; wipe away the excess so it does not collect dust.",
          "Look for anything unusual at the frame and threshold: soft spots, fine powdery dust or small holes can be signs of insect activity or rot and are worth having inspected promptly.",
        ],
      },
      {
        heading: "A simple seasonal rhythm",
        paragraphs: [],
        list: [
          "Before summer: inspect exposed finishes and arrange any renewal while the weather is dry.",
          "Through summer: dust regularly, and shade sun-facing entrances where possible.",
          "Before the monsoon: check that the bottom and top edges are sealed and the threshold drains away from the door.",
          "Through the monsoon: wipe away standing water, keep rooms ventilated, and do not plane sticking doors yet.",
          "After the monsoon: tighten hinges, check how the door closes, and note anything that has not settled.",
        ],
      },
    ],
    related: ["choosing-an-entrance-door", "understanding-surface-finishes", "measuring-a-door-opening"],
    publication: "published",
  }),

  article({
    slug: "understanding-surface-finishes",
    title: "Melamine, laminate, lacquer and veneer: understanding surface finishes",
    dek: "The surface is what you see and touch every day. What these four finishes are, how they are made, and where each one tends to be at its best.",
    category: "Materials",
    cover: "grain-macro",
    date: "2026-10-15",
    sections: [
      {
        paragraphs: [
          "Much of the furniture and joinery in a modern home — kitchen shutters, wardrobe doors, cabinet sides — is built from engineered board and then given a surface. That surface decides how the piece looks, how it feels under the hand and how well it copes with daily life.",
          "Four surfaces come up again and again in conversations about kitchens, wardrobes and interiors. They are often confused, so it is worth being precise.",
        ],
      },
      {
        heading: "Melamine",
        paragraphs: [
          "Melamine-faced board is made by fusing a decorative paper, impregnated with melamine resin, directly onto particleboard or MDF under heat and pressure. The result is a hard, even, easy-to-clean surface, available in plain colours and printed wood or stone patterns.",
          "It is economical and consistent, which makes it a common choice for cabinet carcasses, wardrobe interiors and shelving. The surface layer is thin, so a deep chip is difficult to repair invisibly, and the cut edges need a well-applied edge band to keep moisture out of the board beneath.",
        ],
      },
      {
        heading: "Laminate",
        paragraphs: [
          "High-pressure laminate is a separate sheet built from layers of resin-impregnated kraft paper beneath a decorative layer, pressed at high pressure until it becomes dense and hard. It is then bonded to a board.",
          "Because it is thicker and tougher than melamine, laminate resists wear, impact and heat better, and it is widely used for kitchen shutters and worktops. Patterns range from flat colours to convincing wood and stone. The things to look at are the edges and seams: how the edging is applied, and how joints are made near sinks and hobs.",
        ],
      },
      {
        heading: "Lacquer and paint",
        paragraphs: [
          "A lacquered or painted finish is sprayed onto a smooth board — usually MDF — in several coats, then sanded between coats and finished to a matt, satin or high-gloss sheen. Polyurethane lacquers are common for furniture and joinery.",
          "Lacquer gives what no sheet material can: a seamless surface that wraps around edges and into routed profiles, in almost any colour. It is ideal for CNC-routed patterns and quiet, monolithic cabinetry. It is less tolerant of knocks than laminate, and gloss shows fingerprints and scratches readily. The advantage is that damaged areas can be repaired and resprayed by a skilled finisher.",
        ],
      },
      {
        heading: "Veneer",
        paragraphs: [
          "A veneer is a thin slice of real timber, bonded to a stable board and then sealed with a clear or tinted finish. It shows genuine wood grain, with all its variation, while the board beneath keeps the panel flat and stable in a way solid timber would struggle to match over a large area.",
          "Veneer brings warmth and depth, and well-matched leaves can make a wall of cabinetry read as one continuous piece of wood. It needs care: it is real wood, so it can fade or deepen in sunlight, and the protective finish should be looked after. Its quality depends heavily on the skill of the person laying and matching it.",
        ],
      },
      {
        heading: "Edges are where finishes are tested",
        paragraphs: [
          "Whatever the face, the edge is the weak point. Water, knocks and heat find edges first. Ask how edges are treated: a thick, well-bonded edge band, a lacquer that wraps the edge, or a solid timber lipping on veneered work. Look at sample doors edge-on, not just face-on.",
        ],
      },
      {
        heading: "Matching finish to use",
        paragraphs: ["As a rough guide — not a rule — each finish tends to suit certain places."],
        list: [
          "Melamine: carcasses, wardrobe interiors, shelving and budget-conscious storage.",
          "Laminate: busy kitchen shutters, worktops and surfaces that take daily wear.",
          "Lacquer and paint: routed patterns, seamless modern cabinetry and colour-led schemes.",
          "Veneer: feature walls, living-room joinery and pieces where real grain matters.",
        ],
      },
      {
        paragraphs: [
          "Many good interiors combine them: laminate where wear is heavy, lacquer for a sculpted door, veneer on the wall that people see first, melamine inside the cupboards. The best choice is the one that matches each surface to the life it will lead.",
        ],
      },
    ],
    related: ["how-to-brief-a-bespoke-kitchen", "choosing-an-entrance-door", "caring-for-wooden-doors"],
    publication: "published",
  }),
];
