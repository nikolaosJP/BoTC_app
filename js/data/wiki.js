// The character wiki, in our own words: paraphrased from the official wiki (wiki.bloodontheclocktower.com).
const WIKI = {
 "chef": {
  "summary": [
   "On the first night only, the Chef is told how many pairs of evil players are sitting directly beside each other.",
   "A single player can be part of two pairs at once, so a run of three evil players in a row counts as two pairs, a run of four counts as three, and so on.",
   "Evil Travellers are counted just like any other evil player, but only if they were already in the game when the Chef woke."
  ],
  "examples": [
   "No two evil players are seated side by side, so the Chef is shown 0.",
   "The Imp is seated beside the Baron, and elsewhere in the circle the Poisoner is seated beside the Scarlet Woman, so the Chef is shown 2.",
   "An evil Scapegoat is seated with the Imp on one side and the Scarlet Woman on the other, while the Poisoner and Baron sit together across the circle, so the Chef is shown 3.",
   "The Recluse is seated between the Imp and the Poisoner, and the Chef is shown 1: the Recluse was treated as evil when pairing with the Imp but as good when pairing with the Poisoner."
  ],
  "howToRun": [
   "On the first night, wake the Chef, hold up the number of adjacent evil pairs on your fingers, and send the Chef back to sleep."
  ],
  "tips": [
   "By itself the Chef's number does little early on, but it becomes strong once combined with what others know, such as Empath or Fortune Teller results, or Washerwoman, Librarian or Investigator information. If evil players are known to sit together and the Investigator names two possible Minions, the people beside those two become more suspicious.",
   "When an Undertaker reveals that an executed player was evil, the Chef's number says something about that player's neighbours: with a 0 they are probably good, while a higher number should make the town look harder at them.",
   "The number gains value as the game goes on. When only three players remain and at least one evil player is known, whether evil players are seated together can settle the outcome, so the Chef should make sure the town remembers it.",
   "A 0 tells you no evil players are neighbours. Two players huddling together during the day might be evil partners, but they could just as easily be good players sharing secrets.",
   "If you know evil players are not adjacent and you have identified one evil player, both of their neighbours must be good. Likewise, if a player two seats away from you is evil, the person between you is good.",
   "A result of 1 or higher means some evil players are seated together, so keep an eye out for neighbours who whisper a lot or quietly back each other up.",
   "A 2 could be two separate pairs or three evil players in an unbroken row. Because evil Travellers are included, the count can also tell you something about who sits beside a Traveller.",
   "The Spy might register as good and the Recluse might register as evil, which can throw the number off. The town benefits from flushing these characters out early, for example by asking the Recluse to come forward or by noticing Spy-like signs such as a Demon whose night kills are suspiciously well chosen.",
   "In five- or six-player games the evil team does not learn who their teammates are, so a false Chef claim can mislead them, for instance tricking the Demon into revealing itself to a good neighbour or nudging a Minion into voting out their own Demon rather than a good player."
  ],
  "bluffing": [
   "A real Chef would have woken on the first night, so pick a number and announce it, then stay consistent with it for the rest of the game.",
   "Saying there are 0 or 1 evil pairs sounds natural, whereas claiming 2 or 3 is less likely to happen and so less convincing.",
   "In smaller games two pairs may simply not be possible. The count can never be higher than the number of evil players, even counting a Recluse as evil, and in Trouble Brewing a number above 4 is only possible with evil Travellers.",
   "A false number can set good players against one another while you sit back and watch the confusion spread.",
   "Giving the true number can earn trust and help keep you alive, and if the town later decides you are evil they may wrongly assume your number was a lie and lose confidence in what is actually correct.",
   "Because the Chef gets one piece of information and never has to update it, it is an easy bluff and a good one for newer players.",
   "Watch out for the Recluse: if it sits beside an evil player, claiming evil pairs could put your teammate under suspicion. If you are the Spy or can talk to one, shape your number around where the Fortune Teller's Red Herring sits."
  ]
 },
 "investigator": {
  "summary": [
   "The Investigator finds out that a particular Minion character is in the game, though not exactly which player holds it.",
   "On the first night they are shown two players and told that one of them is that Minion.",
   "This happens only once, and the Investigator receives nothing further for the rest of the game."
  ],
  "examples": [
   "Priya is the Baron and Tom is the Mayor, so the Investigator is told that Priya or Tom is the Baron.",
   "Grace is the Spy and Owen is the Poisoner, so the Investigator is told that Grace or Owen is the Spy.",
   "Hannah is the Recluse and Victor is the Imp, so the Investigator is told that Hannah or Victor is the Poisoner, because the Recluse is registering as a Minion."
  ],
  "howToRun": [
   "During setup, put the Investigator's MINION reminder next to a Minion's character token and the WRONG reminder next to some other character token.",
   "On the first night, wake the Investigator, point to the two players marked MINION and WRONG, show the Minion's character token, and then put them back to sleep.",
   "Take the reminder tokens away whenever it is convenient."
  ],
  "tips": [
   "Tell the town what you know early on the first day. Even without knowing which of the two is the Minion, executing both of them guarantees a Minion is dead before the last day, provided people trust you.",
   "Your information is rarely enough to convict someone alone, but it fits well with what other good players know, such as an Empath or Chef. A few trusted players pooling information can often remove a Minion quickly.",
   "If you strongly suspect one of your two players, you can keep quiet and watch. Someone who keeps defending that player is likely the Demon, while someone pushing to execute them is likely good. A Minion still alive on the final day is probably not the Demon, so they are not the one to execute then.",
   "Think about telling only a few trusted Townsfolk instead of the whole town, since they may hold information that clears or condemns one of your two players.",
   "If your Minion is the Scarlet Woman or the Poisoner, make executing them a priority, because their abilities will keep hurting the good team.",
   "Every Minion is a threat. Even a Baron or a Spy is worth executing, since they still vote and nominate and may later become the Imp.",
   "If the game has only one Minion and it is not the Baron, you know exactly how many Outsiders there are, so if more players than that claim to be Outsiders, someone is lying.",
   "The Recluse can show up as a Minion. If one of your two players turns out to be the Recluse, the other could be anything, including the Minion you were shown.",
   "Identifying one player as the Minion does not prove that the other player you were shown is good."
  ],
  "bluffing": [
   "Your claimed information would have arrived on the first night, so you need to have it ready from then on: two players and one Minion character.",
   "Name two good players and say one of them is a Minion to get them executed. The Poisoner or Scarlet Woman are usually the strongest choices because the town wants those gone, whereas a claimed Baron or Spy may not prompt immediate action.",
   "If you are the Demon or a bold Minion, naming a real Minion can make you look very trustworthy, especially if good characters like the Undertaker later back it up. Playing your role as though you truly hunt evil reinforces the act.",
   "If you claim the Baron is in play, someone on the evil team will eventually need to claim an Outsider, or the town will notice the Outsider count is off and turn on you. Hint at this privately, and if a teammate claims Investigator with a Baron, think about claiming an Outsider to support them.",
   "Quietly sharing your claim with one or two good players can create a lot of suspicion among the good team with little further effort.",
   "Naming a Minion who is not actually in play can sow confusion or support teammates' bluffs. Claiming a Baron can cover a Demon posing as an Outsider, and claiming a Poisoner when the real Minion is a Scarlet Woman can make good players doubt their own information.",
   "If the real Investigator has already spoken publicly and did not name you, you can claim to be the true Investigator and say they were one of your two players. If they then look evil, the players they accused start to look innocent.",
   "If you are the Spy or can talk to one, they can point you toward the most damaging players to accuse."
  ]
 },
 "washerwoman": {
  "summary": [
   "The Washerwoman finds out that a particular Townsfolk character is in the game, but not exactly which player has it.",
   "On the first night they are woken, shown two players, and told the character that one of those two players has.",
   "This happens only once and they get no more information afterwards."
  ],
  "examples": [
   "Nina is the Chef and Leo is the Ravenkeeper, so the Washerwoman learns that Nina or Leo is the Chef.",
   "Carl is the Imp and Rosa is the Virgin, so the Washerwoman learns that Carl or Rosa is the Virgin.",
   "Ivy is the Spy and Martin is the Scarlet Woman, so the Washerwoman learns that one of them is the Ravenkeeper, because the Spy is registering as a Townsfolk, in this case the Ravenkeeper."
  ],
  "howToRun": [
   "During setup, put the Washerwoman's TOWNSFOLK reminder next to a Townsfolk's character token and the WRONG reminder next to any other character token.",
   "On the first night, wake the Washerwoman and point to the two players marked TOWNSFOLK and WRONG.",
   "Show the Washerwoman the character token marked TOWNSFOLK, then put them back to sleep.",
   "Take the reminder tokens away whenever convenient."
  ],
  "tips": [
   "The Washerwoman is stronger than it looks. Confirming one good player makes that player a central figure, since their information effectively becomes yours as well, and you can help them make the best use of their ability.",
   "When you are drunk or poisoned, your information is often easy to spot as false. If both players you were shown claim some other character than the one you saw, you are probably the Drunk or poisoned. If you are the Drunk, nobody else can be; if you were poisoned on night one, nobody else was. If your information checks out, it is probably true.",
   "One of your two players must really be the Townsfolk you saw, so that player cannot be the Drunk.",
   "To find out which player is your Townsfolk, you can ask the whole town or speak to each player privately. Sharing what you know before the Townsfolk reveals themselves usually earns you more of their trust.",
   "Revealing quickly on the first day gives the good team solid footing, particularly if the player you confirm has an information role like the Empath or Fortune Teller.",
   "Holding back until the last day or late in the game can also pay off: if your Townsfolk is still alive, one more player is ruled out as the Imp, which can shrink the final choice from one in three to one in two.",
   "You can privately tell your Townsfolk that you know who they are. The two of you can then protect each other from execution without exposing either role to everyone, which is especially valuable for roles the Demon wants to kill, like the Fortune Teller, or wants to avoid, like the Ravenkeeper or Soldier.",
   "After privately confirming your Townsfolk, you can tell the town they are a different character. This can shield a strong Townsfolk from the Poisoner or tempt the evil team into going after someone whose ability is already spent, such as the Chef.",
   "You can claim to be a stronger character. Your information is already used up, so if the Demon kills you thinking you are the Slayer or Fortune Teller, it has wasted a kill. You might also nominate a Virgin to confirm yourself, the Virgin and your Townsfolk as good all at once.",
   "The Storyteller might show you an evil player as one of your two. In that case, avoid stating outright which Townsfolk you saw. You could name a false Townsfolk to tempt evil players into claiming it, or let good players reveal their characters first so you can trust them more, though this may make them trust you less.",
   "If the other player you were shown is evil, telling them your Townsfolk could tip off the Imp; for example, naming the Empath might get that Empath killed that night.",
   "Two players who each know the other's role can announce them together in public without needing a private chat beforehand, which is strong evidence that both are honest.",
   "You can announce which Townsfolk character you saw without saying who has it. The evil team learns little, but your Townsfolk can still trust you and will look more believable when they come out.",
   "You can claim to be the Washerwoman, point at a player you suspect is evil, and say they are your Townsfolk. An opportunistic evil player may grab that role to look good, revealing themselves as a liar.",
   "Watch out for the Spy, who can register as a Townsfolk to you. The player you believe is, say, the Investigator might not be. The Spy will know you saw them as some Townsfolk, but not which one."
  ],
  "bluffing": [
   "Your claimed information would have come on the first night, so be ready with it from then on: two players and one Townsfolk character.",
   "Claim to be the Washerwoman and name at least one evil player as one of your two, then pick a Townsfolk, ideally one you think is not in play. A sharp evil teammate may claim that Townsfolk, and you will both look good. For instance, if you point at the Imp and a good player and say Monk, the Imp can claim to be the Monk.",
   "When a good player claims a Townsfolk, you can say you are the Washerwoman and back their claim. They will trust you more, and you can then steer them using their own information.",
   "You can announce straight away that a certain Townsfolk is in play and hope you guessed right. If you guessed wrong, an evil teammate can bluff as that Townsfolk.",
   "This bluff is tricky because the Townsfolk you name might not exist in the game. If that happens, you can say you must be the Drunk or poisoned, or say the Washerwoman claim was a cover and you are actually a stronger later-game role such as the Slayer or Undertaker, posing as a spent character so the Demon would leave you alone.",
   "If you are the Spy or can talk to one, they can feed you accurate details to support your story."
  ]
 },
 "librarian": {
  "summary": [
   "On the first night only, the Librarian is shown two players and told that one of them is a particular Outsider.",
   "They receive no further information after that.",
   "The Drunk counts as an Outsider. If the Librarian is shown the Drunk, they do not find out which Townsfolk that player believes they are."
  ],
  "examples": [
   "Sam is the Saint and Eli is the Baron, so the Librarian learns that Sam or Eli is the Saint.",
   "The Storyteller decides the Recluse will register as a Minion instead of an Outsider. Since no other Outsiders are in the game, the Librarian is shown 0.",
   "Mira is the Drunk and thinks she is the Monk, and Felix is the Undertaker. The Librarian learns that Mira or Felix is the Drunk, because the Drunk is Mira's real character no matter what she believes."
  ],
  "howToRun": [
   "During setup, put the Librarian's OUTSIDER reminder next to an Outsider's character token and the WRONG reminder next to a different character token.",
   "On the first night, wake the Librarian, point to the two marked players, and show the Outsider character token.",
   "Put the Librarian back to sleep and take away the reminder tokens whenever convenient."
  ],
  "tips": [
   "Try to work out early which of your two players is the Outsider you saw. That player is a sure good vote, even as an Outsider, and cannot be the Demon.",
   "Seeing 0 is very strong if you are sober and healthy: there are no Outsiders, which means no Baron, and anyone claiming to be an Outsider is probably an evil bluffer. You could also pretend an Outsider is in play to lure a Minion or Demon into claiming it.",
   "Sharing early can confirm a good player, which in turn may lend weight to other claims like the Empath or Ravenkeeper.",
   "If you wait and your confirmed player is still alive at the end, revealing them on the last day rules them out as the Demon and narrows the choice from three players to two.",
   "Because your information never changes, you could prove yourself by nominating a Virgin. You could also claim a stronger role to pull the Demon's attacks away from the Undertaker or Monk.",
   "Characters like the Saint would much rather die at night than be executed, and Demons seldom bother killing Outsiders. You can tempt the Imp into killing your confirmed Outsider, which also means it is not killing an Empath or Fortune Teller, by suggesting that player is a powerful Townsfolk or making it known they are not the Demon.",
   "If you see the Drunk, tell your two players early, especially if they think they have an information role; just knowing their information might be false helps.",
   "You can deliberately give the town false information about who the Drunk is. Demons tend not to attack players they think are the Drunk, so this can protect sober information roles and steer the Imp toward the real Drunk.",
   "If you are shown two players as the Drunk, consider that you yourself might be the actual Drunk.",
   "Being open with your information earns trust in you, but it does not prove the other player is honest, since an evil player could simply go along with it. Asking the other player to name their role first lets you trust them but not the reverse. A compromise is to give them a short list of possible roles and have them pick theirs."
  ],
  "bluffing": [
   "Your claimed information would have come on the first night, so keep it the same from then on: two players and one Outsider character.",
   "You can support an evil teammate's claim to make it more believable, particularly a Saint or Recluse claim, which also lets the two of you act as good players who vouch for each other.",
   "You can support a good player who is struggling to be believed, like a Saint, or a Butler looking for someone to trust. They will probably be grateful and more willing to vote alongside you.",
   "Claiming two good players include the Drunk can make them doubt their information or weaken strong roles like the Mayor. The Drunk is a safe pick because those players cannot easily prove you wrong.",
   "You can name an evil teammate as one of your possible Drunks. If their bluff collapses, for example their information makes no sense or they die while claiming Soldier, the town can dismiss it as them being the Drunk.",
   "To look confident, you can announce which Outsider is in play very early without naming your two players. A good player may confirm you, or if you guessed wrong, an evil teammate can step in to claim it.",
   "If you are the Spy or can talk to one, they can give you accurate details to back your story."
  ]
 },
 "empath": {
  "summary": [
   "The Empath keeps learning, night after night, whether their living neighbours are evil.",
   "They are told only how many of the two neighbours are evil, not which one.",
   "Dead players are skipped over, so the Empath always reads the nearest living player on each side.",
   "The Empath wakes after the Demon. If the Demon kills one of their neighbours, the Empath reads past that newly dead player, so their information describes the situation at dawn rather than at dusk."
  ],
  "examples": [
   "The Empath is seated between a Soldier and a Monk, both good, and is shown 0.",
   "During the day the Soldier is executed, and that night the Imp kills the Monk. The Empath's nearest living neighbours are now a Librarian and an evil Gunslinger, so the Empath is shown 1.",
   "Later, only the Empath, the Imp and the Baron are left alive, so the Empath is shown 2 no matter where anyone sits."
  ],
  "howToRun": [
   "Each night, wake the Empath, hold up 0, 1 or 2 fingers for how many of their living neighbours are evil, and put them back to sleep."
  ],
  "tips": [
   "Your number reflects the game after the Demon's kill. If a neighbour died that night, you are already reading the next living player along.",
   "A 0 means you are probably flanked by two good players, whom you can work with and help keep alive.",
   "A 1 means one neighbour can be trusted and the other cannot. Work out which is which and get the evil one removed.",
   "A 2 means you are sitting between two evil players, and you should try to change that quickly.",
   "Keeping trusted neighbours alive narrows down the pool of possible Demons a great deal.",
   "When a neighbour dies you start reading the next nearest living player, so getting neighbours killed gives you more information.",
   "An Undertaker can confirm what your neighbours were, which combines powerfully with your later readings.",
   "Even if your neighbours are good, executing one who is a spent Slayer can show whether the Fortune Teller on your other side can be trusted.",
   "Revealing early, especially when you sit beside evil players, helps the good team coordinate and check suspects.",
   "Holding back lets you protect good neighbours, watch evil ones, and gather more nights of information.",
   "If you see a 1 or 2, you could claim 0 instead so you seem to be drunk or poisoned, which may make the evil team leave you alive. You could also claim the Soldier or another role the Demon would not bother attacking. Either way, you must share your real results before the game ends.",
   "Travellers sitting next to you are included in your count. If your number jumps from 0 to 1 when a new Traveller arrives beside you, that Traveller is suspicious.",
   "Be wary of the Spy, who may register as good and lower your count, and the Recluse, who may register as evil and make you think a good neighbour is evil."
  ],
  "bluffing": [
   "A real Empath wakes every night, starting with the first, and is shown 0, 1 or 2.",
   "Claiming 0 makes your good neighbours trust you and can steer them away from the evil team. It can also shield an evil teammate sitting beside you and gives you an excuse for private chats.",
   "Falsely claiming 1 can turn two good neighbours against each other and weaken them both. You can earn one neighbour's trust by naming them as the good one, or push for the other's execution.",
   "Claiming 1 when you really are next to an evil teammate is risky but can work well. A Scarlet Woman claiming 1 beside the Imp, or the other way round, can make one look evil and the other good, though both could end up executed.",
   "Claiming 2 is harder to pull off but very damaging. Both neighbours will know you are lying and suspect you, but if the town believes you, two good players are discredited and the good team wastes days executing them.",
   "When a neighbour dies, you can change your number to condemn the dead player or suggest the surviving neighbour was evil all along. Be careful: continuing to claim 2 after an evil neighbour has died may make people doubt you.",
   "An Empath who is still alive late in the game can look suspicious. Being secretive, or claiming to be the Drunk or poisoned, can explain your survival if the town starts to question it."
  ]
 },
 "fortuneteller": {
  "summary": [
   "Each night the Fortune Teller picks two players and learns whether at least one of them is a Demon, without learning which.",
   "If neither player is the Demon, the Fortune Teller learns that instead.",
   "One good player is the Red Herring and registers as a Demon to the Fortune Teller. It stays the same player all game, can be any good player including the Fortune Teller, and the Fortune Teller is not told who it is.",
   "The Fortune Teller can pick any two players, living or dead, and may include themselves. Picking a dead Demon still gives a yes."
  ],
  "examples": [
   "The Fortune Teller picks the Mayor and the Undertaker and gets a no.",
   "The Fortune Teller picks the Imp and the Empath and gets a yes.",
   "The Fortune Teller picks a living Imp and a dead Imp and gets a yes.",
   "The Fortune Teller picks themselves and a Saint who happens to be the Red Herring and gets a yes."
  ],
  "howToRun": [
   "While preparing the first night, put the RED HERRING reminder next to a good player's character token.",
   "Each night, wake the Fortune Teller and let them point to two players. Nod if either is a Demon or the Red Herring, otherwise shake your head, then put them back to sleep.",
   "In smaller games it is sometimes recommended to make the Fortune Teller their own Red Herring, because that gives them more useful information."
  ],
  "tips": [
   "A no is often worth more than a yes, since it clears two people at once.",
   "You only detect Demons, so a no does not prove a player is good; they might still be a Minion.",
   "To pin down a yes, swap one player from your yes pair with one from a no pair and check again. If you get another yes, the player who was in both yes pairs is the cause; if not, it is the player from the original yes pair that you left out.",
   "Once you get a yes on a suspect, confirming exactly which player caused it gives you a solid target, especially if they last until the end.",
   "You only get so many nights, so start by testing lots of different pairs and then narrow in on your strongest suspects.",
   "The Imp can kill itself to make a Minion the new Imp, and a Scarlet Woman can take over when the Demon is executed, so an old no can become outdated. If the Demon appears to have died, re-check the Minions you cleared earlier.",
   "Your false positive is chosen at the start and never changes, so only one player can cause a misleading yes. It might even be you, so a yes is never absolute proof.",
   "Including yourself in a pair gives you a clean read on one other player, but the Storyteller may have made you your own Red Herring, which would undermine this.",
   "The Recluse can also register as a Demon to you, separately from the Red Herring.",
   "Claiming a role the Demon would not want to kill, such as the Saint, Soldier or Ravenkeeper, can keep you alive longer to collect more readings."
  ],
  "bluffing": [
   "A real Fortune Teller wakes every night including the first, so have a result ready for every night you claim to have lived through. Good players will want a detailed record.",
   "You can falsely clear pairs of players to protect your evil teammates.",
   "Real results can be messy, thanks to the Recluse, the Red Herring, or the Demon passing to a Minion, so delivering your claims confidently matters more than getting every detail perfect.",
   "Keeping your story consistent makes it more convincing. Clearing the same players keeps them alive, while repeatedly flagging someone gets them killed, though you may become a target afterwards.",
   "To get rid of an inconvenient good player, say they pinged as the Demon, and later suggest they were your Red Herring. This can get a Saint executed, draw attention to a Mayor or Soldier, or cast doubt on an Undertaker, Empath or similar role.",
   "Saying a dead player was the Demon makes the living players' information look unreliable, and in a one-Minion game it implies only one living player is evil. This works especially well on a dead Ravenkeeper, who could look like a Demon that killed itself at night.",
   "If you are the Imp, you can come out as the Fortune Teller and then kill yourself at a well-chosen moment to make your earlier claims seem trustworthy.",
   "If you are the Scarlet Woman, you can publicly name the real Demon and push for its execution. The Undertaker will then see a Demon, which backs up your claim.",
   "If you know where the Recluse is, claim a yes on them. If you are the Spy or have spoken to one, you can announce the yes before the Recluse comes out, which makes it far more convincing."
  ]
 },
 "undertaker": {
  "summary": [
   "Each night, the Undertaker learns what character was executed that day.",
   "Only executions count. Players who die some other way, such as being shot by a Gunslinger or exiled as a Traveller, give the Undertaker nothing.",
   "The Undertaker wakes every night except the first, because there has not been an execution yet.",
   "If no one was executed that day, the Undertaker learns nothing: the Storyteller either leaves them asleep or wakes them without showing a token.",
   "If the Drunk is executed, the Undertaker sees the Drunk token rather than the Townsfolk the Drunk thought they were."
  ],
  "examples": [
   "The Mayor is executed, and that night the Undertaker is shown the Mayor token.",
   "The Drunk, who believes they are the Virgin, is executed, and the Undertaker is shown the Drunk token because they see the player's true character.",
   "The Spy is executed and two Travellers are exiled. The Undertaker is shown the Butler token, since the Spy is registering as the Butler and exiles do not count as executions.",
   "No one is executed, so the Undertaker is not woken that night."
  ],
  "howToRun": [
   "When a player is executed and dies, put the Undertaker's DIED TODAY reminder next to their character token.",
   "Every night except the first, if there was an execution that day, wake the Undertaker and show them the token marked DIED TODAY. Put them back to sleep and remove the reminder whenever convenient.",
   "In Trouble Brewing there can be only one execution per day, and every execution results in a death.",
   "In other editions there may be several executions in one day, in which case the Storyteller picks which one to show, or an execution may not kill anyone, in which case the Undertaker learns nothing."
  ],
  "tips": [
   "The more executions there are, the more you learn. Evil players rarely die at night, so executions are the good team's main way of killing them, and each one is a chance to catch the Demon. Even when they miss, the good team will be much better informed by the last day.",
   "Travellers are exiled rather than executed, so you never see their characters, except the Scapegoat, whose own ability gets it executed. You only see a character, not an alignment.",
   "Executing someone whose role you do not know can back up your Undertaker claim, and executing someone who has claimed a role lets you confirm or refute it. Both help the good team trust you.",
   "The Washerwoman and Librarian are good early executions because confirming them also confirms the players they vouched for. Executing an Investigator or Chef confirms nobody else, but proves their information was real, which might let you deal swiftly with a troublesome Poisoner.",
   "Executing the Fortune Teller ends their readings but confirms them and everything they have reported. If they are killed at night first, that confirmation is lost.",
   "Revealing yourself early puts you at risk of being killed or poisoned, while waiting for the right moment gets you the most information. Either way, you must come forward before the game ends.",
   "Coming out early makes sense if you learn something crucial, such as who the Demon is. If you see the Imp was executed, a Scarlet Woman has probably just become the Demon.",
   "If the executed player was the Drunk, you are shown the Drunk token, not the Townsfolk they believed they were.",
   "When you see an executed player was good, you can trust them and tell them your role, and when you later reveal yourself as the Undertaker, those dead players can vouch for you.",
   "If you see an evil token, it is usually best not to be honest with that executed player. You could still claim Undertaker and confirm their bluff, which may make the Imp and Poisoner leave you alone on later nights.",
   "A player who dies from nominating the Virgin counts as executed, so you will learn their character that night.",
   "Be wary of the Spy and Recluse, whose abilities keep working after death; they will probably show up to you as a good and an evil character respectively."
  ],
  "bluffing": [
   "A real Undertaker wakes every night except the first and is shown the character of whoever was executed the day before.",
   "Real Undertakers often wait a few days before coming out, so you can stay quiet or start by claiming a different role.",
   "You can seem trustworthy by confirming the characters of good players, but you need to learn those characters first. As the Spy, or with access to one, you can be much more convincing because you know everyone's role.",
   "You can make important players look bad by saying an executed player was a Minion or the Demon. This is risky because that player will probably know you are lying, but it can win games. Use it carefully, since most executions hit good players, and if you are not believed you can fall back on being the Drunk or poisoned.",
   "If an evil teammate is executed, you can report them as good or evil. Calling them good means you confirm each other's stories. Calling them evil might lead them to act more evil and hint at it publicly, making you look like the genuine Undertaker.",
   "You can discredit an executed Townsfolk by saying you saw the Drunk token instead. If the town believes it, they will treat everything that player said as unreliable. Claiming someone was the Drunk also covers you when you do not know what their real character was."
  ]
 },
 "monk": {
  "summary": [
   "The Monk shields other players from the Demon.",
   "Every night except the first, the Monk can protect any player other than themselves.",
   "If the Demon attacks the protected player, that player survives, and the Demon does not get to choose someone else, so nobody dies that night.",
   "The Monk's protection does nothing to stop a Demon player from nominating someone and getting them executed during the day."
  ],
  "examples": [
   "The Monk protects the Fortune Teller and the Imp attacks the Fortune Teller, so no one dies.",
   "The Monk protects the Mayor and the Imp attacks the Mayor. The Mayor's ability to have someone else die does not come into play, so no one dies.",
   "The Monk protects the Imp, and the Imp tries to kill itself. Nothing happens: the Imp lives on and no new Imp is made."
  ],
  "howToRun": [
   "Every night except the first, wake the Monk and have them point to a player other than themselves. If they point to themselves, shake your head and let them pick again.",
   "Put the Monk back to sleep and place the SAFE reminder next to the chosen player's character token.",
   "If the Demon attacks the SAFE player, that player lives: do not add a DEAD token or a shroud. At dawn, simply say nobody died, without giving any reason.",
   "Remove the SAFE reminder at dawn.",
   "In other editions some Demons have abilities that do more than kill. The Monk's protection also blocks those harmful effects, such as poisoning the player or making them evil."
  ],
  "tips": [
   "Your job is to keep important good players alive and slow the Demon down. Try to figure out how the Demon picks its targets, because that may let you save more than one person.",
   "Rather than guessing the Demon's next target, talk with the town and choose one player to protect no matter what. A Fortune Teller, Empath or confirmed Virgin can last an entire game with your protection.",
   "If you identify a Slayer or Virgin, you can ask them to hold off on using their ability. With you protecting them, they can save their once-per-game ability for later, when more is known.",
   "You cannot protect yourself, and once you foil the Demon it will probably come for you. Stay out of the spotlight by claiming a low-value role like the Chef or one the Demon would not want to attack, like the Ravenkeeper or Soldier.",
   "Coming out publicly lets you coordinate with the good team, and even if the Demon kills you, that was a night it did not spend killing an Undertaker or Virgin. Watch out for the Poisoner, who can switch you off.",
   "When your protection works, the protected player is probably good, since the Demon wanted them dead. The exception is the Imp, which could try to die and pass the Demon role to a Minion, though this is unusual.",
   "If you think the Imp is about to kill itself to hand over the Demon role, protect it to stop that from happening.",
   "Mislead the Demon about who you are protecting, publicly or privately. For instance, saying you guard the Fortune Teller may keep the Demon off your real target. If that named player then dies, you might look evil, so consider privately warning them that they are not actually protected.",
   "A night with no deaths does not prove you saved someone; the Demon might have attacked a Soldier.",
   "If you think you saved someone, ask them to claim the Soldier. The Demon may then decide they are not worth another attack, which keeps you hidden for at least one more night."
  ],
  "bluffing": [
   "A real Monk wakes every night except the first, when the Imp also acts, and points to a player.",
   "Your choices need to make sense. If a publicly claimed Fortune Teller dies while you say you were protecting them, it looks like you are lying. Saying you doubted the Fortune Teller and protected someone who privately claimed Empath sounds more believable, so prepare your reasoning in advance.",
   "The Demon may sometimes kill a dead player instead of a living one, which supports a Monk claim. People will tend to read your chosen target as sharing your alignment, so you can talk up your pick as good or back up your Demon by saying you protected them.",
   "Monks usually stay hidden until a protection works, which gives you an excuse to talk privately with lots of players, either to mislead good players or to plan with your teammates. Players who believe you will defend you when others question your secrecy.",
   "If you reach the final day and someone has died every single night, good players may see you as a useless Monk or as evil. As a Minion this can work in your favour, since the good team might execute you and hand the win to evil.",
   "As a Minion, you can draw attention to yourself by saying you protected last night's victim. There are innocent explanations, like being the Drunk or poisoned, but it pulls focus away from Fortune Teller information pointing at your Demon."
  ]
 },
 "slayer": {
  "summary": [
   "The Slayer can kill the Demon by correctly guessing who it is.",
   "The ability can be used at any time during the day and must be declared publicly. If the chosen player is the Demon, they die on the spot; otherwise nothing happens.",
   "The town is not told what character died, because the target might have been the Recluse.",
   "If the Slayer uses the ability while drunk or poisoned, it is still used up and cannot be tried again.",
   "The Slayer should pick a living player. Choosing a dead Imp does nothing, since a dead player cannot die a second time.",
   "Players may say whatever they like, so someone falsely claiming Slayer may pretend to use the ability."
  ],
  "examples": [
   "The Slayer targets the Imp, who dies, and good wins.",
   "The Slayer targets the Recluse, who dies because the Recluse registered as the Imp, but the game carries on.",
   "The Imp, posing as the Slayer, pretends to shoot the Scarlet Woman, and nothing happens."
  ],
  "howToRun": [
   "During the day, the Slayer announces they are using their ability and points to a player. If that player is a living Demon, announce that they have died and place a shroud on their token in the Grimoire. If not, say that nothing happens.",
   "Either way, the Slayer's ability is now spent, so put the NO ABILITY reminder next to the Slayer's token.",
   "If a player falsely claiming Slayer announces a shot, treat it like a real one: allow discussion, let them pick, pretend to fiddle with tokens in the Grimoire, and then say nothing happens.",
   "Give the town a minute or two to discuss who to shoot, but the Slayer always has the final say."
  ],
  "tips": [
   "Shooting later in the game is more effective, since fewer living players means better odds of hitting the Demon, and once fewer than five players are alive the Scarlet Woman can no longer take over if the Demon dies.",
   "Using the ability early is still better than dying without using it. The Demon will probably target you, so hold off and only claim on the day you intend to shoot.",
   "Work with the good team. Once you reveal yourself, others may share information such as Fortune Teller results to help you choose.",
   "Most of your shots will miss, but learning who is not the Demon is almost as useful as finding who is.",
   "You can shoot a player claiming Saint who is about to be executed; if they survive, the town can execute someone else instead.",
   "To steer the Demon's night kills, you can shoot someone claiming Ravenkeeper. If they are not the Imp, the Demon must either kill them, giving them their information, or leave them alive while everyone knows they are not the Demon.",
   "Use the discussion time to act as though you are about to shoot someone and watch how people react; for example, hint that you will target a Soldier but actually shoot a Mayor.",
   "If a Monk protects you every night, you can claim Slayer safely and take your time. If the Monk dies at night, that safety is gone, and if you die at night while the Monk is alive, the claimed Monk is not the real one.",
   "Watch out for the Poisoner: a publicly claimed Slayer is an obvious poisoning target, even with a Monk protecting you.",
   "The Recluse may be a fair target since it can register as the Demon. If your target dies and then claims to have been the Recluse, they might be telling the truth, or they might be a former Demon replaced by the Scarlet Woman.",
   "You can shoot at any moment of the day, even as it ends. If you are about to be executed, take your shot first; shooting someone is better than dying with the ability unused.",
   "A target surviving your shot only proves they are not the Demon, not that they are good.",
   "The Imp can change hands during the game, so a Minion you shoot early on might become the Imp later."
  ],
  "bluffing": [
   "The Slayer never wakes at night, so just announce your claim publicly and let the Storyteller handle the rest. It is a simple role to fake.",
   "A fake shot never kills anyone, which gives you options. Shooting your Demon or another evil player makes them look like they are not the Demon, which works especially well with a Scarlet Woman, since the real Demon can then die and hand over to someone already cleared.",
   "You can shoot a good player to show they are not the Demon, building their trust and perhaps an alliance.",
   "You can shoot a good player and then make yourself look evil, for instance seeming to be an Empath who gets read by an Undertaker, so that the player you cleared looks evil as well.",
   "Ask the town who you should shoot. Good players will want to help, which makes you look good and may coax hidden characters into sharing what they know.",
   "The Slayer makes a good fallback bluff. If people already suspect you, saying you hid your real role and are actually the Slayer is a believable way to buy another day or two.",
   "Good players can bluff Slayer too. A Slayer who has already used the ability is not worth a Demon's kill, so you can survive longer and keep collecting information."
  ]
 },
 "soldier": {
  "summary": [
   "The Demon's ability cannot kill the Soldier.",
   "If the Imp attacks the Soldier at night, nothing happens and the Imp does not get to redirect the kill elsewhere.",
   "The Soldier can still be executed, even if the Demon's player nominated them. The protection is against the Demon's ability, not against anything else the Demon's player does.",
   "Related jinxes: if the Leviathan or Riot nominates the Soldier and the Soldier is executed, good wins."
  ],
  "examples": [
   "The Imp attacks the Soldier, who survives, so no one dies that night.",
   "The Poisoner poisons the Soldier and the Imp then attacks them. The Soldier dies, because a poisoned Soldier has no ability.",
   "The Imp attacks the Mayor and the Storyteller picks the Soldier to die in the Mayor's place, but since the Demon cannot kill the Soldier, no one dies that night."
  ],
  "howToRun": [
   "If the Demon attacks the Soldier at night, the Soldier lives, and at dawn the Storyteller announces that nobody died.",
   "In other editions, some Demon abilities do more than kill. The Soldier is shielded from every harmful effect of the Demon's ability, such as poisoning or being turned evil."
  ],
  "tips": [
   "When the Demon attacks you, nobody dies. That keeps more players alive for the good team's executions and makes a Soldier claim more believable, since a good player was not lost overnight.",
   "You can never be sure your ability was what stopped a death; a quiet night could also mean a Monk protected someone or the Imp attacked someone already dead.",
   "Bluff as a role the Demon would love to kill, such as the Fortune Teller, Undertaker, Empath or Slayer, to tempt it into attacking you.",
   "If you can prove you are the Soldier, good gets a big edge on the last day, choosing among two or three suspects instead of three or four. An Empath or Fortune Teller showing you are not the Demon helps with this.",
   "A smart Demon will not attack you again unless it thinks it can succeed. If you can persuade it that a Monk was protecting you, it may try again.",
   "If nobody dies one night, do not immediately claim Soldier. The Demon may have hit a Monk-protected player and has no idea it was you who is immune.",
   "When unsure whether someone is good or evil, let strong information characters borrow your role as a bluff. The Demon is then more likely to target you instead of them, and you can secretly agree to claim each other's characters in public.",
   "If you die at night, you were either poisoned or you are the Drunk, and either is useful to know. If poisoned, a Poisoner is still alive (in a one-Minion game, you know which Minion it is) and you learn something about the alignment of the dead. If you are the Drunk, nobody else can be.",
   "Make sure you tell the town you are the Soldier at some point, because good needs every scrap of information.",
   "If you have told nobody you are the Soldier, you are alive on the last day, and someone has died every night, a Spy may be guiding the Demon's kills. Watch who is whispering with whom.",
   "If you have kept your role completely hidden, you can try a risky combination with the Mayor by not executing anyone among the final three. Even if the Imp is faking Mayor, evil has not won yet: the Demon must kill either you or the other survivor and may pick wrong, giving good one more day with three players alive."
  ],
  "bluffing": [
   "The Soldier never wakes and has no daytime action, so there is no sign of being attacked and no information to keep straight.",
   "Because it gives no information and explains why you are still alive, the Soldier is an easy bluff, though suspicion can grow as the list of suspects shrinks. A Soldier who pretends to be a tempting target like the Fortune Teller to help the town tends to earn more goodwill than one who sits silently.",
   "Keeping quiet can look like a strong character hiding, or a Soldier hoping to attract the Demon. Being evasive for a few days makes it seem you are trying to get attacked.",
   "You, or your Demon, can kill a player who is already dead so that no one seems to die, letting you claim you were the target.",
   "Information characters often pretend to be the Soldier because the Soldier cannot die at night. To win trust, you can reveal yourself as the real Soldier and offer to swap claims, keeping the other player safer while putting yourself in the firing line. If a Poisoner is around, this also keeps that player alive while blunting the Poisoner.",
   "A Soldier can only die at night if poisoned or secretly the Drunk, so if you die you will need a convincing explanation."
  ]
 },
 "ravenkeeper": {
  "summary": [
   "The Ravenkeeper can learn any player's character, but only if the Ravenkeeper dies at night.",
   "They are woken on the night they die and pick a player straight away.",
   "They are allowed to pick a dead player if they want."
  ],
  "examples": [
   "The Imp kills the Ravenkeeper, who wakes and picks Rachel. Rachel is the Empath, so the Ravenkeeper is shown the Empath token.",
   "The Imp attacks the Mayor, but because of the Mayor's ability the Ravenkeeper dies instead. The Ravenkeeper picks Gary, a dead Recluse, and is shown the Scarlet Woman, because the Recluse is registering as a Minion."
  ],
  "howToRun": [
   "If the Ravenkeeper died tonight, wake them, let them point to any player, show that player's character token, and then put them back to sleep.",
   "Discourage, or forbid, players from talking about their night actions while they are carrying them out."
  ],
  "tips": [
   "A Demon that knows you are the Ravenkeeper probably will not kill you. To draw its attack, bluff as a threat to evil such as the Empath, Fortune Teller, Slayer or Undertaker, or as a trusted good role like the Chef or Washerwoman.",
   "Decide whose character you want to see before night falls rather than picking at random on the spot.",
   "Picking a living player usually helps most: if they are good, don't execute them, and if they are evil, don't trust them.",
   "Picking a dead player can still be worthwhile. Confirming a dead Washerwoman, Librarian, Investigator or Chef verifies their information, and checking a dead suspect can confirm an evil player is gone and support what an Investigator or Fortune Teller said.",
   "Be wary of the Spy and Recluse; if you think a player is one of them, picking them is unlikely to show their real character.",
   "If you see that a player is the Drunk, they are good, but whatever information they shared is probably wrong.",
   "You only get information by dying at night; being executed during the day gives you nothing.",
   "Staying quiet and refusing to share can make you look like a dangerous character without having to explain yourself.",
   "Claiming Ravenkeeper on day one nearly guarantees you will reach the final day, since the Demon probably won't kill you. You gain late-game power as a living voter but give up the information your death would provide. An early claim can also backfire, since Slayers and Undertakers may claim the same thing.",
   "If you die at night, tell the town the next day that you were the Ravenkeeper so your information can be used immediately.",
   "If you see a good character, consider keeping it to yourself. If the Demon learns you have confirmed someone good, that player becomes a more attractive target.",
   "If you are still alive late in the game and have told nobody you are the Ravenkeeper, a Spy may be guiding the Demon's kills. Watch who whispers with whom."
  ],
  "bluffing": [
   "A real Ravenkeeper only wakes after dying at night, never after dying by day, and then picks a player and sees their character token.",
   "This bluff suits a Minion who expects to take over from the Imp or to die shielding the Demon. Dying at night makes a player look good, and the claimed information can be used to cast blame, protect a teammate, or seem trustworthy.",
   "To cast blame, say a good player was shown as evil, which throws doubt on them, their information and the people they trust.",
   "To protect an evil teammate, back their claim; for instance, if your Demon is claiming Monk, say you picked them and saw the Monk token.",
   "A more advanced version is to say your evil teammate is a different character from the one they claimed. They can then admit they were bluffing, which makes you look right. Make sure your teammate knows the plan or can roll with it.",
   "To win over a good player, confirm their real role; for instance, if you know someone is the Empath, say you picked them and saw the Empath token.",
   "If you do not know the character of the player you are claiming to have seen, say they were the Drunk, which also undermines their information.",
   "The bluff can also help you last the whole game: say the Demon learned your role, through a Spy or by overhearing, so it has no reason to kill you late on.",
   "Real Ravenkeeper information only comes from dying, which is not easy to arrange, so using it to confirm a Chef nobody doubted will look suspicious.",
   "It makes a good fallback when another bluff such as Fortune Teller, Undertaker or Empath starts to crumble; saying you were the Ravenkeeper all along can explain why your information seemed thin.",
   "Some strong characters openly claim Ravenkeeper to protect themselves. You can step forward as the real Ravenkeeper and let them keep their cover, which earns good players' trust while weakening the protection their bluff gave them."
  ]
 },
 "mayor": {
  "summary": [
   "The Mayor can survive by sometimes causing someone else to die by accident: if the Mayor is attacked and would die, the Storyteller may pick another player to die in their place. Nobody is told how the death happened, only that it did.",
   "If three players are alive at the end of the day and nobody was executed that day, the game is over and good wins.",
   "Travellers count as players for the Mayor's win, so they need to be exiled first; exiles do not count as executions.",
   "Fabled are not counted as players, since the Storyteller is not a player.",
   "If the Demon attacks the Mayor and the Storyteller redirects the death to a dead player, the Soldier, or a player protected by the Monk, that player does not die that night."
  ],
  "examples": [
   "The Imp attacks the Mayor and the Storyteller has the Ravenkeeper die instead. The next day three players are alive, nobody is nominated, and good wins.",
   "Five players are alive, two of them Travellers. Both Travellers are exiled, and the vote between the remaining players ends in a tie. A tie means no execution, so good wins."
  ],
  "howToRun": [
   "At night, if the Mayor would die, decide whether the Mayor dies or another character dies in their place. If someone else dies, put the Demon's DEAD reminder and the shroud on that character rather than the Mayor.",
   "At dawn, announce that the player marked DEAD died in the night, without explaining how.",
   "At dusk, if exactly three players are alive and there was no execution that day, announce that the game is over and good has won.",
   "Keeping the Mayor alive until the final day usually makes for the most fun game. Occasionally, if the town is confident early on who the Mayor is, the Storyteller can let the Mayor die so evil still has a chance.",
   "In Trouble Brewing the Mayor is always good, so the Mayor's team winning always means good wins. In other editions an evil Mayor would mean evil wins instead."
  ],
  "tips": [
   "The Mayor's power kicks in on the final day with three players left. Even without knowing the Demon, the Mayor can win by making sure nobody is executed, which means convincing the town they really are the Mayor. If believed, the town will either nominate nobody or deliberately tie the votes.",
   "It is often best to wait until late to reveal yourself. An early reveal may make the Demon attack you every night, and the Storyteller might eventually let one of those attacks kill you.",
   "On the other hand, telling people you are the Mayor can help, since a Mayor win depends on trust and being open helps build it.",
   "When someone the Demon would have little reason to kill, like the Butler, dies at night, it may mean the Mayor was attacked and the death was redirected. The Mayor can point to this as evidence.",
   "Once the Demon attacks the Mayor and someone else dies, the Demon knows exactly who the Mayor is. A player who looks surprised or confused at the start of that morning might be the Demon.",
   "Anyone planning to win by skipping the execution has to be sure they are not the Drunk. Listen to the town and check that claimed Outsiders are genuine, because if the Mayor is actually the Drunk and nobody is executed, evil wins.",
   "If the Imp and the Poisoner are both still alive in the final three, the Mayor will definitely be poisoned, so the Poisoner must be dead before relying on the Mayor's ability."
  ],
  "bluffing": [
   "A real Mayor never wakes at night, so a fake Mayor has nothing to explain about whether they were attacked and someone else died in their place.",
   "The Mayor gives a believable reason to survive night after night, which makes it an especially strong bluff for the Demon.",
   "Tell a few players privately early on, so your claim has supporters and does not seem to come out of nowhere.",
   "The Mayor is a handy fallback. Revealing on the final day that you were hiding as the Mayor can calm suspicion when other information, such as Fortune Teller results, does not quite add up.",
   "Killing a strange target, such as the Recluse or a Washerwoman whose information is already out, can be pointed to as evidence that a Mayor's death was redirected.",
   "A good player bluffing Mayor may draw the Demon's attacks, since the Demon might think a stronger character is hiding behind the claim or simply want to test whether a Mayor exists.",
   "Good players are more willing to gamble on a Mayor win when they have nothing better to go on, so the evil team should keep things as confusing as possible so that good has no clear route to victory on the final day.",
   "If you are nominated on the final day, ask the town to tie the vote rather than trying to outvote those against you, since no execution is exactly what triggers the Mayor's win."
  ]
 },
 "virgin": {
  "summary": [
   "The Virgin's ability only triggers when a Townsfolk nominates them, in which case that Townsfolk is executed immediately and nominations end for the day.",
   "If an Outsider, Minion or Demon nominates the Virgin, nothing special happens and voting proceeds as normal.",
   "If the Townsfolk nominator dies, both they and the Virgin are almost certainly Townsfolk.",
   "After the first nomination the Virgin's ability is spent, no matter what happened to the nominator and even if the Virgin was drunk or poisoned."
  ],
  "examples": [
   "The Washerwoman nominates the Virgin, so the Washerwoman dies and nominations are over for the day.",
   "The Drunk, who thinks they are the Chef, nominates the Virgin. The Drunk is an Outsider, so they survive; the Virgin's ability is now used up and the town votes on executing the Virgin.",
   "A dead player nominates the Virgin. That nomination does not count, so the Virgin keeps their ability."
  ],
  "howToRun": [
   "If the very first player to nominate the Virgin is a Townsfolk, announce that they are executed and put a shroud on their token. Mark the Virgin with the NO ABILITY reminder, end nominations for the day, and move on to night. Nobody else can be executed that day.",
   "If the first nominator is not a Townsfolk, carry on with the vote as normal and mark the Virgin with the NO ABILITY reminder."
  ],
  "tips": [
   "The Virgin is one of the few Townsfolk who can be proven good: if a nominator is executed, the Virgin's identity is confirmed.",
   "Characters who have already used their ability or received their information, such as the Washerwoman, Investigator or Slayer, make good nominators, since their death proves their information and costs them nothing.",
   "Characters like the Undertaker, Fortune Teller or Empath can also be good nominators if they have gathered some information and want to prove they are not the Demon.",
   "An Outsider nominating you will not trigger your ability, since it needs a Townsfolk, not just any good player.",
   "You can nominate yourself to trigger the ability and prove who you are, which stops an evil Minion or an unhelpful Outsider from wasting it.",
   "Triggering the ability executes the nominator and ends the day even if someone else already had enough votes to be executed, which can be used to block an execution you want to stop.",
   "A known Virgin with an unused ability is a prime target to be killed or poisoned, so using it early reduces that risk and gives the good team something solid to rally around.",
   "Waiting a few days before revealing lets you pick your nominator, and being proven good later in the game can tear apart a story the evil team has been building.",
   "Keeping your role secret until someone nominates you can expose an evil player who claims Townsfolk but avoids nominating a player who has claimed Virgin.",
   "If someone claims Monk, convincing them to protect you each night means you need not fear dying at night and can wait for a good nominator.",
   "If the ability does not trigger, the nominator may be evil and deliberately chose not to trigger it, leaving both of you under suspicion.",
   "It may also mean the nominator is an Outsider, including a Drunk who thinks they are a Townsfolk.",
   "It may also mean you are actually the Drunk or are poisoned, and so had no ability.",
   "Only the first nomination matters. Even if you were poisoned or were nominated by a non-Townsfolk, the ability is gone and cannot execute anyone later.",
   "The Spy is the only evil character that can trigger the Virgin's ability, because it can register as a Townsfolk."
  ],
  "bluffing": [
   "A real Virgin never wakes at night, and only the first nomination counts.",
   "A good player will never die from nominating a fake Virgin, so the outcome will make one of the two of you look evil or drunk. If you can get a suspected evil player to nominate you, they will look evil when nobody dies.",
   "If either player is the Drunk the ability will not trigger, so when nobody dies you can argue that one of you is the Drunk. This may even lead the town to execute an Outsider, like a Saint, because they believe there are too many Outsiders.",
   "A Minion can have their own Demon nominate them and take the resulting suspicion on themselves. Since the Demon looks like the wronged party, the town may trust it more.",
   "The bluff is risky if there is a real Virgin in the game, because if the real Virgin's nomination executes a Townsfolk, you are exposed. You would need an evil player to be the one who nominates the real Virgin to keep the good team confused.",
   "After surviving a nomination, you can switch to another claim such as the Undertaker or Monk. The Demon would plausibly rather kill those roles than a Virgin under suspicion, so the switch seems believable.",
   "If the town believes you are the Virgin, you can demand that the player who threatens you most nominate you. When they survive, they look evil; for example, an Empath who is causing the evil team trouble could be discredited this way.",
   "Faking the Virgin is especially strong for a Minion: a good team that suspects either you or your nominator may spend two days executing the pair of you while the Demon goes unnoticed."
  ]
 },
 "butler": {
  "summary": [
   "The Butler can only vote when their Master is voting.",
   "Each night the Butler picks a Master, who may be the same player as before or someone new.",
   "The Butler may raise their hand if the Master's hand is up or the Master's vote has already been counted.",
   "If the Master's hand is down, or the Master lowers it before their vote is counted, the Butler must lower theirs too.",
   "The Storyteller does not police the Butler; the Butler is responsible for following their own restriction, and knowingly voting when not allowed is cheating.",
   "Abilities never affect exiles, so the Butler may vote freely when a Traveller's exile is being decided.",
   "Dead players can only raise a hand if they still have their vote token, and this also applies when the Butler's Master is dead.",
   "The Butler is never obliged to vote.",
   "The Storyteller may count the Butler's vote before or after the Master's; where they sit does not matter."
  ],
  "examples": [
   "The Butler picks Diego as their Master. If Diego raises his hand to vote for an execution, the Butler may also vote; if he does not, the Butler may not.",
   "During a vote, both the Butler and their Master have their hands up, but the Master drops theirs at the last moment, so the Butler must drop theirs straight away.",
   "The Butler is dead. Dead players have no ability, so the Butler may spend their vote token whenever they like."
  ],
  "howToRun": [
   "Each night, wake the Butler and let them point to a player. Put the MASTER reminder next to that player and send the Butler back to sleep.",
   "During nominations, the Butler may only raise their hand if their Master's hand is raised or the Master's vote has already been counted.",
   "If the Butler accidentally votes when they should not, count the vote anyway. Leaving it out would reduce the total and reveal the Butler to everyone, which is unfair to the evil team. Carry on with the game and have a quiet word with the player afterwards."
  ],
  "tips": [
   "Picking your Master matters a great deal. Your vote counts normally when you cast it, but you cannot vote at all if your Master does not. Listen carefully to work out who is good and stay with a good Master, since an evil Master means you will mostly be able to vote only when it does not help, while a good Master makes your votes useful.",
   "If you tell your Master you chose them, they will often expect you to follow their vote, and how they want you to vote can reveal their alignment. An evil Master may push you to vote against trustworthy players.",
   "You never have to vote with your Master. Only vote for players you truly think are evil or should be executed.",
   "Your Master usually trusts you and wants you alive, since you are tied to them. Building that relationship can help if someone nominates you.",
   "A dead Master has only one vote left and might save it for a long time, which can leave you unable to vote for days.",
   "If other players suspect you and want you executed, you can offer to make them your Master that night if they agree not to nominate or vote for you today. They often accept.",
   "You may end up with a dead Master by accident if the Imp kills the player you chose, which can make voting hard. On the final day you might choose someone you trust, such as a Librarian who saw you or a Virgin the whole town knows is good.",
   "Remember your ability and never vote when your Master has not. The Storyteller will still count the vote, but it breaks the rules; this is usually forgiven if it did not affect the game, but you should only vote when you are allowed to."
  ],
  "bluffing": [
   "A real Butler wakes every night, including the first, and picks a player, and the next day may only vote when that player votes.",
   "People rarely suspect the Butler. It seems harmless and fits easily alongside good players, making it a strong bluff for good and evil alike.",
   "You do not have to keep the same Master, but picking the same player repeatedly helps build trust with them.",
   "Offering your vote to a good player can win their trust when there is little else to go on, and naming someone as your Master builds trust as well. You could instead tie yourself to an evil teammate, giving you a reason to talk to them, and if they are caught, you can say they fooled you.",
   "You can actually vote however you like, but nobody else knows that. Players who believe they are your Master tend to count your vote as extra backing for theirs, so you can make the good team think they have more votes than they really do and then betray them with a surprise vote at the key moment.",
   "If you need to vote but your Master is being awkward, you can vote alongside someone else and say you secretly changed Masters, though this may annoy your original Master.",
   "You can choose who your Master was after the fact: when asked, name someone who voted the same way you did. If you cannot remember who voted for what, the good team probably cannot either.",
   "You can pressure your Master into voting the way you want by threatening to choose someone else as your Master if they do not let you vote as you wish."
  ]
 },
 "drunk": {
  "summary": [
   "The Drunk token never goes into the bag. A Townsfolk token takes its place, and the player who draws it is secretly the Drunk for the whole game: the Storyteller knows this, but the player does not.",
   "The Drunk's apparent Townsfolk ability never actually works. The Storyteller still treats them as that Townsfolk, waking them when that character would wake and letting them act, and is encouraged to hand them false information whenever the character would learn something."
  ],
  "examples": [
   "A player who believes they are the Soldier is attacked by the Imp during the night. Because they are really the Drunk, the protection does nothing and they die.",
   "A Drunk who thinks they are the Empath has one evil neighbour but is told 0. On the following night they are told 1.",
   "A Drunk who believes they are the Ravenkeeper dies at night and points at the Saint, but is shown the Poisoner token for that player.",
   "After a Fortune Teller is executed, a Drunk who believes they are the Undertaker is shown that the Drunk died that day."
  ],
  "howToRun": [
   "While preparing the bag, take the Drunk token out and put a Townsfolk token in its place, and set the IS THE DRUNK reminder in the Grimoire. The swapped-in Townsfolk token is what goes in the bag, never the Drunk token itself.",
   "On the first night, put the IS THE DRUNK reminder next to that Townsfolk's token in the Grimoire. That player's real character is now the Drunk: an Outsider with no Townsfolk ability, who nonetheless believes they have one.",
   "Throughout the game, run the Drunk exactly as if they were the Townsfolk they think they are, waking them when that character wakes. Whenever that character would gain information, you may give them false information; the rulebook's section on drunkenness and poisoning has further detail."
  ],
  "tips": [
   "The Drunk is never told what they are. They begin holding a Townsfolk token, behave normally and receive poor information; the warning signs are information that is plainly wrong or an ability that does nothing, such as a Soldier who dies in the night.",
   "Finding the Drunk matters because the good team needs to know which information to doubt. An unexpected Outsider count is a strong hint, since an extra Outsider can mean a Baron has brought a Drunk into play.",
   "If you think there is a Drunk, try to pin them down quickly. There is only ever one, so once found you can set aside their information and lean on everyone else's.",
   "A Drunk and a Poisoner can produce similar symptoms, so weigh both explanations. One player who is wrong consistently suggests the Drunk, while several players getting muddled information suggests the Poisoner. Follow each theory through to its consequences: a Drunk might mean the Butler is lying, and if there is a single Minion who is the Poisoner, an executed player cannot have been the Imp.",
   "When the Undertaker or Ravenkeeper looks at a Drunk player, they see the Drunk, not the Townsfolk. A Drunk is really an Outsider, so a Drunk nominating the Virgin cannot set off the Virgin's ability.",
   "If you work out that you are the Drunk, reason backwards from what you were told. A Drunk Empath who got 0 can conclude at least one neighbour is evil, and a Drunk Investigator can assume neither of the two players shown is a Minion.",
   "The Drunk's information is unreliable rather than always false. The Storyteller may show the truth when a lie would give the Drunk away; for instance, a Drunk Ravenkeeper who picks themselves is shown the Ravenkeeper.",
   "A Drunk Slayer, Monk or Mayor cannot change the game. A Drunk Slayer's shot always fails, which also means it can never accidentally kill a good player in place of the Demon."
  ],
  "bluffing": [
   "At the start you will not know you are the Drunk; you will think you are a Townsfolk, so look at that character's own bluffing advice to see how it wakes and acts.",
   "The Drunk is the one good character an evil player can claim without a genuine good player stepping forward to dispute the same role.",
   "A good approach is to claim a passive information role such as the Fortune Teller, Investigator, Empath, Washerwoman, Undertaker or Librarian and give deliberately wrong information. Avoid information that is obviously ridiculous, like saying one of two players is the Saint when neither has claimed it, unless you want to look like the Drunk.",
   "Another approach is to claim a role whose power can visibly fail, then act shocked when it does and float the idea that you might be the Drunk. Examples are a Monk whose protected player still dies, a Soldier who dies at night, or a Slayer who nominates a Virgin and seems surprised when nothing happens.",
   "You can announce that a Drunk is probably in play and steer the town into hunting for them, which pulls attention away from the Demon and breeds distrust within the good team.",
   "You can name a specific player as the Drunk, ideally one who holds damaging evidence against your team, such as an Undertaker who correctly reports that your dead teammate was the Poisoner.",
   "The story sells better when public Outsider claims back it up. If only one Outsider should exist and the real Saint is already out, a claimed Virgin saying they are the Drunk only works if the Saint is lying; but if you or an evil teammate claim an Outsider, the extra Outsider implies a Baron, which would bring in a Drunk and support your tale.",
   "An evil teammate can confirm your Drunk story by claiming the Librarian. A claimed Ravenkeeper or Undertaker can do the same, but that requires one of you to die first.",
   "If you intend to switch to a Drunk bluff later, start by giving information that is the reverse of what you eventually want believed. For example, as a claimed Empath who wants your good neighbours executed later, first report both as good; once the town decides you are the Drunk, it may assume one neighbour is evil and execute both."
  ]
 },
 "recluse": {
  "summary": [
   "The Recluse is a good player who can look evil.",
   "Whenever something checks the Recluse's alignment, the Storyteller decides whether it shows up as good or evil.",
   "When an ability is aimed at particular Minions or Demons, the Storyteller decides whether the Recluse shows up as that particular Minion or Demon.",
   "Within a single night the Recluse can show up as good, evil, an Outsider, a Minion or a Demon at different moments, whichever the Storyteller finds most interesting.",
   "Registering as a Minion or Demon gives the Recluse none of that character's powers; a Recluse that registers as the Poisoner, for example, neither wakes nor poisons anyone."
  ],
  "examples": [
   "A Slayer shoots at the Recluse and the Storyteller has the Recluse count as the Imp, so the Recluse dies and the Slayer believes the Demon is gone.",
   "An Empath sitting between the Recluse and the Monk is told 1 on one night and 0 on the next.",
   "An Investigator is told that one of the Recluse and the Saint is the Scarlet Woman.",
   "After the Recluse is executed, the Undertaker is shown the Imp token.",
   "The Recluse sits beside both the Imp and an evil Traveller. Since telling the Chef 2 could give too much away, the Storyteller tells the Chef 0 instead."
  ],
  "howToRun": [
   "Each time an ability that detects or affects evil characters lands on the Recluse, decide which character and which alignment the Recluse registers as.",
   "Communicate the result in whatever way suits the ability: showing an evil token, nodding, holding up fingers, or simply letting an ability work that would normally only affect evil players, Minions or Demons."
  ],
  "tips": [
   "Declaring yourself as the Recluse early lets the town account for odd results from the Chef, Empath or Investigator, and warns the Fortune Teller and Ravenkeeper not to waste a choice on you. The group might still decide to execute you anyway.",
   "The other option is to keep quiet until the final day. If by then you can identify the other Outsiders, or the characters you were falsely registered as, you may persuade the town that you are the Outsider; since killing the Recluse rarely helps good, staying alive has value.",
   "Being good, you are generally a poorer execution choice than an evil player. You may also keep registering as evil after death, so an Undertaker will not get trustworthy information about you.",
   "Because you will usually show up as evil, treat claims that you read as good with suspicion: an Empath saying both neighbours are good, or a Fortune Teller saying you are not the Demon, is likely lying. People who say you read as evil are often telling the truth.",
   "Stay away from the Slayer: being shot will usually kill you, making it look as though you were the Demon and a Scarlet Woman has taken over. Avoid execution too, because the Undertaker will usually be told you were a Minion or Demon.",
   "Reading as evil can work in your favour. Those who report you as evil are often trustworthy, and Chef or Empath results involving you can help locate other evil players, provided the town accepts that you are not one of them.",
   "If the town is deeply suspicious and set on executing you, it is better to go before the final day, and you may even vote for yourself. Your death proves you were not the Demon and moves suspicion elsewhere. Going on the second-to-last day is fine, but dying on the final day loses the game."
  ],
  "bluffing": [
   "As a real Recluse you never wake, never receive information and have nothing to do during the day.",
   "The core excuse is that you merely register as evil without being evil, which explains away bad results from the Empath, Fortune Teller and Investigator.",
   "Make yourself as useful as possible to the good team: come out early, help find the other Outsiders and keep information tidy. If they believe you are good, they will want you alive even if you appear to be scrambling their abilities.",
   "The Recluse works well as a fallback bluff, or as a claim you hold back for a while. Later you can say you kept your Outsider status hidden to confuse evil or to test what the information roles would say about you.",
   "Since a Recluse keeps registering as evil after death, you can keep the bluff going once dead, even if an Undertaker or Ravenkeeper has looked at you. Insisting that a living Minion or Demon is still out there adds to the confusion.",
   "The good team knows the Recluse reads as evil, so they may use you as an anchor for finding other evil players, for example with the Chef. If you are seated next to your Demon, think about delaying your reveal.",
   "Claiming to be an Outsider can cover for a Drunk and also suggests that a Baron is in the game."
  ]
 },
 "saint": {
  "summary": [
   "The Saint ends the game if it is executed.",
   "If the Saint is executed, the game is over immediately and good loses, meaning evil wins.",
   "If the Saint dies in any other way, for instance to the Demon at night, play continues as normal."
  ],
  "examples": [
   "With seven players alive, the Saint is nominated and gets four votes, putting them on the block. The Baron is nominated next but gets only three, nobody else is nominated, and the Saint is executed, so evil wins.",
   "During a vote on the Imp, the Gunslinger shoots the Saint. The Saint dies, but because this was not an execution the game goes on.",
   "The Saint is nominated and executed, but the Scapegoat's ability kicks in and the Scapegoat dies in the Saint's place. Since the Saint did not die, play continues."
  ],
  "howToRun": [
   "When the Saint dies by execution, declare the game over with a win for evil.",
   "The words about the Saint's team losing translate to an evil win in Trouble Brewing, where the Saint is always good. In editions where alignments can change, executing an evil Saint would give good the win instead."
  ],
  "tips": [
   "Above all, avoid being executed: it ends the game and costs your whole team the win.",
   "Make sure the good team knows you are the Saint, particularly once you are nominated. You need them to believe it, so say so loudly and in public.",
   "Get other good players to vouch for you. You might have players seated between you and an Empath killed so the Empath reads you as good, ask the Fortune Teller to pick you, have a Ravenkeeper choose you to learn your character, or invite a Slayer to shoot you. The Demon will rarely kill you at night, so the town will keep asking about you and that backing can be vital.",
   "Alternatively, stay quiet or pose as an attractive night target for the Demon, such as the Slayer or Monk. A night death means you can never be executed by mistake, and only execution triggers your ability.",
   "Work out which other Outsiders are in play. If the setup implies two Outsiders but only you and the Recluse have come forward, the gap can make the good team trust you; if you are the only Outsider, even better, since the missing one would then most likely be a Drunk."
  ],
  "bluffing": [
   "A genuine Saint never wakes, learns nothing and does nothing in the day, apart from being executed, at which point the game has already ended.",
   "Because executing it would cost good the game, the Saint is among the strongest bluffs for evil, as good players will usually tread carefully. It is not a guarantee: on the final day you are as exposed as anyone, and the claim draws more scrutiny as the game wears on.",
   "The Saint suits a Poisoner especially well. Even if Investigator, Empath and Ravenkeeper results point at you, good may be too nervous to execute you before the final day, by which point your work is done; then you can either get executed and win, or, if good knows you are not the Demon, have the Imp kill itself so you inherit the role.",
   "If you are the Imp, being executed loses the game unless a Scarlet Woman is present. Fighting hard to avoid execution can look like a Demon stalling until it can pass the role to a Minion; the Saint claim softens this, because good cannot be sure which side you are on.",
   "Without a Baron, a Saint bluff is awkward because it will clash with the real Outsiders. Still, your loss condition makes you a scarier execution than a Butler or Recluse, which you can use to push the town toward executing a good player.",
   "If you are suspected, you can argue that the Storyteller is aiming misinformation at you because you are the Saint, for example that you are the Fortune Teller's false positive or that an Empath's evil reading is really a Drunk.",
   "Good players can bluff the Saint as well. A Demon is unlikely to kill a claimed Saint, preferring to see them executed, so the claim can keep an Empath or Fortune Teller alive for a few more days.",
   "If you are executed and the game carries on, everyone knows you were not the Saint. Have a fallback claim ready, such as the Recluse or a strong Townsfolk who would have wanted to stay alive, like the Undertaker or Slayer.",
   "Slayers are a danger to a Saint bluff, since they will likely test you and a Slayer kill does not trigger the Saint's loss. One way around this is for a Minion to claim Saint, accept the Slayer's shot, and then receive the Demon role when the Imp kills itself.",
   "When nominated, abandon whatever you claimed before and reveal as the Saint, explaining that your earlier claim was meant to bait the Demon into killing you. This frequently makes good hesitate.",
   "Feel free to claim Saint even if someone else already has. Good normally settles a double claim by executing both players, but that option is off the table with the Saint.",
   "Claiming an Outsider can conceal a Drunk or convince good that a Baron is in play."
  ]
 },
 "poisoner": {
  "summary": [
   "The Poisoner quietly disrupts other characters' abilities.",
   "Every night the Poisoner picks a player, who is poisoned for that night and the following day.",
   "A poisoned player's ability does nothing, but the Storyteller behaves as if it does: waking them at the usual time, running their ability as normal, and feeding them false information if the ability would give information.",
   "A once-per-game ability used while poisoned is still spent and cannot be used again."
  ],
  "examples": [
   "The Poisoner targets the Slayer one night. The next day the Slayer shoots the Imp, nothing happens, and the Slayer's ability is gone.",
   "A poisoned Empath with two evil neighbours is told 0. On the next night, no longer poisoned, they are correctly told 2.",
   "A poisoned Investigator is told that one of two players is the Baron, though neither is a Minion at all. Alternatively they could have been shown the right players but the wrong Minion.",
   "A poisoned Undertaker is told the Virgin died even though the Imp was executed that day. Later, a poisoned Saint is executed and dies, and the game does not end.",
   "The Poisoner poisons the Mayor and then becomes the Imp. The Mayor stops being poisoned, because there is no longer a Poisoner in the game."
  ],
  "howToRun": [
   "Each night, wake the Poisoner and have them point at any player. That player is poisoned: put the POISONED reminder beside their character token, then send the Poisoner back to sleep.",
   "The poisoned player wakes and acts as usual, believing their ability works when it does not. If their ability gives information, you may give them false information; the rulebook's section on drunkenness and poisoning covers this.",
   "At each dusk the poisoned player recovers, so take the POISONED reminder away."
  ],
  "tips": [
   "Target selection is everything. Characters who learn something over several nights, like the Fortune Teller or Undertaker, are excellent targets. You can also choose by player: forceful leaders who organise good, or quiet players keeping their heads down.",
   "Break up groups that trust one another by poisoning the information source they rely on. If a group follows an Undertaker, poisoning them at the right moment can turn that group against an innocent player.",
   "Agree targets with your Demon so you do not both pick the same person, which wastes the poison for that day, unless the target is something like the Ravenkeeper.",
   "Poisoning the Virgin, Slayer or Mayor can be devastating, but only if they actually use their ability while poisoned. You may need to coax them into acting or time the poison for when they plan to.",
   "A risky play is to poison your own Demon and use the resulting night with no death to claim the Monk or Soldier. Warn your Demon before doing this.",
   "If the evil team agrees, you can poison the Scarlet Woman. Normally she would become the Demon if the Imp killed itself, but while poisoned she cannot, so you or another Minion can take the Imp role and keep the Scarlet Woman in reserve. Do not let the Imp die while she is still poisoned.",
   "Spreading your poison around the town is usually more effective than fixating on one player all game, and it is harder to spot. You only need to hit the Fortune Teller on the night they check your Demon, for example.",
   "Poisoning a single player repeatedly can make them look like the Drunk, which may hide the real Drunk or hint that a Baron is present.",
   "On the first night, if you have no better idea, poison someone sitting next to your Demon. If that player is an Empath, they would otherwise give good very harmful information.",
   "Use your Spy to find the best targets."
  ],
  "fighting": [
   "The Poisoner knows only their teammates on the first night and is picking blind, so your ability probably works that first night and day. This is most important for single-use characters like the Virgin and Slayer, and for first-night information roles like the Washerwoman, Librarian, Investigator and Chef.",
   "The Poisoner will tend to go after characters who learn something each night, such as the Empath, Undertaker or Fortune Teller, and characters like the Slayer who threaten the Demon. If you suspect a Poisoner, be careful with these characters' results, especially once they have claimed publicly; if you believe someone was poisoned, assume they were given false information.",
   "If poison cannot hurt you, as with the Butler or a Chef who already has their number, you can pretend to be a juicy target to pull the Poisoner away from others.",
   "Telling the Poisoner apart from the Drunk can be crucial, since knowing which is in play tells you about the rest of the setup. Finding the Drunk can reveal whether the Recluse is honest or the Butler is lying. The Librarian, Investigator, Undertaker and Ravenkeeper are the best tools for this, and many players receiving bad information points toward the Poisoner.",
   "Watch for a character whose results suddenly stop making sense, especially after they have shared them. An Empath whose neighbours have not changed but whose number has is probably poisoned.",
   "When there is no obvious target, Poisoners often pick strong or vocal players, especially leaders of good, their friends or partners, or quiet players who seem to be hiding something.",
   "A living Poisoner is a threat for the whole game, so removing a suspected Poisoner early pays off. If an Investigator learns one of two players is the Poisoner, executing both is best; if two players claim the same character, a Minion may be piggybacking on a good player, and removing both takes the Poisoner out.",
   "The Poisoner's effect makes information misleading rather than necessarily false, so even if you think you were poisoned, what you learned may still be partly true."
  ]
 },
 "spy": {
  "summary": [
   "The Spy is an evil Minion who looks at the Grimoire every night, so they know every player's character, yet can appear to be good.",
   "To abilities that detect or affect good players, the Spy may register as good. To abilities that detect Townsfolk or Outsiders, the Spy may register as a specific Townsfolk or Outsider. This can hold even after the Spy is dead.",
   "The Storyteller decides how the Spy registers each time, and it can differ between abilities in the same night, including showing both alignments.",
   "Registering as a Townsfolk or Outsider gives the Spy none of that character's ability; a Spy that registers as the Slayer still cannot shoot the Demon."
  ],
  "examples": [
   "The Washerwoman is shown Marcus and Helen with the Ravenkeeper token. Marcus is really the Monk, and Helen is the Spy registering as the Ravenkeeper.",
   "The Spy sits between the Imp and the Empath. The Chef is told 1 because the Spy counts as evil for them, but later that night the Empath is told 0 because the Spy now counts as good.",
   "The Spy nominates the Virgin, and the Storyteller has the Spy count as a Townsfolk, so the Spy is executed by the Virgin's ability. That night the Undertaker learns the Drunk died, because the Spy registers as the Drunk."
  ],
  "howToRun": [
   "Every night, wake the Spy, let them look at the Grimoire for as long as they want, then put them back to sleep.",
   "Whenever an ability that detects or affects good characters lands on the Spy, decide which character and alignment the Spy registers as.",
   "Show the result in whatever way fits: a good character token, a nod, finger signals, or letting an ability take effect that would normally only work on good players, Townsfolk or Outsiders.",
   "Keep the Grimoire neat and turned so the Spy can read it without difficulty."
  ],
  "tips": [
   "If you have just drawn the Spy, ask the Storyteller to show you a sample Grimoire so you know what you will be looking at.",
   "With a good memory, you begin the game knowing every character in play and who holds it. Use this to choose bluffs and to pick high-value targets for your team.",
   "You do not need to memorise everything. Worth remembering: characters not in play you could claim (more than one, in case you share with another Minion) and whatever details would support those claims; players the Imp should kill or the Poisoner should hit, such as the Slayer or Undertaker; players the Imp should leave alone, like the Ravenkeeper or Soldier; and any reminder tokens that look significant.",
   "Do not rush; the Storyteller will let you study the Grimoire for as long as you need.",
   "The reminder tokens tell you a lot: who the Drunk is, who was poisoned, the Fortune Teller's red herring, who the Demon attacked, which players the Washerwoman or Librarian were shown, and which side any Travellers are on. If you see you were registered as good to the Washerwoman or Librarian, you can lean into that early.",
   "Picking a safe bluff is easy, since you can see which characters are out of play.",
   "Knowing everyone's character makes you very convincing as a Washerwoman, Undertaker or Ravenkeeper. You can win good players' trust by correctly naming their characters, particularly those who have not revealed or are hiding behind a bluff.",
   "Claiming the Librarian or Investigator and naming strong characters like the Empath, Ravenkeeper or Mayor as the Drunk or as a Minion can undercut them. Doing it before they reveal makes your claim more believable than the same claim from another evil player.",
   "Help your Demon and fellow Minions such as the Poisoner by quietly passing them strong targets early. Hold plenty of private chats with your team, and have a cover story ready for why you are whispering.",
   "You will usually read as good to the Empath, Chef and Undertaker, so you can gain good's trust more easily than other evil characters. That also makes you an ideal next Demon, so once you are established, encourage the Imp to hand the role to you.",
   "You are the only evil player who can trigger the Virgin, and players executed that way tend to be trusted afterwards. You can give out false information and then sacrifice yourself to the Virgin to lend it weight; with an Undertaker in play, they will see you as good and trust your claims. Because the Virgin's execution comes first, you can also use it to cancel an execution you want to stop, such as your Demon's.",
   "The Spy is excellent at bluffs involving several players. You can claim the Washerwoman, Librarian or Ravenkeeper to confirm your Demon's claim, but agree it with your Demon first.",
   "Since you often register as good, being near an Empath or having a Chef in play works in your favour and helps you blend into the good team.",
   "You can pass bluff suggestions to teammates with subtle hints, much like a partner signalling in a card game, or just tell them. For instance, saying aloud that you heard a certain player is the Monk might nudge that teammate into claiming the Monk.",
   "Let the Storyteller know what you are claiming so they can support it. If you claim the Butler and are executed, the Storyteller can show the Undertaker the Butler token.",
   "You will not always read as good, and the town may come to see you as evil, which is acceptable. What you must avoid is becoming so trusted that your Demon gets executed instead of you."
  ],
  "fighting": [
   "The first step is noticing that a Spy might exist. If the Fortune Teller and Slayer die quickly while the Ravenkeeper and Soldier are left alone, the Demon may know more than it should.",
   "If you suspect a Spy, assume evil already knows everything. Good should then share all its information openly to coordinate and to catch evil players whose bluffs are not yet prepared.",
   "Keep an eye on players who whisper a lot, especially on day one. It is not always a Spy and Demon pairing, but they usually have more to talk about than most.",
   "If you are the Virgin, Undertaker or Ravenkeeper, be wary of players who seem unusually keen to die or to prove themselves to you; the Spy may be trying to earn your trust.",
   "The Spy is very good at claiming the Washerwoman or Ravenkeeper, since other evil players normally cannot know that information until those roles reveal. Scrutinise players who claim these roles.",
   "Alignment-sensing characters like the Empath and Chef may get numbers that do not fit together, which can mean a Spy is registering as good and skewing results.",
   "A Spy can tell from the Grimoire that they registered as good to the Washerwoman or Librarian, but not which character they were shown as. If a claimed Washerwoman or Librarian names a character that neither of their two players claims, a Spy may be one of them. This is most telling when a Librarian saw an Outsider and one of the pair claims a different Outsider, meaning the Spy gambled on a one-in-four guess and got it wrong.",
   "If an Undertaker or Ravenkeeper is told someone is the Spy, treat it with suspicion, as it is usually the Storyteller lying.",
   "When a Spy is in play, the Imp is more likely to kill itself and pass the Demon role on, since the Spy blends in so well. Be cautious about night deaths that do not add up."
  ]
 },
 "scarletwoman": {
  "summary": [
   "When the Demon dies, the Scarlet Woman takes over as the Demon.",
   "If at least five players were alive just before the Demon died, the Scarlet Woman becomes the Demon straight away and the game keeps going without a pause.",
   "Travellers are not counted toward the five living players.",
   "If the Demon is executed with fewer than five players alive, the game ends and good wins.",
   "If the Imp kills itself at night with five or more players alive, the Scarlet Woman has to be the one who becomes the new Imp.",
   "After she becomes the Demon, the Scarlet Woman is that Demon in every respect: good wins if she is executed, she attacks every night, and she registers as the Demon."
  ],
  "examples": [
   "Seven players remain: the Imp, the Scarlet Woman, two Townsfolk and three Travellers. When the Imp is executed, good wins, because the Travellers do not count toward the threshold of five.",
   "Five players remain: the Imp, the Scarlet Woman, the Baron and two Townsfolk. The Imp is executed, the Scarlet Woman becomes the Imp, and play continues.",
   "Owen is the Scarlet Woman. The Fortune Teller checks Owen and Grace and gets a no. Later the Imp dies and Owen becomes the Imp, and when the Fortune Teller checks the same pair again they get a yes."
  ],
  "howToRun": [
   "If the Demon dies while five or more players were alive immediately beforehand, swap the Scarlet Woman's token for a spare Imp token; that player is now the Imp, with the Imp's ability, and good wins if they die.",
   "That night, wake the new Imp and show them the YOU ARE info token followed by the Imp token.",
   "Trouble Brewing has just one Demon, but other editions may have several. In those, the Scarlet Woman becomes the same Demon that died and gains its ability; mark her with the IS THE DEMON reminder and follow that Demon's own running instructions."
  ],
  "tips": [
   "The Scarlet Woman is at her best working out a joint plan with the Demon, because the Demon can afford to die. Options include accusing the Demon yourself to mislead good, the Demon killing itself at night while claiming the Ravenkeeper and vouching for you, the Demon making a feeble accusation against you so you look better by comparison, or both of you claiming the same character, such as the Mayor, so a Demon survives whichever of you dies.",
   "Early on, staying alive matters more for you than for other Minions. Losing a Baron or Poisoner early is less costly, but you need to last to inherit the Demon role. Usually the best plan is to wait, listen, and then claim a character known to be out of play.",
   "Timing is key. If the Demon dies with fewer than five alive, good wins, so if your Demon is under heavy suspicion and unlikely to reach the final day, you may need to get them killed while five or more players remain.",
   "As the Scarlet Woman you do not register as the Demon. If characters like the Slayer or Fortune Teller clear you as not the Demon, your later switch will leave good's information contradictory and confusing.",
   "If your Demon is trusted and doing well, you may never need your ability; play as a regular Minion, spreading false information and distrust."
  ],
  "fighting": [
   "A Scarlet Woman lets the Demon survive things that would otherwise end the game, like a successful execution or a Slayer hit. If you are sure the Imp died but the game continues, suspect a Scarlet Woman; an Undertaker may also be shown the Imp token without being the Drunk.",
   "If the Imp kills itself at night, the Demon role goes to the Scarlet Woman ahead of any other Minion, which helps narrow down where the new Demon is.",
   "The Demon and Scarlet Woman can arrange bluffs that confirm each other, for example the Scarlet Woman claiming the Washerwoman and backing the Demon's claim. Both look good, and it sets up a later handover.",
   "The Scarlet Woman does not register as a Demon, so the Fortune Teller gets a clean result on her and the Slayer's shot does nothing to her. Be wary of players who are overly keen to be checked or cleared, particularly early in the game.",
   "Once you know a Scarlet Woman is in play, leaving her alive can be smart. On the final days with three players left, the question becomes whether the Demon role passed to her: if you think it did, execute her; if not, removing her leaves you a coin flip on the Demon.",
   "Unlike other Minions, the Scarlet Woman can be bolder about attacking her own Demon, even arranging for them to be killed. Track whom she goes after; if her loyalties change once fewer than five players are alive, the player she turned to may be the Demon.",
   "The Scarlet Woman is usually a contingency plan rather than a second stage. If the Demon is well hidden, she may act like an ordinary Minion and sacrifice herself readily; if she does, look harder at players who had seemed trustworthy up to that point."
  ]
 },
 "baron": {
  "summary": [
   "The Baron alters how many Outsiders are in the game during setup, and that change remains even if the Baron later dies. Setup-altering effects like this are shown in square brackets on character sheets and tokens.",
   "The extra Outsiders always take the place of Townsfolk, never any other character type."
  ],
  "examples": [
   "In a seven-player game the normal split is five Townsfolk, one Minion and one Demon. The Minion is the Baron, so two Townsfolk come out and a Saint and a Butler go in, leaving three Townsfolk, two Outsiders, a Minion and a Demon in the bag.",
   "In a fifteen-player game the normal split is nine Townsfolk, two Outsiders, three Minions and one Demon. With the Baron, the Storyteller adds the Recluse and the Drunk: the Monk is removed for the Recluse token, and for the Drunk a Townsfolk token stays in the bag while the IS THE DRUNK reminder goes in the Grimoire, since one player will be the Drunk. All the tokens then go into the bag."
  ],
  "howToRun": [
   "During setup, take out any two Townsfolk tokens and add any two Outsider tokens.",
   "If one of the Outsiders you add is the Drunk, also follow the Drunk's own setup steps.",
   "The Outsider tokens go into the bag in place of the Townsfolk tokens you removed."
  ],
  "tips": [
   "The Baron's ability is spent before play starts, so your only job is supporting the Demon. Lie freely, claim Townsfolk you are not, and use muckraking, double bluffs and similar tricks to make good players look evil and evil players look good.",
   "Claiming an Outsider yourself sows confusion. If a Drunk is in play, good may take you for the genuine second added Outsider since two extras seem to be present; if there is no Drunk, there seem to be three extra Outsiders, and good may execute all three, including you, which hands evil an early lead.",
   "Claiming a role that is actually in play, such as the Fortune Teller, Undertaker or Mayor, makes good suspicious of both claimants and their information.",
   "Falsely saying a Baron is in play steers the discussion toward whether one exists. If good believes it, a false Outsider claim looks real, but good will also assume a Drunk is the other added Outsider and start doubting its own information.",
   "If you claim a Baron exists and two evil players both claim Outsiders, they can pass as the Baron's additions. Good tends not to execute them, preferring to keep apparently confirmed Outsiders alive.",
   "Cast suspicion on the Outsiders so good starts searching among them for a Poisoner or Scarlet Woman.",
   "Be the fall guy. If you are executed, the Demon survives that day, and looking worth executing can draw the Slayer's shot or the Ravenkeeper's pick onto you instead of the Demon. Nominating the Virgin may make you look evil, but it still shields the Demon.",
   "If you are not posing as an Outsider, aim suspicion at the real ones. Good will usually trust them because a Baron is clearly present, and evil has to get rid of them to win.",
   "Ask the Demon to kill you early. Early night deaths are usually read as good players dying, so you can use that trust to collect information for evil and spread misinformation; the Baron is ideal for this because its ability is already used up.",
   "You do not always have to be the scapegoat. Avoid looking evil so that you are not the Imp's only option when it wants to pass on the Demon role."
  ],
  "fighting": [
   "An Outsider count that differs from the default probably means a Baron. If you believe the Outsider claims, keep those players alive, since they are effectively confirmed good even without strong abilities.",
   "If you are unsure a Baron really exists, consider removing the claimed Outsiders quickly, as evil players may be faking Outsider claims to create the impression of extras and dodge suspicion.",
   "If you trust the Outsiders but the count still does not add up, a Townsfolk is probably the Drunk, so try to identify them as soon as you can.",
   "The Librarian, Investigator, Ravenkeeper and Undertaker can all help determine whether a Baron is present.",
   "The Baron's effect is easy to spot, because Outsiders appear when they should not or in unusual numbers. Confirming a Baron also makes a Poisoner, Spy or Scarlet Woman less likely, particularly in smaller games.",
   "Barons gain little from staying alive, so they often play boldly: doubling up on another player's claim, racing to nominate the Virgin first, goading the Slayer, or just stirring chaos. Someone enjoying the chaos a little too much may be the Baron.",
   "Because the Baron's effect is locked in at setup, executing the Baron is not always a priority. Taking away an evil vote helps, but a likely Imp or a lead on the Poisoner usually matters more.",
   "The Imp can hand the Demon role to the Baron, so leaving the Baron alone until late could leave you unsure who the Demon is on the final day."
  ]
 },
 "imp": {
  "summary": [
   "From the second night onward the Imp picks one player to kill each night. Most characters act after the Demon, so the chosen player will usually not get to use their ability that night.",
   "Being a Demon, the Imp learns who its Minions are and is told three good characters that are out of play, which are safe to claim.",
   "If the Imp dies, the game ends with a win for good.",
   "If the Imp kills itself at night, it dies and a living Minion becomes the new Imp. The new Imp does not act that night but otherwise follows all the Imp's rules: it kills each night, and good wins if it dies."
  ],
  "examples": [
   "On the first night the Imp is shown that Tom and Priya are its Minions, and that the Monk, Chef and Librarian are not in play. The Imp claims the Chef, later switches to claiming the Mayor, and is eventually executed, giving good the win.",
   "Later in a game, the Imp kills a player one night and then targets itself the next night, so the Poisoner becomes the new Imp."
  ],
  "howToRun": [
   "On every night after the first, wake the Imp and have it point at any player. Put the Imp to sleep, then mark the chosen player with the Imp's DEAD reminder and a shroud.",
   "If the Imp chose itself, pick a living Minion and swap their token for a spare Imp token. Wake that player, show them the YOU ARE info token and then the Imp token, and send them back to sleep.",
   "At dawn, say who died but not the cause.",
   "If the Imp picks someone who is already dead, let it. Choosing a player can mean any player, alive or dead, and allowing this helps the Imp support its bluffs."
  ],
  "tips": [
   "The general player strategy advice covers many evil approaches that apply to the Imp in particular: appear trustworthy, spread misinformation, have your Minions vouch for you, and give up Minions when you have to.",
   "Your priority is surviving the day. Do not assume there is a Scarlet Woman, even with three Minions, unless one of your Minions confirms it.",
   "When suspicion lands on you, you can kill yourself at night and pass the Demon role to a better-trusted Minion. You lose that Minion's vote, but staying in the game matters more. It can also work when you are not suspected, since players tend to trust night victims; after dying you can make false claims, such as the Ravenkeeper, to shift the game.",
   "Your Minions are expendable; kill them when it helps.",
   "Choose a claim from your three bluffs. Passive claims like the Soldier or Recluse suit newer players, while riskier ones like the Fortune Teller or Undertaker suit experienced players.",
   "A daring option is to claim a character you were not given as a bluff. Good may decide you are a Baron who was never shown out-of-play characters and look elsewhere, or they may execute you thinking you are the Scarlet Woman.",
   "Early kills should go to strong information roles and threats such as the Empath, Undertaker, Monk or Slayer. Sometimes leave one alive until the last day as a double bluff, since people will wonder why a supposed Fortune Teller has survived so long.",
   "Remove trusted players early. A publicly confirmed Virgin or a known pair of Outsiders will never be executed, so you must kill them yourself. By the final day you want at least one or two players looking more suspicious than you.",
   "Have your Minions gather information for you, and avoid attacking risky targets like the Ravenkeeper or Soldier.",
   "Coordinate with your Minions. One can draw suspicion while another prepares to inherit the Demon role. Find out what the Spy knows, have the Poisoner choose different targets from you, let the Baron play freely, and learn whether the Scarlet Woman means to sacrifice you or protect you.",
   "If good has identified you, you can argue that the Empath must be the Drunk or that you are the Fortune Teller's red herring.",
   "If you would rather not kill anyone, choose a dead player. No death overnight supports a Soldier or Monk claim, as it looks like their ability worked. If nobody has died by the first day, ask the Poisoner to poison you."
  ],
  "fighting": [
   "In Trouble Brewing, fighting the Imp is simply playing good: killing the Demon wins. Put executing likely Demons ahead of executing likely Minions.",
   "Clearing players is almost as valuable as finding the Imp. On the final day there are usually three players left, one of them the Demon; confirming one as good leaves a roughly even chance on the other two. The Ravenkeeper and Slayer are particularly useful for proving someone is not the Demon.",
   "If someone dies unexpectedly, or right after attracting heavy suspicion, the Imp may have killed itself and handed over the Demon role, so the new Imp is now evil. Use Chef, Empath or Investigator information, and look at whom the dead player trusted and which information roles they claimed or confirmed, to find the remaining Minions.",
   "Watch for the Scarlet Woman. While five or more players are alive, executing the Imp lets evil carry on through her, so consider waiting until fewer than five remain.",
   "Protect valuable information and single-use roles by baiting the Imp. A Soldier or Mayor can pose as an attractive target, and a Saint, Recluse or Washerwoman can draw the Imp's attention so it kills them rather than your Fortune Teller.",
   "In games of six or fewer players, the Demon gets no bluffs and does not learn its Minion. You can pretend to be the Minion to get the Demon to open up to you, then expose them to the town.",
   "Because the Imp can pass on the Demon role, it can run bluffs spanning several players. Be alert to clusters of characters who all confirm one another.",
   "One such pattern: a claimed Washerwoman and Librarian both confirm a Minion's claim, possibly a Saint claim.",
   "Another: a claimed Empath reports two good neighbours just before dying, and the Demon role passes to one of those neighbours who is really a Minion.",
   "Another: the Imp dies and then claims the Ravenkeeper, vouching for the Minion who has now become the Demon.",
   "Another: the Imp claims the Slayer, pretends to shoot its Minion with no effect, and then dies. A real good Slayer can also be manipulated into shooting that Minion, and once the Minion is cleared the Demon role is passed to them.",
   "Another: the Imp kills no one so that its Minion can claim the Soldier or Monk, since a quiet night makes those claims more believable."
  ]
 },
 "thief": {
  "summary": [
   "The Thief effectively steals a player's vote so that it works in reverse.",
   "When the chosen player votes, the tally goes down by one instead of up, and this happens every time they vote that day.",
   "If the Thief dies, including by exile, the ability ends, so the chosen player's vote immediately counts normally again.",
   "Exiles are not affected by abilities, so the chosen player still counts normally when supporting an exile.",
   "Because the Storyteller counts votes out loud while moving a hand around the circle, everyone finds out which player the Thief picked."
  ],
  "examples": [
   "The Thief picks Nina. At the first vote the next day, the Storyteller's count goes up, drops by one at Nina, then rises again, finishing on five, and the nomination stands at five.",
   "The Thief picks Pete, who then votes for an execution, so the tally ends at four rather than six. With ten players alive that is not enough, so the nominee survives. Later Pete raises his hand to exile the Gunslinger, and that vote counts normally.",
   "Both the Thief and the Bureaucrat pick Nina, so the next day her vote counts as minus three."
  ],
  "howToRun": [
   "Each night, wake the Thief and have them point at any player. Mark that player with the NEGATIVE VOTE reminder and put the Thief back to sleep.",
   "Whenever a marked player's vote is counted, take one away instead of adding one, while still counting aloud as usual."
  ],
  "tips": [
   "Good: Quietly pick a player you think is evil and do not tell them. They will vote believing they are helping their side, but each vote will work against it.",
   "Good: Pick a good player you trust and tell them. They can then vote to sink a nomination; good loses one positive vote but gains a strong check on an evil push.",
   "Good: Change your choice every night. This keeps everyone guessing, stops evil exploiting a predictable target or killing a repeated one, and each player's reaction to being picked tells you something.",
   "Good: Mislead the town about whom you picked. Players who think their vote is negative will act differently, so you might talk an evil player out of voting by convincing them it would hurt their side, while the real negative vote sits with a trusted good player.",
   "Good: Dead players are valid choices. This is especially useful on the final day when the dead spend their last vote, and a dead Virgin you know is good can be a better pick than a living player likely to waste it.",
   "Good: Keep your choice secret. Some players you want gone may escape execution as a result, but you get to watch how each player reacts on discovering their first vote is negative; someone who seems pleased about it is more likely evil.",
   "Good: If a Bureaucrat is in play and you think they are good, agree to pick the same player for a vote worth minus three. Even a Bureaucrat you suspect of being evil may go along with it to avoid being exiled.",
   "Evil: Pick good players who are trying to work out alignments, without telling them. They will vote for executions they want, often of good players, and those votes will drag the count down. Avoid clueless good players, whose negative vote might backfire, and if a good player knows they hold a negative vote, nominate suspicious evil players earlier, as that player may realise they can make an execution fail.",
   "Evil: Lie about whom you picked. Good players who believe they hold the negative vote may vote to stop an execution and accidentally help it pass.",
   "Evil: Pick evil players and tell them. Your teammates know who is good, so they will put the negative vote to good use, and you can rotate between them, such as the Demon one night and a Minion the next.",
   "Evil: On the final day, pick an evil player and tell them. Even if good exiles you afterwards, a negative vote held by the Demon can make a huge difference and may win the game."
  ]
 },
 "bureaucrat": {
  "summary": [
   "Each night the Bureaucrat picks a player other than themselves, and that player's vote is worth three votes.",
   "The tripled vote applies every time the chosen player votes during that day.",
   "If the Bureaucrat dies, including by exile, the ability ends at once and the tripled vote goes with it.",
   "Abilities do not affect exiles, so a player with a tripled vote supports an exile with just one vote, not three.",
   "Since the Storyteller counts votes aloud while moving a hand around the circle, the whole group learns whom the Bureaucrat chose."
  ],
  "examples": [
   "The Bureaucrat picks Leo. At the first vote the next day the Storyteller's count reaches seven, so the nominee has seven votes toward execution.",
   "The Bureaucrat picks Clara, who has a tripled vote for the following day and uses it across four different nominations.",
   "The Bureaucrat picks Frank, who is already dead. The next day Frank spends his vote token, and that single vote counts as three."
  ],
  "howToRun": [
   "Each night, wake the Bureaucrat and have them point at any player.",
   "Put the 3 VOTES reminder next to that player.",
   "Send the Bureaucrat back to sleep.",
   "Whenever a marked player's vote is counted, count it as three rather than one, saying the count aloud as normal."
  ],
  "tips": [
   "Good: Choose living players. The dead only have one vote left for the rest of the game and tend to hoard it for a key moment, so a tripled vote does more on the living. Be careful with characters like the Butler whose voting may be restricted.",
   "Good: Pair up with someone trustworthy or confirmed, such as a Virgin whose ability produced an execution or a player confirmed by the Washerwoman. Openly aligning with them also makes you look good.",
   "Good: Watch how people vote. Players respond to tripled votes; a Minion will rarely vote for their own Demon with three votes in hand, so how someone uses or ignores your pick reveals their priorities and loyalties.",
   "Good: If you have no solid lead, ask the town to help decide your pick. It builds trust and brings good options to light.",
   "Good: Being open about your pick helps the town trust you and helps coordinate votes toward an execution.",
   "Good: You can also lie about your pick, secretly giving the votes to a trusted player while publicly naming someone you want to study. How that person behaves when they think they hold extra power can be revealing.",
   "Good: The final night's pick is powerful, since one player with three votes can get an execution started alone, and handing it to an evil player gives good more work to do. Another option is to ask to be exiled before nominations, removing the risk your ability backfires at the cost of the extra push you could have given good.",
   "Good: The Thief makes votes count negatively, so if you and a Thief you trust pick the same player you have a strong lead on, their vote becomes minus three and cancels out three evil votes.",
   "Evil: Do not always pick evil players. Picking the Demon every time looks suspicious, because good Bureaucrats tend to vary their choices. Favour evil most of the time but not always, so you seem trustworthy and last longer.",
   "Evil: Build trust and then betray it. Pick good players early, especially those the group already believes in, then spend that trust later by giving an evil player three votes at a critical moment such as the final day.",
   "Evil: Pick evil on the final day. A good player with three votes at that point is dangerous to your side and outweighs any image benefit, while an evil player with three votes can win the game.",
   "Evil: Pick dead evil players when you can justify it. The dead are usually seen as more trustworthy, so a dead Minion with three votes protects your image and adds two extra votes toward an evil nominee, working best if that player is believed to be good."
  ]
 },
 "gunslinger": {
  "summary": [
   "The Gunslinger can kill players who vote.",
   "Each day, once the first execution vote has been counted, the Gunslinger may publicly pick someone who voted in it, and that player dies on the spot. Using it is optional, but either way there is no further chance to kill that day.",
   "The Gunslinger has to speak up and tell the Storyteller they want to use the ability.",
   "Since abilities do not affect exiles, the Gunslinger cannot shoot someone for voting to exile."
  ],
  "examples": [
   "The Imp is nominated with ten players alive and gets five votes, enough to be executed. The Gunslinger shoots one of those voters; the Imp is still executed and the day carries on.",
   "The Scapegoat is exiled first, which does not count as the first execution vote. The Butler is then nominated and receives one vote; as the day's first execution vote, the Gunslinger may shoot that lone voter. Later the Saint is nominated with six votes, but the Gunslinger can no longer act because that was not the first execution vote.",
   "The Empath voted, but the Thief had made that vote negative. The Gunslinger can still shoot the Empath, because a negative vote is still a vote."
  ],
  "howToRun": [
   "Right after the first execution vote is counted, the Gunslinger announces they want to use the ability and points at a player who voted in it, and that player dies.",
   "With an inexperienced Gunslinger, the Storyteller may remind them that the ability is available.",
   "When the Gunslinger wants to act, the Storyteller may have all the voters raise their hands again so the Gunslinger does not pick someone who did not vote."
  ],
  "tips": [
   "Good: Make the most of the role while you have it.",
   "Good: Deaths from your ability are not executions, so they do not end the day and the Undertaker does not learn the victim's character.",
   "Good: You get one kill per day, and must tell the Storyteller each day you want it. Shooting every day roughly doubles good's chances of hitting the Demon, and then about two-thirds of all deaths are chosen by good.",
   "Good: Read the room. Good players may not want a shooting every day, and if you ignore them they may exile you quickly, so hold off when the group is against it.",
   "Good: Note who does not vote on the first nomination. Minions can abstain without worry, but Demons often avoid voting when a Gunslinger is around. Executing players who seem afraid to vote may catch the Demon, or push the Demon into voting so you can shoot them.",
   "Good: Killing innocents is acceptable. Shooting a suspected Undertaker or a suspicious Recluse is fine as long as you also take out a Minion or two.",
   "Good: The Saint is a natural fit for your ability, since the Saint must not be executed but can safely be shot.",
   "Good: Be very careful with only three players alive. The Demon may try to bait you into shooting a Minion or good player, leaving just two alive and handing evil the win.",
   "Good: You can play passively and never shoot, waiting until the suspected Demon votes in the first nomination and then acting. Either you win or you kill an innocent player.",
   "Good: With three or more other Travellers in play, at least one is probably evil, so consider shooting an evil Traveller before they cause more harm.",
   "Evil: You should usually shoot every day. You know who is who, more kills speed the game toward its end, and more evil players survive to vote. Even so, listen to the group and do not shoot recklessly unless they want you to.",
   "Evil: Do not shoot the Demon, unless there is a Scarlet Woman in play, or you are playing outside Trouble Brewing with a Zombuul in the game.",
   "Evil: Whether to shoot Minions depends on the situation. Shooting a suspicious Minion who is likely to be executed soon is reasonable, and each Minion you kill lowers the living count and brings evil nearer to victory.",
   "Evil: Prefer shooting a Minion whose ability is already used up, such as the Baron or Spy, over one who still has useful effects, such as the Poisoner or Scarlet Woman. Coordinate with your Demon so you know who the Minions are.",
   "Evil: Encourage your Demon to vote freely, since you will not shoot them, and tell the town that whoever is not voting is probably the Demon.",
   "Evil: To survive longer, shoot the most suspicious player each day regardless of what they claim, which makes you look like you are hunting evil. You can also ask the group whom to shoot; if you keep taking out their choices, they will trust you more.",
   "Evil: You can kill the most dangerous good player, such as a trusted Fortune Teller, to remove their ability, at the cost of probably being exiled soon after. This can be worth it, for example sacrificing yourself to remove a trusted Soldier who would otherwise be among the last three alive.",
   "Evil: Use fear. Nominate evil players, or threaten to, and dare good to vote; you will probably be exiled, but you can control the executions for a day or two.",
   "Evil: If good lets you live until only three players remain, not counting Travellers, you have practically won. At the first vote, shoot a player who is not the Demon to seal the victory."
  ]
 },
 "beggar": {
  "summary": [
   "The Beggar can only raise a hand to vote while holding a vote token.",
   "Each vote uses up one token, and even with several tokens the Beggar can only spend one per vote.",
   "Only dead players can give their token to the Beggar, and doing so costs them their own vote. Each dead player decides this for themselves; nobody, the Beggar included, may hand over a token on someone else's behalf.",
   "Whenever a player gives a token, the Beggar learns that player's alignment.",
   "The Beggar may nominate as normal and may vote for an exile freely, since exiles are not affected by abilities.",
   "If the Beggar dies, they receive one vote token for use while dead, like any character, and lose every token they had collected.",
   "The Beggar cannot become drunk or poisoned.",
   "Giving away tokens works only with the Beggar; players cannot hand their token to any other character, whether or not a Beggar is in the game."
  ],
  "examples": [
   "The Beggar starts unable to vote. On day four Ruth gives them her token, so they can vote once and learn that Ruth is good. Being evil, the Beggar tells everyone Ruth is evil.",
   "A good Beggar holds three tokens. Victor donates his, and the Beggar learns Victor is evil. Later that day the Beggar dies and is left with only one token, since death grants one fresh token and removes the ones previously held."
  ],
  "howToRun": [
   "The Beggar cannot vote without a token and gives one up each time they vote.",
   "When a dead player announces during the day that they are giving their token to the Beggar, move the token across and privately tell the Beggar that player's alignment."
  ],
  "tips": [
   "Good: Learning one or two alignments is usually worth it, but each donor loses their vote. Collecting five could let evil outvote good at an execution and win, so know when to stop.",
   "Good: Announce that a good donor is good and plan privately with them. Their information is reliable, so let them help steer the votes.",
   "Good: You can falsely call a good donor evil, which may draw the Demon or Minions toward you if they think you are on their side. Come clean before the end so the town does not distrust you or the donor.",
   "Good: If an evil player donates, saying so is honest but hard to sell, since evil seldom gives tokens to a Beggar. It is easier to convince the town if a good donor backs you up.",
   "Good: You can falsely call an evil donor good, which may make evil think you are one of them and encourage more evil donations. Reveal the truth on the final day.",
   "Good: Spend your votes carefully. Each good donor has lost their vote, weakening good's voting power, so save yours for the final day or for an execution it will decide.",
   "Good: Be proactive. Few players donate unprompted, but many will if you ask, push, bargain or plead.",
   "Evil: Gather as many tokens and alignments as you can, since every donor loses their vote. Good players often underrate how valuable a dead vote is, and holding several more votes than good can win the game.",
   "Evil: Tell the truth about good donors. Calling them good builds trust and supports their information, and you can always turn on them later.",
   "Evil: Falsely calling a good player evil is a hard sell, because most donors are good. If it works, it discredits their information and earns you a vote and credibility, but expect the accused to push back hard.",
   "Evil: Lying about evil donors by calling them good usually costs little, while calling them evil earns a bit of trust at the price of a teammate. Keep in mind that the Chef, Empath, Investigator and Undertaker can use known evil players to find others.",
   "Evil: Only occasionally tell the truth about evil players. Honest accusations build trust precisely because evil Beggars rarely make them, and this is most worthwhile when the player was already suspected or was your third or fourth donor.",
   "Evil: How your votes look matters more than what they achieve, so appear to vote wisely. Keep at least one token for the final day, which is when it counts most.",
   "Evil: Be proactive just like a good Beggar, asking, demanding, bargaining and begging for tokens."
  ]
 },
 "scapegoat": {
  "summary": [
   "If a player on the Scapegoat's side is about to be executed, the Scapegoat may be executed in their place.",
   "An evil Scapegoat can die for an evil player, and a good Scapegoat for a good player. The Storyteller chooses when this happens.",
   "It only applies to executions; deaths caused by the Demon or the Slayer do not trigger it.",
   "The Scapegoat's death counts as that day's execution, so no further nominations take place.",
   "The town is not told the Scapegoat's alignment when they die."
  ],
  "examples": [
   "A Fortune Teller is about to be executed, but the Storyteller executes the good Scapegoat instead and the Fortune Teller lives. That night the Undertaker learns that the Scapegoat was executed.",
   "A Poisoner is about to be executed, and the Storyteller has the evil Scapegoat executed in their place. The Storyteller could have let the Poisoner die but chose otherwise.",
   "A Spy is about to be executed, and the good Scapegoat dies instead, because the Spy registers as good."
  ],
  "howToRun": [
   "When a player sharing the Scapegoat's alignment would be executed, you may execute the Scapegoat instead, and the Scapegoat dies.",
   "Try to use the ability before the final day, because a Scapegoat still alive then will almost certainly be exiled.",
   "An evil Scapegoat's ability should always be used when it would prevent evil from losing."
  ],
  "tips": [
   "Good: Keep a low profile and do not provoke the Demon so you stay alive, and avoid exile until your ability fires. The Storyteller often holds off until the second half of the game, so be patient.",
   "Good: When the Storyteller announces you are dying in someone's place, talk privately with the player you saved. You both know you are good, so team up: vote together, pool information and keep them alive, holding your vote until they have voted.",
   "Good: Vote freely and encourage others to. Executing an evil player is ideal, and if a good player is about to be executed you may die in their stead, preserving a genuine good player. You can also take a chance on a suspicious information claim like the Fortune Teller, since the Demon may be hiding behind one.",
   "Good: After saving someone, persuade the town you are both good using two facts: most Travellers are good, and you and the saved player share a side. Chef or Empath results must be consistent with you being on the same side, and Investigator or Fortune Teller results may not fit with you both being evil. Make full use of this shared-alignment fact, as it rarely becomes public knowledge.",
   "Good: Watch out for the Spy. If they gather the votes, you may die in their place, though at least you learn they were not the Demon.",
   "Good: As a sneaky play, tell a distrustful player that you are evil. If they get themselves executed trying to prove you wrong, the player executed was a Minion or even the Demon.",
   "Good: To look good, argue that a different Traveller is evil. Two evil Travellers are unlikely, so the town will lean toward you being the good one, keep you alive longer and trust whomever you saved; that other Traveller may even really be evil.",
   "Evil: Stay alive. Let your Demon know you are evil, or get word to them, so they do not kill you, and avoid exile at all costs. The Storyteller usually saves your ability for when the Demon is executed, though it sometimes fires for a Minion instead, which still buys that Minion another day.",
   "Evil: You are an evil Traveller who can prove your loyalty to your Demon. If the Demon gathers enough votes and you die in their place, they will know you are on their side.",
   "Evil: If good starts to suspect you, dying may be the best outcome, through exile or a Demon kill. If you survive and your ability fires for a Minion, good may conclude that Minion is evil and use that to work toward the Demon.",
   "Evil: Once you have saved someone, have private conversations with them as a good player would, about anything. As long as good believes you are good, they will also believe your saved player is; if that player is the Demon you could win, and if a Minion, they keep their ability and their vote.",
   "Evil: Near the end, if you died for a Minion, look as evil as you can. With only three or four players left, good may execute the saved player believing them to be the Demon, and even with five to seven alive this wastes good's time and votes.",
   "Evil: Convince the town that your saved player is good. Everyone knows you two share a side, so they will use that to evaluate others; discredit important players, such as an Empath or a neighbour whose information endangers you, because the saved player's alignment shapes how others are judged."
  ]
 },
 "grandmother": {
  "summary": [
   "At the start of the game the Grandmother is shown one good player along with that player's character, known as the Grandchild.",
   "The Grandchild is always a good Townsfolk or Outsider, and is never told that a Grandmother is watching over them.",
   "If the Demon kills the Grandchild, the Grandmother dies along with them.",
   "Any other way the Grandchild can die, such as being executed or killed at night by something other than the Demon, leaves the Grandmother alive."
  ],
  "examples": [
   "Nadia, the Grandmother, is shown that Tom is the Professor. Some nights later the Demon kills Tom, and Nadia dies at the same time.",
   "The Grandmother's Grandchild is the Gambler, who guesses wrongly and dies from their own ability. Since the Demon did not cause this death, the Grandmother lives on.",
   "The Grandchild is the Tinker, and the Demon kills them. The Sailor has made the Grandmother drunk that night, so she does not die with her Grandchild."
  ],
  "howToRun": [
   "While setting up, place the GRANDCHILD reminder next to one good player's character.",
   "On the first night, wake the Grandmother, show her the Grandchild's character token, point to the Grandchild, then put her back to sleep.",
   "If the Demon ever kills the Grandchild, the Grandmother dies as well, so mark her as dead."
  ],
  "tips": [
   "Look after your Grandchild: a Demon kill on them costs the good team two players at once, so keeping them alive matters.",
   "Share your information to earn the town's trust, but hold back who your Grandchild is so the evil team cannot aim at them.",
   "Telling a handful of trusted players your role early can help, but keep in mind that if both you and your Grandchild later die, one of those confidants may be the Demon.",
   "Ask protective characters such as the Innkeeper or the Tea Lady to cover your Grandchild, and nudge the Sailor and the Exorcist to pick other players.",
   "If the only night deaths are you and your Grandchild, the town should realise your ability explains the double death, rather than reading it as a sign of a Shabaloth or Po.",
   "Avoid huddling with your Grandchild in the early days, since the Demon may notice the pairing and work out the link.",
   "You can announce that you are the Grandmother without naming your Grandchild. This tells the group you are a Townsfolk, and that they can expect an Exorcist to come forward."
  ],
  "bluffing": [
   "Claim to be the Grandmother and name an evil teammate as your Grandchild. Waiting a day or two first lets you match whatever character your teammate has claimed.",
   "Try to persuade a good player that you are their Grandmother, which is most convincing if your evil team has already learned that player's character.",
   "Have your fellow evil players dig up the characters of good players, so your Grandmother claims about them sound believable.",
   "Pose as a good character and say you are someone's Grandchild, hoping an evil teammate backs you up by claiming to be your Grandmother."
  ]
 },
 "sailor": {
  "summary": [
   "Each night the Sailor picks a living player, and either the Sailor or that player becomes drunk until dusk.",
   "While the Sailor is sober they cannot die, and this holds even before their first night choice.",
   "If the Sailor picks themselves, they are drunk and lose their protection from death until they sober up.",
   "If the Sailor points at a dead player, the Storyteller asks them to pick again.",
   "As a rule of thumb, picking a Townsfolk usually leaves the Sailor sober and the Townsfolk drunk, while picking an Outsider, Minion or Demon usually makes the Sailor drunk instead."
  ],
  "examples": [
   "The Sailor picks the Exorcist, and the Exorcist is made drunk. That night the Shabaloth attacks the Sailor, who survives, and when the Sailor is executed the next day they still do not die.",
   "The Sailor has been made drunk by their own choice, and that day the Gossip's true statement causes a death. The Storyteller chooses the Sailor, who dies.",
   "The Sailor picks the Mastermind and the Storyteller makes the Sailor drunk. The Sailor then volunteers for execution to prove who they are, and dies because they are drunk."
  ],
  "howToRun": [
   "Wake the Sailor and have them point to a player. Put them back to sleep, then place the DRUNK reminder on either the Sailor or the player they picked.",
   "A sober Sailor who would die stays alive. If a sober Sailor is executed, announce that the execution happened but that they survive, without saying why."
  ],
  "tips": [
   "Picking a Townsfolk generally keeps you sober, while picking anyone else generally gets you drunk. Expect the Storyteller to make the good team pay a price for your durability.",
   "Pick players you suspect are evil, or Townsfolk whose abilities matter less. Making the Grandmother or the Fool drunk hurts far less than making the Exorcist or the Courtier drunk.",
   "Let the town know who you picked each night, so everyone knows whose information might be unreliable.",
   "Work with the good team to decide on targets that let you keep surviving.",
   "A sober Sailor can prove themselves by asking to be executed. Surviving the execution confirms the claim and buys the good team extra days to find the Demon."
  ],
  "bluffing": [
   "A false Sailor will almost certainly die if executed, so do not push for your own execution unless a Devil's Advocate is protecting you.",
   "Claim that you made a strong Townsfolk, such as the Tea Lady, drunk. This makes the town doubt everything that player has learned.",
   "Use your supposed drunkenness as a cover story when a Minion posing as a Townsfolk has given out information that turns out to be wrong."
  ]
 },
 "chambermaid": {
  "summary": [
   "Each night the Chambermaid picks two living players other than themselves and learns how many of those two woke up that night because of their own ability. They are not told which one.",
   "Only waking to use one's own ability counts. Being woken by the Storyteller to receive information, because of another character's effect, or by mistake does not count.",
   "A player who woke on some earlier night but not on this night is not counted.",
   "A player who wakes to use their ability counts even if they are drunk or poisoned.",
   "If the Chambermaid picks a dead player by mistake, the Storyteller asks them to pick again."
  ],
  "examples": [
   "The Chambermaid picks the Exorcist and the Innkeeper and learns a 2. On a later night, after the Exorcist has picked the Shabaloth, the Chambermaid checks the Shabaloth and the Fool and learns a 0, since the Shabaloth was only woken by the Exorcist's effect.",
   "On night two the Chambermaid checks the Grandmother and the evil Goon. The Grandmother does not wake that night, so only the Goon should count, but the Chambermaid is drunk and is wrongly told 2.",
   "On night one the Chambermaid checks the Assassin and the Moonchild and learns 0, because the Assassin does not act on the first night. The following night they check the Assassin and the Gossip and learn 1: the Assassin woke but chose not to kill, while the Gossip acts without waking."
  ],
  "howToRun": [
   "Wake the Chambermaid and have them point to two living players other than themselves. Hold up zero, one or two fingers to show how many of them woke that night, then put the Chambermaid to sleep.",
   "If there are not two living players for the Chambermaid to choose, for example late in a game extended by the Mastermind or the Zombuul, do not wake them."
  ],
  "tips": [
   "Your ability does not detect evil directly. It catches people whose night behaviour does not match their claim, which can expose liars on either team, so ask a suspect to explain themselves.",
   "Characters with predictable night habits, like the Gambler or the Courtier, make good targets for testing claims.",
   "Reveal your findings early so the town comes to trust you.",
   "Check the same players across several nights, since some characters do not act every night. For instance, an Assassin stops waking once their kill is spent.",
   "Pair a target with a trusted player who never wakes at night, such as the Fool or the Minstrel, so the number you learn tells you about the target alone.",
   "Checking a wide spread of players gives you more coverage, which helps once deaths and claims start to contradict one another."
  ],
  "bluffing": [
   "If you know which good players hold which characters, claim to have checked them and give the numbers that fit. This makes them look honest and makes you look honest too.",
   "If you do not know their characters, your numbers may clash with what they say they did at night, and the town may turn on those Townsfolk before they turn on you.",
   "Use the claim to vouch for evil teammates, either by giving numbers that match their bluffs or by hinting at a story that fits.",
   "When in doubt, report a 1. A 0 or a 2 is easier to disprove, while a 1 lets you blame the other player you checked.",
   "A good player can also claim Chambermaid results to pressure a suspected liar into revealing their real character."
  ]
 },
 "innkeeper": {
  "summary": [
   "Each night the Innkeeper picks two players. Neither can die that night, but one of the two becomes drunk until dusk.",
   "Like the Monk, the Innkeeper guards against the Demon, but the protection also covers deaths caused by Outsiders, Minions, Townsfolk and Travellers.",
   "The protection only works at night.",
   "The player made drunk can be good or evil, though it is usually a good player.",
   "If the Innkeeper picks themselves, they may be the one made drunk, which cancels their ability, leaves them unprotected, and also removes the protection from the other player they picked."
  ],
  "examples": [
   "The Innkeeper protects the Fool and the Chambermaid, and the Fool is the one made drunk. When the Fool is executed the next day, they die even though they never used their own ability.",
   "The Innkeeper protects the Assassin and the Po, and the Assassin is made drunk. The Assassin tries to use their ability that night and nothing happens.",
   "The Innkeeper picks themselves and the Pacifist, and the Innkeeper is the one made drunk. The Demon attacks the Pacifist, who dies."
  ],
  "howToRun": [
   "On every night except the first, wake the Innkeeper and have them point to two players.",
   "Put the SAFE reminders on both players, and the DRUNK reminder on one of them.",
   "Take away the SAFE reminders at dawn and the DRUNK reminder at dusk."
  ],
  "tips": [
   "Agree on protection targets with the good team, bearing in mind that whoever you protect might end up drunk. Characters like the Pacifist and the Exorcist grow more valuable the longer they live.",
   "Avoid protecting players who rely on accurate information, or who are about to use a once-off ability such as the Courtier.",
   "Tell the town you are protecting different players than you really are, so the evil team does not avoid the players who are actually safe.",
   "Protecting yourself is usually a mistake, as the Storyteller may make you the drunk one and your protection then does nothing.",
   "If you know of two evil players, protect them both. One will be drunk that night, and if it is the Demon or a dangerous Minion, their ability is shut down."
  ],
  "bluffing": [
   "As the Demon, kill someone other than the players you say you protected, or you will have a death to explain.",
   "When an evil teammate's bluff is falling apart, claim you protected them so they have the excuse of having been drunk.",
   "Say you protected good players who are causing you trouble, so the town doubts whether their ability is working.",
   "Reveal yourself as the Innkeeper privately to good players to win their trust, since they may want your protection or prefer not to be chosen.",
   "Have a fallback story ready for the late game, such as claiming you were actually the Fool the whole time."
  ]
 },
 "gambler": {
  "summary": [
   "From the second night on, the Gambler picks any player and points to a character icon as a guess. A correct guess does nothing, and a wrong guess kills the Gambler.",
   "The Storyteller does not confirm whether the guess was right.",
   "The Gambler may target any player, living or dead, including themselves."
  ],
  "examples": [
   "The Gambler correctly guesses that Priya is the Minstrel and survives the guess, but the Demon kills the Gambler that same night anyway.",
   "A Devil's Advocate is pretending to be the Pacifist. The Gambler guesses Pacifist for that player, the guess is wrong, and the Gambler dies."
  ],
  "howToRun": [
   "On every night after the first, wake the Gambler, let them point to a player and then to a character icon, and put them back to sleep. If the guess does not match that player's character, the Gambler dies, so mark them as dead."
  ],
  "tips": [
   "Your ability is a gamble with a big payoff: information that is solid and hard to fake, bought at the risk of your life.",
   "Confirming good players is one of your strongest plays, because a verified character builds trust across the whole town.",
   "Focus on the good players whose information matters most, as you are unlikely to survive to the final day.",
   "Guessing evil players is a long shot, since you first have to pick Minion or Demon and then get the right one of four characters in that type.",
   "A wrong guess that kills you can prove you were the Gambler, especially if you told a trusted player your guess in advance.",
   "When you have no good guess, guess yourself. You cannot die from it, so any death of yours that night must have come from someone else's ability."
  ],
  "bluffing": [
   "Evil players can vouch for one another by saying they correctly guessed each other as the good characters being claimed.",
   "Confirming real good players makes you look reliable, though it gives the town less false information to chew on.",
   "A riskier plan is to say you guessed a good player wrong and died, which implies that player is evil. This only works if your Demon kills you that night.",
   "An unexpected night death can be passed off as proof you were the Gambler, so make whatever information comes with it as damaging as you can.",
   "After a few nights it is safer to stop gambling: make a couple of guesses, spread some false information, then claim you guess yourself every night, since a Gambler who keeps guessing and never dies starts to look suspicious."
  ]
 },
 "exorcist": {
  "summary": [
   "Each night except the first, the Exorcist picks a player, and may not pick the same player they picked the night before.",
   "If the chosen player is not the Demon, the Demon acts as normal that night.",
   "If the chosen player is the Demon, the Demon does not wake that night and cannot choose anyone to attack. The Demon learns that it has been blocked and who the Exorcist is.",
   "The Demon's other abilities still work: a Zombuul can still survive dying, a Pukka's poisoned victim from the night before still dies, and a Shabaloth can still bring a player back."
  ],
  "examples": [
   "The Exorcist picks the Shabaloth, which therefore does not kill that night, and at dawn the Storyteller announces that nobody died.",
   "The Exorcist picks the Pukka. The Pukka does not wake to choose anyone, but the player it poisoned the night before still dies.",
   "The Po chooses nobody on night one. On night two the Exorcist picks the Po, which stays asleep. On night three the Exorcist picks the Assassin, who can still kill, and the Po wakes and attacks three players because its last real choice was nobody."
  ],
  "howToRun": [
   "On every night except the first, wake the Exorcist, have them point to a player, put the CHOSEN reminder on that player, and put the Exorcist back to sleep.",
   "If the chosen player is the Demon, wake the Demon, show the THIS CHARACTER SELECTED YOU card and the Exorcist token, let the Demon see who the Exorcist is, then put the Demon to sleep and do not wake it again for its ability that night.",
   "A Demon blocked this way does not wake for its own ability, but may still be woken by other characters' abilities. This matters when mixing in characters from other editions."
  ],
  "tips": [
   "If nobody dies the night you pick someone, you may have found the Demon. You can tell the town, or pick the same player again on later nights to make sure.",
   "If somebody dies that night, switch to a new player each night after, since your pick is probably not the Demon unless something else caused the death.",
   "Keep track of which characters are in play and what they do. Many things besides the Demon can cause or prevent a night death, including the Po, Gambler, Gossip, Tinker, Tea Lady, Innkeeper, Fool and Godfather.",
   "You start weak and grow stronger as the game goes on, so it usually pays to wait a few days before revealing. An early reveal without having found the Demon makes you a prime target; staying quiet or claiming a character the Demon would skip, such as the Sailor, Fool or Goon, can help.",
   "If you suspect a Zombuul, pick dead players. If there is no death during the day, and none on a night when you picked a dead player, a Zombuul is almost certainly in play.",
   "Once you have found the Demon, it knows who you are. Watch out for attempts to get you killed or executed, since your death right after the find points at the Demon.",
   "After going public, you can help the town clear two non-Demon suspects each day: one by execution and one by exorcism."
  ],
  "bluffing": [
   "Do not reveal right away. A real Exorcist is a top target, so surviving a long time after an early claim looks suspicious.",
   "Use the claim to talk privately with players. Good players you share with may defend you and steer the town away from your teammates.",
   "When a night passes without deaths, say you picked a good player. This can turn the town against good players who are hurting the evil team, such as the Tea Lady or the Pacifist.",
   "Have your Demon hold back its kill, or block kills another way, to support the claim that you stopped it. The quiet night makes your chosen player look suspicious, and the evil team can save up for a bigger strike later, for example with the Po.",
   "On a night when a death clearly came from the Demon, claim that you picked the Demon. If the town believes you, the Demon seems to have been unable to act, which takes suspicion off it.",
   "Keep an eye on characters that change the number of deaths. You can claim you blocked the Demon and blame a death on the Gossip, Assassin or Godfather, depending on who died and when.",
   "If the good team is closing in on your Demon, offer to block the suspect to buy time and push them to execute someone innocent while you supposedly exorcise the Demon. This falls apart quickly if the Demon kills again, so timing matters."
  ]
 },
 "gossip": {
  "summary": [
   "The Gossip deliberately makes statements, some false, in order to uncover the truth.",
   "Each day the Gossip may make one public statement. If it is true, the Storyteller kills a player that night; if it is false, the Gossip causes no death.",
   "Mumbled or whispered statements, statements the Storyteller cannot check, and statements others cannot hear do not count. The Storyteller and all players must hear and understand the statement and know that the Gossip is using their ability.",
   "If the Gossip makes a true statement while drunk or poisoned but is sober and healthy by nightfall, the Storyteller still kills a player."
  ],
  "examples": [
   "The Gossip announces that the Demon is wearing a hat, but the Demon is bareheaded, so the Gossip kills nobody that night.",
   "The Gossip is drunk and sits between a good Traveller and the Pacifist. They declare that both neighbours are good. They sober up at dusk, and that night the Storyteller kills the Chambermaid.",
   "The Gossip makes a true statement, but the Demon kills the Gossip that night. With their ability gone, the statement causes no death."
  ],
  "howToRun": [
   "Whenever the Gossip makes a clear, true public statement during the day, put the Gossip's DEAD reminder on the left side of the Grimoire so you remember to act that night.",
   "On each night except the first, if such a statement was made that day, choose any player and mark them as dead.",
   "Pick someone who will actually die, not a player who is shielded from death like the Fool or someone protected by the Tea Lady. This helps the good team, is more fun, and gives the Gossip useful information from the death."
  ],
  "tips": [
   "Use your ability every day. Some caution is sensible, but what you learn usually outweighs the risk.",
   "You are a flexible source of information, much like the Artist from Sects & Violets. You can fill gaps in the town's knowledge, back up other claims, or test the questions the team most needs answered.",
   "Make precise statements that are clearly either true or false, since vague ones make it hard to tell whether a death came from you.",
   "If you say something you think is false and nobody dies, you can be fairly sure the opposite is true. Stating believed-false things is a lower-risk way to test information.",
   "Saying things you believe are true has two benefits: a resulting death makes it hard to deny you are the Gossip, and it confirms the statement was true, which also shows your ability is working. This is less reliable against Demons that kill several players, like the Shabaloth or the Po.",
   "Late in the game an extra night death can decide the outcome, so avoid statements that might cause one once few players remain.",
   "Valid statements can cover the Demon's character, a player's alignment, whether two evil players sit side by side, whether a character has used their ability, what a specific player's character is, or whether both of someone's neighbours are good."
  ],
  "bluffing": [
   "A safe approach is to make harmless statements that reveal little. The town will probably trust you but pay you little attention, much like a Soldier bluff.",
   "A riskier approach is to make bold statements and argue that your false ones were true and your true ones false. This sows confusion that can help evil, but is dangerous early on, much like a Fortune Teller bluff.",
   "Make false statements by default. With no real Gossip killing anyone, false statements look more believable because fewer people die at night.",
   "You cannot actually kill by bluffing, so be careful with statements you believe are true. A Minion who wants to be executed to protect the Demon might deliberately make suspicious true statements. Against Demons that kill several players, true statements look more believable when many die, so match your statements to the number of night deaths.",
   "Pair a false statement with an odd death, such as from the Assassin or Godfather, so it seems your statement was true. If a good player like the Tinker, Gambler or Grandmother dies, you can claim your statement caused it and suggest that player was lying."
  ]
 },
 "courtier": {
  "summary": [
   "Once per game, at night, the Courtier picks a character, not a player, and that character becomes drunk for three nights and three days, starting at once.",
   "The Courtier is not told whether their choice worked, so they may pick a character that is not even in play.",
   "Players bluffing as the Courtier, and sometimes the real Courtier, may need reminding that the choice is a character rather than a player.",
   "If the Courtier is drunk or poisoned when choosing, the choice does nothing.",
   "If the Courtier becomes drunk or poisoned after choosing, the affected player sobers up; if the Courtier becomes sober and healthy again before the three nights and days are over, that player becomes drunk again."
  ],
  "examples": [
   "For four nights the Courtier wakes and passes. On the fifth night they choose the Shabaloth, which keeps waking for the next three nights but cannot kill anyone.",
   "A drunk Courtier uses their ability. Nothing happens, and they are never woken again.",
   "The Courtier chooses the Mastermind. Later the Po is executed while the Mastermind is still alive, and because the Mastermind is drunk the game ends with a good win."
  ],
  "howToRun": [
   "Each night, wake the Courtier. They either shake their head or point to a character icon, then go back to sleep.",
   "If the chosen character is in play, its player is drunk for three nights and three days. Put the DRUNK 1 reminder on them that night, swap it for DRUNK 2 the next night and DRUNK 3 the night after.",
   "Remove the DRUNK 3 reminder at the dusk after the third day. The Courtier has now spent their ability, so mark them with NO ABILITY and take away their night token.",
   "Never wake the Courtier again once they have made their choice.",
   "In editions where more than one copy of a character can be in play, the Courtier makes only one of them drunk."
  ],
  "tips": [
   "You pick a character rather than a player, which means that unlike the Poisoner you can target roles that might not be in play.",
   "Your ability is single use, so timing is key. Waiting brings more information, but acting early makes sure you use it before you die.",
   "Making the Demon drunk is one of your strongest plays: the good team gets three safe nights and evil is weakened. The pattern of night deaths can also reveal which Demon is in play.",
   "Making a Minion drunk can stop threats like the Assassin or the Godfather, but the timing is tricky. A drunk Devil's Advocate or Mastermind is harder to notice, and evil may misjudge its own safety net.",
   "Targeting good characters is usually weaker but has uses: a drunk Tinker cannot die randomly, a drunk Grandmother will not die with her Grandchild, and a drunk Moonchild's death causes no extra death.",
   "If you suspect someone is lying about their character, choose the character they claim. If their story stays accurate while they should be drunk, or they keep supposedly blocking the Demon, that tells you something. Choosing a real Chambermaid or Exorcist is risky and can cost the good team trust.",
   "If you are unsure, choosing the most dangerous character on the script guarantees it has no effect for a while, which lets the good team rule it out."
  ],
  "bluffing": [
   "Wait a few days before claiming the role or saying you have used it, as a real Courtier would. Remember to name a character, not a player.",
   "The easiest bluff is to say you chose a Demon or Minion that then showed no visible effect, such as a Pukka that still kills. Wrong guesses are common, so this is believable when the town is already unsure which evil characters are in play.",
   "A bolder bluff is to convince the town you neutralised a real evil character. They will be reluctant to execute you, but it is riskier.",
   "If you claim to have made the real Demon drunk, you may need to arrange with it that nobody dies at night, or find another explanation for deaths such as a Gossip or Tinker. Late in the game this can tempt the good team to skip executions with few players left, which a Shabaloth or Po can exploit.",
   "A Mastermind or Pukka can claim to have neutralised their own character to lower suspicion. For example, a Pukka's night deaths can be blamed on some other Demon."
  ]
 },
 "professor": {
  "summary": [
   "Once per game, at night, the Professor can bring a dead player back to life.",
   "Choosing a dead Townsfolk revives them.",
   "Choosing a dead Outsider, Minion or Demon does nothing, and the Professor still loses their ability.",
   "A revived player regains their ability, even one they had already used.",
   "A revived Townsfolk may act that same night or wait, depending on whether their ability comes before or after the Professor's in the night order. An ability that only works on the first night, or a 'you start knowing' ability, triggers again straight after the Professor goes back to sleep."
  ],
  "examples": [
   "The Professor chooses a dead player who claimed to be the Tea Lady but was really the Lunatic. No one comes back to life.",
   "The Professor revives the Grandmother, who is then shown a good player's character. At dawn everyone learns that she is alive again, but not that she is the Grandmother.",
   "A drunk Professor picks the Minstrel, who was brought back by the Shabaloth and is alive. The Storyteller shakes their head, so the Professor picks the dead Fool instead. Nothing happens, and the Professor cannot use their ability again."
  ],
  "howToRun": [
   "On every night except the first, wake the Professor. They either shake their head or point to a dead player, then go back to sleep.",
   "If they picked a dead Townsfolk, put the ALIVE reminder on that player and remove their shroud. Wake them later that night if their ability normally needs it; if their ability only works on the first night, wake them right away to use it.",
   "At dawn, after announcing any deaths, announce that this player has come back to life, without giving a reason.",
   "The Professor has now spent their ability, so mark them with NO ABILITY and take away their night token."
  ],
  "tips": [
   "Use your ability early. Evil will want you gone, and early deaths are more likely to be good Townsfolk.",
   "Or hold it for late, if you dare. Reviving a confirmed Townsfolk near the end can upset the evil team, which has fewer places to hide by then.",
   "If your ability fails, your target was evil or an Outsider. Do not jump to the worst conclusion, though, since a confused Zombuul or Lunatic is possible.",
   "Prefer to revive players who died at night rather than by execution. Night deaths were probably chosen by the Demon, so they are likely good.",
   "Revive an executed player if you think the town got it wrong. Success clears an innocent player, while failure confirms the execution was right. You could also plan with a trusted player for them to be executed so you can bring them back.",
   "A successful revival makes you one of the most trusted good players, and the revived player will trust you completely. Use that to rally the good team.",
   "Tell your target your plan in advance. This supports your claim that you are not the Shabaloth, and if they agree but do not come back, that suggests they are evil."
  ],
  "bluffing": [
   "You cannot actually revive anyone, so prepare an explanation for why your ability failed. This makes it a harder bluff than most good characters in Bad Moon Rising.",
   "Say you tested a suspicious player to see whether they were a Townsfolk. This suits a Demon best, since it makes you look good.",
   "Say you targeted a trusted good player. When nothing happens, the town may decide one of you is evil, and will probably believe the trusted player is the good one. This suits a Minion, since getting executed can help.",
   "If the Demon is the Shabaloth and brings a player back, it can look like a Professor revival. Claim the credit, which also helps if the returned player is a fellow Minion.",
   "A good player can claim to be a Professor who has already used their ability. Demons tend to ignore a spent Professor, which can keep the good player alive long enough to use their real ability, such as a Courtier's."
  ]
 },
 "minstrel": {
  "summary": [
   "When a Minion dies by execution, every other player except Travellers immediately becomes drunk, and stays drunk through that night and the following day.",
   "This affects Townsfolk, Outsiders, Minions and Demons alike.",
   "It does not trigger if the Minion dies at night.",
   "A Minion who is already dead cannot die again, so executing a dead Minion does not trigger the Minstrel.",
   "If a Minion is executed but does not die, the Minstrel does not trigger.",
   "If the Minstrel is drunk or poisoned when a Minion dies by execution, nothing happens."
  ],
  "examples": [
   "On day one the Pacifist is executed. They are not a Minion, so the night goes ahead as normal.",
   "On day two the Judge has the Godfather executed. Everyone, including the Demon, is drunk that night, so nobody dies.",
   "On day three a Minion protected by the Devil's Advocate is executed, but the Devil's Advocate is still drunk, so the Minion dies and the Minstrel triggers again.",
   "The Assassin is executed and everyone becomes drunk; the next day the Godfather is executed and everyone is drunk again, so the Demon cannot kill on either night. The day after, an evil Apprentice Mastermind is exiled, which does not trigger the Minstrel because exiling a Traveller is not an execution, so everyone is sober that night.",
   "The Assassin dies during the day and everyone becomes drunk. The next day the Zombuul is executed and dies for the first time, and good wins because the drunk Zombuul has no ability to save it."
  ],
  "howToRun": [
   "If a Minion dies by execution during the day, make every other non-Traveller player drunk and place the EVERYONE IS DRUNK reminder in the middle of the left side of the Grimoire.",
   "At dusk the following day, everyone sobers up, so remove the reminder."
  ],
  "tips": [
   "Your ability gives reliable information: if anyone dies at night after an execution, the executed player was not a Minion. Since executing the Demon usually ends the game, an executed player in a game that continues was probably good. The Zombuul and the Mastermind are exceptions.",
   "Executing a Minion means nobody dies that night, but a quiet night does not prove your ability fired. The Exorcist, the Innkeeper or a Po saving up can also prevent deaths, so look for signs that other abilities malfunctioned, such as odd results for the Chambermaid or Gambler. Also remember the Pacifist and the Devil's Advocate can keep executed players alive, and the Tinker will not die randomly that day.",
   "Push for more executions. More executions mean more chances to hit a Minion, removing dangerous Minions like the Assassin or Mastermind early is worth the risk, and the guaranteed safe night after a successful hit is a strong reason to be aggressive.",
   "Demons may underrate you and go after bigger threats first, such as the Exorcist or Tea Lady, so you may outlive other unprotected Townsfolk and have time for Minions to fall.",
   "A sharp evil team may still target you early, especially if the good team is closing in on Minions. Hiding your role for a few days can catch them off guard, and a sudden death may hint that you were close to exposing a Minion they wanted to protect."
  ],
  "bluffing": [
   "The Minstrel is an easy passive claim to hide behind; just remind people of it now and then. Good players can also use it to cover a real role such as the Exorcist.",
   "At least once per game, have the Demon skip a night kill. If nobody else dies, it looks like the Minstrel fired. Doing this after a suspicious player's execution strengthens suspicion of them and convinces the town they were drunk, which throws off night information roles like the Exorcist, Chambermaid, Gambler and Moonchild.",
   "If you claim Minstrel and an evil teammate is executed, having the Demon kill as normal that night suggests the executed player was good. You may not need to say anything more.",
   "Encourage executions of anyone other than yourself and your Demon.",
   "If you are the Demon and a real Minstrel is in play, occasionally skip a kill. The Minstrel may then think a Minion was executed when it was a Townsfolk, making that Townsfolk look evil, and good players who think they were drunk will be misled too."
  ]
 },
 "tealady": {
  "summary": [
   "If both of the Tea Lady's living neighbours are good, neither of them can die. The Demon, the Godfather and the Gossip cannot kill them, and if executed they survive. Only the Assassin can kill a protected neighbour.",
   "The Tea Lady's neighbours are the nearest living player in each direction around the circle; dead players are skipped.",
   "If either living neighbour is evil, or both are, the Tea Lady protects nobody. If an evil neighbour dies and the Tea Lady now has two good living neighbours, both become protected."
  ],
  "examples": [
   "The Tea Lady starts between the Mastermind and a good Goon. The Mastermind is executed, so her neighbours become the good Goon and the Courtier, and when the Demon attacks the Courtier, they survive. Later the Goon turns evil, and the Demon's next attack on the Courtier kills them.",
   "The Tea Lady's living neighbours are a good Matron and a good Judge. The Matron is exiled but stays alive."
  ],
  "howToRun": [
   "When both living neighbours are good, place the Tea Lady's CANNOT DIE reminders on them; when either is evil, remove the reminders. Keep these up to date at all times, including when a player's alignment changes.",
   "A marked player who would die stays alive. If a marked player is executed, announce that the execution happened but that they survive, without saying why."
  ],
  "tips": [
   "Revealing early can help coordinate executions and confirm two good neighbours, but makes you a target for the evil team. Staying quiet makes your information harder to confirm, but helps you survive and may trick the Demon into wasting a kill on a protected neighbour.",
   "Executing your neighbours is a quick test: if they survive, your ability is probably why. Avoid testing players who already survive execution, such as the Sailor or the Fool, since they muddy the result. Watch for a Devil's Advocate making an evil neighbour look protected, and for the Pacifist, since the Storyteller might spare a good executee.",
   "If you stay quiet, the Demon may attack your good neighbours. If you have an evil neighbour, a neighbour's death will reveal it, and you can then come forward. This works especially well against a Zombuul that fakes an early death.",
   "Encourage your neighbours to work with you. Once they prove they are good, your ability protects them reliably, which matters most in small games where executions are precious.",
   "When a neighbour dies you gain a new one, so adjust your approach. The odds of having an evil neighbour rise as the game goes on, so in the final days assume one of your neighbours is evil unless you have strong evidence otherwise."
  ],
  "bluffing": [
   "If both of your living neighbours are good, try to get one or both of them executed, since the good team will want to test their alignment anyway. Keep this up for as long as you have good living neighbours.",
   "If one or both of your neighbours are evil, play safe and argue for keeping them alive. The good team cares more about killing the Demon than about random executions, so you have some leeway.",
   "Time your reveal carefully: too early, and people will wonder why you have survived four or five Demon attacks; too late, and they will suspect you stayed silent on purpose. Aim for the middle.",
   "With a Devil's Advocate, have them protect one of your living neighbours and then get that player executed the next day, so it looks like your ability saved a good player. Only do this if you want to look good, because a town that believes you and both neighbours will want to execute everyone except the three of you.",
   "If the town believes you are the Tea Lady, steer executions to suit you and avoid getting closer to the Demon: push executions clockwise if the Demon sits counterclockwise from you, and counterclockwise if it sits clockwise."
  ]
 },
 "fool": {
  "summary": [
   "The first time the Fool would die, for any reason, they survive instead. They are not told that their ability saved them.",
   "If some other character's ability protects the Fool, the Fool's own ability is not used up. It is only spent when the Fool would genuinely have died."
  ],
  "examples": [
   "On day one the Fool is executed and survives. On day four they are executed again and this time they die.",
   "The Demon attacks the Fool, who survives, so nobody dies that night. The next day the Judge has the Fool executed, and the Fool dies.",
   "The Demon attacks the Fool while the Tea Lady protects them, so the Fool lives and keeps their ability. After the Tea Lady dies, the Demon attacks the Fool while the Innkeeper protects them, and again the ability is kept. After the Innkeeper dies, the Demon attacks once more; the Fool survives but spends their ability, so the next death will kill them."
  ],
  "howToRun": [
   "If the Fool would die, they stay alive instead, unless they are drunk or poisoned, in which case they die.",
   "If the Fool is executed, announce that the execution happened but that they survive, without saying why.",
   "Either way, the Fool has now spent their ability, so mark them with the NO ABILITY reminder."
  ],
  "tips": [
   "In Bad Moon Rising, where deaths pile up, the Fool can feel safer because their ability spares them once. Still play actively, since bluffs can waste Demon kills while shielding good teammates.",
   "Your ability only works once. You can count on it for long-term survival, or bait the Demon by bluffing as an Exorcist or Courtier, which works especially well against a Po or Shabaloth that wins by killing fast.",
   "Your ability is most useful at night, soaking up a Demon kill or another reckless death. Being safe from one execution is no reason to rush to the gallows.",
   "If the good team suspects you, volunteering for execution can suggest you are genuine. It is not proof, since a well-timed Devil's Advocate can produce the same result, but it may calm the town and fend off an overeager Exorcist or Chambermaid.",
   "Watch the pattern of night deaths. If the usual number suddenly drops, a Shabaloth may have attacked you and failed.",
   "A good player who wants to avoid night kills can have you claim their character for them, so that if the Demon attacks you, the real player survives.",
   "If you die early or unexpectedly, consider an Assassin, who ignores protection, or a Pukka, whose poison stops your ability working. Also rule out the Sailor's effect.",
   "Other characters can also keep you alive, including the Tea Lady, Innkeeper, Pacifist and Devil's Advocate. Make use of any extra protection you can get."
  ],
  "bluffing": [
   "As a good player, bluffing as the Fool is very useful. Exorcists, Chambermaids, Courtiers, Innkeepers and others all benefit when the Demon attacks someone else, and most Demons avoid attacking a Fool.",
   "As an evil player, the Fool is an easy backup bluff. You can even claim the Fool alongside another character, since the evil team will not know which claim is real.",
   "Inexperienced players may want to execute a claimed Fool to test the claim. This sometimes works, but executing a real Fool wastes their protection, so the Demon's next kill often lands on a good player. If others push for it, argue that the Fool's ability is best used at night.",
   "A Devil's Advocate can fake a Fool surviving execution, letting a bluffer survive one execution, but the timing must be coordinated.",
   "Evil players should not kill a teammate who is pretending to be the Fool at night. Killing a Minion can help convince the town they were good, but killing a fake Fool does the opposite."
  ]
 },
 "pacifist": {
  "summary": [
   "The Pacifist may stop executed good players from dying. The Storyteller decides whether each executed good player dies or survives.",
   "The town only learns the outcome, never the reason: they are told the execution happened but the player did not die.",
   "An executed player who survives still counts as the day's execution, so no further nominations can take place."
  ],
  "examples": [
   "Dan, the Innkeeper, is executed but survives because of the Pacifist.",
   "The Pacifist is in play and good is winning. Across seven days, five good players are executed, and the Pacifist never saves any of them.",
   "The Pacifist is in play and evil is winning. The Lunatic is executed and survives. The next day the good Professor is executed and dies because the Pacifist is drunk. The day after, a good Bishop is exiled and dies, since exile is not execution. The following day the Pacifist is executed and survives thanks to their own ability."
  ],
  "howToRun": [
   "When a good player is executed, announce either that they die or that they survive, without giving a reason. Then move on to night, since that was the day's one execution either way.",
   "Triggering the ability about once per game is usually right, though you may use it more if it suits the game. Occasionally, to make the Pacifist look suspicious, you may choose never to trigger it."
  ],
  "tips": [
   "Stay hidden at first. Because you can save good players, evil will want you dead quickly, so pose as something weaker like the Fool or the Goon until you have a strong reason to come out.",
   "You will need to reveal eventually, but how is up to you. You could quietly tell one completely trusted good player early, so they recognise your ability when it saves someone; otherwise play carefully until you die or the game is late enough that people need to know.",
   "Your ability gets stronger later in the game, so try to survive as long as is reasonable. The Storyteller is more likely to save someone at a climactic moment than during the first day's frenzy.",
   "Wait for your ability to fire before revealing. An unexpected save convinces the town you are real, whereas an early claim followed by a save may look like a trick.",
   "Do not assume every survival was your doing. The Sailor, the Fool or a Tea Lady's neighbour may be the reason, and claiming too soon makes you a target, especially early on.",
   "The Devil's Advocate is a big danger to you: it can mimic your ability to protect evil allies, and that Minion often bluffs as the Pacifist. If you suspect one is in play, tread carefully and avoid giving the good team reasons to become paranoid."
  ],
  "bluffing": [
   "Either keep quiet at first or keep the Pacifist as a backup claim. Many bluffers wait several days before claiming, which looks normal, and you can switch to it later if your first bluff is failing or you are under pressure.",
   "When an executed player survives, claim the Pacifist straight away. You will look trustworthy while the town works out why the player lived, and even if they find the real cause, such as a Fool, Tea Lady, Devil's Advocate or Sailor, your claim still holds up.",
   "If you reach the end and nobody was ever saved, you can blame the Storyteller for not using the ability. This is uncommon but reasonable when good is clearly ahead. If you are a Minion who wants to be executed on the last day, skip this argument or make it badly."
  ]
 },
 "goon": {
  "summary": [
   "The Goon is shielded from other characters' night abilities but keeps changing sides.",
   "Each night, the first player to choose the Goon with their ability becomes drunk straight away, so their ability fails that night and the following day.",
   "Anyone else who chooses the Goon later that same night is unaffected.",
   "Only a player's own choice counts. Being picked by the Storyteller, for example as the Grandmother's Grandchild, does not trigger the Goon.",
   "When the Goon makes a player drunk, the Goon switches to that player's alignment, even if the chooser was already drunk or poisoned.",
   "If the Assassin kills the Goon, the Goon dies and is evil."
  ],
  "examples": [
   "The Courtier chooses the Goon. The Courtier becomes drunk and the Goon becomes good.",
   "On the first night the Shabaloth attacks the Goon and then the Gossip. Choosing the Goon made the Shabaloth drunk, so nobody dies, and the Goon becomes evil.",
   "On the second night the Shabaloth attacks the Gambler and then the Goon. The Gambler dies, the Shabaloth becomes drunk again, and the Goon survives and stays evil.",
   "The Chambermaid checks the Goon and the Minstrel. Choosing the Goon made the Chambermaid drunk, so the number they learn is wrong.",
   "The Tea Lady sits between a good Goon and the Tinker. The Tinker is executed but survives. The next day the Goon has turned evil, so when the Tinker is executed again, they die."
  ],
  "howToRun": [
   "At night, when a player uses their ability on the Goon and nobody already has the Goon's DRUNK reminder, put that reminder on the player.",
   "Resolve the rest of that player's ability as normal, then put them to sleep.",
   "If that player's alignment differs from the Goon's, turn the Goon's token to match: upright for good, upside down for evil. Wake the Goon, give them a thumbs up or thumbs down to show their new alignment, and put them back to sleep.",
   "At the following dusk the player sobers up, so remove the DRUNK reminder."
  ],
  "tips": [
   "Your team stays uncertain until late in the game. Keeping quiet, bluffing and tracking your alignment changes can give you valuable information.",
   "Revealing early invites both teams to compete for you, which can deter attacks, but a bloodthirsty town may execute you in case you are evil. You can argue that a dead Goon is stuck on its alignment forever, while a living one can still turn good.",
   "You rarely die at night, because other abilities, including the Pukka's, break down when they choose you. The Assassin is the main exception.",
   "Late in the game your current alignment usually shows which way your team is heading. If you are good, reveal and share what you know: your alignment changes can expose failed abilities and evil players' bluffs. Push for the Demon to be found quickly, since evil can flip you back.",
   "If you are evil late in the game, sow confusion by bluffing any character, or act as a hidden extra evil vote, and try to find your fellow evil players so you can coordinate."
  ],
  "bluffing": [
   "The Goon is a tricky bluff, since good players often kill a Goon that reveals early in case it turns evil. Staying quiet lets you watch the deaths and which characters act at night, making your later claims more convincing.",
   "Each turn to evil usually lines up with a night with fewer deaths, so choose those nights carefully. Track which good players say they chose you so your claimed switches to good hold up. You can ask good players to choose you, or claim a switch after someone says they chose you.",
   "A riskier line is to claim to be an evil Goon early and a good Goon later. An executed evil Goon stays evil for good, so the town may prefer to keep an evil Goon alive in the hope it turns; early on, executing a good Goon can even help the good team."
  ]
 },
 "lunatic": {
  "summary": [
   "The Lunatic is an Outsider who believes they are the Demon. Like the Drunk, they do not know their true character or alignment.",
   "Each night they are woken to attack as if they were the Demon, but their choices do nothing because they have no Demon ability.",
   "On the first night they are shown three bluffs and a number of Minions, but this information may be false.",
   "The real Demon learns which players the Lunatic chose each night.",
   "Jinx with the Mathematician: the Mathematician learns whether the Lunatic attacked a different player than the real Demon did."
  ],
  "examples": [
   "A Lunatic who thinks they are the Shabaloth wakes every night to choose two players, and neither of them dies.",
   "A Lunatic who thinks they are the Zombuul rarely wakes to attack. The real Zombuul, posing as a Minion, often attacks the same players the Lunatic picks to keep the illusion going."
  ],
  "howToRun": [
   "During setup, put both the Lunatic and the Demon tokens in the bag. Once all tokens are back in the Grimoire, swap the positions of those two tokens.",
   "On the first night, wake the Lunatic and treat them as the Demon. Show THESE ARE YOUR MINIONS and point to as many players as there are Minions in play; these can be any players. Show three good character tokens as bluffs, which may include characters that are in play.",
   "On the first night, when waking the real Demon, show YOU ARE and their Demon token, then show THIS PLAYER IS with the Lunatic token and point to the Lunatic.",
   "Each night, before the Demon wakes, wake the Lunatic as though they were the Demon and put a CHOSEN reminder on each player they pick, then put them to sleep. When the real Demon wakes, point to the Lunatic, show the Lunatic token, and point to the players the Lunatic chose; the Demon then acts as normal.",
   "If you want the Lunatic to believe they are a particular Demon different from the real one, put two Demon tokens in the bag and replace one of them with the Lunatic token once both are in the Grimoire."
  ],
  "tips": [
   "Drawing a Demon token is exciting, but you may turn out to be the Lunatic.",
   "The Lunatic is an unusual Outsider. Assume you are the real Demon and only start doubting when things do not add up, such as your kills failing while others die: for example, only one of a Shabaloth's two targets dies, or a Zombuul sees both an execution and a night kill.",
   "The Demons in Bad Moon Rising behave very differently, so study why kills succeed or fail. Perhaps an Innkeeper is interfering, or the real Demon is ignoring your choices.",
   "Talk to your supposed Minions. Real Minions will know you are their Demon, but if you are the Lunatic they could be anyone, so suspicious looks, pushback or denial suggest something is wrong.",
   "Your three bluffs could be anything. If one of those characters turns out to be in play and acts accordingly, for example the Tea Lady's effect showing up around the circle when you were told she was a safe bluff, rethink who you are.",
   "If the game carries on after you die, you are very likely not the Demon. Still, a Zombuul gets an extra life and a Mastermind can extend the game, so do not jump to conclusions.",
   "Once you realise you are the Lunatic, you can still help the good team with your vote and your voice.",
   "Do not come out immediately, since the good team may be suspicious or execute you. While evil believes you are still fooled, the Demon's choice of kills can reveal who they are really protecting or targeting.",
   "Tell the town as soon as you suspect you are the Lunatic. This helps pin down the true Outsider count and corrects any false information you have spread."
  ],
  "bluffing": [
   "Act like a different Demon for a while before 'realising' you are the Lunatic. This works even if your bluff overlaps with a good character that is in play.",
   "Show real emotion, such as a sudden moment of realisation, rather than announcing it flatly.",
   "Lay the groundwork by privately asking good players whether they are your Minions. They will deny it, which later makes your Lunatic claim more believable.",
   "Alternatively, name your actual Minions and claim that they denied being your Minions.",
   "When describing your nightly attacks, you can say you targeted the same players as the Demon or different ones.",
   "If you are a Minion and your real Demon asks you to confirm your role, you may lie. If the Minions deny it, the Demon may become convinced they are the Lunatic and argue it sincerely, and you can reveal the truth later once they have convinced the good team."
  ]
 },
 "tinker": {
  "summary": [
   "The Tinker is an Outsider whose death can come at any moment, with no in-game cause needed.",
   "Whenever the Storyteller likes, they may decide the Tinker dies.",
   "As with other deaths, the Tinker's own ability cannot kill them while something is protecting them from dying."
  ],
  "examples": [
   "On day three, with nothing happening to her, Priya the Tinker simply drops dead.",
   "One night the Demon attacks a different player, yet the Tinker is among the dead at dawn as well.",
   "The Tinker is one of the two good neighbours of a Tea Lady, so while that protection holds, the Tinker's ability cannot kill them.",
   "The Demon goes for the Tinker but an Innkeeper keeps them safe that night. Some time later the Innkeeper dies, and the Storyteller decides the Tinker dies too."
  ],
  "howToRun": [
   "At any point you may decide the Tinker dies. If it happens in the day, say so straight away. If it happens at night, put a DEAD reminder on the Tinker and include them in the dawn announcement without saying what killed anyone.",
   "A sudden daytime death is permitted, but a night death tends to be more interesting, because the town cannot tell whether the Tinker's ability or something else did it.",
   "You are also free never to kill the Tinker at all, which tends to make the Tinker look quite suspicious.",
   "Do not use the Tinker's death to decide the game. The players should win or lose by their own choices, not because the Storyteller removed someone."
  ],
  "tips": [
   "Your life is entirely in the Storyteller's hands and can end in an instant, so avoid giving them a motive to take you out at a moment that hurts the good team.",
   "Once you are dead, especially after a night death, tell the town you were the Tinker. The Storyteller may have used your death to make evil look stronger, for instance to suggest the Demon still struck despite an Exorcist, or to make a Pukka look like a Shabaloth; knowing this, an Exorcist might choose the same player again.",
   "Now and then you may die in plain sight during the day. Since nothing else causes that kind of non-execution day death, the town will know you were good and can keep trusting you as a ghost.",
   "In a balanced game your death usually has a purpose, and so does being kept alive. If you are still standing late in the game, consider whether you are one of the last good players left.",
   "Stay on good terms with the Storyteller; the page jokes that most can be talked into mercy with a large enough bribe."
  ],
  "bluffing": [
   "The bluff is easy right up until people wonder why you have not died yet, so an actual death strengthens it. Minions, the Zombuul, or a Demon with a Mastermind in play can afford to die, ideally at night, to make the claim look real.",
   "If you die in the night, pin it on your claimed Tinker ability. This leaves the town unsure which Demon is active and whether other death-causing characters, such as the Gambler, Gossip or Grandmother, are involved.",
   "If you live a long time, say the Storyteller is keeping you alive on purpose, which makes the claim seem less odd. Storytellers do occasionally do this for fun.",
   "A fair Storyteller is unlikely to randomly kill the Tinker with only three players left, so you can argue that the town should leave you alive to the end.",
   "If the real Tinker starts to suspect you, switch bluffs. Should the Storyteller kill the real Tinker during the day, your claim is exposed, so have a fallback ready."
  ]
 },
 "moonchild": {
  "summary": [
   "When the Moonchild dies, they curse a player, and that player may die as well.",
   "The Moonchild must make their pick soon after finding out they died, which is either at their execution or when the Storyteller announces the night's deaths at dawn. They may talk it over with the group before choosing.",
   "If the chosen player is good, that player dies that night. If the chosen player is evil, nothing happens.",
   "An evil player pretending to be the Moonchild should be allowed to act out the choice as if the ability were real.",
   "The Storyteller is not required to prompt the Moonchild. The player must remember to make the choice themselves, and deliberately not choosing counts as cheating.",
   "What matters is the Moonchild's state that night, not when they choose: if they were drunk or poisoned while choosing but sober and healthy that night, the chosen player dies; if they chose while sober and healthy but were drunk or poisoned that night, the chosen player lives.",
   "If the Goon was good at the time the Moonchild picked them, the Goon dies, whatever alignment the Goon has by nightfall."
  ],
  "examples": [
   "The Pukka kills the Moonchild. The following morning the Moonchild curses the Exorcist, who then dies that night.",
   "With the Pacifist in play, the Moonchild is executed but does not die. Since there was no death, no curse is made.",
   "The Shabaloth eats the Moonchild, who picks the Assassin; the Assassin lives. The Shabaloth later brings the Moonchild back, then eats them again a few nights on, and this time the Moonchild picks the Gossip, who dies."
  ],
  "howToRun": [
   "When you announce that the Moonchild has died, they pick any living player. If that player is good, put a DEAD reminder by their token; they die that night.",
   "If a newer player does not realise they now have to choose, quietly remind them in private."
  ],
  "tips": [
   "Try not to die if you can avoid it, because your death drags another good player down with you. Claiming a sturdy character like the Fool or Goon can discourage the Demon, and quietly telling good players what you really are can head off an execution; otherwise keeping quiet until needed is safest.",
   "Dying can still be useful, particularly early, because a curse that kills proves its victim was good. Agree on the choice beforehand, and if you are under suspicion you can even offer to be executed to earn trust, bearing in mind that a Zombuul or Devil's Advocate can muddy this.",
   "Curse someone you believe is good. If they die, their information is probably sound, and if the town trusts you, it will trust them too.",
   "Curse someone you think is evil. This can add a crucial kill before a heavy night, such as when a Po has charged up. If they survive and you were sober, that is a good sign they are evil.",
   "Anyone who cannot die or is protected at night, such as the Sailor, the Fool, or a player covered by a Tea Lady or Innkeeper, will survive the curse. Work around them, or pick one on purpose if you want to keep the death count down.",
   "If a Godfather is in play, they may also kill on the night you die, so factor in that extra death. A Godfather could also trick you into thinking your curse hit a good player when they actually killed an evil Minion."
  ],
  "bluffing": [
   "Make the good team reluctant to execute you by warning that someone else will die if they do. This works best when few players are left.",
   "Say exactly who you would curse, for example a player claiming to be the Innkeeper. Their allies will be less keen to vote you out.",
   "Claiming to be the Moonchild once you are dead can work well, especially if you kept quiet while alive. Making a show of the curse pulls attention away from more important information.",
   "If you curse a good player, arrange with your team for that player to survive the night, so they look evil the next day and may be executed.",
   "If you curse an evil player, arrange for that player to die that night so they look good. It costs an evil player but can badly mislead the good team."
  ]
 },
 "godfather": {
  "summary": [
   "The Godfather is a Minion who gets revenge when the town executes Outsiders.",
   "Whenever an Outsider is executed and dies, the Godfather picks one player to die that night.",
   "Only Outsiders who die during the day count; an Outsider dying at night does not trigger the ability.",
   "Having a Godfather in play adds one Outsider to the game or takes one away.",
   "The Godfather begins the game knowing which Outsiders are in play.",
   "Even if two Outsiders die on the same day, the Godfather still gets only one kill that night."
  ],
  "examples": [
   "Marcus, the Godfather, learns the Lunatic and Moonchild are in play and claims to be the Tinker. On day three the Lunatic is executed; that night the Demon kills the Minstrel and Marcus kills the Pacifist.",
   "The Tinker is executed but stays alive thanks to the Devil's Advocate, so the Godfather gets nothing. The next day the Tinker dies to their own ability; that night the Demon kills someone and the Godfather kills themself to appear good."
  ],
  "howToRun": [
   "While setting up, before tokens go in the bag, either swap a Townsfolk out for an extra Outsider or swap an Outsider out for an extra Townsfolk.",
   "On the first night, wake the Godfather, show them the token of every Outsider in play, and send them back to sleep.",
   "If an Outsider dies during the day, give them the DIED TODAY reminder. That night, wake the Godfather to point at any player, then put them to sleep; the chosen player dies and gets a DEAD reminder."
  ],
  "tips": [
   "The Storyteller chooses whether you add or remove an Outsider. Those good Outsiders are your route to an extra night kill, but only if you can talk the town into executing them.",
   "Knowing the Outsiders gives evil valuable information. A known Lunatic will probably stay hidden, letting you pose as an extra Outsider, and a known Goon may be worth winning over to evil rather than letting them die.",
   "If there is one Outsider fewer than the base count, you can claim to be the missing one. Players often do not check the exact number, which also makes this a strong claim for the Demon.",
   "If there is one Outsider too many, persuade the town there is no Godfather and that one of the Outsiders is secretly evil. This keeps them guessing about the Minions, including the Mastermind, and may lead them to execute more Outsiders, giving you free kills.",
   "Get Outsiders executed by whatever means you can. Each one removes a good player, can set off characters like the Moonchild, and gives you an extra kill that can power a well-timed evil push.",
   "Agree targets with the Demon so you do not both go for the same player and waste a kill. Several deaths in one night also make the good team more likely to panic.",
   "You can deliberately choose a player who is already dead to hide the extra kill. This makes it look like no Godfather is acting, and holding the kill for a better moment can be deadlier."
  ],
  "fighting": [
   "Count the Outsiders. If there is one more or one fewer than the setup predicts, either a Godfather is in play or an Outsider is lying. Goons and Lunatics may conceal themselves, which makes early counts harder.",
   "If you know a Godfather is in play and there is only one Minion, the other Minions are absent. Outsider claimants are then probably good, and you need not worry about a Mastermind or Devil's Advocate.",
   "When you suspect a Godfather, think twice before executing Outsiders. Each such execution loses a good player and may cost one or more additional good players that night.",
   "In Bad Moon Rising, knowing which Minions are present matters a great deal. After an Outsider is executed, count the night's deaths; an extra death or a normal count both tell you something. First rule out the Gambler, Gossip and Tinker, since they can also add deaths."
  ]
 },
 "devilsadvocate": {
  "summary": [
   "The Devil's Advocate is a Minion who rescues players from execution.",
   "Each night they pick one player to shield. If that player is executed the next day, the execution still counts but the player does not die.",
   "They cannot pick the same player on two nights in a row, whether or not that player actually needed saving. They also cannot pick a Zombuul that is registering as dead."
  ],
  "examples": [
   "The Devil's Advocate shields themself. The next day they are executed and survive.",
   "The Devil's Advocate shields the Zombuul, which is then executed. The execution stands but the Zombuul lives, so its life token stays face up. When the Zombuul is executed again the following day, it registers as dead.",
   "The Devil's Advocate shields the Grandmother, who survives her execution. Later they shield the Tinker, who is executed and survives that, but the Storyteller kills the Tinker anyway with the Tinker's ability. Later still they shield the Moonchild; the Judge forces the execution through, and the Moonchild still survives."
  ],
  "howToRun": [
   "Each night, wake the Devil's Advocate so they can point to a player, then send them back to sleep and put the SURVIVES EXECUTION reminder by the chosen player.",
   "If that player is executed, announce the execution but say they are still alive, and do not give a reason."
  ],
  "tips": [
   "Your role undercuts the town's main tool: nominated players can be executed and still walk away. With good timing you can blunt the good team's primary way of finding the Demon.",
   "Shield your Demon, above all when the town is pushing to execute them. Since you cannot cover the same player twice running, timing is everything, and missing the day the town is out for blood can lose the game.",
   "If you make it to the final day, plan to have your Demon covered. Watch out for a living Minstrel or Innkeeper, who could let the good team execute you and shut down the Demon at the last moment.",
   "Shield yourself and the other Minions, because more living evil players helps. This matters most with a Mastermind or an Assassin who has not used their kill yet. Plan your protection around who the good team is targeting.",
   "Shield good players you expect to be executed. Their survival makes them look suspicious, particularly if you are under suspicion, and a well-timed save plus some whispering or general paranoia can turn the town on them.",
   "You can pose as a good character that stops executions, like the Tea Lady, Sailor or Pacifist. The Pacifist is the easiest, because it triggers at random and the town cannot test you by executing the same player again."
  ],
  "fighting": [
   "When an executed player survives, work out why: a Tea Lady, Pacifist, Fool or Sailor are possible causes. If they seem good, keep them alive; if they seem evil and protected by the Devil's Advocate, execute them again later.",
   "Execute a suspicious survivor on the following day. Because the Devil's Advocate cannot shield the same person twice in a row, this gets around them.",
   "If an evil-seeming player pushes hard for a particular execution, hold off a day and execute the target then. The Devil's Advocate wants their shielded player executed, so waiting avoids the protection while still letting you execute who you want.",
   "Once you have found the Devil's Advocate, go after them before the Demon if you can. Some Minions can be ignored, but this one has to die for good to win."
  ]
 },
 "assassin": {
  "summary": [
   "The Assassin is a Minion who can kill players the Demon cannot reach.",
   "Once in the game, at night, they pick a player who dies, even if some ability would normally keep that player alive.",
   "Drunkenness and poisoning interfere with the Assassin's ability in the usual way.",
   "If the Assassin targets the Goon, the Goon dies and also turns evil."
  ],
  "examples": [
   "For three nights the Assassin wakes and passes. On the fourth they target the Fool, who still has their ability but dies anyway and stays dead.",
   "A Tea Lady sits between two good players. The Assassin targets one of those neighbours, who dies despite the Tea Lady's protection.",
   "The Minstrel is in play and the Mastermind is executed. The Assassin then targets the Moonchild, who survives because the Minstrel has made the Assassin drunk.",
   "The Courtier has made the Assassin drunk, and the Assassin targets the Goon. With no working ability, the Assassin fails to kill, but the Goon still turns evil."
  ],
  "howToRun": [
   "On every night except the first, wake the Assassin. They either shake their head or point at a player, then go back to sleep.",
   "If they chose someone, that player dies and gets a DEAD reminder; nothing can stop this unless the Assassin currently has no ability, for instance because they are drunk or poisoned. Then mark the Assassin NO ABILITY and remove their night token so they are not woken again."
  ],
  "tips": [
   "Few Minions hold this kind of power over who lives and dies. No protection saves your target, so enjoy the fear you cause, and do your best not to get yourself made drunk.",
   "Aim at players the Demon cannot get to: someone the Exorcist is blocking the Demon from, someone the Innkeeper is protecting, or the Pacifist. You can also remove a troublesome Sailor.",
   "Your kill can disguise which Demon is in play. Killing on a night the Demon cannot act can mislead the town, imitate the delayed death of a Pukka, or pad out the death count before a Po strikes.",
   "Agree targets with the Demon, especially multi-kill Demons like the Shabaloth or Po, so you do not waste your one kill on the same player.",
   "If you have no clear target, you can kill yourself or another evil player so they look good, since night deaths are usually assumed to be good players. For example, killing yourself while an Innkeeper says they protected you makes that Innkeeper look like a liar."
  ],
  "fighting": [
   "The good team cannot stop the Assassin, as no protection works against the kill, whether from the Innkeeper, Tea Lady, Fool, Sailor or Goon. The best you can do is spot the kill and deal with what follows. Unlike the Godfather, the Assassin gets only one kill per game."
  ]
 },
 "mastermind": {
  "summary": [
   "The Mastermind is a Minion who can still bring evil victory after the Demon has died.",
   "If the Demon dies by execution, the game keeps going and nobody is told the Demon is dead. On the following day, if a good player is executed, whether or not they actually die, evil wins; if an evil player is executed or no one is, good wins.",
   "A dead Demon cannot attack and loses its ability as normal, but every other character's ability works as usual during the extra night and day.",
   "If the Demon dies with only two players alive, play still continues for one more day. Two living players does not hand evil the win, and the Demon's death does not hand good the win, because the Mastermind's ability overrides the usual rules."
  ],
  "examples": [
   "The Shabaloth dies. The next day the Professor is executed and dies, so evil wins.",
   "The Po dies. The next day the Godfather is executed but lives thanks to the Devil's Advocate. Since an evil player was executed, good wins.",
   "The Zombuul is executed and seems to die, but this does not end the game, so the Mastermind's ability does not kick in. When the Zombuul is executed a second time and truly dies, the ability triggers and play goes on for one more day.",
   "With three alive, the Demon dies. The next day, with two players alive, the good team chooses not to execute. When night falls, two players are alive but the Demon is dead, so good wins."
  ],
  "howToRun": [
   "If the Demon is executed and dies in a way that would normally end the game, carry on. Put a shroud on them as normal and do not reveal that the Demon is dead.",
   "On the next day, if a good player is executed, announce that evil has won. If an evil player is executed or nobody is, announce that good has won."
  ],
  "tips": [
   "You are the Minion who carries on the Demon's plan after it falls, giving evil a second shot. The aim is to outlast everyone, your own team included, without exposing yourself.",
   "Survival is everything, because your ability is evil's fallback and is useless if you are dead. Agree a bluff with the Demon and earn good players' trust with a role that does nothing at night, like the Pacifist, Tea Lady or Minstrel.",
   "Timing matters. The good team can beat you by simply not executing if they think the Demon is gone, so try to get the Demon executed when nobody expects a Mastermind, usually early. In Bad Moon Rising a Demon may die on day one, which can work in your favour.",
   "Push the town to execute every day, so the habit continues after the Demon is gone. Argue that executions produce information and that the town cannot afford to waste chances; this also makes you look trustworthy.",
   "Convince the good team a different Minion is present. You might act like a Godfather by claiming Outsider, blame strange deaths on an Assassin rather than a Gambler, Gossip or Tinker, or explain a surprising survival as the Devil's Advocate. If the town thinks there is no Mastermind, they are more willing to make that last execution.",
   "Lull the good team by having the Demon and other Minions skip kills for a night or two. Once they learn that executing after a quiet night is safe, they are more likely to do so after the quiet night that follows the Demon's death.",
   "After the Demon is executed, try to produce a death that night: nudge the Assassin, coax the Gambler into guessing your character, get the Gossip to say something true, or ask the Storyteller to kill the Tinker. If the town believes a Demon killed overnight, they are more likely to execute again."
  ],
  "fighting": [
   "In Bad Moon Rising the other Minions tend to reveal themselves: the Devil's Advocate keeps executed players alive, and the Assassin and Godfather add night deaths. If none of these signs appear, a Mastermind may not be in play, and you can be less careful with executions.",
   "If you cannot find any trace of a Devil's Advocate, Godfather or Assassin, assume a Mastermind might be present.",
   "After a night with no deaths, be very cautious about executing, or skip it. Night deaths usually mean the Demon is still alive, though a Zombuul can break this pattern. If no one died, ask yourself whether yesterday's executed player was the Demon.",
   "A dead Mastermind can do nothing, so execute plenty of players to try to catch the Mastermind before the Demon. Find likely Minions early and move quickly, because the longer the Mastermind lives, the more danger the good team is in."
  ]
 },
 "pukka": {
  "summary": [
   "The Pukka's victims are poisoned first and only die later.",
   "When the Pukka attacks, the chosen player is poisoned at once. On the following night, just after the Pukka makes its next attack, that earlier victim dies.",
   "Unlike other Demons, the Pukka acts on the first night.",
   "The Exorcist can stop the Pukka from waking to poison anyone. The Innkeeper can prevent the Pukka's kill on a poisoned player, which also clears that player's poisoning.",
   "If the Pukka is drunk when it chooses, its target is not poisoned and so will not die the next night.",
   "If the Pukka was sober when it chose last night but is drunk tonight, the earlier victim does not die yet. Once the Pukka is sober again, the poison resumes and that player dies at night."
  ],
  "examples": [
   "The Pukka poisons the Chambermaid, who gets false information that night and dies the night after.",
   "The Pukka poisons the Fool, who is executed the next day and dies because their ability is gone. No one dies that night, and the Pukka poisons the Gossip. The next night the Pukka is drunk and its attempt on the Tinker fails. The night after, with the Pukka sober again, the Gossip dies.",
   "The Pukka poisons the Pacifist. The next night the Exorcist picks the Pukka, so it does not wake. The Pacifist still dies, but the Pukka makes no new attack.",
   "The Moonchild is executed, dies and curses the Courtier. That night the Pukka picks the dead Moonchild. Because the Moonchild is now poisoned, the Courtier survives."
  ],
  "howToRun": [
   "Every night, wake the Pukka to point at a player, then put it back to sleep and place a POISONED reminder by that player.",
   "On every night except the first, the player who was already marked POISONED dies. Give them a DEAD reminder and take away the POISONED reminder.",
   "A player killed by the Pukka is still poisoned at the moment of death. When mixing in characters from other editions, leave the POISONED reminder beside the DEAD one until any on-death ability is resolved; for example, a Sage killed by the Pukka may get false information."
  ],
  "tips": [
   "The Pukka may be the deadliest Demon in Bad Moon Rising: it starts on night one and never sits idle. The Zombuul is tougher and the Shabaloth and Po kill faster, but they are exposed to information; the Pukka both kills and corrupts what its victims learn, and good players dread facing it.",
   "Choose targets for the poison as well as the kill. A pushy Chambermaid can end up working for you once poisoned. Well-timed poison can disable an Exorcist or Courtier, or leave an Innkeeper's guests open to a Godfather or Moonchild curse. You are the only evil character who can corrupt information, so make use of it.",
   "Pick targets who are unlikely to be executed the next day. If the town executes the player you poisoned, nobody dies that night, which can reveal that a Pukka is in play, and a badly timed execution can leave you with no kill.",
   "Go after players the town suspects of faking survival abilities, like a Sailor or a Tea Lady and her neighbour. A night without a death can make it seem the Devil's Advocate was at work, or that the player is a Zombuul. Any day the town spends executing dead players also helps you.",
   "Only the Goon stops the poison. The Tea Lady and Innkeeper can stop the death. The Fool and Sailor pose no threat to you, but choose carefully, since you are competing with the Shabaloth and Po; aim to be steady and methodical.",
   "Keep your identity hidden for as long as possible, because once the town knows a Pukka is in play they can discount poisoned information. Faking a Po or Shabaloth with help from an Assassin, Godfather or risk-taking Townsfolk often works better than claiming to be a Zombuul. For example, if a Gossip statement is going to cause a death, the Minions can add kills that night so it resembles a charged Po attack."
  ],
  "fighting": [
   "Look for telltale night deaths, such as a Fool dying early or a Sailor dying at all. A night with no deaths may mean the poisoned player was executed that day. If these patterns repeat, a Pukka is probably in play.",
   "Once you suspect a Pukka, work backwards: whoever died last night was poisoned during the previous day and night. A dead Tea Lady, Gambler, Chambermaid or Exorcist each tells you something about what the Pukka chose earlier. It takes effort but pays off.",
   "With a Pukka in play nobody is safe; the Fool and Sailor cannot rely on their abilities. Because the Pukka picks its victim a whole night ahead, good players should share their roles and information publicly as soon as possible, unlike against other Demons.",
   "If you cannot tell who is evil, execute players you believe are poisoned. Executing a poisoned good player means the Demon gets no death that night. Executing known evil players is still better, but when unsure, vote for those who seem poisoned."
  ]
 },
 "shabaloth": {
  "summary": [
   "The Shabaloth devours two players each night and may later bring one of them back.",
   "Unlike most Demons it attacks twice a night. On the night after an attack, the Storyteller may choose to return one of the attacked players to life.",
   "The returned player could be someone who was alive and killed, or someone already dead who was attacked.",
   "A returned player gets their ability back, including a once-per-game ability they already spent. A first-night-only or start-knowing ability can be used again."
  ],
  "examples": [
   "The Shabaloth attacks the Gossip and then the Gambler. The Gossip dies, but the Gambler lives because the Innkeeper protected them.",
   "The Shabaloth attacks the living Courtier and the already-dead Exorcist; the Courtier dies. The following night the Storyteller brings the Exorcist back, but the Exorcist does not act that night, as they normally wake before the Shabaloth.",
   "The Shabaloth attacks a neighbour of the Tea Lady, then the Tea Lady herself. The neighbour survives under her protection, but the Tea Lady dies."
  ],
  "howToRun": [
   "On every night except the first, wake the Shabaloth so it can point at two players, one after another, then send it back to sleep. Those players die in the order chosen and each gets a DEAD reminder.",
   "On later nights, before you wake the Shabaloth, you may pick one dead player carrying the Shabaloth's DEAD reminder and bring them back to life: change the reminder to ALIVE and take away their shroud. They wake later in the night if they normally would, and a first-night-only character is woken right away to act. At dawn, after announcing deaths, announce that this player is alive again without saying why.",
   "The Shabaloth cannot bring itself back, since it has no ability while dead. Use the revival sparingly, about once or twice a game."
  ],
  "tips": [
   "The Shabaloth may be the deadliest Demon in Bad Moon Rising because it reliably kills several players a night. The Pukka and Zombuul cannot keep up on their own, and the Po, though it can kill more in one night, has to charge first and falls behind. Good players should panic when they suspect it, and an accidental revival is their only real reprieve.",
   "Be aggressive and give the good team no chance to regroup. Subtlety is not your strength, so eat claimants who cannot protect themselves. Eating the Chambermaid stops them uncovering your bluff. With smart targets and awareness of night protection, the game can be over in half the usual time.",
   "You can also play quietly. Hiding your second kill leaves the town unsure which Demon they face. Since the Po could strike whenever they relax and each Demon needs a different counter, they are caught out when you finally show your hand. This also helps you dodge a Courtier's drunkenness until you can eat them.",
   "If the town executes one of your Minions, you can eat the body at night in the hope of reviving them, as your saliva is said to heal. Whether it works is up to the Storyteller, who may allow it if evil is struggling. It also makes that Minion look good, since revived players are normally good.",
   "Sometimes you will bring back a good player by accident. Unless you can pass yourself off convincingly as a Professor, this confirms a Shabaloth is in play, and the revived player will likely be trusted. Your best move is to kill them again straight away, before their ability gets them information.",
   "Bluff convincingly and spread misinformation. You are likely to be identified quickly, and unlike the Zombuul and Pukka, your ability does nothing to scramble the good team's information.",
   "If the town does not realise a Shabaloth is in play, you can win by getting them to skip execution with four players alive; a double kill that night leaves only two. With a living Assassin who has not struck yet, or a Gossip or Gambler you can talk into acting, this surprise win is possible with five or six alive."
  ],
  "fighting": [
   "The Shabaloth is usually easy to spot because two deaths a night rush the game to its final day. Once you suspect it, focus on finding who it is. The Courtier, Exorcist and Chambermaid can help with this directly, which may beat trying to deduce evil through good characters like the Fool, Tea Lady, Pacifist and Gambler.",
   "A revived player is welcome news. They cannot be the Shabaloth and are usually good, though occasionally a Minion is brought back. Keep them alive, do not execute them, and generally believe what they say.",
   "In Trouble Brewing and Sects and Violets, skipping an execution at four alive is safe because one night kill leaves three. In Bad Moon Rising extra night deaths change that: with a Shabaloth in play, if four players (or five, with a living Assassin or Gambler) are alive and no one is executed, evil wins that night. Execute every day when a Shabaloth is around, especially at four or five alive."
  ]
 },
 "po": {
  "summary": [
   "The Po can choose to kill nobody one night in order to unleash a rampage the next.",
   "Like many Demons it normally attacks one player a night. If it chooses no one, it may attack three players on the following night.",
   "If the Po is drunk or poisoned on the night it chooses no one, it still gets three attacks the next night.",
   "When the Po is due three attacks, it cannot choose no one again.",
   "The triple attack only follows a deliberate choice of nobody; choosing a player who happens to survive does not count.",
   "The Po does not act on the first night, and that night does not count as having chosen no one.",
   "If the Exorcist picks the Po, it does not act, and that night does not count as having chosen no one either. However, if the Po had chosen no one the night before, it gets its three attacks on the night after the Exorcist's choice."
  ],
  "examples": [
   "The Po kills one player on night two, chooses no one on night three, and kills three players on night four.",
   "While drunk, the Po chooses no one. The next night, now poisoned, it picks three players and none die. The night after, sober and healthy, it attacks one player, who dies.",
   "The Po attacks the Moonchild, then the Goon, then the Grandmother. Only the Moonchild dies, because choosing the Goon made the Po drunk."
  ],
  "howToRun": [
   "On each night except the first, wake the Po. It either shakes its head or points at a player, then goes back to sleep. A head shake earns the 3 ATTACKS reminder; a chosen player dies and gets a DEAD reminder.",
   "When the Po wakes with the 3 ATTACKS reminder, it points at three players in turn. They die in the order chosen, each with a DEAD reminder, and then the 3 ATTACKS reminder is removed."
  ],
  "tips": [
   "The Po may be the deadliest Demon in Bad Moon Rising thanks to its mix of patience and savagery. No other Demon can do as much damage in one night. Unlike the Shabaloth its victims do not come back, and unlike the Zombuul and Pukka it only holds back when it wants to. The town should fear that it could wreck them at any moment.",
   "Playing the Po is about choosing how to kill, with more options than most Demons, and there are three broad approaches.",
   "Approach one: kill one player every night and never charge. Early on you look like a Zombuul or Pukka and avoid the giveaway night with no deaths, but you kill fewer players overall, giving the town longer to find you.",
   "Approach two: alternate charging and killing. This gains one extra kill every two nights, and dead players cannot work anything out. The drawback is that a big multi-kill night clearly marks you as the Po, a Courtier may make you drunk, and a Gossip may start making very pointed statements.",
   "Approach three: mix the two. Kill normally while waiting for three good targets to line up, then charge; or charge early, cover it with a Gossip-style claim, and then kill normally. Timing is crucial, and failing to charge when several deaths are needed can backfire.",
   "Work with the Assassin, the Godfather and even good players to disguise your quiet nights. If someone dies on a night you were saving up, the town will assume the Demon did it, which can mislead them about which Demon is in play and make honest players look like liars. For example, a Gossip's true statement might cause a death that night, leading the town to wrongly decide the statement was false."
  ],
  "fighting": [
   "Find the Po as early as you can. A steady one death per night suggests a Po, as does a night with no deaths followed by two or three. A Shabaloth usually kills more every night, while the Zombuul and Pukka can have a death-free night without extra deaths after it. Once found, the Courtier can shut the Po down. Good characters that cause night deaths, like the Moonchild, Grandmother, Gambler and Gossip, need to be especially careful.",
   "Protective good characters such as the Tea Lady, Fool, Innkeeper, Goon and Sailor should coordinate and use their abilities fully to save lives and stop a triple kill from gutting the town.",
   "Watch how many players are alive. Once only five remain, the Po can win that night if the town executes no one that day, and the danger line is higher if other night-killing characters are around. With four to six alive and a Po suspected, the town should treat each day's execution as if it might be its last."
  ]
 },
 "zombuul": {
  "summary": [
   "The Zombuul lies in the grave while secretly staying alive.",
   "The first time the Zombuul would die, for any reason, it does not; the Storyteller treats it as though it did. Its second death is real, and good wins.",
   "A 'dead' Zombuul counts as dead in almost every way: its life token is flipped on the Town Square, it gives up its vote token when it next votes, and it cannot nominate. It may vote under the Voudon and is not a living neighbour for the Tea Lady. The only differences are that the game does not end, it keeps attacking, and play continues even when only two other players remain alive.",
   "The Zombuul only wakes to attack if nobody died that day. Executing a player who is already dead does not cause a death, so the Zombuul still wakes that night.",
   "If the Zombuul dies while drunk or poisoned, good wins. If a 'dead' Zombuul becomes drunk or poisoned, the Storyteller must not reveal that it is actually alive."
  ],
  "examples": [
   "The Zombuul is executed and appears to die, so it cannot attack that night. Some days later only two players look alive; the town suspects one of the dead is the Zombuul, and the game goes on until another player dies.",
   "Nobody dies during the day, so the Zombuul attacks at night. The next day the Tinker dies, so the Zombuul does not wake that night."
  ],
  "howToRun": [
   "The first time the Zombuul would die, it remains alive. Announce its death but do not give it a shroud, and flip its life token as normal. From then on it registers as dead.",
   "During each day, put the DIED TODAY reminder on any player who died. If the Zombuul is executed, it gets DIED TODAY too.",
   "On each night except the first, if anyone is marked DIED TODAY, do not wake the Zombuul.",
   "On each night except the first, if no one is marked DIED TODAY, wake the Zombuul to point at any player, then send it back to sleep. That player dies and gets a DEAD reminder."
  ],
  "tips": [
   "The Zombuul may be the deadliest Demon in Bad Moon Rising because it is stealthy and hard to kill. The Shabaloth and Po may kill more and the Pukka poisons, but those Demons crumble once found; the Zombuul is hard to find and harder to finish. It can hide among the dead while the town searches the living, so nobody feels safe.",
   "You can only kill on nights after a day with no deaths, which is a real limitation; a stubborn Exorcist or Courtier may outlive their welcome. Arguing against executions looks suspicious, so instead steer the town toward executions unlikely to kill, like a claimed Sailor or a Tea Lady's neighbour. The town gets information and you still get your kill, unless the Tinker dies mid-day. Raising the fear of a Mastermind once or so can also work by playing on the town's fear of losing.",
   "You can engineer your own fake death and hide among the dead, which works best if the town thinks a different Demon is in play. Dying at the right moment can throw them off; for example, get yourself executed early to 'test' a Sailor claim and blame a Pukka. Targeting yourself at night is simpler, since night victims usually seem trustworthy. You can also work with your Godfather so your death looks like an innocent accident.",
   "Alternatively, stay alive as long as you can. That keeps you bluffing and spreading misinformation, and you always have one guaranteed survival in reserve if suspicion falls on you. If the town does suspect you, try to point their executions at your dead victims instead."
  ],
  "fighting": [
   "Pay attention to when and why players die. Night deaths that come without a death the day before are a strong sign of a Zombuul, and once you know that, the good team can act as below.",
   "Be suspicious of the dead. Execute the dead players you suspect most and question them to find holes in their stories. Ruling out some dead players early gives you an edge later.",
   "Execute every day. Even if it costs good players, that is better than skipping executions and letting the Demon pick who dies.",
   "On the final day the Zombuul is unlikely to be among the living, since most either fake their death or get executed, and they kill less often than other Demons. Without other information, make your last execution a dead player."
  ]
 },
 "matron": {
  "summary": [
   "The Matron controls the seating arrangement.",
   "Up to three times a day, the Matron can have two players trade seats, and the new layout stays until the Matron changes it again.",
   "The same player can be moved more than once.",
   "Anyone with a physical disability or difficulty that makes moving hard is exempt and can stay put.",
   "While the Matron is in play, private talk is limited to your immediate neighbours while seated. Players cannot get up to whisper, and cannot discuss the game during bathroom breaks or similar trips; the players are trusted to enforce this themselves.",
   "If the Matron makes only one or two swaps in a day, they cannot add another swap later that same day."
  ],
  "examples": [
   "Hana, a good Matron, moves the player she suspects is the Demon to the far side of the circle from the suspected Minion, so the two can no longer whisper.",
   "Theo, an evil Matron, swaps himself in next to the Tea Lady. Now he can talk privately with a neighbour, and the Tea Lady's protection stops working."
  ],
  "howToRun": [
   "Anyone who leaves their seat may not talk about the game with anyone until they sit back down.",
   "Each day, the Matron names two players who must trade seats; their character tokens and any reminders in the Grimoire move with them. The Matron may do this up to three times, with all the swaps made one after another."
  ],
  "tips": [
   "Good: Split up players who are whispering and plotting by sending them to opposite ends of the room.",
   "Good: Put suspects next to you so you can watch and listen to them.",
   "Good: Bring trusted players beside you to hear what they know and share your own information, then move them next to other trusted players to steer who can talk privately.",
   "Good: Consider not seating anyone beside yourself. Evil Matrons often do this to find out what the Demon or Minions are up to, so keeping your swaps elsewhere makes you look more trustworthy.",
   "Good: Think about characters that depend on seating. Put a Tea Lady between two good players, or between suspected evil players you plan to execute, and seat a Lunatic away from the players they name as Minions. In custom scripts, place an Empath between players you want read, or move players away from No Dashii poisoning. In Bad Moon Rising, help good players whose roles rely on private information to talk: the Chambermaid, Courtier, Sailor, Goon and Exorcist.",
   "Good: Remember the good team needs to be secretive and proactive. Arrange private conversations for the Chambermaid, Courtier, Sailor and others, and seat the Goon and Exorcist together if a night with no deaths suggests one of them was involved.",
   "Evil: Bring evil players next to you to talk privately, find out who your teammates are, and make plans, then move them away again.",
   "Evil: Seat evil players beside each other so the Demon and Minions can coordinate, for example so an Assassin and a Godfather or Po avoid targeting the same player.",
   "Evil: Use seating-dependent characters. Put the Tea Lady next to an evil player the Demon intends to kill, and seat a Lunatic away from the Minions they name. In custom scripts, put the Empath next to the Recluse, or arrange seating so dangerous characters get poisoned by the No Dashii.",
   "Evil: Get in the way of good players' private talks by separating those who would benefit from conferring. Help the Tea Lady steer the Demon toward her neighbours or toward execution without revealing herself, help the Gambler learn who is in play, and encourage the Gossip to make public statements based on unconfirmed suspicions."
  ]
 },
 "judge": {
  "summary": [
   "The Judge can settle whether an execution happens, no matter how the votes went.",
   "The Judge may spare a player they think is innocent or condemn a player they think is guilty, and may also do the opposite.",
   "A spared nominee is not executed that day and the votes for them are discarded. A condemned nominee dies at once, whatever the vote count or any other pending execution, and the day ends, as normally only one execution happens per day.",
   "The Judge can act during the vote or after it is counted. Once a new player is nominated, the Judge can only act on that new nominee. The ability works once per game and only when someone other than the Judge made the nomination."
  ],
  "examples": [
   "The Slayer is about to die when the Po is nominated and every living player votes, putting the Po on the block instead. An evil Judge declares the Po's execution a failure, so the Slayer is about to die again and nominations carry on.",
   "A good Judge nominates the Professor, but no one votes, and the Judge cannot use the ability on their own nomination. A Traveller is then put up for exile, and the Judge still cannot act, because abilities do not affect exiles. The Grandmother then nominates the Goon, who gets a single vote, and the Judge declares the Goon executed on the spot."
  ],
  "howToRun": [
   "From the moment a nomination is declared until just before the next one, the Judge may announce that the execution succeeds or fails. On success, the nominee dies and the game goes to night. On failure, the nominee is no longer about to die, is treated as having zero votes, and nominations continue. Either way, the Judge's ability is spent; place the NO ABILITY reminder beside the Judge token."
  ],
  "tips": [
   "Good: Save your ability for late in the game when you have clues to go on.",
   "Good: Watch the voting. Evil players tend not to vote for their own, so force through executions that few people back and stop ones that many back. There is no point forcing a pass that would happen anyway.",
   "Good: If the Demon is nominated and only just scrapes enough votes, evil will probably hurry to nominate a good player to replace them. Forcing success locks in the Demon's execution.",
   "Good: Read the room. A good team may exile a Judge who has not used their ability, sometimes before the final day, because an evil Judge alive on the final day can hand evil the win. Use your ability before opinion turns, even if nobody suspects you yet.",
   "Good: Saving a player is usually better than forcing an execution, since most executed players are good, and you may earn an ally.",
   "Good: Avoid nominating, because you cannot force your own nominee to die. Wait for someone else to nominate, or quietly get allies to nominate for you.",
   "Evil: Use the ability early. Forcing a good player's execution or rescuing an evil player both help, and it is worth it even if you are exiled straight afterwards.",
   "Evil: Forcing an execution through is usually better than stopping one, since a stopped execution can be tried again the next day and you will have to justify your save.",
   "Evil: If you are better at seeming evil than good, act a little suspicious around a few players and then save a good player late in the game. Those players may push to execute the person you saved, and each delay buys the Demon another night of kills.",
   "Evil: You may nominate evil players, even the Demon. Since you cannot force your own nomination, it gives you cover, but you need to judge whether the group sees it as a throwaway or as a real call to vote.",
   "Evil: If the good team lets you reach the final day, have an evil player quickly nominate someone who is not the Demon, then force that execution through to end the game in evil's favour."
  ]
 },
 "apprentice": {
  "summary": [
   "The Apprentice holds either a Townsfolk ability or a Minion ability, depending on their alignment.",
   "A good Apprentice gets a Townsfolk ability and an evil one gets a Minion ability, and they keep it until they die.",
   "They learn the ability on their first night and can use it that same night if the copied character would act at night.",
   "Only abilities printed on a character sheet can be gained.",
   "An ability that only works on the first night, such as the Grandmother's, works on the Apprentice's first night instead.",
   "The Apprentice does not turn into that character. They remain a Traveller, so they can be exiled but not executed, they do not count toward evil's win at two players alive, and detection abilities identify them as the Apprentice."
  ],
  "examples": [
   "Yusuf, an evil Apprentice, gains the Assassin ability and kills the Fool that night.",
   "Clara, a good Apprentice, gains the Fool ability and is exiled. She survives, because the Fool's protection applies after the exile is decided and keeps her alive.",
   "A good Apprentice gains the Chambermaid ability and learns who woke in the night. Later a Gambler guesses that the Apprentice is the Chambermaid; the guess is wrong, so the Gambler dies."
  ],
  "howToRun": [
   "On the Apprentice's first night, wake them and show them the YOU ARE token followed by a Townsfolk or Minion token. In the Grimoire, swap the Apprentice token for that character token and add the IS THE APPRENTICE reminder. The player is still the Apprentice but now has that character's ability.",
   "You will usually want to give a character that is not in play, since each character token exists only once and the Apprentice needs it."
  ],
  "tips": [
   "Good: Your plan depends mostly on which Townsfolk ability you got; play the way that character would.",
   "Good: You can lie about your ability. Claiming something like the Courtier might draw the Demon's attack onto you, and losing a Traveller costs the good team less than losing a Townsfolk, since Travellers do not count toward evil's win condition. You can also mislead evil about who you are to put them off attacking you.",
   "Good: Another player could share your character, but it is rare, because the Storyteller usually gives a character that is not in play. Treat anyone claiming the same character as you with suspicion.",
   "Evil: Your plan depends mostly on which Minion ability you got; play the way that Minion would.",
   "Evil: Choose a Townsfolk to claim and be ready to explain how you are using its ability.",
   "Evil: If a good player claims the same character you claimed, you can say the Storyteller gave you a duplicate, which is unusual, or say they are lying. Either way you may end up having to deal with them one on one.",
   "Evil: Your ability helps most if you can find your teammates and coordinate. A Devil's Advocate needs to know whom to protect, an Assassin whom to kill among the good, a Mastermind must signal the Minions to vote for the Demon's execution, and a Godfather must spot the real Outsiders. Talk to the Demon, show them you are evil, find the Minions, and plan together."
  ]
 },
 "bishop": {
  "summary": [
   "The Bishop takes nominations away from the players, so the Storyteller makes every nomination.",
   "The Storyteller decides how many players to nominate, a few or many, but each day must nominate at least one player of the opposite alignment to the Bishop.",
   "The Bishop does not change voting; everyone votes as normal.",
   "Travellers are exiled rather than executed, so any player can still call for the Bishop or another Traveller to be exiled."
  ],
  "examples": [
   "With a good Bishop, on day one the Storyteller nominates the Demon, a Minion and two Townsfolk; on day two, a Minion and an Outsider.",
   "With an evil Bishop, the Storyteller at first nominates no one, then has to put up a good player and picks the Minstrel. The next day four good players and the Demon are nominated. The Bishop is exiled that day, after which players nominate normally again."
  ],
  "howToRun": [
   "At each dawn, a good Bishop gets the NOMINATE EVIL reminder and an evil Bishop gets the NOMINATE GOOD reminder.",
   "During nominations only the Storyteller nominates, and voting runs as usual. When you nominate a player whose alignment is opposite the Bishop's, remove the Bishop's reminder. Nominations cannot close while the Bishop still has their reminder.",
   "Usually nominate three to five players a day, with at least one evil among them. You do not need to put the Demon up every day, but on the final day nominate every living player. With a good Bishop lean toward more evil nominees, and with an evil Bishop toward fewer."
  ],
  "tips": [
   "Good: Keep a careful record of each day's nominees, since at least one is always evil; typically one evil player among several good. For instance, if day one brings the Fool, Chambermaid and Tinker, and day two the Tinker, Exorcist, Grandmother and Sailor, then either the Tinker is evil, or the Tinker is good and someone from each of the other groups is evil.",
   "Good: Stay alive. The town does not know you are good and may see you as nothing but an obstacle, so persuade them to keep you by sharing what you learn or voting the way they want.",
   "Good: The Storyteller will certainly nominate the Demon on the final day. If only two players are nominated then, the field of Demon candidates shrinks from three to two, and if the town believes you are good they share in that advantage.",
   "Good: Your power grows as players die. With lots of players alive the Storyteller nominates lots of them; with few alive, few. The best days are those with the fewest nominees, ideally two or three.",
   "Evil: Convince the group you are good. Some Travellers, such as the Judge or Voudon, benefit even when suspected, but a suspected Bishop gets exiled fast. Surviving several days is powerful, because evil players escape nomination and the good team's deductions from the nominations go wrong.",
   "Evil: Vote as much as you can, claiming that as the good Bishop you think the nominee is probably evil. Under a good Bishop there is always a chance of executing an evil player, so voting on every nominee helps you look good.",
   "Evil: On the final day ask the group whether they want to exile you. The Storyteller will likely nominate the Demon regardless, so you lose little, and asking tends to make them less inclined to exile you.",
   "Evil: If a day ends with only good nominees, spend the next day insisting one of them must have been evil. This breeds suspicion, may get good players executed, and burns the good team's time on a pointless argument."
  ]
 },
 "voudon": {
  "summary": [
   "The Voudon lets the dead vote as though alive, while taking the vote away from the living.",
   "The dead and the Voudon can vote as often as they like each day without needing a vote token, and voting does not use up their token. Living players cannot vote at all and must keep their hands down rather than vote without it counting.",
   "An execution no longer needs votes from half the living players. Whoever gets the most votes each day dies, and even one vote is enough if nobody else gets more.",
   "The Voudon does not change who can nominate: the living still nominate and the dead still cannot. Since Travellers are exiled rather than executed, everyone, living or dead, can back an exile of the Voudon or another Traveller.",
   "If someone is about to die and the Voudon is then exiled, that player stays about to die and nominations continue with the living voting normally. If a later nominee gets votes from at least half the living players, that nominee is about to die instead."
  ],
  "examples": [
   "Twelve players are alive and three are dead. A living Innkeeper nominates the Moonchild, and three of the four eligible voters (the Voudon plus the three dead) vote for it. No other nominee reaches three, so the Moonchild dies.",
   "On day one only the Voudon can vote, and they choose not to. Players call for the Voudon's exile; five are in favour and seven against, so the Voudon stays.",
   "Two dead players vote for the Mastermind. Then the Voudon, the dead Fool and the seemingly dead Zombuul vote for the Gossip, who is executed."
  ],
  "howToRun": [
   "Only the dead and the Voudon raise their hands to vote on executions. Dead players vote without a token, and voting does not consume one. A nominee with at least one vote is about to die until someone else gets more votes."
  ],
  "tips": [
   "Good: You start out extremely powerful and lose strength over time. On day one you alone decide the execution, so choose carefully, ideally an evil player, and do execute that day, because your vote will never carry that weight again.",
   "Good: Every dead evil player adds an evil voter. With three Minions, the ideal is three dead evil players after three days steering later executions; if that happens, call for your own exile, since your death hands the vote back to the living good players.",
   "Good: Every good player who dies gives the good team more votes. Sometimes executing a suspected good player is worthwhile to add good dead votes and dilute evil ones the next day, but only if you stay alive and keep the good team's support, since they can exile you like any Traveller.",
   "Good: The dead hold the power on the final day, and the living are often all nominated anyway. Living players should court the dead: talk with them, build trust and involve them, because engaged dead players make better choices than passive ones who can be fooled by evil's lies.",
   "Evil: Evil has huge power to kill good players for the first two days. On day one only you vote, so any good player can be chosen; on day two, with two or three voters, you can still steer votes onto good players. From day three your voting power is roughly normal, so use the early days to remove good players, especially the most troublesome.",
   "Evil: If every dead player is good, call for your own exile. Once you are gone only the living vote again, which returns voting power to the evil players.",
   "Evil: Getting a few evil players killed early gives evil a numbers advantage among mid-game voters. With three evil and three good dead voters, good cannot execute whom it wants, and even with two evil and four good it needs excellent coordination. Death does not end evil's influence here, and many evil players gain influence by dying.",
   "Evil: Engage the dead but discourage them from working out who is who. If you organise the dead and get them voting your way, they will follow you on the final day. Living players often talk only among themselves, which is a mistake with a Voudon in play; if evil keeps the living talking to each other while the dead stay passive, the dead vote badly. Winning the dead over as allies and confidants hands evil the game."
  ]
 },
 "clockmaker": {
  "summary": [
   "The Clockmaker receives a single number, and only on the first night: the seat distance between the Demon and whichever Minion sits closest to it.",
   "Distance is counted in seats, beginning with the player beside the Demon and ending on the closest Minion. Go around in whichever direction gives the smaller count.",
   "Travellers are not Minions, so an evil Traveller is skipped when looking for the closest Minion.",
   "Jinx: for the Clockmaker's purposes, the Summoner counts as the Demon."
  ],
  "examples": [
   "The Fang Gu is seated directly next to the Pit-Hag, so the Clockmaker is shown 1.",
   "Heading one way from the No Dashii, the Evil Twin is the third seat along; heading the other way, the Witch is the fifth. The shorter route counts, so the Clockmaker is shown 3.",
   "The Fang Gu sits between a good Traveller and an evil Traveller, and the Cerenovus is just past the evil Traveller. Because the evil Traveller is not a Minion, the Clockmaker is shown 2."
  ],
  "howToRun": [
   "On the first night only, wake the Clockmaker.",
   "Hold up as many fingers as there are seats from the Demon to its closest Minion, counting from the Demon's neighbour in that Minion's direction.",
   "Put the Clockmaker back to sleep."
  ],
  "tips": [
   "Consider sitting on your number for a day or two. While you wait, study how people behave, since the evil team may get careless.",
   "Your number becomes much stronger once a Minion has been spotted. Team up with alignment checkers such as the Oracle and Seamstress, and with roles that sniff out Demons or Minions directly, such as the Flowergirl, Town Crier and Snake Charmer.",
   "A big number (over 3) means the Minions are seated well away from the Demon, while a tiny one (under 2) means a Minion is practically beside it. Compare this with who has been chatting with whom.",
   "If you have a Demon suspect, use your number to work out which seats their Minion could occupy and look hard at those players. Minions tend to be easier to catch than Demons, so this can confirm the Demon.",
   "The number grows more useful as the town shrinks. Evil players are rarely killed at night, so they tend to last and vouch for one another; survivors who back each other up and fit your distance are worth suspecting.",
   "Minion abilities are usually noticeable, so when Witch deaths, Cerenovus madness or Pit-Hag changes suddenly stop, a Minion may have been executed, which narrows down the Demon. The Evil Twin is the exception, as the twins are generally known from the start, leaving no more than four Demon candidates right away."
  ],
  "bluffing": [
   "The easiest approach is to announce a false number on day one. Keep in mind that a 1 says the Demon and a Minion are neighbours.",
   "Telling the truth can also serve evil. Good players who believe you will not look at you or find the real Demon through you, and good players who distrust you will assume your number is wrong and search in the wrong places.",
   "Because the Clockmaker is the one role with first-night information, inexperienced good players may execute it early. A Demon claiming Clockmaker may prefer to keep quiet until day two or later.",
   "Small false numbers usually work best. A number equal to half the player count claims the Demon and Minion sit directly across from each other, and big numbers suggest the Minions are bunched together, which good players may doubt. Even small numbers can backfire, so pick with care.",
   "If the Demon kills a conspicuous Minion at night, good players will notice that Minion's effects have ended. For instance, once the Pit-Hag is gone they may think it was executed and demand you prove your number by killing the Demon it implies; killing the Pit-Hag at night can also make them think the executed player was the Pit-Hag. Whether this helps or harms you depends on whether they suspect a Vortox."
  ]
 },
 "snakecharmer": {
  "summary": [
   "Every night the Snake Charmer picks a living player. If that player is anything other than the Demon, nothing happens.",
   "If the pick is the Demon, the two players trade both character and alignment: the Snake Charmer becomes the evil Demon, and the old Demon becomes a good Snake Charmer who stays poisoned for the rest of the game.",
   "If a Philosopher who took the Snake Charmer ability ends up becoming the Demon this way, the former Demon turns into a poisoned Philosopher.",
   "Over time the Snake Charmer builds a list of players who are not the Demon, but picking too greedily or carelessly can turn them into the Demon."
  ],
  "examples": [
   "The Snake Charmer picks the Pit-Hag, and nothing happens since it is not the Demon. On the following night they pick themselves, and again nothing happens.",
   "The Snake Charmer picks the Vigormortis. They instantly become an evil Vigormortis, and the former Vigormortis becomes a good, poisoned Snake Charmer.",
   "The Pit-Hag turns itself into the Snake Charmer and then picks the Fang Gu. The two swap, so the old Pit-Hag is now the Fang Gu and the old Fang Gu is a poisoned Snake Charmer, and both stay evil."
  ],
  "howToRun": [
   "Each night, wake the Snake Charmer and let them point at a player.",
   "If that player is not the Demon, nothing happens; put the Snake Charmer back to sleep.",
   "If that player is the Demon, swap the Snake Charmer and Demon tokens, and place the POISONED reminder on the new Snake Charmer.",
   "Wake the new Demon, show the YOU ARE info token with a thumbs down, then the Demon token, so they know they are now evil and the Demon. Put them to sleep.",
   "Wake the new Snake Charmer, show the YOU ARE info token with a thumbs up, then the Snake Charmer token, so they know they are now good. Put them to sleep.",
   "In the rare case where the Snake Charmer was evil or the Demon was good beforehand, adjust their alignments so they match their new characters."
  ],
  "tips": [
   "You live with a split nature: you begin good and work for the good team, yet you could flip to evil at any moment. Knowing who is definitely not the Demon is as valuable as knowing who is.",
   "A careful approach is to clear only a handful of players, ideally ones likely to survive, since confirmed non-Demons alive on the last day help you. Once you have enough, you can pick yourself each night to stop taking chances.",
   "An aggressive approach is to pick as many players as you can. This raises the chance of becoming the Demon, but if you stay good you gather lots of information, and if you do turn evil you may not mind having gambled.",
   "Keep your role hidden unless you are sure you will not become the Demon, because a Demon you turned good will be eager to expose you. Reveal only once you are dead or have stopped picking.",
   "Every player you pick who does not swap is certainly not the Demon, which makes you a more precise Demon detector than the Fortune Teller, as long as the town trusts you.",
   "A good Snake Charmer should eventually share what they know, since sitting on it mostly hurts the good team. A Snake Charmer who has become evil should not admit to the role and should invent another story.",
   "Suddenly becoming the Demon is jarring, so have a cover story ready. One option is to claim you were the Demon and got snake-charmed; moving fast and pushing hard can make the actual former Demon look like the evil one.",
   "If you were the Demon and are now the Snake Charmer, you are good and can still win. You might announce your switch, name your old Minions and hunt the new Demon, or stay silent for a few days so your Minions still trust you and can be used to find the new Demon. Quietly telling one or two good players can also win you allies."
  ],
  "bluffing": [
   "Hold off a few days before claiming Snake Charmer, staying quiet or posing as a different good character, just as a genuine one would.",
   "Before you reveal, settle on a believable list of who you picked each night, since the real role acts from the first night.",
   "When listing your picks, leave several players unchecked. If only one player is left uncleared, they look like an obvious Demon and your lie is exposed when they are executed; with three possibilities left, executing any of them seems natural.",
   "Earn good players' trust by saying you cleared them as not the Demon; people tend to trust those who vouch for them.",
   "Say you picked evil players. If the town believes you, they will treat those players as non-Demons and keep them alive.",
   "A Demon can claim it was turned good by the Snake Charmer. Early on this is dangerous, as a former Demon is often executed just in case, but it can succeed later. Since the real Snake Charmer would supposedly be the Demon now, the claim is hard to disprove; be ready to name your Minions, honestly or not.",
   "A Minion can claim to be a former Demon turned good by the Snake Charmer. They then choose between naming other Minions to pull executions away from the Demon, or naming the real Demon as a Minion so the town focuses on that player."
  ]
 },
 "mathematician": {
  "summary": [
   "Each night the Mathematician gets a count of how many players' abilities have misfired since dawn because of some other character's ability. They are told only the number, not who was affected.",
   "An ability counts as misfiring if it gave false information when it should have been accurate, or if another character's ability stopped it from working.",
   "The Mathematician never counts problems with their own ability.",
   "They cannot sense their own drunkenness or poisoning, but they do count misfires of other drunk or poisoned players. For instance, a Recluse showing as evil to the Chef or a poisoned Soldier dying to the Imp would count, while a poisoned Empath who happens to get true information would not."
  ],
  "examples": [
   "A poisoned Oracle is told two evil players are dead when there are really three, and every other ability works as normal. The Mathematician is shown 1.",
   "A poisoned Snake Charmer picks a Townsfolk and nothing happens, a drunk Juggler gets an accurate count, and a poisoned Savant hears two true facts when one should have been false. Only the Savant's result went wrong, so the Mathematician is shown 1.",
   "With a Vortox in play, five good players receive false information and a cursed player nominates without dying because the Witch is drunk. Six abilities went wrong, but because of the Vortox the Mathematician is shown 3."
  ],
  "howToRun": [
   "Any time a character's ability goes wrong because of another character's ability, place an ABNORMAL reminder by that character.",
   "Each night, wake the Mathematician and hold up fingers equal to the number of ABNORMAL reminders, which may be zero.",
   "Put the Mathematician back to sleep.",
   "Clear away all the ABNORMAL reminders."
  ],
  "tips": [
   "Your number only means something if you know what everyone else is learning, so talk to the town and work out whose abilities are failing. Roles such as the Clockmaker, Flowergirl, Seamstress and Oracle rely on you to tell them whether to trust their results.",
   "Keep an eye out for events that should change your number. If someone executed today claims to have been the Sweetheart, expect a rise tonight; a sudden jump from 0 to 2 could mean the Pit-Hag has created a No Dashii.",
   "Ask the Storyteller which kinds of malfunction you can pick up. In Sects & Violets these are usually good abilities disrupted by evil ones like the No Dashii and Vortox, but you might also catch effects from a dead Sweetheart, a Philosopher copying a character in play, or a poisoned Snake Charmer whose pick on the Demon fails.",
   "Watch for the Vortox, which makes all affected information false. If your count stays low while lots of Townsfolk seem to be getting bad results, a Vortox may be present; getting 0 while others are clearly misled strongly suggests either you are poisoned or there is a Vortox.",
   "A 0 is great news: nobody was misled or had an ability fail, so the whole town can rely on that day and night's information.",
   "A 1 is also very good. Exactly one thing went wrong, and once you find it, everyone else's results can be trusted.",
   "A 2 or more signals trouble, with several sources of poison or several failures at work. It might also mean you yourself are the poisoned one.",
   "Unlike most Townsfolk, the Mathematician should reveal early. The information is most useful when shared, even a single night of it helps, and the role is less threatening to evil than a Flowergirl or Juggler."
  ],
  "bluffing": [
   "Report small numbers. Claiming 4, 3 or even 2 draws suspicion, as genuine Mathematicians mostly see 0 or 1.",
   "Say 0 for the first night, as few characters act then; a 1 can sometimes pass too.",
   "Be consistent. If you have said 2 every night, keep saying it; jumping from a run of zeros to a 1 gets noticed. A number that drops over time is more believable than one that climbs, since deaths naturally reduce it.",
   "Change your number when an obvious event explains it, such as a Sweetheart dying or a Philosopher taking an in-play character. This makes you look real and makes those players' claims look true as well.",
   "If you know which Demon is in play and expect the town to work it out, report numbers that fit it: blatantly wrong information suits a Vortox, while saying good abilities are working fits a Fang Gu.",
   "If you know the Demon type but think the town will not work it out, report numbers that point elsewhere. With a Vigormortis, for example, saying 1 or 2 can make people think it is a No Dashii.",
   "Back up your teammates' bluffs. If an evil player claims a good character whose ability supposedly failed, reporting 1 or more makes their story more convincing.",
   "A Minion hoping to be executed late in the game can report a 0 or 1 that makes no logical sense at that point, so the town chases the Minion instead of the Demon."
  ]
 },
 "dreamer": {
  "summary": [
   "Each night the Dreamer picks one player, other than themselves or a Traveller, and is shown two characters for them: one good and one evil. Exactly one is that player's real character.",
   "This tells the Dreamer what a player might be, but they can never be completely certain.",
   "If the chosen player is a Townsfolk or Outsider, the wrong character shown is a Minion or Demon.",
   "If the chosen player is a Minion or Demon, the wrong character shown is a Townsfolk or Outsider.",
   "The Dreamer may not choose themselves or any Traveller."
  ],
  "examples": [
   "The Dreamer picks the Mutant and is shown the Mutant and the Cerenovus.",
   "The Dreamer picks a Philosopher who has taken the Flowergirl ability, and is shown the Philosopher and the Vigormortis.",
   "The Evil Twin and the real Artist both claim to be the Artist, and the Dreamer picks the Evil Twin. A Storyteller helping good might show the Evil Twin with the Sweetheart, but this Storyteller helps evil by showing the Evil Twin with the Artist.",
   "The Dreamer picks the Vortox. Because the Vortox forces their information to be false, they are shown the Oracle and the No Dashii."
  ],
  "howToRun": [
   "Wake the Dreamer during the night and let them point at a player.",
   "If that player is a Townsfolk or Outsider, show their real character token together with any Minion or Demon token.",
   "If that player is a Minion or Demon, show their real character token together with any Townsfolk or Outsider token.",
   "Put the Dreamer back to sleep.",
   "When the Dreamer picks an evil player, you can help evil by showing the good character that player is bluffing, or a role that tends to stay hidden, such as the Snake Charmer, Sage, Mutant or Klutz."
  ],
  "tips": [
   "Every pick gives you a possible evil character, and that clue matters even when the other half was the truth. For example, someone shown as a Minion cannot be the Demon.",
   "You are a strong detector of the Vortox and No Dashii, because your results are easy to verify. One mismatch is grounds for suspicion; three suggest you should look elsewhere.",
   "Start with players seated far from you. A No Dashii next to you would poison you and slant your results toward evil. You can check your neighbours later.",
   "Your information is most valuable early, when few people have claimed and evil teammates have had little time to align their stories, so trust is easier to build.",
   "When swapping information with someone you checked, do not go first. An evil player can simply echo the good character you name, so let them state their role and see whether it matches.",
   "Going first with your result, if it is a good one, can persuade that player you really are the Dreamer, since such information is hard to invent.",
   "Encourage people to hold back their claims early. You can still verify claims later, but checking for yourself gets much harder once everyone is out in the open.",
   "Check players you suspect of lying. Catching one exposes their evil character and lets you decide whether to execute them.",
   "Check players you think are honest too. You can vouch for them, and if your result does not fit what you expected, you have reason to suspect interference.",
   "You can never be shown the Vortox, because it makes all good players' information false; if one is in play you will always see a different evil character for it.",
   "If you are the Good Twin, do not check your Evil Twin: you will just see the two twins, which tells you nothing. The exception is testing for the Vortox, since then the result would have to be false."
  ],
  "bluffing": [
   "Day one is the toughest, since you are claiming before others have revealed. It is easier to name an evil teammate and hope they play along; a Demon can use its three not-in-play good characters as the good options.",
   "If you claim to have picked someone whose character you do not know, ask them to reveal first and then confirm it as if you knew. Good players rarely bluff and will usually share their real character when asked or nominated.",
   "Claim to have checked players who have already revealed, so they warm to you. Telling the Clockmaker they are either the Clockmaker or the Vigormortis sounds more natural than pairing them with the Juggler or Witch.",
   "To muddy good players, say you saw them as a secretive role such as the Sage, Mutant, Sweetheart or Klutz. Even if they deny it, others may believe you got real information, though you risk some suspicion yourself, hopefully less than theirs.",
   "Only name Minions that are actually in play. Naming a Minion everyone knows is absent ruins your credibility; Storytellers normally show real in-play Minions to the Dreamer.",
   "For a good player, say they might be a Demon rather than a Minion; the town is warier of possible Demons and more likely to execute them.",
   "For an evil player, say they might be a Minion rather than a Demon; the town is less inclined to execute a possible Minion.",
   "Wait a few days before announcing yourself as the Dreamer, so you have time to settle on a consistent story.",
   "Never say a player might be the Vortox. If a Vortox were in play, the Dreamer could never be shown it, so that claim gives you away."
  ]
 },
 "flowergirl": {
  "summary": [
   "Each night after the first, the Flowergirl gets a yes or no telling them whether the Demon voted that day.",
   "A Demon's vote counts whether or not the nominee ends up executed.",
   "Raising a hand for anything other than an execution vote does not count, such as a group decision about food or backing a Traveller's exile.",
   "If the Demon role moves to another player after the Demon voted but before the Flowergirl wakes, the original Demon's vote is still detected.",
   "When there are several Demons, dead ones included, a yes means at least one of them voted."
  ],
  "examples": [
   "There is a single nomination; lots of players vote and the nominee is executed, but the Demon keeps its hand down. The Flowergirl is told no.",
   "There are three nominations and the Demon votes on the second. Nobody is executed, but the Flowergirl is told yes.",
   "Nobody is nominated, but a Traveller is exiled with every hand raised in support. The Flowergirl is told no, since backing an exile is not a vote."
  ],
  "howToRun": [
   "At dawn, put the DEMON NOT VOTED reminder on the Flowergirl and remove any DEMON VOTED reminder.",
   "During the day, if the Demon votes for any execution, replace DEMON NOT VOTED with DEMON VOTED.",
   "Each night except the first, wake the Flowergirl and shake your head for no or nod for yes, then put them back to sleep.",
   "If you lose track of whether the Demon voted, wake the Demon at night and show the DID YOU VOTE TODAY? token; they must answer truthfully before going back to sleep."
  ],
  "tips": [
   "Keep track of every vote each day. Your answer is only useful if you know who voted, and asking the group afterwards is unreliable because evil players can lie.",
   "Pay attention to who sits out as well as who votes. If most people voted and you get a no, the Demon is among the abstainers. Be wary of players who pile onto a big vote, as the Demon may be hiding in the crowd.",
   "An execution only needs votes from half the living players. Urging the town to vote no more than necessary divides players into two clean groups and makes the Demon easier to find, though it will probably make you a target sooner.",
   "Evil wants you dead. Think about pairing up with a trusted player who speaks on your behalf while you quietly collect information; a role like the Sage, which benefits from being attacked, suits this. It also shields you from the Witch, Cerenovus and Pit-Hag.",
   "You and the Town Crier complement each other, since both of you care about nominations and executions. Tracking nominations helps them, and steering votes for your own purposes costs you very little.",
   "Occasionally you can catch a Vortox. If every player voted and you are told the Demon did not, either a Vortox is in play, which is very valuable to know, or you are drunk or poisoned, which the town also wants to know."
  ],
  "bluffing": [
   "Your daily answers narrow down where the Demon can be, so avoid pointing at your evil teammates and use the voting record to get good players executed instead.",
   "If you do end up implicating evil players, make yourself look evil rather than them: lie boldly, accuse trusted players and get confused about your own role. Anyone the town thinks was trying to kill you may then look innocent, which helps if one of them is the Demon.",
   "You can guide who votes. Telling people whether to vote lets you produce more damning results the next day, but a real Flowergirl doing this would normally be killed by the Demon, so the town may wonder why you are still alive.",
   "As a Minion, try to get your Demon to kill you at night; players killed at night are trusted more than executed ones.",
   "Keeping quiet for a few days before claiming Flowergirl makes the claim more convincing, as real Flowergirls often do. You can also start by claiming a low-impact role such as the Sage or Sweetheart and reveal Flowergirl later.",
   "Flowergirl is a good fallback bluff. If your first claim collapses, say you were the Flowergirl all along and the earlier claim was cover to avoid being killed.",
   "Feel free to seem muddled. Tracking many votes is hard and real Flowergirls make mistakes, especially across several days, so admitting doubt or giving slightly inconsistent answers rarely looks suspicious.",
   "If a Vortox is in play and the town is starting to suspect it, report accurately when the Vortox voted. Good players will then flip your information and reach the wrong conclusion."
  ]
 },
 "towncrier": {
  "summary": [
   "The Town Crier learns whether any Minion nominated during the day.",
   "Each night they receive only a yes or a no.",
   "They are not told which players are Minions or how many of them nominated, only whether at least one Minion made a nomination that day."
  ],
  "examples": [
   "A single Townsfolk makes the only nomination of the day. That night the Town Crier is told no, as no Minion nominated.",
   "Four players nominate, two of whom are Minions; plenty of votes are cast but nobody is executed. That night the Town Crier is told yes.",
   "A Minion calls for a Traveller to be exiled. That night the Town Crier is told no, because calling for an exile is not a nomination."
  ],
  "howToRun": [
   "At each dawn, put the MINIONS NOT NOMINATED reminder on the Town Crier and remove any MINION NOMINATED reminder.",
   "During the day, if a Minion nominates, replace MINIONS NOT NOMINATED with MINION NOMINATED.",
   "Each night except the first, wake the Town Crier and shake your head for no (MINIONS NOT NOMINATED) or nod for yes (MINION NOMINATED). Put them back to sleep and remove the MINION NOMINATED reminder if it is there.",
   "If you are unsure whether a Minion nominated, wake each Minion at night and show the DID YOU NOMINATE TODAY? token; they must answer truthfully and then go back to sleep."
  ],
  "tips": [
   "Keep a record of who nominated. Your answer is meaningless unless you can tie it to specific players; relying on the group's memory lets evil players lie, and good players get fuzzy as days pass.",
   "Push for different players to nominate each day, since your ability grows stronger the more distinct nominators it covers.",
   "A no tells you little, because the Demon could still be someone nominated whom you want executed. A yes is much more valuable: it confirms a Minion you can then neutralise or execute.",
   "Be careful of the Witch, which also gains from nominations because they give it more chances to kill. Think about whom the Witch would likely curse, such as aggressive or frequent nominators, and steer others to nominate instead.",
   "With an Evil Twin in play, having just one twin nominate can reveal which is the Minion. Cross-check with other Townsfolk and rule out a Vortox or a malfunctioning ability first, as executing the wrong twin is fatal.",
   "The Flowergirl shares your interest in nominations and executions. Noting who votes and when helps them at no cost to you, and saves them from openly campaigning for votes and exposing themselves to the Demon.",
   "If you identify a specific Minion early, executing them is usually right. If you find one late, it may be better to leave them alive and execute others, since the aim is to execute the Demon, not Minions."
  ],
  "bluffing": [
   "Use the claim to steer who nominates and whom. Good players want your information and will nominate when you ask, which lets you direct nominations; with a Witch in play you can push a player to nominate and get them killed. This is risky and will annoy that player.",
   "Report false results that make teammates look good and good players look evil: say a Minion's nomination did not trigger you, or that a non-Minion's did.",
   "Later on, give up your fellow Minions. Exposing real threats makes you look trustworthy, and the later you do it, the less likely the town is to execute your ally.",
   "On or near the final day, claim the Demon is a Minion. If the town believes you, they may spare the Demon thinking the real one is elsewhere. Doing this too early risks them executing that player anyway to be safe.",
   "If you are the Evil Twin, say the Good Twin triggered your ability. The town will be wary of executing either twin, which gives you room to build a smear campaign toward a win.",
   "Once all Minions are dead, stop accusing good players of being Minions. In Sects & Violets many Minions leave visible traces, like Pit-Hag character changes or Witch deaths, so if those stop, good players will doubt a Town Crier who keeps insisting a Minion is alive."
  ]
 },
 "oracle": {
  "summary": [
   "Each night, the Oracle learns how many of the dead players are evil.",
   "The Oracle acts after the Demon's kill, so the number reflects everyone who will be dead when the town wakes.",
   "All evil dead players count: Minions, Demons, evil Travellers, and Townsfolk or Outsiders who have been turned evil.",
   "When counting, include Townsfolk and Outsider tokens that are turned upside down, since their alignment is the opposite of what the token suggests."
  ],
  "examples": [
   "On day one the Flowergirl is executed, and that night the Demon kills the Juggler. Every dead player is good, so the Oracle is shown 0.",
   "Midway through, seven players are dead: five good and two evil. During the day an evil Traveller is exiled, and that night the Demon kills one of its own Minions. The Oracle is shown 4."
  ],
  "howToRun": [
   "On every night except the first, wake the Oracle.",
   "Hold up fingers for the number of dead evil players (0, 1, 2 and so on).",
   "Put the Oracle back to sleep."
  ],
  "tips": [
   "A 0 means all the dead are good, so their information can be relied on.",
   "A 1 or more means at least one evil player is dead, so be careful whom you believe. The dead can be used to help unmask suspects, because they want to prove they are good.",
   "Most night deaths are good players, since the Demon picks off threats. When the count suddenly suggests an evil player has died, look first at the most recently executed player.",
   "Strange jumps in the count can expose a Fang Gu or Vigormortis: a Fang Gu leaping into an Outsider can cause unexpected rises, and a Vigormortis often kills a Minion early to keep its ability going. Other signs, like an unusually high Outsider count or Minion abilities still working with few players alive, can confirm which Demon it is, and confirming either rules out a Vortox.",
   "You can reveal early or late. Your information is useful throughout the day, so even your first reading matters. If you die early, that may hint at a Vigormortis, or that a recently executed player was evil and the Demon wanted you silenced."
  ],
  "bluffing": [
   "Say one or more of the dead are evil when they are all good, so the town distrusts the dead and ignores their information. If only one Minion is in play, it helps if that Minion stops visibly using its ability so it seems dead; for example, a Witch that curses itself every night avoids showing it is alive.",
   "If an evil player has died, claim all the dead are good. That makes the dead evil player look trustworthy, so their misinformation gets believed.",
   "Raise your numbers slowly. The good team rarely kills an evil player every day, so climbing by one each night looks suspicious; something like 0, then 1 for several nights, then 2 is more believable.",
   "If a different Demon is in play, shape your numbers to suggest a Vigormortis or Fang Gu. An unexplained rise on a quiet night hints that a Vigormortis killed a Minion, and if an evil player claims to be an Outsider, a sudden jump suggests a Fang Gu jumped into them. Both are risky long-term but cause short-term confusion.",
   "When the town executes someone it suspected, bump your false count up by one. It appears to confirm their suspicion and makes them feel their day was well spent."
  ]
 },
 "savant": {
  "summary": [
   "Once per day, the Savant may privately visit the Storyteller to receive two pieces of information.",
   "One piece is true and the other false, and the Savant is not told which is which.",
   "Visiting is the Savant's choice; the Storyteller never starts the conversation.",
   "The conversation is private, so nobody else hears it.",
   "If the Savant is drunk or poisoned, both pieces could be true or both could be false."
  ],
  "examples": [
   "The Savant is told that everyone wearing glasses is good, and that one of the players on the black couch is a Minion.",
   "The Savant is told that the Snake Charmer is in play, and that every player received true information the previous night.",
   "The Savant is told that the Demon is a woman, and that Oscar is evil.",
   "The Savant is told that Priya and Daniel are on the same team, and that exactly one Outsider is in play."
  ],
  "howToRun": [
   "When the Savant asks to talk privately, take them somewhere away from the group where nobody can listen in.",
   "Whisper two pieces of information to them, one true and one false.",
   "If you cannot come up with two straight away, take your time or ask the Savant to come back in a few minutes.",
   "Make sure the information is relevant and useful to the game.",
   "Do not name the Demon outright, as that would likely end the game too quickly.",
   "If you are stuck, give the sort of information that Townsfolk abilities usually provide."
  ],
  "tips": [
   "Each day brings one true and one false statement. Pick whichever seems more plausible and act on it, accepting you might be wrong.",
   "If evidence settles one half as true or false, the other half must be the opposite, giving you an extra fact.",
   "You can test one half through actions that would prove or disprove it, such as executing a player; the outcome then tells you about the other half.",
   "A statement known to be false is still useful, but reverse it carefully. Its opposite is not always true, because the premise may not apply, for example when there is no Witch at all.",
   "Compare your statements across days; overlaps can reveal which ones were true.",
   "Share your information with the town so it is not forgotten. Alternatively, if you can remember it or note it down unseen, you can keep it back and reveal everything at once for greater effect.",
   "Stay alive as long as possible, since each day means more information. Bluff a role the Demon is unlikely to target or simply keep quiet, but if good players are dying fast, you may need to share earlier.",
   "Listen closely to the Storyteller's exact wording, as tiny changes can completely change the meaning.",
   "Visiting every day gets you the most information but marks you as a likely Savant to the Demon, even if you have not claimed.",
   "Holding off a few days before your first visit can keep you alive longer, and information given when fewer players are alive tends to be more valuable."
  ],
  "bluffing": [
   "Keep your claims simple so you stay consistent and your evil teammates can follow along. Simple claims can also back up a bluffing Demon or cast suspicion on a neighbour.",
   "Complicated or confusing claims can bog the good team down while they decode them, drawing attention away from evil players.",
   "Ask the Storyteller what kind of information they would normally give. They will not reveal your real role, but they can suggest ideas based on their style and the setup.",
   "Avoid very specific claims, because one disproven detail can unravel the rest, especially if it points at your team.",
   "You can present two false statements or two true ones. Hiding a truth behind a lie, or undermining good players with two lies, can both work.",
   "Use your claims to turn good players against each other, for instance by suggesting roles that cannot both be in play, or by casting doubt on a group seated together.",
   "Design your two statements so that whichever turns out false, your Demon still looks clear, and the town ends up protecting them either way."
  ]
 },
 "seamstress": {
  "summary": [
   "Once per game, at night, the Seamstress may pick two players other than themselves and learn whether those two are on the same team.",
   "Because there is only one use, when and whom to pick matters a lot.",
   "Either chosen player may be alive or dead, and Travellers can be picked."
  ],
  "examples": [
   "On the first night the Seamstress picks the Barber and the Clockmaker. Both are good, so they are told yes.",
   "The Seamstress waits through the first three nights, then on the fourth picks the Fang Gu and the Sweetheart and is told no.",
   "The Pit-Hag turns the Mathematician into the Witch, who stays good. That night the Seamstress picks that Witch and the Town Crier, both good, and is told yes."
  ],
  "howToRun": [
   "Each night, wake the Seamstress.",
   "They either shake their head to pass, or point at two players other than themselves.",
   "If they picked two players, nod if they share an alignment or shake your head if they do not. If they passed, nothing happens.",
   "Put the Seamstress back to sleep.",
   "Once the ability has been used, mark the Seamstress with the NO ABILITY reminder and remove their night token from the night sheet."
  ],
  "tips": [
   "Holding off for a couple of days can pay off, as you learn more about claims, the setup and suspicious players, though you might die first and there will be fewer living players to choose from.",
   "Using it early is also sensible. You only get one shot, and dying with it unused wastes it; even a random first-night pick is better than nothing.",
   "Remember the result is about matching alignment, not about being good: two evil players also give a yes. Two good players is the likelier explanation, but cross-checking with roles like the Clockmaker helps when unsure.",
   "Pair a player you trust, alive or dead, with an unknown one. A no suggests the unknown player is evil, which is especially handy against an Evil Twin.",
   "Choose players you know little about. Learning whether they are on the same side is powerful and shapes whom you trust once they start claiming.",
   "Favour influential players, such as someone claiming Savant or Flowergirl, over a lower-impact one like a Barber.",
   "Avoid your direct neighbours if you can. A No Dashii next to you could poison you; distant players could still be poisoned, but you avoid the most likely source nearby."
  ],
  "bluffing": [
   "Announce that two good players are on opposite teams. They may start distrusting each other, and others may suspect both.",
   "If a good player has earned trust, pair them with an evil player and say they match, so the evil player borrows that trust.",
   "Name two evil players and report a match. A real Seamstress rarely picks two evil players, so the town will probably assume both are good.",
   "If the town already suspects an evil player, say you paired them with another evil player and got a mismatch. The town may conclude the second player is good, and if the suspected player plays along, they may be executed.",
   "Say you used the ability early rather than late. An evil Seamstress or Demon might live longer, but a late use is unconvincing because a real Seamstress would usually act early.",
   "The Seamstress cannot pick themselves, so your story must involve two other players."
  ]
 },
 "philosopher": {
  "summary": [
   "Once per game at night, the Philosopher may choose a good character and gain its ability. If that character is in play, its player becomes drunk.",
   "The Philosopher decides which ability to take.",
   "They gain the ability only; they remain the Philosopher and do not become that character.",
   "They may wait before choosing. If the chosen character is already in play, its player becomes drunk, and sobers up again if the Philosopher dies, becomes drunk or poisoned, or changes character.",
   "If the chosen character was not in play at the time but enters play later, that character is drunk.",
   "If the gained ability acts at night, the Philosopher wakes when that character would. If it is a first-night-only ability, the Philosopher uses it on the night they choose it.",
   "If the Philosopher gets their ability back via the Bone Collector, or uses it twice via the Barista, they may pick a new ability or the same one again.",
   "If the gained ability works after death, like the Klutz's, it still works once the Philosopher is dead."
  ],
  "examples": [
   "The Philosopher takes the Dreamer's ability and from then on wakes whenever the Dreamer normally would.",
   "On the third night the Philosopher takes the Clockmaker's ability, and that same night learns the distance from the Demon to its closest Minion.",
   "The Philosopher takes the Artist's ability while an Artist is in play, so the Artist becomes drunk. When the Philosopher later dies, the Artist is sober again; the same would happen if the Philosopher became drunk or turned into another character."
  ],
  "howToRun": [
   "Each night, wake the Philosopher. They either shake their head to wait or point to a Townsfolk or Outsider icon on their character sheet.",
   "Put the Philosopher back to sleep.",
   "If they chose a character not in play, replace the Philosopher token with that character's token and add the IS THE PHILOSOPHER reminder.",
   "If they chose a character in play, that character's player becomes drunk; mark them with the DRUNK reminder. The Philosopher may use that character's reminders.",
   "If the Philosopher dies, remove the DRUNK reminder, as the affected player sobers up."
  ],
  "tips": [
   "Your biggest asset is flexibility: you can copy almost any good character, so judge what the good team is missing and what best answers the evil team. Every Townsfolk is a reasonable pick.",
   "Clockmaker: since its information comes on the first night, you can safely take it later. It can confirm a claimed Clockmaker or help tie Minions to the Demon alongside other information.",
   "Dreamer: useful when people are reluctant to claim, as it draws information out. It gives strong results, builds trust quickly and is good at detecting the Vortox.",
   "Snake Charmer: it can find the Demon and is not affected by the Vortox, making its information especially strong. It also gives you a chance to become the Demon, though of course no one would misuse that.",
   "Mathematician: in Sects & Violets, knowing whose information is reliable is crucial, especially against Demons like the No Dashii, and the Mathematician is the best way to measure it.",
   "Flowergirl: a major threat to Sects & Violets Demons, since knowing whether the Demon voted narrows where it hides. Taking it quietly is even stronger, as the Demon may grow complacent.",
   "Town Crier: it does for Minions what the Flowergirl does for Demons. It is especially strong with a Witch around, when good players grow nervous about nominating and evil players grow bolder; taking it secretly can catch Minions who assume there is no Town Crier.",
   "Oracle: trusting the dead matters, and the Vigormortis makes that harder by letting Minions pose as innocent victims. The Oracle judges the dead and counters this, and is strong even without a Vigormortis.",
   "Savant: if the game is short on information, the Savant delivers daily clues straight from the Storyteller, and those varied facts help the good team find evil.",
   "Seamstress: comparing two players' alignments gives instant insight into whom to trust. Because it is a one-off, you can coordinate with the real Seamstress so both uses give reliable results.",
   "Artist: a single yes or no question to the Storyteller is very powerful at the right moment. It is also one-use, so timing matters, and with care the town can get two Artist questions.",
   "Juggler: the Juggler acts on its own first day, not the game's. A few days in, you can emerge as the Juggler and quickly confirm several claims; since many players avoid claiming on day one, this can outperform a real Juggler.",
   "Sage: you can claim another Townsfolk while actually taking the Sage's ability. A Flowergirl or Savant appearing in town worries the Demon, so this can bait it into killing you.",
   "You can also take an Outsider ability, such as the Barber or Klutz. It is weaker than taking a Townsfolk, but it has some advantages.",
   "Taking an Outsider already in play makes that player drunk. For instance, if the Demon may go after a Sweetheart, you can make the Sweetheart drunk so their ability does nothing when it would trigger.",
   "The Klutz ability is risky but dependable: if the game continues after the Klutz chooses, the chosen player must be good, assuming the Klutz is genuine.",
   "Acting early usually helps, since the new ability has more time to matter, and if the Demon kills you, you at least got some use out of it.",
   "Waiting is riskier but lets you choose with more knowledge of who is in play and what evil you face. A suspected Vigormortis points toward the Oracle, a problem Evil Twin toward the Seamstress, and if you just need a straight answer, the Artist is the usual choice.",
   "Gather information before choosing. Making an in-play character drunk can hurt the good team as much as help it, so learn who is in play and which pick will not damage your teammates.",
   "If someone gives regular information, such as an Oracle or Dreamer, you can secretly copy them. They become drunk, so their results should change or shift noticeably; if they stay the same, that player is almost certainly evil.",
   "Sometimes deliberately doubling up on an in-play character is best. It ensures that information reaches the town even if the Demon kills one of you, and gives the good team less reason to execute you. For example, with an Evil Twin in play and a Town Crier who may not survive the night, taking the Town Crier's ability means that if you die, the original still learns about Minion nominations.",
   "You can always just pick a favourite character; the page playfully recommends the Snake Charmer."
  ],
  "bluffing": [
   "To neutralise a particular player, claim you took their character's ability, either before you knew it was in play or afterwards because you doubted them or wanted insurance. For example, if a Savant's information is hurting evil, say you became a Savant, implying theirs is now unreliable; if asked why, argue the Savant's information is valuable, the Demon cannot kill two Savants at once, and you doubted them anyway.",
   "The Philosopher is a handy fallback if your first bluff fails or turns out to duplicate a Townsfolk in play. If a good player claims the same character, say you are the Philosopher who later gained that ability.",
   "For maximum confusion, pick a disruptive information role. The Savant is hard to fake every day but very disruptive, the Clockmaker is easy to bluff and can mislead, and the Seamstress or Artist can cause chaos. The Dreamer or Juggler mostly confirm what the town knows, letting you hide with little disruption.",
   "Instead of announcing your choice on your own, ask others which character would be most helpful for you to become, either privately with one or two people or publicly. Good players trust helpful people, and asking for input looks very helpful.",
   "If a teammate's bluff is failing, claim you took that character's ability. The town may then believe your teammate, since you have supposedly made the real one drunk. If doubts remain, say you took it because you also found your teammate suspicious. For example, if a fellow Minion's Flowergirl story is not adding up, claim you became the Flowergirl and made the original drunk; if the town still doubts them, argue it does not matter because you hold the true Flowergirl's ability either way."
  ]
 },
 "artist": {
  "summary": [
   "Once per game, during the day, the Artist may privately ask the Storyteller one yes or no question.",
   "The question can be about anything and worded however the Artist likes.",
   "The Storyteller answers truthfully with yes, no, or I don't know.",
   "The Artist must start the conversation, and it happens in private where others cannot hear."
  ],
  "examples": [
   "The Artist asks whether the Demon is in a brown chair. The answer is no, because the Demon is sitting in a black one.",
   "The Artist asks whether Marcus is the Evil Twin. The answer is yes, because he is.",
   "The Artist asks how many Minions are alive. The Storyteller asks them to reword it, since a number cannot be given as yes, no or I don't know.",
   "The Artist asks whether good is winning. The answer is I don't know: every Minion is dead, but many good players still trust the Demon."
  ],
  "howToRun": [
   "On any day, the Artist asks to speak privately.",
   "Take the Artist away from the group so nobody can overhear.",
   "Let the Artist ask their question.",
   "Whisper yes, no or I don't know. If the question cannot be answered that way, ask them to rephrase it.",
   "The ability is now spent; mark the Artist with the NO ABILITY reminder.",
   "Evil players bluffing the Artist may also ask for a private chat and pretend to ask something. To help the bluff, you can nod or shake your head as if giving an answer."
  ],
  "tips": [
   "Ask early on day one. The Demon or Pit-Hag could remove you before you use it, so each day you wait is a gamble, and an early question can still give the town a strong start.",
   "Waiting a few days can let you ask something sharper, especially in Sects & Violets, where Flowergirl, Town Crier and Oracle results narrow down where evil sits. The risk is dying before you ask.",
   "Very narrow questions such as asking whether one named player is the Demon usually get a useless no. Ask questions that split the town in half, such as whether the Demon is in a certain section, whether evil is clustered in one area, or about the Evil Twin.",
   "Without any leads, you can split the group by non-game traits, such as asking whether the Demon is among the players wearing red.",
   "With yes or no phrasing, your question can imitate many information roles. Use it to cover gaps in the town's information or to confirm or disprove a claim.",
   "Avoid being killed before asking by staying off the Demon's radar: bluff another role, or pretend you have already used your question so you seem less dangerous.",
   "Do not ask outright whether a Vortox is in play; the answer is always no, either because there is none or because your answer is false. Instead ask something you know is true, like simple arithmetic; a no means your information is corrupted.",
   "You can also probe for the Vortox with a checkable question, such as whether the Demon is among three non-adjacent players. If yes, executing them while the game continues points to a Vortox; if no, either none of them is the Demon or one of them is most likely the Vortox. Keep them non-adjacent because a No Dashii would muddy the result."
  ],
  "bluffing": [
   "An Artist could plausibly have learned almost anything, so you can use the claim to support whatever story your team is building.",
   "Implicate good players by saying you asked whether a certain character is in play or whether someone sits beside an evil player. Each good player executed is one fewer execution used on the Demon.",
   "Clear your teammates by claiming questions that exonerate them, such as whether more evil sits on one side, whether the Demon is somewhere they could not be, or whether a character an evil player is bluffing is in play. Players who think your teammates are good will look elsewhere.",
   "Decide whether your fake answer contradicts the good team's information. This is riskier for the Demon, who may be executed for contradicting, while a Minion can set up counter-arguments more freely since their death does not end the game.",
   "Be careful with a Vortox in play: any supposedly true answer you report should really be false.",
   "Do not reveal the bluff straight away. Early on, an Artist who has already used their question is a prime candidate for a throwaway execution, and losing that way as the Vortox would be embarrassing."
  ]
 },
 "juggler": {
  "summary": [
   "On their first day, the Juggler may publicly guess the characters of up to five players, and that night learns how many guesses were right.",
   "Guesses have to be made in public so that everyone hears them.",
   "The Juggler can make anywhere from zero to five guesses. Each guess links one player to one character, and players or characters may be repeated or different.",
   "That night the Juggler learns the number of correct guesses, but only if they are still alive.",
   "If the Juggler was drunk or poisoned when guessing but is sober and healthy when the ability resolves, the Storyteller still gives true information.",
   "The ability is meant to coax players into revealing their characters, which gives the good team more reliable information."
  ],
  "examples": [
   "On day one the Juggler guesses that Helen is the Town Crier, Tom is the No Dashii and Rosa is the Sage. That night they are shown 2, so two of the three were right.",
   "On night four the Savant is turned into the Juggler. The next day the new Juggler guesses that Kevin is the Pit-Hag, that Kevin is the Witch, and that Laura is the Pit-Hag. That night they are shown 1."
  ],
  "howToRun": [
   "On the first day, when the Juggler says they are using their ability, step into the circle with the Grimoire.",
   "Let the Juggler make up to five guesses, each pairing one player with one character.",
   "For every correct guess, put a CORRECT reminder on the Juggler's token, keeping the count hidden from players.",
   "That night, wake the Juggler and show the number of CORRECT reminders on your fingers, including zero.",
   "Put the Juggler back to sleep.",
   "Remove the CORRECT reminders and the Juggler's night token when convenient.",
   "If the Juggler is guessing too fast, ask them to slow down.",
   "If an evil player is bluffing the Juggler, you can shift tokens around in the Grimoire during their fake guesses so the bluff looks real."
  ],
  "tips": [
   "Guess as many good characters as you can. Confirmed good players become trustworthy, which also helps shield information roles from the Demon.",
   "Correctly guessing an evil character is powerful if you can confirm it, but hard without a lead. Teaming up with a Dreamer, who will know an evil character by then, can help, and this works well against an Evil Twin too.",
   "Make all five guesses. The result tells you a lot, and if all five are right you have five people you can fully trust.",
   "Alternatively, make just a few guesses to focus on particular players. This is good for hunting evil players or for testing for a Vortox using facts you can check.",
   "An active Juggler is a top Demon target. Having another player also claim Juggler can confuse the Demon, and if that player is a Sage, a wrong Demon choice is even worse for evil.",
   "Get as many players as possible to reveal, even ones you do not guess. Open information helps the good team coordinate and leaves the Demon without an obvious target, since someone will survive to share new information.",
   "Wrong guesses are not a penalty and can be informative. They may point to an evil player spreading confusion, a hidden Outsider such as the Sweetheart, or an effect like the Cerenovus.",
   "Teammates of a genuine Juggler can test them by secretly feeding them a false role to see whether they spot it, but should tell the Juggler afterwards.",
   "Some players will refuse to reveal: evil players, but also Outsiders like the Klutz or roles like the Oracle or Town Crier that want to stay hidden. Be suspicious of refusals, but do not condemn anyone for it automatically."
  ],
  "bluffing": [
   "Be bold. Your guesses are public, so everyone including the Storyteller hears them. Try to get as many people as possible talking about their roles.",
   "Build credibility by guessing only good players and confirming their claims as true.",
   "Or guess only good players and report that some guesses were wrong, so good players start suspecting each other and executions follow.",
   "Prop up evil teammates by guessing the good characters they are claiming and then confirming them, making them look good.",
   "Undermine a specific player by saying their guess was wrong, alone or together with other trusted players. This is especially useful against the Good Twin, whose execution can hand the Evil Twin a win, and it can also make a Savant or Clockmaker look unreliable.",
   "Watch out for players who give you a fake character to trap you. If you guess what they told you and claim it was correct, they will know you are lying. You can say they lied instead, or blame a No Dashii, Vortox or dead Sweetheart, though those excuses are harder to sell.",
   "A bluffed Juggler can expose valuable targets such as Flowergirls, Savants and Oracles, helping the Demon choose kills. In Sects & Violets most targets are fine for the Demon, but some are better than others."
  ]
 },
 "sage": {
  "summary": [
   "While alive, the Sage learns nothing.",
   "If the Demon kills the Sage at night, the Sage learns that one of two particular players is the Demon.",
   "Only a Demon kill triggers this; being executed does not.",
   "Jinxes: with the Leviathan or Riot, a Sage chosen by the Demon uses the ability without dying. With the Recluse, the Recluse might show up to the Sage as the Demon."
  ],
  "examples": [
   "On the second night the Demon kills the Sage, and the Storyteller points to two players, one of whom is the Demon.",
   "On the final night the Demon kills a drunk Sage. The Storyteller points to one dead player and one of the three still alive; because the Sage is drunk, the information is wrong.",
   "The Pit-Hag makes a new Demon, and the Storyteller chooses to kill the old Demon and the Sage. The Pit-Hag caused the Sage's death, not the Demon, so the Sage does not wake to learn anything."
  ],
  "howToRun": [
   "If the Demon killed the Sage, wake the Sage.",
   "Point to two players, one of whom is the Demon.",
   "Put the Sage back to sleep.",
   "If the Sage dies early, show two living players so evil still has a slim chance of winning.",
   "If the Sage dies on the final night, you may show one living player and one dead player."
  ],
  "tips": [
   "Try to get the Demon to kill you as early as you can, by whatever means work, such as acting like a role the Demon would target or keeping quiet. Learning early leaves the town enough days to execute both suspects.",
   "If the Demon kills you, reveal your role and your two players straight away. Holding out until the last day gives you less time to convince the town and may leave you with only partial information.",
   "You can publicly claim Sage to stay alive until the final day. If the town trusts you, the Demon may leave you alone and target others, and staying alive denies evil a win by having the living majority while leaving the town only two players to choose from.",
   "Dying at night without learning anything is still useful: the only way that happens without a Demon kill is an arbitrary Pit-Hag death, which you can point to as evidence."
  ],
  "bluffing": [
   "A Sage's ability only matters on death, so committing to this bluff means accepting you will die. If the town believes you, they will spend two days on the players you name instead of the Demon. This works especially well for a Fang Gu, which may die by jumping into an Outsider, or when a Pit-Hag is causing chaotic evil deaths.",
   "To stay alive longer, privately tell one trusted good player you are the Sage, ideally someone with a strong claim like a Savant or Flowergirl. When suspicion builds, say they were the only one you told, then accuse them of being the Demon who spared you or of leaking your role.",
   "If another information bluff is falling apart, switching to a Sage claim can help: the town may assume you lied for good reasons, such as drawing the Demon's attention, and leave you alone."
  ]
 },
 "sweetheart": {
  "summary": [
   "When the Sweetheart dies, one player becomes drunk for the rest of the game.",
   "The Storyteller picks which player becomes drunk.",
   "The ability keeps working after the Sweetheart is dead."
  ],
  "examples": [
   "The Sweetheart dies and the Mathematician becomes drunk, so their nightly number may now be wrong.",
   "The Sweetheart dies and the Mutant becomes drunk. The Mutant could openly claim their character without real danger, but they do not know they are drunk.",
   "The Sweetheart dies and the Demon becomes drunk, so its night kills stop working."
  ],
  "howToRun": [
   "If the Sweetheart dies, pick any one player and mark them with the DRUNK reminder.",
   "The Sweetheart's ability continues to apply after death.",
   "Usually you should make a Townsfolk drunk, since that hurts the good team.",
   "If evil is clearly winning, you may choose an Outsider, a Minion or the Demon instead."
  ],
  "tips": [
   "Try not to die. Your death makes someone drunk and their information untrustworthy from then on. An evil player might be the one chosen, but as an Outsider you should assume a good player was hit.",
   "Bluff as a role the Demon would rather not kill, such as the Sage, or one whose ability is already spent, like the Artist or Juggler, so the Demon looks elsewhere. Consider quietly telling one or two players the truth so they know your claimed information is false.",
   "If you die, reveal immediately, as your death effect matters to the good team. Revealing before an execution is also useful, since the Demon then has to choose between killing you and a bigger threat such as a prominent Philosopher.",
   "After you die, help work out who is drunk. Ruling out drunk players also tells the town who is sober and reliable.",
   "Beware the Witch and Cerenovus: you can die from a bad nomination or from Minion-induced madness, not just from the Demon.",
   "If you are going to die, try to make it late. Your effect depends on who is still alive; early on you might spoil an Oracle or Town Crier, but late in the game, with only a few claimed roles left, your death may matter little."
  ],
  "bluffing": [
   "Real Sweethearts rarely reveal immediately; they usually bluff another role or stay quiet at first, so doing the same looks genuine.",
   "The Sweetheart is a useful fallback. If someone else claims your role, admitting to being the Sweetheart may be believed, and revealing it after several failed bluffs can also work.",
   "If you reveal and survive for several days, expect the Demon to target you soon, and the town may get suspicious if you live too long after revealing.",
   "Dying, ideally at night, is very effective, especially for a Minion or a Demon like the Fang Gu. The town will believe someone is drunk when nobody is, casting doubt on information and making good players look suspicious.",
   "Once dead, announce yourself publicly as soon as you can, then push the town to search for the drunk player, which distracts them from the Demon. Keep reminding everyone that someone is drunk."
  ]
 },
 "klutz": {
  "summary": [
   "When the Klutz learns they have died, they must publicly choose one living player.",
   "If that player is evil, the good team loses immediately; if they are good, nothing happens and the game carries on.",
   "The Klutz can accidentally lose the game for their team, so they must choose carefully.",
   "The choice belongs to the Klutz alone, although others may offer advice.",
   "The Storyteller does not have to remind the Klutz of their ability. The Klutz must act soon after learning of their death, and deliberately stalling or skipping the choice is cheating."
  ],
  "examples": [
   "The Klutz is executed and, after much confusion, picks a player who turns out to be the Seamstress. Since that player is good, night falls and the game goes on.",
   "The Demon kills Gary, who is the Klutz. In the morning Gary announces his role and, after a few minutes of discussion, publicly picks the player who is the Demon. The game ends at once and evil wins."
  ],
  "howToRun": [
   "When the Klutz is declared dead, they must announce that they are the Klutz and point at a player. Give them time to decide.",
   "If the chosen player is evil, the game ends and evil wins.",
   "If the chosen player is good, play continues.",
   "If the Klutz is evil and picks an evil player, the game ends and good wins instead.",
   "If the Klutz does not realise they need to choose upon dying, remind them privately, as newer players may not understand the ability."
  ],
  "tips": [
   "Try not to die. As with most Sects & Violets Outsiders, your ability only matters on death, but a bad choice can end the game.",
   "If the good team is struggling, you can die on purpose and pick someone to prove they are good. This is powerful but risky; like the Snake Charmer, it is not corrupted by the Vortox, so the result is reliable whatever Demon is in play.",
   "Before you die, identify a living player you are confident is good to serve as a safe pick. You can choose whether to tell them first: telling them can build trust, while keeping it secret makes your pick a surprise but may look like collusion.",
   "Avoid picking players involved in a doubled character claim, since one of them is probably evil; this includes the Evil Twin and the Good Twin.",
   "If the town wants to execute you, you can announce in advance whom you will pick after dying. The town may hesitate if that player might be evil, and if the Demon does not kill you that night, it may be because it knows you would pick a good player.",
   "If you die, pick someone, and the game continues, that player is almost certainly good. The Klutz is unaffected by the Vortox and No Dashii, and probably by the Sweetheart and Philosopher, so you can assume you were not drunk or poisoned."
  ],
  "bluffing": [
   "Dying and then claiming Klutz can be strong. Evil players often die in the normal course of a game, which makes the claim believable; it suits a Fang Gu that has just jumped or a Minion killed by a Vigormortis.",
   "When you make your pick, one option is to choose a good player the town also believes is good. That makes you look trustworthy, so people listen to your claims.",
   "If your claim is strong and believed, pick a player you know is evil. The town will assume they are good and stop looking at them for a while.",
   "If your claim is weak, pick a good player the town is unsure about. That ties them to you, so if you are exposed as evil, they go down with you.",
   "If your claim is weak and the town suspects you of dragging down a good player, pick an evil teammate to make them look good. The harder you insist they are evil, the more the town will defend them.",
   "Klutz works well as a fallback bluff. Stay quiet or claim another role at first and reveal Klutz later, just as a real Klutz might, which makes the claim more believable.",
   "For a long game, privately tell one or two players you are the Klutz while publicly claiming something else. You build trust by seemingly trusting them not to kill you, and they may then spread misinformation for you.",
   "Revealing while alive is not ideal but sometimes necessary, for example to avoid execution. You might also reveal once the number of claimed Outsiders already matches the number in play, muddying the picture, making the Outsiders look suspicious and hinting at a Fang Gu. Revealing near the end, such as on the final day, is often best, as there is little reason to hide from the Demon by then."
  ]
 },
 "barber": {
  "summary": [
   "When the Barber dies, the Demon gets the option of picking two players (neither of whom may be a different Demon) and exchanging their characters.",
   "The two swapped players keep whatever alignment they had before; each one is told which character they now are.",
   "Swapping is optional: the Demon may pass and change nobody.",
   "A player who ends up with a new character gains that whole ability, including start-of-game information and once-per-game powers, even if the previous holder of that character had already spent it.",
   "If two or more Demons are alive, the Storyteller picks which of them gets to make the swap.",
   "The Demon is allowed to include itself as one of the two players.",
   "The Demon may not choose a player who is another Demon.",
   "If someone dies first and only afterwards becomes the Barber, the Demon does not get a swap that night."
  ],
  "examples": [
   "The Barber dies. The Demon thinks about trading the Clockmaker's and the Juggler's characters, then decides to leave everything as it is.",
   "The Barber dies, and the Demon exchanges the characters of the living Oracle and the dead Barber. Now the Barber is alive and the Oracle is dead.",
   "The Barber dies, and the Vortox trades characters with a Witch who is still alive.",
   "The Barber dies, and the Vigormortis trades characters with a dead Sweetheart, so the former Vigormortis player is now an evil Sweetheart. The game does not end, because the Pit-Hag had made a good Demon the night before."
  ],
  "howToRun": [
   "When the Barber dies, place the reminder showing that haircuts will happen tonight next to the Barber's token.",
   "That night, wake the Demon, show the token saying a character has selected them, then the Barber token. The Demon either shakes their head to pass or points at two players. Send the Demon back to sleep and take away the haircut reminder.",
   "If two players were chosen, exchange their character tokens. Wake each of them separately, show the 'you are' token and their new character token, and put them back to sleep. If a player's alignment no longer matches the colour of their new token, turn the token upside down to record it.",
   "If a good player has become a Minion or Demon, or an evil player has become a Townsfolk or Outsider, you may remind them that their team has not changed."
  ],
  "tips": [
   "Try hard not to die: your death hands the evil team a powerful tool they can use to disrupt good.",
   "To stay alive, claim a character the Demon has little reason to kill, such as the Sage, or one whose ability is already used up, like the Artist or Juggler. If the Demon thinks you are low value they may hit someone else. You could privately tell one or two players your real character so they know your public claim is false.",
   "If you do die, reveal yourself, but hold off for a few minutes. Good players who were swapped will usually speak first, and that makes your claim more believable when you make it.",
   "Getting yourself killed on purpose can be reasonable if the evil players are already known or mostly dead. Then the hardest-to-spot swap, between two evil players, is less likely, so the Demon will probably either swap good players, exposing them, or do nothing, which limits the damage.",
   "If you are good and your character changed on the night the Barber died, tell the group quickly. It proves a Barber was in play and helps find your swap partner, who will probably also come forward unless they are evil, letting the two of you trust each other.",
   "For a Demon caught off guard by the Barber's death: the ability is strong but awkward, and there are several ways to use it.",
   "Swapping two evil players usually moves the Demon onto a different evil player. This undermines information from characters like the Flowergirl, Savant and Dreamer, and if timed well it can lead the good team off the scent.",
   "Swapping two good players (alive or dead, including the freshly dead Barber) can disable awkward characters like the Philosopher or Sage, put a known Mutant in a tough spot, or just sow confusion. The swapped players will know they changed and can trust each other, so make sure the gain outweighs that.",
   "Swapping an evil player with a good one is usually risky, because a good player holding an evil-friendly ability, such as a good Witch or Cerenovus, can do real harm to evil. That said, such a player may be threatening enough to both sides that good executes them. Handing an evil player a useful good ability, like the Sweetheart, Philosopher or Snake Charmer, can also be strong.",
   "Doing nothing is fine if no good character is worth disrupting and the evil team is happy with its roles. It has no effect on the game itself, but it can make the Barber look like a liar or suggest that the Demon and a Minion swapped, which misleads good."
  ],
  "bluffing": [
   "Genuine Barbers frequently keep quiet about their role, or claim something else, while they are alive.",
   "You can instead claim the Barber early. Players will probably still want to keep you alive, so either approach works about as well.",
   "If you die, no good player will report a swap. You will have to persuade the group that the Demon either swapped nobody or swapped two evil players.",
   "If you die while two other evil players are still alive, have them say their characters were swapped. That makes your Barber claim look real and boosts their credibility. For instance, a Witch bluffing the Barber dies, and the Vigormortis and Pit-Hag then claim they were swapped into the Sage and Dreamer they had been pretending to be."
  ]
 },
 "mutant": {
  "summary": [
   "The Mutant can be executed for trying to reveal what they are.",
   "Being 'mad' about something means trying to get the group to believe it. A Mutant who is mad about being the Mutant is trying to make people think they are the Mutant; mad about being an Outsider means trying to make people think they are an Outsider.",
   "This madness can come through spoken hints or through staying silent when asked. The Storyteller judges what the Mutant is up to, and if they decide the Mutant is in any way trying to convince people they are an Outsider, they can execute them, even outside nominations or during the night. That uses the day's single execution, so no further execution can happen that day in the normal way.",
   "If the Mutant hints at their identity during the night, the Storyteller may execute them then, even if someone was already executed that day. The night carries on as usual, and a regular execution can still happen the following day."
  ],
  "examples": [
   "A few seconds into the first day, the Mutant announces to everyone that they are the Mutant. The Storyteller executes them on the spot, and there are no nominations that day because the day's one execution is used.",
   "The Witch quietly tells the Storyteller that Marcus, the Mutant, told her he was the Klutz. The Storyteller executes the Mutant straight away.",
   "The Mutant says only that they are a Townsfolk, without naming one. When the group asks if they are the Mutant, they say nothing; after roughly a minute of silence, the Storyteller executes them.",
   "The Mutant claims the Oracle and shares invented Oracle results, then says they are certainly not the Mutant while slipping in a sly wink. The Storyteller executes them immediately."
  ],
  "howToRun": [
   "At any moment, night included, if you decide the Mutant is mad about being an Outsider, you may execute them. Tell the group, the Mutant dies, and mark them with a shroud.",
   "If this happens during the day before the regular execution, move on to night, since only one execution is allowed per day."
  ],
  "tips": [
   "Never say you are the Mutant or that you are an Outsider. The Storyteller looks at what you seem to be attempting rather than your exact words, so saying you might or might not be the Mutant, or keeping quiet while everyone asks for your character, can both count as trying to convince the group.",
   "Be active rather than quiet. A Mutant who says nothing all game tends to get executed. Pick a Townsfolk to claim and play it believably. If the Demon kills you instead, that is still good for your team, since some other player, probably a Townsfolk, lives.",
   "Revealing yourself on purpose cuts both ways. If you are executed, the town knows you were good and trusts you. But good loses control of that day's execution, and doing it early can stop the Savant, Artist or Juggler from using their abilities. The Storyteller might also choose not to execute you, leaving you unconfirmed and looking very suspicious.",
   "Think about privately telling one or two players you trust. A fake Townsfolk claim can look bad if your information clashes with what others are getting; trusted allies who know the truth can ignore your claims and defend you. It also helps the group judge whether a Fang Gu is in play.",
   "Be careful near the Storyteller, who will be watching for any sign of madness; it takes very little for them to execute you, which costs good a chance to execute the Demon. Do not discuss your character within their hearing, and be cautious around players you suspect are evil, as they can report you."
  ],
  "bluffing": [
   "The Mutant is a handy fallback if a riskier claim starts to collapse. Oracle information that does not add up, for example, can be explained as you lying to protect yourself.",
   "If you reveal your supposed identity, the Storyteller cannot execute you because you are not really the Mutant. Explain this away by pointing out that the Mutant's execution is only possible, not required: the Storyteller might spare a Mutant to make them look shady or to avoid confirming things for the town. Use this if you are not executed.",
   "Confide in a few players in secret to win their trust. They will defend you when others question your confusing claims, and since your execution would take control away from good, they have reason to protect you, which also keeps them occupied.",
   "The Mutant gets little information and is hard to bluff through logic, so play up the emotional side instead: ask others to keep your secret, seem nervous around the Storyteller and suspected evil players, and be helpful.",
   "A fake Mutant can confuse the Outsider count. For instance, you might urgently whisper to good players that a Sweetheart is lying because you are the true Outsider. This raises the possibility of a Fang Gu and casts doubt on genuine Outsiders when they reveal, and because others end up arguing about you on your behalf, real Outsiders find it harder to challenge you directly."
  ]
 },
 "witch": {
  "summary": [
   "Every night the Witch places a curse on one player. If that player makes a nomination the next day, they die.",
   "The nomination itself still stands, so the vote goes ahead.",
   "A curse only lasts for one day, though the Witch is free to curse the same person again the following night.",
   "When just three players remain alive, any curse is lifted and the Witch stops waking."
  ],
  "examples": [
   "The Sage is cursed and nominates the Dreamer the next day. The Sage dies at once, but the Dreamer still faces a vote and dies if executed.",
   "The Witch curses herself, then nominates the Demon the next day and dies. The vote on the Demon falls short, so nominations keep going.",
   "The Witch curses the Klutz, but that night the Fang Gu attacks the Klutz, who becomes the new Fang Gu while still cursed. The new Fang Gu nominates, dies, and good wins.",
   "The Witch curses the Savant. The Demon's kill that night leaves only three players alive, so the curse disappears and the Savant can nominate without danger.",
   "The Witch curses the Juggler, who calls for a Traveller to be exiled the next day. The Juggler lives and may still nominate, since exiles are not affected by abilities."
  ],
  "howToRun": [
   "Each night, wake the Witch and have them point at any player.",
   "Send the Witch back to sleep.",
   "Put the CURSED reminder on the chosen player.",
   "During the next day, if that player nominates, announce right away that they have died.",
   "Then let nominations carry on as usual."
  ],
  "tips": [
   "Picking your target is the most important thing you do. Work with your team so you do not curse the same player the Demon is about to kill.",
   "Loud, chatty players make good targets: a bit of prodding can get them to nominate, and losing them often wrecks their plans.",
   "Go after players whose claims you want removed, like the Savant, Flowergirl or Klutz. The Sage is also worth cursing, since their information only comes from a Demon kill and the curse can stop that happening.",
   "Players who nominate a lot are good targets because they are likely to keep doing it.",
   "Clever towns sometimes spread nominations onto unlikely targets to protect a Town Crier. In that case, curse quiet players who have not nominated yet and let the good team talk themselves into trouble.",
   "Cursing yourself or another evil player can make you look trustworthy, since Witch deaths usually seem good. A well-timed sacrifice can get you behind enemy lines, but watch out for the Oracle, who can spot evil players among the newly dead and point suspicion back at you.",
   "Keeping your identity hidden can protect other Minions' bluffs. A Witch's presence is very visible, so it could expose a fake claim such as a pretend Evil Twin. You can curse a dead player when you need to conceal your ability."
  ],
  "fighting": [
   "Be careful about nominating, particularly on day one, unless you know there is no Witch. If someone has already died from nominating, keep being careful.",
   "Get quieter players to make nominations, as they are less likely to have been cursed.",
   "If you are a loud or leading voice, hold back from nominating unless the Witch has already claimed a victim.",
   "If there is no Witch, there is nothing to fear. Use the Minion claims to rule it out; for example, if the Minions are said to be the Pit-Hag and Cerenovus, a Witch is unlikely.",
   "Players killed by a Witch curse are usually good, especially strong characters like the Savant, Flowergirl or Clockmaker.",
   "Do not let fear paralyse you. Losing one or two players to careless nominations is not the end; concentrate on winning from where you are."
  ]
 },
 "cerenovus": {
  "summary": [
   "Each night the Cerenovus chooses a player and a good character (a Townsfolk or Outsider). The next day that player must be mad that they are that character, or risk being executed.",
   "The point of the Cerenovus is to force players to pretend to be something other than what they really are.",
   "A mad player has to make a genuine, solid attempt to convince the group; dropping hints does not count. Nobody can be made to say anything, but the Storyteller will punish a player who does not really try.",
   "An evil player who is mad could be executed this way, but the Storyteller never has to do it, which stops evil from exploiting it to win. An execution for madness uses up the day's one execution, just like the Mutant's."
  ],
  "examples": [
   "The Barber is made mad about being the Savant. The next day they claim the Savant, visit the Storyteller, and present two invented statements. When asked if they are mad, they insist they are not, and they survive.",
   "A dead Artist is made mad about being the Sage. The next day they never mention the Sage and are executed.",
   "The Flowergirl is made mad about being the Clockmaker. Publicly they claim the Clockmaker and say the Demon is two seats from its nearest Minion, but privately they hint to others that they are mad. The Storyteller overhears and executes them."
  ],
  "howToRun": [
   "At night, wake the Cerenovus. They point at a player and at a Townsfolk or Outsider on the sheet. Send them back to sleep.",
   "Put the MAD reminder on that player. Wake them and show the token saying a character selected them, then the Cerenovus token, then the character they must be mad about. Put them back to sleep.",
   "During the following day or night, if the mad player has not genuinely tried to convince the group, you may execute them. Announce it and the player dies. If this happens during the day before the normal execution, move to night, since only one execution can happen per day."
  ],
  "tips": [
   "Madness can badly damage good: it can stop someone sharing information, force them to change their story or pair up with another good player, and even get them executed if they will not go along. Pick the target and character with your goal in mind.",
   "Aim at talkative players or those steering the group. They may have earned trust or be very sure of themselves, and madness hampers their coordination or plants doubt.",
   "If someone is sharing key information, such as the Flowergirl, Seamstress or Oracle, madness can shut them down by making them play a different character. Keep track of who is listening to them and focus on those players too.",
   "Late in the game, making someone mad about a complex character like the Savant forces them to make up several days' worth of information, which is fun and distracting for good.",
   "Be subtle or consistent. Targeting the same person every day stops them revealing what is going on, though it narrows your choices. Believable characters help too, like an Outsider when a Fang Gu is suspected, or the Snake Charmer for a player whose information has been patchy.",
   "Make the story hang together. For instance, have someone bluff the Dreamer one day and then make them mad about the Sage, so the change seems plausible. You can also back the evil team's story, such as making players mad about being Outsiders when evil is pushing a Fang Gu theory.",
   "If a Vortox might be in play, good will not want to skip executions and may fall back on 'safe' executions of players whose abilities are spent, like the Clockmaker or Artist. Making a strong character mad about being one of those can get them executed, and if they object they may break madness and die anyway.",
   "Dead players can be made mad too, and a dead player who breaks madness can still be executed. That robs good of their choice of execution and gives evil a free night. If you know who the Demon is killing, make that player mad about being the Barber, Sweetheart or Klutz to distract the town.",
   "Making someone mad about the Mutant is usually a waste. They will just claim the Mutant, which achieves nothing since they probably lack the ability, and the town will then suspect madness and realise there is a Cerenovus.",
   "You can target evil players on purpose so they look trustworthy, since good tends to trust someone evil seems to have targeted. The danger is they get executed if they handle the madness badly, so warn the Demon first.",
   "Madness becomes public, so within a few days good will know a Cerenovus exists. If evil is bluffing other Minions, a madness death can expose that bluff; in a game with one Minion, for example, a Pit-Hag claim cannot be true if someone died from madness.",
   "The Storyteller judges how sincere a mad player is. Newer players may be let off lightly while experienced ones are held to a higher bar, so targeting veterans can produce more convincing and entertaining performances."
  ],
  "fighting": [
   "Know what madness asks of you: genuinely persuade the group you are that character. Name it, invent information if that character would have some, and call out anyone else claiming it as a liar. Naming the character and then going quiet will probably get you executed. Tone, energy and how strongly you argue count for more than exact wording, and a sincere effort usually keeps you safe.",
   "Sometimes breaking madness is worth it. An Oracle or similar character with vital information might do better to reveal their real role, share what they know and accept execution. Weaker performers may get executed too, which is not a disaster as there are more days left to find the Demon.",
   "Watch out for the Storyteller, who keeps a close eye on mad players. A wink, or whispering your real role to a neighbour when you think nobody is looking, can get you executed instantly if the Storyteller notices.",
   "Watch out for evil players. A private confession to someone next to you might reach an evil player who then tells the group or the Storyteller, getting you executed.",
   "Do not push too hard on someone who might be mad. They could be mad or lying for other reasons, and if the group broadly agrees they are just repeating their madness, the Storyteller may execute them.",
   "Dead players can be targeted, and a corpse who does not play their madness well enough can be executed. That uses the day's only execution, so there are no nominations and the game goes to night.",
   "Unexpected or strange executions are a sign there is a Cerenovus. Players may reveal earlier madness, which can be checked against their claims. If two players say they were targeted on the same past night, at least one is lying and likely evil. The Cerenovus nearly always picks good players and never the Demon, so previously targeted players are probably not the Demon; keep them alive and focus elsewhere."
  ]
 },
 "pithag": {
  "summary": [
   "Every night the Pit-Hag selects a player and a character that player will turn into.",
   "Duplicates cannot be made: if the chosen character is already in play, nothing happens."
  ],
  "examples": [
   "The Pit-Hag tries to turn the Savant into the Sage, but a Sage already exists in the game, so there is no change.",
   "The Pit-Hag turns the Flowergirl into the Evil Twin, which makes a good Evil Twin. The new twin and an evil player are woken and learn each other's characters.",
   "On the last night, the Pit-Hag makes the Oracle a good No Dashii. The Storyteller kills only the evil Demon, leaving a single Demon alive for the final day."
  ],
  "howToRun": [
   "On every night but the first, wake the Pit-Hag. They point at a player and at a character on their sheet, then go back to sleep.",
   "If that character is already in play, nothing happens.",
   "Otherwise, wake the chosen player, show them the YOU ARE token followed by their new character token, then put them to sleep and replace their old token with the new one. Their alignment does not change, so you may need to flip tokens or give a thumbs up or down as a reminder.",
   "If a Demon was created, you may pick players to kill or protect that night to keep things balanced. Any extra deaths count as attacks by the Pit-Hag.",
   "If one Demon became a different Demon, it is usually best for nobody to die that night, which tells good that the Demon changed. You can still wake the Demon and see who they pick before deciding that no one dies.",
   "If a new evil Demon was created, it is usually best to kill the old Demon plus one other player so good can tell the Demon changed.",
   "If a good Demon was created, kill one of the Demons on the final night. Until then you can leave both alive, but be careful, because good only wins once every Demon is dead."
  ],
  "tips": [
   "Your ability changes characters, not alignments. A good player made into a Witch is still good, and an evil player made into a Philosopher is still evil, so expect surprises when you create new characters.",
   "You can change your Demon into another kind of Demon, move the Demon by turning an evil player into a new one, or even make a good Demon from an opponent. The Storyteller balances this with deaths, often killing the old Demon. A type change alone may cause a night with no deaths, hinting that something happened. A good Demon can be dangerous to evil, and changing a Vigormortis removes its dead Minions' abilities.",
   "Turn players into Outsiders. Making the Savant a Sweetheart, or a suspected Sage a Klutz, can throw them off. If your Demon is in trouble, you can also create a new Fang Gu.",
   "Turn problem Townsfolk into ones that matter less in this particular game. An Oracle is a threat when a Vigormortis is in play, for instance, while a Clockmaker may be less important. Making someone a conditional Townsfolk like the Sage can also cancel out their information.",
   "Coordinate with your team: do not transform a Townsfolk the Demon is about to kill. You can also make someone the Klutz just as the Demon kills them, catching them unprepared.",
   "You can create Minions, even good ones like the Witch or Cerenovus. They can cause plenty of chaos, but they may also harm evil players.",
   "You can transform yourself. That ends your transformations but can reshape the game: become a No Dashii to take over as Demon, become a Philosopher and take the Flowergirl ability to make the real Flowergirl drunk, or become a Witch and start cursing.",
   "On a night you transform nobody, evil players can claim they were turned into an out-of-play good character even though they were not. Good usually trusts players who say they were transformed.",
   "At some point, stop transforming. While transformations keep happening, good knows the Pit-Hag is alive, which matters most in one-Minion games or games with an Evil Twin. Once good suspects a Minion has died, they lose track of which dead players were good.",
   "If a teammate claims to have been affected by the Cerenovus, or claims an Evil Twin is in play, that can clash with a good player saying the Pit-Hag transformed them; with only one Minion, a Cerenovus claim makes no sense. Hold off on transforming people if you want your teammates' claims believed.",
   "Travellers can only be transformed if the Storyteller allows it as an optional rule. If a Traveller becomes a non-Traveller, their token in the Town Square changes, which reveals there is a Pit-Hag."
  ],
  "fighting": [
   "If you are transformed, tell the town the next day. People will probably believe you are good, since the Pit-Hag chose you.",
   "As long as transformations continue, the Pit-Hag is alive. In a one-Minion game, that means executed players can be trusted as good while the transformations keep coming.",
   "If transformations stop, the Pit-Hag may have changed an evil player who is keeping quiet, picked a character already in play, or died. Look into each possibility.",
   "More than one death in a night means the Pit-Hag made a new Demon. A Demon type change might produce no deaths, while a new Demon player might produce two, one of which is likely a Demon. Assume the Demon type has changed, perhaps to a Vortox or a Fang Gu replacing a No Dashii, and that previously poisoned Townsfolk may now be healthy.",
   "A new character does not mean a new alignment. A good player made into a Witch is still good and might curse evil players, and a good player made into a Demon is a good Demon who can kill, possibly the evil Demon. Good still needs every Demon dead, including a good one.",
   "Bluff a character the Pit-Hag would not want, such as the Sweetheart. Since it can only create characters not in play, it may avoid your claimed character and pick one that is actually in play, wasting the transformation."
  ]
 },
 "eviltwin": {
  "summary": [
   "The Evil Twin mirrors a good character, and nobody else can tell which twin is the good one and which is evil.",
   "The Storyteller chooses a good player to be paired with the Evil Twin; this player is the Good Twin.",
   "On the first night, both twins wake, see each other, and learn each other's character.",
   "If the Good Twin is executed, evil wins. If the Evil Twin is executed, play continues; because a dead Evil Twin has no ability, executing the Good Twin later does not end the game.",
   "Good cannot win while both twins are alive. Killing the Demon alone is not enough; the Evil Twin must die too.",
   "If a good player becomes an Evil Twin, they stay good, and an evil player becomes their twin. What counts is alignment, not character: executing the evil twin is safe for good, but executing the good one wins it for evil.",
   "If both twins end up on the same team, the Storyteller picks a new twin."
  ],
  "examples": [
   "Both twins claim the Oracle. The Evil Twin gets executed and the game goes on.",
   "The Demon dies, so the night deaths stop. Two days later the Evil Twin dies and good wins.",
   "The Pit-Hag turns the good Sage into the Evil Twin, and the matching twin is an evil Witch. The good Evil Twin is executed, and evil wins."
  ],
  "howToRun": [
   "During setup, choose the Good Twin by putting the TWIN reminder on a good character.",
   "On the first night, wake both twins so they see each other. Point to the Evil Twin and show that token to the Good Twin, then point to the Good Twin and show its character token to the Evil Twin. Put them both back to sleep.",
   "While both twins live, good cannot win, and executing the twin who is good makes evil win.",
   "If a Pit-Hag creates an Evil Twin on the final night, make the other twin either the Demon player or a dead player so that good can still win.",
   "Picking a Traveller to be a twin is rarely a good idea."
  ],
  "tips": [
   "Keep saying loudly that the Good Twin is the evil one, because that is exactly what the Good Twin will be saying about you.",
   "Claiming the Good Twin's character is the safest bluff. Both twins having the same claim does not add much suspicion, whereas claiming a different role could expose you if that role is actually in play.",
   "Be fierce, not laid-back. A real Good Twin would fight hard against being executed, so an evil twin who seems unbothered will probably get executed.",
   "Denying everything rarely works, because it leaves good with a choice in which executing the player making the accusation is the safer option.",
   "Aim to get the Good Twin executed, using true or false information and arguments to persuade good that the Good Twin is really the Evil Twin.",
   "Evil players who are not twins should back the Evil Twin by giving false information that makes the Good Twin look bad and pushing for their execution. True information that looks damning in context can also help, as with the Artist.",
   "The Demon can stop killing at night so good assumes the Demon was whoever they executed the day before.",
   "Because the game continues even if the Demon dies, the Demon can try bolder bluffs like the Savant, Dreamer, Snake Charmer or Flowergirl.",
   "Rarely, if there is no Evil Twin, two evil players can both claim to be the Good Twin and accuse each other. The one evil wants executed should look more suspicious. In Sects & Violets the real Minions must avoid visible ability use, or the bluff falls apart.",
   "Rarely, if there is no Evil Twin, an evil player can claim to be the Good Twin and accuse a good player of being the Evil Twin. The accused will deny it, so this takes strong bluffing, and in Sects & Violets the real Minion must avoid obvious ability use, such as a visible Cerenovus madness death, or the bluff is exposed."
  ],
  "fighting": [
   "Two players accusing each other means there is an Evil Twin. With only one Minion, that rules out the Witch, Cerenovus and Pit-Hag.",
   "Do not hurry. Wait a few days, or until the last third of the game, before deciding which twin to execute, because executing the wrong one loses the game.",
   "Prioritise finding the Evil Twin over the Demon: good must execute the Evil Twin and must never execute the Good Twin. Evil wins at three players if both twins and the Demon are alive, so the Evil Twin may need to die before the Demon.",
   "If both twins claim the same role with clashing information, check whose story holds up; the liar is the Evil Twin. A real Juggler's results should be accurate, for example.",
   "Use Townsfolk abilities. A Town Crier can catch the Evil Twin nominating, a Juggler can guess the Evil Twin, a Seamstress can compare alignments, a Clockmaker can locate the Demon and infer the twin, and an Artist can simply ask. A Dreamer should not waste a night on either twin.",
   "If only one player is accusing another, it is safer to execute the accused than the accuser, since executing the accuser could lose the game.",
   "When night deaths stop, the Demon is probably dead, and the most recently executed player is probably the Demon."
  ]
 },
 "nodashii": {
  "summary": [
   "The No Dashii poisons the nearest Townsfolk on each side of it, one going clockwise and one going counterclockwise, whether those players are alive or dead. Minions, Outsiders and Travellers are skipped over, so exactly two Townsfolk are always poisoned.",
   "If the No Dashii dies or loses its ability, those two Townsfolk become healthy. If a different player becomes the No Dashii, or a poisoned Townsfolk becomes a non-Townsfolk, the poisoned players are worked out again immediately from the No Dashii's current neighbours."
  ],
  "examples": [
   "The No Dashii starts between the Town Crier and the Snake Charmer, poisoning both. Some days later both are dead; the nearest living neighbours are now the Clockmaker and the Barber, but neither is poisoned, because the poison does not jump to living players once the original neighbours die.",
   "Going clockwise from the No Dashii sit the Philosopher, Mathematician and Sage; going the other way sit the Witch, Mutant and Seamstress. Only the Philosopher and Seamstress are poisoned, since they are the closest Townsfolk in each direction.",
   "The Pit-Hag turns the dead No Dashii into a Flowergirl. The following night it turns the living Fang Gu into the No Dashii, and this new No Dashii now poisons its two nearest Townsfolk."
  ],
  "howToRun": [
   "While setting up the first night, find the No Dashii's nearest Townsfolk on each side and mark them with POISONED reminders.",
   "If a poisoned Townsfolk stops being a Townsfolk, the No Dashii changes character, or someone new becomes the No Dashii, the new neighbouring Townsfolk become poisoned and the old ones become healthy. Move the POISONED reminders straight away if needed.",
   "On every night except the first, wake the No Dashii, have them point at a player, mark that player with a DEAD reminder, and send the No Dashii back to sleep."
  ],
  "tips": [
   "Figure out exactly which Townsfolk are your neighbours, since Minions, Outsiders or Travellers may sit between you and them.",
   "Back up your poisoned neighbours. Their information is probably wrong, so echoing their claims can make players spreading other false information look suspicious, especially when you were not the one who first raised it.",
   "Do not kill your poisoned neighbours at night. The longer they survive, the more bad information spreads and the more healthy Townsfolk die, which helps evil.",
   "If people begin to suspect a No Dashii, killing your neighbours can suggest that someone else is the Demon or that you are not the No Dashii.",
   "When every evil player is spreading false information, the game can look like a Vortox game. Arguing that the Demon is a Vortox can make good doubt their own information and make you seem trustworthy."
  ],
  "fighting": [
   "Because Minions, Outsiders and Travellers are skipped, the No Dashii need not sit right next to the Townsfolk it poisons.",
   "Occasionally the nearest Townsfolk changes because of effects like the Barber or Pit-Hag, and the new nearest Townsfolk is poisoned from then on. For instance, if a Flowergirl becomes an Outsider, the Savant beside them becomes poisoned; if a Witch and a Snake Charmer are swapped, the new evil Snake Charmer becomes poisoned and the Mathematician becomes sober.",
   "Sects & Violets has many sources of misinformation. If you are a Townsfolk and suspect interference, check your neighbours first, since a No Dashii has to be near you.",
   "In a big game, telling a No Dashii apart from something like a Vigormortis can be fairly easy. If most good information adds up, there is probably no No Dashii; if a lot of it does not, you may face a No Dashii or a Vortox. Deciding whether all or just most of the information is false can decide whether good wins or loses badly."
  ]
 },
 "vigormortis": {
  "summary": [
   "The Vigormortis kills its own Minions, and those Minions keep their abilities.",
   "A Minion killed by the Vigormortis dies but keeps its ability for as long as the Vigormortis is alive, so a Witch, Cerenovus or Pit-Hag keeps acting every night.",
   "Like the No Dashii, each such dead Minion poisons a nearby Townsfolk, clockwise or counterclockwise, even a dead one, skipping Outsiders, Minions and Travellers. If the Vigormortis dies or loses its ability, those Townsfolk become healthy. Each Minion poisons exactly one Townsfolk, and the Storyteller picks which of the two candidates.",
   "This applies to every Minion the Vigormortis has killed, not just the latest one.",
   "If a dead Minion becomes a non-Minion character, it stops poisoning and loses its ability. If it becomes drunk or poisoned, it loses its ability until it is sober and healthy again."
  ],
  "examples": [
   "The Vigormortis kills the Witch. The next day, the player the Witch cursed nominates and dies.",
   "The Vigormortis kills the Evil Twin, who sits between the Klutz and the Flowergirl. The Sage sits beside the Klutz, and the Storyteller picks the Sage to be poisoned. The next day the Good Twin is executed and evil wins.",
   "The Vigormortis kills the Pit-Hag, which had earlier turned the Savant into a Witch. The Vigormortis then kills that Witch, who still curses and kills a player. The dead Pit-Hag turns the dead Witch into the Oracle, who has no ability, and also turns the Vigormortis into a Vortox, after which the Pit-Hag no longer has its ability."
  ],
  "howToRun": [
   "During setup, before putting tokens in the bag, take out one Outsider and put in one Townsfolk. If there is no Outsider to take out, do not add the Townsfolk.",
   "On every night except the first, wake the Vigormortis, have them point at a player, and send them back to sleep. If the player is not a Minion, they die and get a DEAD reminder.",
   "If the player is a Minion, they die and get both a DEAD and a HAS ABILITY reminder, and the nearest Townsfolk on one side of that Minion is poisoned and gets a POISONED reminder."
  ],
  "tips": [
   "Kill your Minions as early as you can. Dying at night keeps their abilities, while dying by day loses them. Nightly Witch, Pit-Hag or Cerenovus effects are very strong, and in Sects & Violets, reducing how much good knows by the final day helps.",
   "Be patient and listen. If good does not suspect your Minions, leave them alive, since living Minions can vote to protect you. Kill a Minion only once good looks likely to execute them.",
   "Kill good players the town was about to execute, as early as you can. The group may conclude there is a Vigormortis and that the dead player was a Minion, then distrust or even invert what that player said. This throws off Clockmaker and Town Crier logic, and works especially well after a Dreamer, Savant or Artist has hinted at a Vigormortis.",
   "Killing the Witch, Pit-Hag or Cerenovus lets them keep working after death. Killing the Evil Twin means good loses if they execute the Good Twin, though most players will not execute a lone twin, so you may need to talk them into it. A night kill on the Evil Twin also stops good learning which twin was evil through an execution.",
   "If you think good is about to execute the Evil Twin, kill it at night instead, so good wonders if the Good Twin was the one killed. The poisoned Townsfolk is a bonus.",
   "If you cannot decide which Minion to kill, choose one sitting next to a dangerous Townsfolk so the Storyteller can poison them. A dangerous player who lives on with bad information can be more useful to you than one who dies and seems trustworthy.",
   "With one fewer Outsider than normal, bluffing an Outsider is easy and effective, and you can have your Minions do the same. A Minion who dies at night looks trustworthy, so claiming the Klutz or Sweetheart can spread misinformation; the Sage is also a strong claim for a Minion who dies at night."
  ],
  "fighting": [
   "Watch who dies at night. If the deaths seem to go in order of how useful players are to good, the Demon is more likely a Vortox, Fang Gu or No Dashii. If they look random, or hit players good was about to execute anyway, suspect a Vigormortis. Work out which dead players were Minions, since most dead Minions lie and their information can be reversed.",
   "The final day is often when a Vigormortis is easiest to spot. Minions act visibly in Sects & Violets: the Witch kills nominators and transformed players usually say so. If a Minion is still acting on the final day, a Vigormortis is likely; with three players left and two Minions having acted the night before, it is certain, since both Minions cannot still be alive while good players remain.",
   "Beware the Bone Collector, which can make it look as though a Vigormortis is in play when it is not.",
   "Use suspected dead Minions as anchor points. A Clockmaker can count toward the Demon from a known dead Minion, an Artist can confirm where the Demon sits relative to it, and the Town Crier's results can support or undercut your theory.",
   "With three players alive and a Vigormortis in play, at least two must be good and only one can be lying. Compare all three players' statements for contradictions; chains of 'if this, then that' can sometimes prove a player is good, and confirming a good player is as useful as confirming an evil one.",
   "If one player gets false information while most others do not, a Vigormortis or No Dashii is likely. Executing players near trusted Townsfolk with bad information can either remove a No Dashii or expose a Vigormortis. If a previously accurate Townsfolk suddenly gets false information, they were probably poisoned by a Vigormortis or Sweetheart, meaning the player who died that night was a Minion. This is especially useful alongside Clockmaker, Town Crier, Dreamer, Seamstress or Juggler information."
  ]
 },
 "vortox": {
  "summary": [
   "The Vortox turns all Townsfolk ability information false. This holds even if the Townsfolk is drunk or poisoned: the information must still be false.",
   "Information from other sources is unaffected, such as the Storyteller explaining rules or a player learning that their character or alignment has changed.",
   "If the day ends with no execution, evil wins at nightfall. Exiling a Traveller does not count as an execution."
  ],
  "examples": [
   "The Vortox kills the Sage, who then learns two players, neither of whom is the Demon.",
   "Nobody nominated or voted, but the Mutant was executed. That night the Flowergirl and the Town Crier are both told 'yes'.",
   "During the day the Savant receives two false statements. That night the Dreamer chooses the Savant and is shown the Philosopher and the No Dashii.",
   "The Pit-Hag turns the Juggler into a Witch. The player correctly learns they are now a good Witch, because that comes from the Pit-Hag's ability rather than a Townsfolk ability.",
   "A player dies to the Witch, two Travellers are exiled and there are five nominations, but nobody is executed. Evil wins."
  ],
  "howToRun": [
   "While the Vortox lives, give false information whenever a Townsfolk ability calls for information.",
   "On every night except the first, wake the Vortox, who points at a player. That player dies; mark them with the DEAD reminder and send the Vortox back to sleep.",
   "At each dusk, if there was no execution that day, the game ends with an evil win."
  ],
  "tips": [
   "The Vortox has two big strengths: it forces good to execute every day, and it makes all Townsfolk information false. Just the threat of it can unsettle opponents, but it becomes vulnerable once good is fairly sure it is in play.",
   "Give some true information to disguise yourself. Much of Sects & Violets is yes-or-no and hard to check, so true, provable claims make you look trustworthy and muddle good.",
   "If good already suspects a Vortox, give clearly false information so you look like another victim of it.",
   "It is very hard, but you could try to convince the town there is no Vortox and get them to skip an execution to 'prove' it. This needs a strong bluff like the Artist or Dreamer, and is only worth trying if the group is likely to believe you, since most groups hate giving up an execution.",
   "Read the room before committing to a bluff. A strong bluff backed by true information can backfire if the town starts hunting for anyone whose story does not fit.",
   "Let your Minions know which Demon you are so they can adjust their bluffs to account for the Vortox."
  ],
  "fighting": [
   "Stay calm. The Vortox is less scary than it sounds, and with three players left you have a one-in-three chance of executing the Demon.",
   "Pool information as a team. Five or six contradictory results usually mean a Vortox, while one or two could come from a No Dashii, Sweetheart or lying evil player.",
   "Once you know there is a Vortox, all Townsfolk information is false, so flip it to get the truth. If the Flowergirl says the Demon did not vote, it did. That makes information more dependable, though it takes extra thought.",
   "The game ends if nobody is executed, so do not skip an execution unless you are very sure there is no Vortox. Execute every day; even executing a good player beats losing.",
   "In a Vortox game, anyone giving true information is almost certainly lying and probably evil. The exceptions are a Snake Charmer, Sage or Mutant hiding their identity.",
   "Test for the Vortox by arranging situations with predictable results: an Artist asking a yes-or-no question, a Juggler guessing themselves, a Dreamer checking a trusted player, a Flowergirl getting everyone to vote, a Town Crier being the only nominator, or a Seamstress comparing two players whose alignments are known (especially useful with an Evil Twin).",
   "Watch out for the No Dashii, Philosopher and Sweetheart, whose abilities can cause drunkenness or poisoning and bad information. Check whether the whole town is affected or just you.",
   "The Snake Charmer learns who is not the Demon as a side effect of their ability, so that information can be treated as true even in a Vortox game."
  ]
 },
 "fanggu": {
  "summary": [
   "The Fang Gu can jump into Outsiders. The first time it kills an Outsider, the Fang Gu dies instead and that Outsider becomes an evil Fang Gu.",
   "This jump only happens once per game; later attacks on Outsiders just kill them.",
   "The new Fang Gu is the Demon, so good wins if it dies. It is not told who the Minions are.",
   "There is one extra Outsider in the game.",
   "If the Fang Gu attacks an Outsider who does not die, no jump happens and the Fang Gu lives."
  ],
  "examples": [
   "The Fang Gu kills the Artist. The next night it attacks the Sweetheart, who becomes the new Fang Gu while the old one dies; the Sweetheart's drunkenness does not trigger because the Sweetheart did not die. The following night the new Fang Gu kills the Klutz.",
   "The Fang Gu attacks a Klutz who is already dead. The Klutz cannot die again, so the Fang Gu does not die either, the Klutz stays good, and nobody dies that night."
  ],
  "howToRun": [
   "During setup, before tokens go in the bag, add one Outsider token and take out one Townsfolk token.",
   "On every night except the first, wake the Fang Gu so they can point at a player, then send them back to sleep.",
   "If the target is not an Outsider, they die and get the DEAD reminder.",
   "If the target is an Outsider and the ONCE reminder is already in the middle of the Grimoire, the Outsider simply dies and gets the DEAD reminder.",
   "If the target is an Outsider and the ONCE reminder is not yet in the middle, the Fang Gu dies and gets the DEAD reminder. Wake the Outsider and show them the change, ending with a thumbs down; swap their token for the spare Fang Gu token, make them evil, and put them back to sleep. Then put the ONCE reminder in the middle of the Grimoire.",
   "Unlike a normal once-per-game marker, the ONCE reminder stays for the rest of the game, even if the Fang Gu dies or changes character."
  ],
  "tips": [
   "Knowing who the Outsiders are is valuable, because jumping into a new body at the right moment is your main way to escape danger and grow stronger. Good timing can decide the game.",
   "If you look likely to be executed, you can attack an Outsider so that you die instead and the Demon carries on hidden.",
   "Jumping into an Outsider adds an evil player and more votes, but it risks revealing the Demon's move to information roles like the Oracle and Dreamer, so choose the moment carefully.",
   "If you have a strong, trusted bluff, do not kill an Outsider. Passing on the Demon weakens the team, since an Outsider's bluff will be weaker than yours, which is based on knowing which characters are not in play.",
   "Tell your Minions about your plans in advance, especially the Witch, Cerenovus and Pit-Hag, so they are not caught out by a new Demon who has been cursed, made mad or transformed.",
   "Since you may end up dead anyway, you can bluff boldly after dying by claiming a role like the Sage, Sweetheart or Klutz.",
   "If you become the new Fang Gu, first work out who your evil team is, starting with the Fang Gu who just died and then the Minions."
  ],
  "fighting": [
   "More Outsiders claiming than usual is the first hint of a Fang Gu, whether from evil bluffs or an actual jump.",
   "Some characters can detect a Fang Gu directly or indirectly. The Oracle notices an extra dead evil player after a jump; the Flowergirl tracks Demon votes, and a Demon apparently dying at night suggests a Fang Gu; the Dreamer, Artist and sometimes the Savant can learn a Fang Gu is in play; and a Mathematician getting clean, consistent results with no false information suggests there is no Vortox or No Dashii and points to a living Fang Gu.",
   "If you suspect a Fang Gu, executing Outsiders is reasonable, but usually better later in the game, when the Demon has more likely already jumped.",
   "When someone dies at night, watch who they talk to, since a dead Fang Gu will probably try to tell its Minions who the new Demon is.",
   "If you are an Outsider, do not reveal yourself until you know there is no Fang Gu. Otherwise you may be turned evil and then executed by good as a suspected evil player."
  ]
 },
 "barista": {
  "summary": [
   "Each night the Storyteller picks a player for the Barista to affect, and picks which of the two effects they get. The Barista does not learn the choice, but the affected player does.",
   "A player who acts twice does so at their usual time; if they normally wake at night, they act, go back to sleep, and wake again. A spent once-per-game ability can be used again, and an unspent one can be used twice before dusk.",
   "A player made sober and healthy has any drunkenness or poisoning removed and cannot become drunk or poisoned until dusk. They must be given true information, even if a Vortox is in play."
  ],
  "examples": [
   "The Storyteller makes the Sage sober and healthy.",
   "The Klutz gets to act twice. They die after their first choice and must choose two players; if either one is evil, evil wins. The next night, the Barista lets the Witch act twice, and two players end up cursed."
  ],
  "howToRun": [
   "Each night, clear the previous night's Barista reminders, then put either the sober-and-healthy reminder or the acts-twice reminder on a character token.",
   "Wake that player and show them the token saying a character selected them, then the Barista token. Hold up one finger for sober and healthy or two for acts twice, then put them back to sleep.",
   "A player marked sober and healthy stays that way even if they also carry drunk or poisoned reminders, and they always get true information, even when some ability would normally force false information.",
   "A player marked acts twice uses their ability twice at the right time. Optional abilities may be used twice and required ones must be. Use the Barista's '?' reminders where needed to stand in for that character's own reminders.",
   "Some characters gain nothing from acting twice, so for them knowing they are sober and healthy is more useful. The Flowergirl, Town Crier and Oracle are examples.",
   "The sober-and-healthy effect guarantees true information for characters whose abilities can otherwise give false results, such as the Fortune Teller, Spy or Recluse."
  ],
  "tips": [
   "If you are good: your ability works on its own no matter what you do, so relax, listen, and focus on working out who is who rather than squeezing value out of your ability.",
   "If you are good: the Storyteller tends to favour good with the ability, roughly two good picks for each evil one. If an evil player gets picked, others may want you exiled, so you will need to argue for staying alive. The longer you last the more you help good, and even after a night with two deaths your ability will probably help good the next night.",
   "If you are good: making a good player act twice is strong with the Artist, Seamstress or Clockmaker. Knowing you are sober and healthy is also valuable, meaning true information even next to a No Dashii or in a Vortox game. Encourage that player to speak up, since their word should count for more than a possibly drunk or poisoned player's.",
   "If you are evil: your ability is just as passive. Surviving is harder for you than for a good Barista, but it can be done.",
   "If you are evil: the Storyteller uses the ability to help evil more, but will help good sometimes so it is not too obvious. Stay alive, because the longer you live the more often evil gets picked.",
   "If you are evil: when an evil player benefits, it is usually by acting twice, and good may not notice because Witch, Cerenovus and Pit-Hag effects are not always visible. Look out for multiple Witch targets and try to get both cursed players killed through nominations, and lean on players who might be mad from the Cerenovus, as they may crack and be executed.",
   "If you are evil: when an evil player is picked, have them claim they know they are sober, healthy and getting true information. In Sects & Violets, where everything is doubtful, that claim lends false information a feeling of certainty that can tip the game to evil."
  ]
 },
 "harlot": {
  "summary": [
   "The Harlot can learn the character of any player willing to show it, but that can cost both of them their lives.",
   "Every night the Harlot chooses one player, who then decides whether to reveal their character.",
   "The Harlot only learns the character, not the alignment.",
   "During the day the Harlot may talk about who they plan to choose and players may offer themselves, but anyone can change their mind when night comes."
  ],
  "examples": [
   "A good Harlot picks the Philosopher on the first night, who agrees to reveal. On night two they pick the No Dashii, who refuses. On night three they pick the Mutant, who agrees, and the Storyteller kills both the Harlot and the Mutant.",
   "An evil Harlot picks the Sage, who agrees to reveal. The next day the Harlot tells everyone the Sage is really the Witch."
  ],
  "howToRun": [
   "Wake the Harlot, who points at a player, then put the Harlot back to sleep.",
   "Wake the chosen player and show them the token saying a character selected them, then the Harlot token. They nod or shake their head, and you put them back to sleep.",
   "If they shook their head, nothing happens and the night goes on.",
   "If they nodded, wake the Harlot, show them the chosen player's character token, and put them back to sleep. You may then mark both players dead with DEAD reminders.",
   "Whether to kill them is your call; aim for what is most interesting and balanced. If the Demon reveals itself to the Harlot, do not end the game by killing it."
  ],
  "tips": [
   "If you are good: try to learn lots of characters early. Two or three nights of information might win the game, and losing an extra good player early is a small cost.",
   "If you are good: be much pickier late in the game, since a good player's death then could end the game or put good in a dangerous spot.",
   "If you are good: information matters more than deaths. Make that point to the town from day one until people agree to meet you.",
   "If you are good: pick players without warning. Good players tend to hesitate while evil players refuse quickly, so a long pause can suggest someone good.",
   "If you are good: set up meetings during the day so no one is surprised at night. Talk to many players and do not waste nights on those who refuse.",
   "If you are good: be wary of people who will not meet you. They might be good characters hiding, like the Flowergirl or Savant, or they might be evil or lying.",
   "If you are good: evil players will sometimes reveal to you anyway, usually to look honest. Be ready for a head-to-head showdown, which normally ends in an execution or exile.",
   "If you are good: tell the truth about good players you learn, which builds trust and encourages more people to meet you.",
   "If you are good: you can lie about good players you learn, so they think you are evil and evil players might think so too. This is risky and only works if evil falls for it.",
   "If you are good: you can lie publicly about a good player's character while secretly working with them, for example presenting a Sweetheart as a Clockmaker so the Demon leaves them alone.",
   "If you are good: tell the truth about evil players you learn so the town can execute them. Finding the Demon is especially valuable, and finding a Minion warns the town about hidden evil.",
   "If you are good: you can lie about evil players you learn to make them seem good and earn trust from both sides, then reveal the truth later once you have learned more.",
   "If you are evil: early on, pick the Demon so you can convince them you are on their side; signal that you know who they are and want them to reveal. The Storyteller will not kill the Demon through your ability, so you are both safe.",
   "If you are evil: late in the game, act reluctant to be chosen. Causing a death in the last nights can let evil keep its voting power into the final day, and killing a Minion late can speed up the end, leaving good fewer days to execute the Demon.",
   "If you are evil: information is still valuable to evil. Keep pressing players to meet you, remembering that you decide what information good actually receives.",
   "If you are evil: arrange meetings during the day, but at night only pick players who really want to reveal, so you learn as many characters as possible.",
   "If you are evil: pretend to look for volunteers but pick people you expect to refuse, then say they agreed and then backed out, which makes them look suspicious.",
   "If you are evil: tell the truth about good players who reveal to you. It keeps you alive and builds trust, though the town will then believe those players are good.",
   "If you are evil: lie about good players who reveal by saying they are a Minion you know is in play, taking care not to name a Minion that could cause a wrong death. Bolder still, claim you found the Demon, perhaps naming a real or invented Demon type, but this is risky and needs a convincing case.",
   "If you are evil: tell the truth about evil players you learn, then make yourself look as evil as possible so good thinks you are an evil Harlot framing innocent players.",
   "If you are evil: lie about the evil players you learn. This is the usual approach: make evil look good and good look evil, shielding allies and attacking opponents.",
   "If you are evil: strike deals with valuable good players you learn, like the Savant or Sage. Agree privately to claim a different character for them, then later tell the Demon whom to kill or spare.",
   "If you are evil: claim a player revealed to you when they did not. Choose a good player you think you can out-argue, and if they refuse, announce that they agreed and are evil."
  ]
 },
 "butcher": {
  "summary": [
   "Once the first execution has killed someone, the Butcher may nominate another player for execution. They can nominate someone who was already nominated that day, and can do so even if they already nominated earlier.",
   "If a player is executed but does not die, the Butcher's ability still triggers. Players still decide whether to vote, so the extra nomination can fail, but it does not need more votes than the earlier execution.",
   "If nobody is executed that day, the Butcher cannot use the ability."
  ],
  "examples": [
   "The Witch is executed and dies. The Butcher nominates the Sage, who is executed and dies as well.",
   "The Bone Collector is exiled and then the Harlot is exiled. There was no execution, since exiles do not count, so the Butcher cannot nominate.",
   "The Butcher nominates the Town Crier, who is not executed; the Mathematician gets more votes and is executed instead. The Butcher then nominates the Town Crier again, gets enough votes, and the Town Crier is executed."
  ],
  "howToRun": [
   "Straight after an execution, the Butcher may nominate a player. That nomination needs votes from at least half of the living players as usual, but it does not have to beat the vote count of the execution that triggered it. A successful second execution does not give the Butcher a third nomination."
  ],
  "tips": [
   "If you are good: only nominate players you think you can actually get executed. Two good-led executions a day is a huge advantage, but a failed nomination wastes the ability.",
   "If you are good: watch voting patterns. Players who attract lots of votes but survive are less likely to be the Demon, since Minions avoid voting for their Demon in risky spots; players who attract few votes are more suspicious.",
   "If you are good: if the town keeps refusing to vote for your picks or talks about exiling you, you can agree to nominate their choices to stay alive. You can still change your mind at the last second, though they may exile you if you miss the Demon.",
   "If you are good: be very careful nominating when an Evil Twin is in play. With three players left, evil may already have won, more so if a Witch or Cerenovus is still alive.",
   "If you are good: being cursed by the Witch is a good sign for you. An evil Witch would normally protect an evil Butcher, so the curse suggests you are good, and the town should trust your nominations and look harder at other Travellers.",
   "If you are evil: nominate and vote a lot. Extra executions each day make an evil win very likely, as good cannot afford the losses.",
   "If you are evil: never use your ability to nominate the Demon. If half the town votes for them, no other nomination can beat that, and you cannot undo the mistake.",
   "If you are evil: if the town deeply trusts the Demon, you could nominate them anyway. It risks making you look evil, but looking suspicious yourself can cement the Demon's good reputation for the rest of the game.",
   "If you are evil: whether to nominate Minions with your ability is up to you, based on what seems best.",
   "If you are evil: if an Evil Twin, Witch or Cerenovus is in play, work with them to get the living players down to three: the Evil Twin, the Good Twin and the Demon. At that point evil has usually won.",
   "If you are evil: a Fang Gu Demon may move to another player without you noticing, so you could nominate your own Demon by accident. Keep up with evil chatter to know who the Demon currently is. A Snake Charmer becoming the Demon causes a similar risk, especially late in the game."
  ]
 },
 "bonecollector": {
  "summary": [
   "Once per game, at night, the Bone Collector can pick a dead player, who stays dead but gets their ability back until dusk.",
   "Abilities that are normally once per game or start-of-game only, such as the Virgin, Slayer, Clockmaker, Seamstress or Juggler, can be used again during that window even if already used.",
   "The chosen player is not told at the time that the Bone Collector picked them, but finds out when they are woken to use their ability.",
   "If the Bone Collector dies, the ability they handed back is lost."
  ],
  "examples": [
   "The Bone Collector gives a dead Flowergirl their ability back. That night the Flowergirl learns whether the Demon voted that day, and the night after that she has no ability again.",
   "The Bone Collector picks a dead Witch, who wakes and curses the Clockmaker. The next day the Clockmaker nominates and dies.",
   "At night the Bone Collector picks a dead Butcher. After an execution the next day, the Storyteller invites the Butcher to nominate again.",
   "A dead Juggler makes five guesses about players' characters during the day. That night the Bone Collector restores the Juggler's ability, and the Juggler learns the number 3."
  ],
  "howToRun": [
   "On every night except the first, wake the Bone Collector. They either signal no or point at a dead player, then go back to sleep.",
   "If they chose someone, that player regains their ability: mark them with the HAS ABILITY reminder, and wake them that night if their ability requires it. The Bone Collector has used up their ability, so mark them with the NO ABILITY reminder.",
   "At the next dusk the chosen player loses the ability again; remove the HAS ABILITY reminder."
  ],
  "tips": [
   "If you are good: know exactly who is dead and talk to them, checking whether anyone was a different character than they claimed. Then pick the most useful ability for the moment: the Clockmaker or Flowergirl if you think the Demon has moved, the Town Crier or Seamstress to find the Evil Twin, or the Dreamer or Juggler to check for a Vortox.",
   "If you are good: only restore Townsfolk abilities, since Outsider, Minion and Demon abilities rarely help. Occasionally a dead Traveller might be worth it.",
   "If you are good: tell the town your plan, as Sects & Violets needs good to cooperate, and you can privately ask the player if they want their ability back. The Demon usually skips Travellers while Townsfolk and Outsiders are available, so you will probably survive the night.",
   "If you are good: you can also restore someone without announcing it, so evil cannot plan around it.",
   "If you are good: if the next day feels wrong, such as a changed Minion count or a surprise Minion, you may have restored a dead Minion by accident, which still gives useful alignment information. Likewise, if a death follows several quiet nights, you may have restored a dead Demon while an Evil Twin kept the game going.",
   "If you are evil: talk to the dead as if deciding whom to help. It gives you cover for private chats with dead evil players.",
   "If you are evil: go after Minions where possible. Learn who they are from the Demon and restore them early. You might tell the Minion so they can claim they got their bluffed character's ability back. Usually a Minion restored this way stays quiet, and you should too.",
   "If you are evil: restoring a Townsfolk ability makes you look good, and good players may trust you and keep you alive to the final day. The cost is giving good information, so choose a Townsfolk whose information matters less.",
   "If you are evil: pretend to use your ability without really doing so. A dead Minion could say they got their Townsfolk ability back, or you could publicly signal a target and hope your Minion picks up the bluff. Later, restore the Minion for real.",
   "If you are evil: claim you restored a particular player last night while saving your ability. If they are good they will deny it, causing confusion about who is lying. The town will know one of you is evil and may exile you to be safe, but the confusion still helps evil."
  ]
 },
 "deviant": {
  "summary": [
   "If the Deviant has been funny on a day when they would be exiled, they cannot die from that exile.",
   "Anything amusing counts, such as jokes, funny stories or clever remarks, and the Storyteller decides whether the Deviant was funny enough."
  ],
  "examples": [
   "An evil Deviant gets a few laughs with some jokes, but the group still votes to exile them. There are enough votes, yet the Storyteller lets the Deviant live.",
   "On day three the Deviant is only mildly amusing; the group exiles them and they survive. On day four they are not very funny, are exiled again, and die."
  ],
  "howToRun": [
   "When the Deviant would be exiled, you may announce that they stay alive.",
   "Be generous when deciding what is funny. Being funny on cue is hard, so even a slightly amusing Deviant can be counted as funny.",
   "If the player would like, you can use different criteria instead, such as lifting the mood or helping others. The Deviant is meant to be light-hearted, so adapt the rule to suit your group."
  ],
  "tips": [
   "If you are good: this entry cannot make you funny. Go for a chuckle and try to brighten the mood, since a good atmosphere alone may be enough. Relax, be yourself, and accept that some attempts will flop.",
   "If you are good: if being funny on demand is too much, ask the Storyteller about other criteria, such as keeping spirits up or being helpful, to play to your strengths.",
   "If you are good: for inspiration, look up the comedy of Steve Wright and Larry Miller.",
   "If you are evil: the same applies. The entry will not teach you comedy, so aim for a chuckle, lighten the mood, be yourself, and accept that some jokes will fall flat.",
   "If you are evil: likewise, if being funny is too hard, ask the Storyteller about alternatives like keeping the mood positive or being helpful.",
   "If you are evil: for inspiration, look up the comedy of Billy Connolly and Rowan Atkinson."
  ]
 }
};
