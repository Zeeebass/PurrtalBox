import type { Champion, DigitSource } from "@/lib/game";

export type Character = Champion | "zilean";
export type StoryQuestion = "zileanYuumiCount";
export type Scene = { speaker: Character | "narrator"; text: string; background: string; sprite?: string; companion?: string; gate?: Champion; gateHint?: string; digit?: DigitSource; question?: StoryQuestion };
const bg = (name: string) => `/assets/backgrounds/${name}.webp`;
const art = (person: Character, pose: string) => `/assets/characters/${person}/${person}-${pose}.webp`;
export const backgrounds = { opening: bg("dormant-courtyard"), hub: bg("portal-hub"), epilogue: bg("epilogue-terrace"), ending: bg("yuumi-end-card"), secret: bg("zilean-observatory") };
export const chapterInfo: Record<Champion, { name: string; title: string; theme: string; image: string; color: string }> = {
  yuumi: { name: "Yuumi", title: "The Wayward Path", theme: "Follow the chaos", image: bg("yuumi-library"), color: "#a7d6f8" },
  morgana: { name: "Morgana", title: "The Veiled Path", theme: "Look beyond the veil", image: bg("morgana-veiled"), color: "#d2b1ed" },
  lux: { name: "Lux", title: "The Luminous Path", theme: "Let the light find you", image: bg("lux-temple"), color: "#f3d997" }
};
export const storyQuestions: Record<StoryQuestion, { label: string; placeholder: string; submitLabel: string }> = {
  zileanYuumiCount: {
    label: "Number of Yuumis",
    placeholder: "Enter your count",
    submitLabel: "Answer Zilean"
  }
};
export const digitLabels: Record<DigitSource, string> = {
  opening: "Opening",
  yuumi: chapterInfo.yuumi.name,
  morgana: chapterInfo.morgana.name,
  lux: chapterInfo.lux.name
};
const scene = (speaker: Scene["speaker"], text: string, background: string, pose = "welcome", extra: Partial<Scene> = {}): Scene => ({
  speaker, text, background: bg(background), ...(speaker !== "narrator" ? { sprite: art(speaker, pose) } : {}), ...extra
});

