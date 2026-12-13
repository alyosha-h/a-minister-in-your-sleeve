// collectible portrait cards, sold by the pack in the room. lin yan is aware they exist,
// claims to disapprove, and has opinions about every single one.
// ordinary day portraits are always in the pool; closer evening tiers (assets/cards) join once you've shared that evening,
// so a pack never spoils an encounter you haven't had yet.
export const PACK_PRICE = 18, PACK_SIZE = 3, DUPLICATE_REFUND = 3;
export const RARITIES = {
  common:{name:'ordinary day',odds:1},
  // a card is the first tier its roll falls under, so per card: ~2% behind the screen, ~4% after dark, ~7% lanternlit, ~22% close study
  rare:{name:'close study',odds:.35},
  lanternlit:{name:'lanternlit',odds:.13},
  afterdark:{name:'after dark',odds:.06},
  screen:{name:'behind the screen',odds:.02}
};
export const TIER_ORDER = ['screen','afterdark','lanternlit','rare'];

export const CARDS = [
  // ordinary day: full-size everyday portraits, available from day one
  {id:'ev-tea',rarity:'common',art:'cards/ev-tea.webp',name:'the first cup',line:'“you are awake. sit. i made this before i had to become a minister for the day.”'},
  {id:'ev-cat',rarity:'common',art:'cards/ev-cat.webp',name:'the courtyard critic',line:'“he has reviewed three memorials and found them all lacking. he seems considerably warmer toward you.”'},
  {id:'ev-brush',rarity:'common',art:'cards/ev-brush.webp',name:'caught writing',line:'“it is an inventory of rice. no, you may not read it. …perhaps the first two lines.”'},
  {id:'ev-book',rarity:'common',art:'cards/ev-book.webp',name:'over the page',line:'“four pages on the garden. i was going to finish the chapter, and then you walked in.”'},
  {id:'ev-dumpling',rarity:'common',art:'cards/ev-dumpling.webp',name:'a matter of policy',line:'“an administrative luncheon. sit down — there are far too many for one minister, and i planned it that way.”'},
  {id:'ev-rain',rarity:'common',art:'cards/ev-rain.webp',name:'under the eaves',line:'“the rain has cancelled my afternoon appointments. i am devastated. come stand out of the draft.”'},
  {id:'ev-road',rarity:'common',art:'cards/ev-road.webp',name:'the road to somewhere',line:'“packed exceptionally lightly: one brush, two cakes, and enough room for wherever you’d like to go.”'},
  {id:'ev-hair',rarity:'common',art:'cards/ev-hair.webp',name:'before the hat goes on',line:'“you are early. or i am late. either way, the hat can wait another five minutes.”'},
  // close studies: quieter, closer portraits from around each evening
  {id:'collar',rarity:'rare',art:'cards/collar.webp',chapter:'tea',name:'the collar, slightly open',line:'“it is loose because the tea was hot. that is the only reason. stop looking at it. …you may look at it.”'},
  {id:'wetsilk',rarity:'rare',art:'cards/wetsilk.webp',chapter:'rain',name:'wet silk, regrettably',line:'“the umbrella was for you. the rain had other plans for my robe. i trust you are enjoying the garden.”'},
  {id:'nape',rarity:'rare',art:'cards/nape.webp',chapter:'ribbon',name:'the nape of his neck',line:'“a minister’s nape is a private matter of state. you have clearance. very limited clearance.”'},
  {id:'hands',rarity:'rare',art:'cards/hands.webp',chapter:'game',name:'hands, for reference',line:'“you were watching my hands instead of the board. this explains your opening.”'},
  {id:'afterhours',rarity:'rare',art:'cards/afterhours.webp',chapter:'lamp',name:'after hours',line:'“the lamp is low, and so, i will admit, is my guard.”'},
  {id:'closer',rarity:'rare',art:'cards/closer.webp',chapter:'lotus',name:'closer, please',line:'“the pavilion is very small and i am very tall. you will have to come closer. those are the rules.”'},
  {id:'thatsmile',rarity:'rare',art:'cards/thatsmile.webp',chapter:'beside',name:'that smile',line:'“i woke and you were there. this is simply the face that happened. the painter was told to hurry.”'},
  {id:'unguarded',rarity:'rare',art:'cards/unguarded.webp',chapter:'jade',name:'unguarded',line:'“the bathhouse is occupied. it is occupied by me. …you may stay. hand me the towel. no, the other towel. slowly.”'},
  // lanternlit: the grand portrait for each evening, foiled, and signed on the back
  {id:'lit-tea',rarity:'lanternlit',art:'cards/lit-tea.webp',chapter:'tea',name:'tea at his true height',line:'“the painter asked me to think of someone while i sat. you can see the result. it is very obvious.”'},
  {id:'lit-rain',rarity:'lanternlit',art:'cards/lit-rain.webp',chapter:'rain',name:'beneath one umbrella',line:'“he painted more rain than there was. i did not correct him. my sleeve was ruined in good company.”'},
  {id:'lit-ribbon',rarity:'lanternlit',art:'cards/lit-ribbon.webp',chapter:'ribbon',name:'the ribbon at his nape',line:'“the artist was very thorough about the ribbon. and the hands tying it. you will notice whose hands.”'},
  {id:'lit-game',rarity:'lanternlit',art:'cards/lit-game.webp',chapter:'game',name:'a game he intends to lose',line:'“commemorating a defeat. i wanted it on record that i was smiling the whole time.”'},
  {id:'lit-lamp',rarity:'lanternlit',art:'cards/lit-lamp.webp',chapter:'lamp',name:'stay until the lamp goes out',line:'“i look tired in this one. i look happy, too. the artist said the two are rarely painted together.”'},
  {id:'lit-lotus',rarity:'lanternlit',art:'cards/lit-lotus.webp',chapter:'lotus',name:'the lotus pavilion',line:'“the lanterns are brighter than in life. i am exactly as besotted.”'},
  {id:'lit-beside',rarity:'lanternlit',art:'cards/lit-beside.webp',chapter:'beside',name:'a place beside him',line:'“a limited run of one. it is yours. if anyone else obtains a copy, i will have them audited.”'},
  {id:'lit-jade',rarity:'lanternlit',art:'cards/lit-jade.webp',chapter:'jade',name:'the jade made whole',line:'“the last card. collectors keep these behind glass. i would rather you kept it in your sleeve.”'},
  // after dark: what the painter was asked to leave out of the official set
  {id:'ad-tea',rarity:'afterdark',art:'cards/ad-tea.webp',chapter:'tea',name:'the robe was in the way',line:'“the robe was in the way of the teapot. that is my official position. my unofficial position is that you are staring, and i am letting you.”'},
  {id:'ad-rain',rarity:'afterdark',art:'cards/ad-rain.webp',chapter:'rain',name:'wrung out',line:'“you said you were cold. i am demonstrating that nothing can be done about it, except standing very close.”'},
  {id:'ad-ribbon',rarity:'afterdark',art:'cards/ad-ribbon.webp',chapter:'ribbon',name:'tied, loosely',line:'“you tied it. i am merely declining to untie it. a minister knows when to yield.”'},
  {id:'ad-game',rarity:'afterdark',art:'cards/ad-game.webp',chapter:'game',name:'a forfeit, paid in full',line:'“i lost the robe on purpose. i would like that noted. i would like you to come and collect your winnings.”'},
  {id:'ad-lamp',rarity:'afterdark',art:'cards/ad-lamp.webp',chapter:'lamp',name:'the lamp went out',line:'“the lamp went out hours ago. i did not notice. i was occupied.”'},
  {id:'ad-lotus',rarity:'afterdark',art:'cards/ad-lotus.webp',chapter:'lotus',name:'the water is warm',line:'“the water is warm. i am not going to say it twice. …it is very warm.”'},
  {id:'ad-beside',rarity:'afterdark',art:'cards/ad-beside.webp',chapter:'beside',name:'nowhere else to look',line:'“there. now you cannot look anywhere else. i have considered this arrangement for some time.”'},
  {id:'ad-jade',rarity:'afterdark',art:'cards/ad-jade.webp',chapter:'jade',name:'room for two',line:'“there is room for two. the tub has been measured. by me. twice.”'},
  // behind the screen: the folding screen is closed, the household is asleep, and he has stopped pretending
  {id:'sc-tea',rarity:'screen',art:'cards/sc-tea.webp',chapter:'tea',name:'the whole morning, reconsidered',line:'“i was going to get up. then you looked at me like that, and i reconsidered the entire morning.”'},
  {id:'sc-rain',rarity:'screen',art:'cards/sc-rain.webp',chapter:'rain',name:'a walled garden',line:'“the garden is walled. the servants are asleep. the rain, i am told, keeps secrets. come here.”'},
  {id:'sc-ribbon',rarity:'screen',art:'cards/sc-ribbon.webp',chapter:'ribbon',name:'written on him',line:'“what did you write. no — don’t tell me. write it again. slower.”'},
  {id:'sc-game',rarity:'screen',art:'cards/sc-game.webp',chapter:'game',name:'every stone, retrieved',line:'“i appear to have lost every stone. you may retrieve them. one at a time. by hand.”'},
  {id:'sc-lamp',rarity:'screen',art:'cards/sc-lamp.webp',chapter:'lamp',name:'patience, ended',line:'“hold still. i have been very patient for a very long time, and i would like to stop.”'},
  {id:'sc-lotus',rarity:'screen',art:'cards/sc-lotus.webp',chapter:'lotus',name:'modesty, lotus-assisted',line:'“the lotus are doing their best to preserve my modesty. i would not rely on them.”'},
  {id:'sc-beside',rarity:'screen',art:'cards/sc-beside.webp',chapter:'beside',name:'a matter of state',line:'“you left marks. the ministry will ask. i intend to tell them it was a matter of state.”'},
  {id:'sc-jade',rarity:'screen',art:'cards/sc-jade.webp',chapter:'jade',name:'in. now.',line:'“in. now. the water is warm and i am warmer, and you have been dressed for far too long.”'}
];
export const CARD_IDS = CARDS.map(c=>c.id);