// Based on STORY.md, expanded at the user's request. Art and scene boundaries are editable here.
export const intro: Scene[] = [
  scene("yuumi", "Oh! Finally, someone found me.\nYou have no idea how glad I am to see you.", "dormant-courtyard"),
  scene("yuumi", "This box isn't mine. I stole it.\nI only meant to peek inside... but I opened a few Purrtals.\nThen a few more.", "dormant-courtyard", "surprised"),
  scene("yuumi", "Now everything is scattered, and I can't put it right on my own.\nI've made such a mess.\nWill you help me? Please?", "dormant-courtyard", "curious"),
  scene("yuumi", "It was very quiet before you came.\nEven the doors had forgotten what they were waiting for.", "dormant-courtyard", "content"),
  scene("yuumi", "Then you opened the box.\nOn this side, it felt like someone opening a window.", "dormant-courtyard", "welcome"),
  scene("yuumi", "I can follow a path between stars, but I can’t reach the things beside your hands.\nFor that, I’ll need you.", "dormant-courtyard", "curious"),
  scene("yuumi", "I’ll watch this side. You watch yours.\nIf something here feels unfinished, perhaps its other half is waiting in your box.", "dormant-courtyard", "content"),
  scene("yuumi", "Three paths are still connected to this box.\nMine is... messy. Morgana’s is hiding something.\nAnd Lux keeps insisting everything becomes obvious if you ‘just look at the light.’", "portal-hub", "welcome"),
  scene("yuumi", "Oh! Before we start—there’s one number I do remember.\nKeep this one first.\nThe other three are… somewhere beyond the Purrtals.", "portal-hub", "content", { digit: "opening" }),
  scene("yuumi", "We'll start with my Purrtal.\nOnce we put my mess right, the next path should find us.", "portal-hub", "content")
];
export const chapters: Record<Champion, Scene[]> = {
  yuumi: [
    scene("yuumi", "It looked different before, I swear.\nNot this messy.\nI got lost, and now everything is all over the place.", "yuumi-library", "surprised"),
    scene("yuumi", "I left a few things lying around in your box.\nThen I left a few things on those things.\nIt may be time to clean up.", "yuumi-library", "surprised"),
    scene("yuumi", "Every wandering thing deserves somewhere to come home to.\nEven the little pieces I scattered upstairs in your world.", "yuumi-library", "content"),
    scene("yuumi", "I would put them away myself, but my paws are on the wrong side of the Purrtal.\nWill you help me tidy the upper layer of your box?", "yuumi-library", "curious"),
    scene("yuumi", "Those little books aren't meant to stay scattered.\nHelp me put the library back in order. Find where they belong, and return them one by one.", "yuumi-library", "curious"),
    scene("yuumi", "Bring them close. Feel that little pull?\nSome things recognise home before we do.", "yuumi-library", "content"),
    scene("yuumi", "I thought a path was something you had to follow.\nPerhaps this one is something we have to make room for.", "yuumi-library", "curious"),
    scene("yuumi", "Once everything is put away, look at the space you have cleared.\nI think I've been keeping a doorway under my mess.\nVery sensible place for it. Very inconvenient cat.", "yuumi-library", "surprised"),
    scene("yuumi", "A little room for a little magic.\nYou carry a small glass window of your own. It wakes at a touch, doesn't it?\nWake it, then hold its back close to the place you've uncovered. Perhaps our worlds can meet there.", "yuumi-library", "curious", { gate: "yuumi", gateHint: "The doorway is clear. Something from your world must reach it." }),
    scene("yuumi", "THERE! You made room, and the magic found its way back.\nOne Purrtal restored.\nI should tidy up more often. Don't tell anyone I said that.", "yuumi-library", "welcome"),
    scene("yuumi", "Keep this one:", "yuumi-library", "content", { digit: "yuumi" })
  ],
  morgana: [
    scene("yuumi", "Okay.\nThis place is considerably less cheerful.", "morgana-veiled", "surprised"),
    scene("morgana", "You have spent your journey searching for what can be seen.\nThat will not help you here.", "morgana-veiled"),
    scene("morgana", "Darkness does not remove what is there.\nIt removes what distracts you from it.", "morgana-veiled", "guide"),
    scene("morgana", "A wall teaches the eye to stop.\nThe hand need not believe it.", "morgana-veiled", "guide"),
    scene("yuumi", "So we’re allowed to disagree with the furniture?\nFinally. A rule I understand.", "morgana-veiled", "curious"),
    scene("yuumi", "I think she wants us to look behind something.\nShe could have just said that.", "morgana-veiled", "curious"),
    scene("morgana", "Do not open what was hidden.\nLook through it.", "morgana-veiled", "guide"),
    scene("morgana", "You need not step into every darkness.\nSometimes a small opening is enough to change what you can see.", "morgana-veiled", "reveal"),
    scene("morgana", "Remember this place, even if it gives you no answer yet.\nA discovery may find its meaning further down the path.", "morgana-veiled", "guide"),
    scene("morgana", "Something waits beyond the wall.\nTouch what the darkness kept from you.", "morgana-veiled", "reveal", { gate: "morgana" }),
    scene("morgana", "The veil has broken.", "morgana-restored", "magic"),
    scene("morgana", "Remember what darkness revealed.", "morgana-restored", "reveal", { digit: "morgana" })
  ],
  lux: [
    scene("yuumi", "Oh good.\nNow I can’t see anything for an entirely different reason.", "lux-temple", "surprised"),
    scene("lux", "You’ve learned to search the dark.\nNow stop searching.", "lux-temple"),
    scene("lux", "Light does not hide answers.\nIt draws a path to them.", "lux-temple", "guide"),
    scene("lux", "Too much light can leave you as lost as too little.\nWe don’t need the whole sky. Only one ray.", "lux-temple", "welcome"),
    scene("yuumi", "One ray. I can manage one.\nProbably best not to ask me to organise an entire sunrise.", "lux-temple", "surprised"),
    scene("lux", "One ray is already inside your world.\nYou only need to let it fall.", "lux-temple", "guide"),
    scene("yuumi", "Wait...\nMorgana showed us how to see without light. Lux wants us to see with it.\nWhat happens if we use both?", "lux-temple", "curious"),
    scene("lux", "The dark is not my enemy.\nIt gives a small light room to be noticed.", "lux-temple", "guide"),
    scene("lux", "Bring what you found behind the wall with you.\nAn old discovery can become a new way of looking.", "lux-temple", "guide"),
    scene("lux", "Darkness gives the light somewhere to land.\nClose the world. Let one ray inside.\nThen look through the place Morgana left behind.", "lux-temple", "guide", { gate: "lux" }),
    scene("lux", "There. It was never hidden.\nYou simply needed the right light to see it.", "lux-restored"),
    scene("lux", "", "lux-restored", "guide", { digit: "lux" })
  ]
};
export const revisits: Record<Champion, Scene[]> = {
  yuumi: [
    scene("yuumi", "We've already been here. This Purrtal is restored, and its number is still safe with us.", "yuumi-library", "content", { digit: "yuumi" })
  ],
  morgana: [
    scene("yuumi", "We've already been here. Morgana's veil is lifted, and we still have her number.", "morgana-restored", "content", { digit: "morgana" })
  ],
  lux: [
    scene("yuumi", "We've already been here. Lux's path is shining, and we still have her number.", "lux-restored", "content", { digit: "lux" })
  ]
};
export const vault: Scene[] = [
  scene("yuumi", "That’s all three!\nWhich means...\n...we’re done?", "portal-hub", "welcome"),
  scene("yuumi", "We’re not done, are we?", "portal-hub", "surprised"),
  scene("yuumi", "Listen. No more paths pulling in different directions.\nThey’re all leading back to your hands.", "portal-hub", "content"),
  scene("yuumi", "The number I remembered comes first.\nThen one from making a little room.\nOne from behind a wall. One from a little light.", "portal-hub", "curious"),
  scene("yuumi", "They don’t look like much on their own.\nBut some things only make sense when you bring them together.", "portal-hub", "content"),
  scene("yuumi", "Keep them in the order shown.\nI’ve done enough rearranging for one adventure.", "portal-hub", "welcome"),
  scene("narrator", "Three paths.\nFour numbers.\nOne lock.", "portal-hub")
];
export const secret: Scene[] = [
  scene("narrator", "...\nA fourth Purrtal has been detected.", "zilean-observatory"),
  scene("zilean", "Ah.\nFinally.", "zilean-observatory"),
  scene("zilean", "I leave one box unattended for a moment...", "zilean-observatory"),
  scene("yuumi", "In my defense, I was going to bring it back.", "zilean-observatory", "surprised"),
  scene("zilean", "After stealing it, opening its Purrtals, and scattering its library?", "zilean-observatory"),
  scene("yuumi", "I was going to tidy up before you noticed.", "zilean-observatory", "surprised"),
  scene("zilean", "I am the protector of this box.\nI watch over its paths, and what they keep safe.\nEven when a curious cat carries it off.", "zilean-observatory"),
  scene("zilean", "The vault was never the end of this journey.\nIt was merely the moment you needed to reach.", "zilean-observatory"),
  scene("zilean", "We count time in hours because hours are easy to count.\nWhat fills them is another matter.", "zilean-observatory"),
  scene("zilean", "Sometimes, hours feel like minutes when you spend them with the right person.\nFor a little while, you forget to count at all.", "zilean-observatory"),
  scene("zilean", "A moment spent looking carefully. A hand reaching back to help.\nSmall things, until you find you remember them.", "zilean-observatory"),
  scene("yuumi", "I mostly remember getting us lost.\nBut you stayed. That was my favourite part.", "zilean-observatory", "content"),
  scene("zilean", "Then perhaps the wandering was not wasted.\nThere are things we only notice when someone walks beside us.", "zilean-observatory"),
  scene("zilean", "Before this moment can pass, one loose thread remains.\nYuumi left more than scattered paths behind her.", "zilean-observatory"),
  scene("zilean", "Look carefully through the world in your hands.\nHow many Yuumis are there in the box?", "zilean-observatory", "welcome", { question: "zileanYuumiCount" }),
  scene("yuumi", "That many?\nI knew I got around, but that is impressive. Even for me.", "zilean-observatory", "surprised"),
  scene("zilean", "Then every wandering echo is accounted for.\nThe last moment may move again.", "zilean-observatory"),
  scene("zilean", "There is one thing in this box that no Purrtal can deliver.\nNo puzzle can solve it.\nNo timeline can replace it.", "zilean-observatory"),
  scene("yuumi", "Oh.\nThat thing.", "zilean-observatory", "content"),
  scene("zilean", "You already have what you need to find it.", "zilean-observatory"),
  scene("zilean", "The journey began when you looked inside.\nThe final path begins when you look at the box from somewhere else.", "zilean-observatory"),
  scene("yuumi", "Somewhere else.\nThat sounds suspiciously like one last clue.", "zilean-observatory", "curious"),
  scene("zilean", "Not every gate is made to be walked through.", "zilean-observatory"),
  scene("narrator", "Beyond the last Purrtal, the balcony is quiet.", "epilogue-terrace"),
  scene("yuumi", "Oh! An envelope.\nThis isn’t another puzzle—it’s waiting for you.", "epilogue-terrace", "curious"),
  scene("yuumi", "We’ve looked above things, behind things, and through things.\nFor this one, look beneath the box.", "epilogue-terrace", "curious"),
  scene("yuumi", "When you find it, take your time.\nThis part is yours.", "epilogue-terrace", "content")
];
