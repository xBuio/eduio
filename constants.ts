
import { SyllabusWeek, VocabularyItem } from './types';

export const SYLLABUS: SyllabusWeek[] = [
  {
    weekNum: 1,
    dates: "Nov 24 - Nov 28",
    focusTopics: ["High Note 2 Unit 7 & 8", "Life Skills 2 (Presentation)"],
    grammar: ["GHO7: Present Perfect & Time Markers", "Revision of Present Perfect"],
    homework: ["HN 2 WB U7", "RHO8", "LS 8", "WT 2"],
    assessments: ["WHO3 (Academic Par.)", "WHO4 (Unity & Coherence)"]
  },
  {
    weekNum: 2,
    dates: "Dec 01 - Dec 05",
    focusTopics: ["High Note 2 Unit 8 & 10", "MT01 Feedback"],
    grammar: ["GHO8: Relative Clauses", "Verb patterns", "First conditionals"],
    homework: ["HN 2 WB U8", "RHO9", "LS 9"],
    assessments: ["QZ06 (Dec 04)", "WHO5 (Adv. & Disadv.)"]
  },
  {
    weekNum: 3,
    dates: "Dec 08 - Dec 12",
    focusTopics: ["High Note 2 Unit 9", "Speaking Task 3"],
    grammar: ["Reported Speech", "Past Perfect"],
    homework: ["RHO10", "GVHO3", "GVHO4"],
    assessments: ["EPE 08/09", "QZ07 (Dec 11)"]
  },
  {
    weekNum: 4,
    dates: "Dec 15 - Dec 19",
    focusTopics: ["High Note 2 Unit 9 & 10"],
    grammar: ["GHO9: Noun Clauses Part 2"],
    homework: ["HN 2 WB U9", "RHO11", "FP5"],
    assessments: ["WP2 (Dec 16)", "QZ08 (Dec 18)", "WHO6 (Comp. & Cont.)"]
  },
  {
    weekNum: 5,
    dates: "Dec 22 - Dec 26",
    focusTopics: ["High Note 2 Unit 10", "Life Skills"],
    grammar: ["GHO10: Passive Voice 1"],
    homework: ["HN 2 WB U10", "RHO12", "GWHO4"],
    assessments: []
  },
  {
    weekNum: 6,
    dates: "Dec 29 - Jan 02",
    focusTopics: ["MT2B WRITING", "High Note 3 Unit 1"],
    grammar: ["GHO11: Causatives 1"],
    homework: ["HN 3 WB U1", "RHO14"],
    assessments: ["MT2B Writing"]
  },
  {
    weekNum: 7,
    dates: "Jan 05 - Jan 09",
    focusTopics: ["High Note 3 Unit 2", "Revision"],
    grammar: ["Revision"],
    homework: ["HN 3 WB U2", "LHO 4", "RHO15"],
    assessments: ["QZ10 (Jan 06)"]
  },
  {
    weekNum: 8,
    dates: "Jan 12 - Jan 16",
    focusTopics: ["MT2A-MAIN BULK", "Achievement Exam"],
    grammar: ["Revision"],
    homework: ["Study for Exams"],
    assessments: ["EPE", "Achievement Exam"]
  }
];

export const VOCABULARY_LIST: VocabularyItem[] = [
  // --- Reading Handout 8 (Week 1) ---
  { word: "require", definition: "to need something", example: "The job requires a degree in engineering.", week: 1, source: "RHO8" },
  { word: "requirement", definition: "something needed", example: "Legal requirements.", week: 1, source: "RHO8" },
  { word: "population", definition: "all people in a specific area", example: "Rapid population growth.", week: 1, source: "RHO8" },
  { word: "reach", definition: "to achieve or attain", example: "Reach one's full potential.", week: 1, source: "RHO8" },
  { word: "construction", definition: "process of building", example: "The construction site.", week: 1, source: "RHO8" },
  { word: "immense", definition: "extremely large", example: "Immense pressure to succeed.", week: 1, source: "RHO8" },
  { word: "float", definition: "move on surface of liquid", example: "Leaves floated on the pond.", week: 1, source: "RHO8" },
  { word: "permanent", definition: "lasting for a long time", example: "Permanent residence.", week: 1, source: "RHO8" },
  { word: "pressure", definition: "force or influence", example: "Under pressure.", week: 1, source: "RHO8" },
  { word: "access", definition: "ability to enter/use", example: "Access to information.", week: 1, source: "RHO8" },
  { word: "adaptability", definition: "ability to adjust", example: "Adaptability to change.", week: 1, source: "RHO8" },
  { word: "experiment", definition: "scientific procedure", example: "Conduct an experiment.", week: 1, source: "RHO8" },
  { word: "entire", definition: "complete, whole", example: "The entire population.", week: 1, source: "RHO8" },
  { word: "empathy", definition: "understanding others' feelings", example: "Show empathy.", week: 1, source: "RHO8" },
  { word: "perspective", definition: "attitude/way of regarding", example: "Change of perspective.", week: 1, source: "RHO8" },
  { word: "separate", definition: "forming a unit apart", example: "Separate issue.", week: 1, source: "RHO8" },
  { word: "recover", definition: "return to normal state", example: "Recover from injury.", week: 1, source: "RHO8" },
  { word: "disappear", definition: "stop being visible", example: "Disappear without a trace.", week: 1, source: "RHO8" },

  // --- Reading Handout 10 (Week 2) ---
  { word: "ingredient", definition: "component of a mixture", example: "Key ingredient.", week: 2, source: "RHO10" },
  { word: "industrial", definition: "connected with industry", example: "Industrial processes.", week: 2, source: "RHO10" },
  { word: "process", definition: "series of actions", example: "Manufacturing process.", week: 2, source: "RHO10" },
  { word: "nutrient", definition: "substance for nourishment", example: "Essential nutrients.", week: 2, source: "RHO10" },
  { word: "disease", definition: "abnormal condition", example: "Infectious disease.", week: 2, source: "RHO10" },
  { word: "examine", definition: "inspect carefully", example: "Examine the evidence.", week: 2, source: "RHO10" },
  { word: "combination", definition: "merging of things", example: "Perfect combination.", week: 2, source: "RHO10" },
  { word: "synthesize", definition: "combine into a whole", example: "Synthesize information.", week: 2, source: "RHO10" },
  { word: "unlimited", definition: "without limits", example: "Unlimited access.", week: 2, source: "RHO10" },
  { word: "renewable", definition: "capable of being replenished", example: "Renewable energy.", week: 2, source: "RHO10" },
  { word: "exhausted", definition: "completely used up/tired", example: "Exhausted resources.", week: 2, source: "RHO10" },
  { word: "reduction", definition: "making smaller", example: "Cost reduction.", week: 2, source: "RHO10" },
  { word: "rely on", definition: "depend on", example: "Rely on others.", week: 2, source: "RHO10" },
  { word: "imbalance", definition: "lack of proportion", example: "Gender imbalance.", week: 2, source: "RHO10" },
  { word: "destruction", definition: "causing damage", example: "Environmental destruction.", week: 2, source: "RHO10" },
  { word: "sustainability", definition: "ability to maintain", example: "Environmental sustainability.", week: 2, source: "RHO10" },
  { word: "emissions", definition: "substances released", example: "Carbon emissions.", week: 2, source: "RHO10" },
  { word: "release", definition: "make available/free", example: "Release toxins.", week: 2, source: "RHO10" },
  { word: "related to", definition: "connected with", example: "Related to health.", week: 2, source: "RHO10" },
  { word: "compared to", definition: "looking at similarities", example: "Compared to last year.", week: 2, source: "RHO10" },
  { word: "including", definition: "part of a whole", example: "Including all expenses.", week: 2, source: "RHO10" },

  // --- Reading Handout 12 (Week 3) ---
  { word: "originate", definition: "have a beginning", example: "Originated in the 1940s.", week: 3, source: "RHO12" },
  { word: "communicate", definition: "share information", example: "Communicate instantly.", week: 3, source: "RHO12" },
  { word: "gather", definition: "come together", example: "A crowd gathered.", week: 3, source: "RHO12" },
  { word: "religious", definition: "relating to religion", example: "Religious holiday.", week: 3, source: "RHO12" },
  { word: "overcome", definition: "succeed in dealing with", example: "Overcome sorrow.", week: 3, source: "RHO12" },
  { word: "train", definition: "prepare for activity", example: "Train as a pilot.", week: 3, source: "RHO12" },
  { word: "immigrant", definition: "person coming to live in country", example: "Illegal immigrants.", week: 3, source: "RHO12" },
  { word: "emerge", definition: "appear/come out", example: "Emerge from the sea.", week: 3, source: "RHO12" },
  { word: "perform", definition: "entertain/do", example: "Perform a trick.", week: 3, source: "RHO12" },
  { word: "evolve", definition: "develop gradually", example: "Evolve from apes.", week: 3, source: "RHO12" },
  { word: "spread", definition: "reach wider area", example: "The fire spread.", week: 3, source: "RHO12" },
  { word: "gradually", definition: "slowly over time", example: "Gradually realized.", week: 3, source: "RHO12" },
  { word: "contribution", definition: "something you give/do", example: "Make a contribution.", week: 3, source: "RHO12" },
  { word: "decrease", definition: "become smaller", example: "Donations decreased.", week: 3, source: "RHO12" },
  { word: "reside in", definition: "live in", example: "Reside in Britain.", week: 3, source: "RHO12" },
  { word: "accommodation", definition: "place to live", example: "Hotel accommodation.", week: 3, source: "RHO12" },
  { word: "prioritize", definition: "put in order of importance", example: "Prioritize tasks.", week: 3, source: "RHO12" },
  { word: "insufficient", definition: "not enough", example: "Insufficient attention.", week: 3, source: "RHO12" },
  { word: "force", definition: "make someone do something", example: "Force sb to do sth.", week: 3, source: "RHO12" },
  { word: "significant", definition: "important/large", example: "Significant improvement.", week: 3, source: "RHO12" },
  { word: "expand", definition: "become greater", example: "Expand rapidly.", week: 3, source: "RHO12" },
  { word: "inequality", definition: "unfair difference", example: "Gender inequality.", week: 3, source: "RHO12" },
  { word: "result in", definition: "make happen", example: "Result in loss.", week: 3, source: "RHO12" },
  { word: "innate", definition: "inborn", example: "Innate ability.", week: 3, source: "RHO12" },
  { word: "adequate", definition: "enough", example: "Adequate supply.", week: 3, source: "RHO12" },
  { word: "face", definition: "deal with situation", example: "Face challenges.", week: 3, source: "RHO12" },
  { word: "determine", definition: "discover facts/calculate", example: "Determine the cause.", week: 3, source: "RHO12" },
  { word: "reveal", definition: "make known", example: "Reveal a secret.", week: 3, source: "RHO12" },
  { word: "comparison", definition: "comparing things", example: "Put side by side for comparison.", week: 3, source: "RHO12" },
  { word: "expectation", definition: "belief sth will happen", example: "Expectation of growth.", week: 3, source: "RHO12" },
  { word: "achievement", definition: "thing done successfully", example: "Prize for achievement.", week: 3, source: "RHO12" },
  { word: "satisfaction", definition: "good feeling", example: "Satisfaction of seeing results.", week: 3, source: "RHO12" },
  { word: "disadvantage", definition: "drawback", example: "Major disadvantage.", week: 3, source: "RHO12" },
  { word: "admit", definition: "agree sth is true", example: "Freely admitted.", week: 3, source: "RHO12" },
  { word: "fulfil", definition: "do/have what is necessary", example: "Fulfil standards.", week: 3, source: "RHO12" },
  { word: "participant", definition: "person taking part", example: "Research participants.", week: 3, source: "RHO12" },
  { word: "dependent on", definition: "needing sth", example: "Dependent on sponsorship.", week: 3, source: "RHO12" },
  { word: "alleviate", definition: "make less severe", example: "Alleviate poverty.", week: 3, source: "RHO12" },
  { word: "noticeable", definition: "easy to see", example: "Noticeable improvement.", week: 3, source: "RHO12" },
  { word: "tackle", definition: "deal with", example: "Tackle a problem.", week: 3, source: "RHO12" },
  { word: "otherwise", definition: "if not", example: "Shut the window, otherwise cold.", week: 3, source: "RHO12" },

  // --- Reading Handout 14 (Week 4) ---
  { word: "mysterious", definition: "difficult to understand", example: "Mysterious place.", week: 4, source: "RHO14" },
  { word: "solve", definition: "find answer", example: "Solve a mystery.", week: 4, source: "RHO14" },
  { word: "happening", definition: "something occurring", example: "Strange happenings.", week: 4, source: "RHO14" },
  { word: "disappearance", definition: "situation of being lost", example: "Sudden disappearance.", week: 4, source: "RHO14" },
  { word: "rescue", definition: "help from danger", example: "Rescue team.", week: 4, source: "RHO14" },
  { word: "abandoned", definition: "left forever", example: "Abandoned ship.", week: 4, source: "RHO14" },
  { word: "evidence", definition: "facts proving truth", example: "No evidence.", week: 4, source: "RHO14" },
  { word: "occur", definition: "happen", example: "Accident occurred.", week: 4, source: "RHO14" },
  { word: "react", definition: "act in response", example: "React positively.", week: 4, source: "RHO14" },
  { word: "sink", definition: "go down below surface", example: "Ship sank.", week: 4, source: "RHO14" },
  { word: "phenomenon", definition: "fact/situation", example: "Natural phenomenon.", week: 4, source: "RHO14" },
  { word: "agree", definition: "have same opinion", example: "Agree with sb.", week: 4, source: "RHO14" },
  { word: "apply", definition: "be relevant", example: "Rule applies to.", week: 4, source: "RHO14" },
  { word: "shelter", definition: "place to live/protect", example: "Shelter from sun.", week: 4, source: "RHO14" },
  { word: "durable", definition: "staying in good condition", example: "Durable material.", week: 4, source: "RHO14" },
  { word: "generation", definition: "people of same age", example: "My generation.", week: 4, source: "RHO14" },
  { word: "invention", definition: "useful machine/tool", example: "Wonderful invention.", week: 4, source: "RHO14" },
  { word: "depend on", definition: "be decided by", example: "Depends on weather.", week: 4, source: "RHO14" },
  { word: "protection", definition: "act of protecting", example: "Protection against cancer.", week: 4, source: "RHO14" },
  { word: "advances", definition: "progress/discovery", example: "Medical advances.", week: 4, source: "RHO14" },
  { word: "practicality", definition: "suitability", example: "Doubts about practicality.", week: 4, source: "RHO14" },
  { word: "attachment", definition: "feeling of liking", example: "Attachment to mother.", week: 4, source: "RHO14" },
  { word: "implement", definition: "put into action", example: "Implement a policy.", week: 4, source: "RHO14" },
  { word: "survival", definition: "continuing to live", example: "Survival mechanism.", week: 4, source: "RHO14" },

  // --- More To Read Week 1 ---
  { word: "alien to", definition: "foreign/unfamiliar", example: "Alien to sth.", week: 1, source: "MTR W1" },
  { word: "carry on", definition: "continue", example: "Carry on doing sth.", week: 1, source: "MTR W1" },
  { word: "concentrate", definition: "focus", example: "Concentrate on doing sth.", week: 1, source: "MTR W1" },
  { word: "abandon", definition: "leave", example: "Abandon sth.", week: 1, source: "MTR W1" },
  { word: "participate", definition: "take part", example: "Participate in.", week: 1, source: "MTR W1" },
  { word: "assumption", definition: "belief without proof", example: "Make an assumption.", week: 1, source: "MTR W1" },
  { word: "benefit", definition: "gain advantage", example: "Benefit from sth.", week: 1, source: "MTR W1" },
  { word: "response", definition: "reaction", example: "In response to.", week: 1, source: "MTR W1" },
  { word: "competitive", definition: "involving competition", example: "Competitive game.", week: 1, source: "MTR W1" },
  { word: "alike", definition: "similar", example: "To be alike.", week: 1, source: "MTR W1" },
  { word: "remain", definition: "stay", example: "Remain calm.", week: 1, source: "MTR W1" },
  { word: "estimate", definition: "calculate roughly", example: "Make an estimate.", week: 1, source: "MTR W1" },
  { word: "labour", definition: "work", example: "Manual labour.", week: 1, source: "MTR W1" },
  { word: "contribute", definition: "give/add", example: "Contribute to sth.", week: 1, source: "MTR W1" },
  { word: "isolation", definition: "being alone", example: "Isolation from.", week: 1, source: "MTR W1" },
  { word: "separate", definition: "divide", example: "Separate sb from.", week: 1, source: "MTR W1" },
  { word: "inherit", definition: "receive from predecessor", example: "Inherited factors.", week: 1, source: "MTR W1" },
  { word: "remarkable", definition: "amazing", example: "Remarkable progress.", week: 1, source: "MTR W1" },
  { word: "pressure", definition: "stress", example: "Under pressure.", week: 1, source: "MTR W1" },
  { word: "intention", definition: "plan", example: "Intention to do sth.", week: 1, source: "MTR W1" },
  { word: "explore", definition: "travel to discover", example: "Explore sth.", week: 1, source: "MTR W1" },
  { word: "develop", definition: "create/grow", example: "Develop a robot.", week: 1, source: "MTR W1" },
  { word: "attached", definition: "joined", example: "Attached to sth.", week: 1, source: "MTR W1" },
  { word: "surface", definition: "top layer", example: "On the surface.", week: 1, source: "MTR W1" },
  { word: "surround", definition: "be all around", example: "Surrounded by.", week: 1, source: "MTR W1" },
  { word: "enable", definition: "make possible", example: "Enable sb to do sth.", week: 1, source: "MTR W1" },
  { word: "feature", definition: "characteristic", example: "Geographical feature.", week: 1, source: "MTR W1" },
  { word: "shortage", definition: "lack", example: "Water shortage.", week: 1, source: "MTR W1" },
  { word: "overcrowding", definition: "too many people", example: "Problem of overcrowding.", week: 1, source: "MTR W1" },
  { word: "make use of", definition: "utilize", example: "Make use of sth.", week: 1, source: "MTR W1" },
  { word: "completely", definition: "totally", example: "Completely full.", week: 1, source: "MTR W1" },
  { word: "consider", definition: "think about", example: "Consider doing sth.", week: 1, source: "MTR W1" },

  // --- More To Read Week 2 ---
  { word: "entrepreneur", definition: "business owner", example: "Successful entrepreneur.", week: 2, source: "MTR W2" },
  { word: "connection", definition: "link", example: "Connection between.", week: 2, source: "MTR W2" },
  { word: "success", definition: "achievement", example: "Achieve success.", week: 2, source: "MTR W2" },
  { word: "lead to", definition: "result in", example: "Lead to sth.", week: 2, source: "MTR W2" },
  { word: "emphasis", definition: "importance", example: "Place emphasis on.", week: 2, source: "MTR W2" },
  { word: "consist of", definition: "be made of", example: "Consist of sth.", week: 2, source: "MTR W2" },
  { word: "protect", definition: "keep safe", example: "Protect against.", week: 2, source: "MTR W2" },
  { word: "expect", definition: "think sth will happen", example: "Expect to do sth.", week: 2, source: "MTR W2" },
  { word: "offer", definition: "provide", example: "Offer sth.", week: 2, source: "MTR W2" },
  { word: "variety", definition: "range", example: "Wide variety.", week: 2, source: "MTR W2" },
  { word: "decrease", definition: "reduce", example: "Decrease from.", week: 2, source: "MTR W2" },
  { word: "consumption", definition: "using up", example: "Energy consumption.", week: 2, source: "MTR W2" },
  { word: "numerous", definition: "many", example: "Numerous attempts.", week: 2, source: "MTR W2" },
  { word: "occasion", definition: "event/time", example: "Special occasion.", week: 2, source: "MTR W2" },
  { word: "influence", definition: "effect", example: "Influence on sth.", week: 2, source: "MTR W2" },
  { word: "hold", definition: "conduct/organize", example: "Hold a meeting.", week: 2, source: "MTR W2" },
  { word: "properly", definition: "correctly", example: "Work properly.", week: 2, source: "MTR W2" },
  { word: "alter", definition: "change", example: "Alter sth.", week: 2, source: "MTR W2" },
  { word: "attach", definition: "join", example: "Attach sth to.", week: 2, source: "MTR W2" },
  { word: "survive", definition: "live through", example: "Survive a crash.", week: 2, source: "MTR W2" },
  { word: "determine", definition: "decide/find out", example: "Determine that.", week: 2, source: "MTR W2" },
  { word: "unusual", definition: "not common", example: "Unusual name.", week: 2, source: "MTR W2" },
  { word: "shallow", definition: "not deep", example: "Shallow water.", week: 2, source: "MTR W2" },
  { word: "current", definition: "water flow", example: "Against the current.", week: 2, source: "MTR W2" },
  { word: "solution", definition: "answer to problem", example: "Solution to.", week: 2, source: "MTR W2" },
  { word: "detect", definition: "notice/find", example: "Detect sth.", week: 2, source: "MTR W2" },
  { word: "approach", definition: "come near", example: "Approach sb.", week: 2, source: "MTR W2" },
  { word: "captivity", definition: "imprisonment", example: "In captivity.", week: 2, source: "MTR W2" },
  { word: "make up", definition: "constitute", example: "Make up a proportion.", week: 2, source: "MTR W2" },
  { word: "community", definition: "group of people", example: "Local community.", week: 2, source: "MTR W2" },
  { word: "wealth", definition: "riches", example: "Distribution of wealth.", week: 2, source: "MTR W2" },
  { word: "extinction", definition: "dying out", example: "Danger of extinction.", week: 2, source: "MTR W2" },
  { word: "threaten", definition: "menace", example: "Threaten to do sth.", week: 2, source: "MTR W2" },
  { word: "approve", definition: "agree with", example: "Approve of sth.", week: 2, source: "MTR W2" },

  // --- More To Read Week 3 ---
  { word: "devote", definition: "dedicate", example: "Devote yourself to.", week: 3, source: "MTR W3" },
  { word: "inexperienced", definition: "without experience", example: "Inexperienced driver.", week: 3, source: "MTR W3" },
  { word: "vary", definition: "differ", example: "Vary from to.", week: 3, source: "MTR W3" },
  { word: "observation", definition: "watching", example: "Make an observation.", week: 3, source: "MTR W3" },
  { word: "accomplish", definition: "achieve", example: "Accomplish sth.", week: 3, source: "MTR W3" },
  { word: "disagree", definition: "have different opinion", example: "Disagree with.", week: 3, source: "MTR W3" },
  { word: "previous", definition: "earlier", example: "Previous attempts.", week: 3, source: "MTR W3" },
  { word: "invent", definition: "create", example: "Invent sth.", week: 3, source: "MTR W3" },
  { word: "attempt", definition: "try", example: "Make an attempt.", week: 3, source: "MTR W3" },
  { word: "accompany", definition: "go with", example: "Accompany sb.", week: 3, source: "MTR W3" },
  { word: "individual", definition: "person", example: "Responsible individual.", week: 3, source: "MTR W3" },
  { word: "postpone", definition: "delay", example: "Postpone sth.", week: 3, source: "MTR W3" },
  { word: "courage", definition: "bravery", example: "Have courage.", week: 3, source: "MTR W3" },
  { word: "demonstrate", definition: "show", example: "Demonstrate sth.", week: 3, source: "MTR W3" },
  { word: "meticulous", definition: "very careful", example: "Meticulous planning.", week: 3, source: "MTR W3" },
  { word: "frustration", definition: "annoyance", example: "In frustration.", week: 3, source: "MTR W3" },
  { word: "determined", definition: "resolute", example: "Determined to do sth.", week: 3, source: "MTR W3" },
  { word: "purchase", definition: "buy", example: "Purchase goods.", week: 3, source: "MTR W3" },
  { word: "particularly", definition: "especially", example: "Particularly good.", week: 3, source: "MTR W3" },
  { word: "dramatically", definition: "greatly", example: "Increase dramatically.", week: 3, source: "MTR W3" },
  { word: "contrary", definition: "opposite", example: "Contrary to belief.", week: 3, source: "MTR W3" },
  { word: "effective", definition: "successful", example: "Highly effective.", week: 3, source: "MTR W3" },
  { word: "simultaneously", definition: "at same time", example: "Reach audiences simultaneously.", week: 3, source: "MTR W3" },
  { word: "impact", definition: "effect", example: "Have an impact on.", week: 3, source: "MTR W3" },
  { word: "distinction", definition: "difference", example: "Make a distinction.", week: 3, source: "MTR W3" },
  { word: "demand", definition: "request/need", example: "In demand.", week: 3, source: "MTR W3" },
  { word: "awareness", definition: "knowledge", example: "Raise awareness.", week: 3, source: "MTR W3" },
  { word: "display", definition: "show", example: "Display sth.", week: 3, source: "MTR W3" },
  { word: "equipment", definition: "tools/items", example: "Camping equipment.", week: 3, source: "MTR W3" },
  { word: "sponsorship", definition: "financial support", example: "Sponsor sth.", week: 3, source: "MTR W3" },
  { word: "endorse", definition: "support/advertise", example: "Endorse a product.", week: 3, source: "MTR W3" },
  { word: "subtle", definition: "not obvious", example: "Subtle process.", week: 3, source: "MTR W3" },
  { word: "publicity", definition: "attention", example: "Generate publicity.", week: 3, source: "MTR W3" },
  { word: "encourage", definition: "give support", example: "Encourage sb to do sth.", week: 3, source: "MTR W3" },
  { word: "profit", definition: "financial gain", example: "Make a profit.", week: 3, source: "MTR W3" },
  { word: "aim", definition: "goal", example: "Aim to do sth.", week: 3, source: "MTR W3" },
  { word: "fund", definition: "finance", example: "Fund adequately.", week: 3, source: "MTR W3" },

  // --- More To Read Week 4 ---
  { word: "setting", definition: "surroundings", example: "Beautiful setting.", week: 4, source: "MTR W4" },
  { word: "interior", definition: "inside", example: "Interior design.", week: 4, source: "MTR W4" },
  { word: "nonverbal", definition: "without words", example: "Nonverbal messages.", week: 4, source: "MTR W4" },
  { word: "discomfort", definition: "pain/unease", example: "Cause discomfort.", week: 4, source: "MTR W4" },
  { word: "shape", definition: "form/influence", example: "Shape sth.", week: 4, source: "MTR W4" },
  { word: "take place", definition: "happen", example: "Take place.", week: 4, source: "MTR W4" },
  { word: "subject", definition: "participant", example: "Subject in experiment.", week: 4, source: "MTR W4" },
  { word: "carry out", definition: "perform", example: "Carry out experiments.", week: 4, source: "MTR W4" },
  { word: "well-being", definition: "welfare", example: "Psychological well-being.", week: 4, source: "MTR W4" },
  { word: "judge", definition: "assess", example: "Judge sth.", week: 4, source: "MTR W4" },
  { word: "express", definition: "show", example: "Express feelings.", week: 4, source: "MTR W4" },
  { word: "turnover", definition: "rate of change", example: "High turnover.", week: 4, source: "MTR W4" },
  { word: "run", definition: "manage", example: "Run a business.", week: 4, source: "MTR W4" },
  { word: "goal", definition: "aim", example: "Achieve a goal.", week: 4, source: "MTR W4" },
  { word: "occupy", definition: "fill/take up", example: "Occupy a seat.", week: 4, source: "MTR W4" },
  { word: "discourage", definition: "prevent/deter", example: "Discourage sb from.", week: 4, source: "MTR W4" },
  { word: "prize", definition: "value highly", example: "Prize a quality.", week: 4, source: "MTR W4" },
  { word: "contradictory", definition: "conflicting", example: "Contradictory results.", week: 4, source: "MTR W4" },
  { word: "raise", definition: "bring up", example: "Raise children.", week: 4, source: "MTR W4" },
  { word: "virtue", definition: "good quality", example: "Positive virtue.", week: 4, source: "MTR W4" },
  { word: "rate", definition: "evaluate", example: "Rate sb as.", week: 4, source: "MTR W4" },
  { word: "manners", definition: "behavior", example: "Good manners.", week: 4, source: "MTR W4" },
  { word: "sense", definition: "feeling", example: "Sense of responsibility.", week: 4, source: "MTR W4" },
  { word: "rank", definition: "classify", example: "Rank high.", week: 4, source: "MTR W4" },
  { word: "primary", definition: "main", example: "Primary difficulties.", week: 4, source: "MTR W4" },
  { word: "distort", definition: "twist", example: "Distort the truth.", week: 4, source: "MTR W4" },
  { word: "take for granted", definition: "undervalue", example: "Take sth for granted.", week: 4, source: "MTR W4" },
  { word: "priority", definition: "prime importance", example: "Top priority.", week: 4, source: "MTR W4" },
  { word: "exception", definition: "exclusion", example: "With exception of.", week: 4, source: "MTR W4" },
  { word: "confront", definition: "face", example: "Confronted with.", week: 4, source: "MTR W4" },
  { word: "industrious", definition: "hard-working", example: "Industrious worker.", week: 4, source: "MTR W4" },
  { word: "conscientious", definition: "careful", example: "Conscientious student.", week: 4, source: "MTR W4" },
  { word: "concerning", definition: "about", example: "Concerning sth.", week: 4, source: "MTR W4" },
  { word: "obedience", definition: "compliance", example: "Obedience to.", week: 4, source: "MTR W4" },
  { word: "paramount", definition: "supreme", example: "Paramount importance.", week: 4, source: "MTR W4" },
  { word: "flexible", definition: "adaptable", example: "Flexible thinking.", week: 4, source: "MTR W4" },

  // --- More To Read Week 5 ---
  { word: "countless", definition: "many", example: "Countless attempts.", week: 5, source: "MTR W5" },
  { word: "construct", definition: "build", example: "Construct sth.", week: 5, source: "MTR W5" },
  { word: "fasten", definition: "secure", example: "Fasten seatbelt.", week: 5, source: "MTR W5" },
  { word: "realize", definition: "understand", example: "Realize importance.", week: 5, source: "MTR W5" },
  { word: "proportion", definition: "part/share", example: "In proportion to.", week: 5, source: "MTR W5" },
  { word: "sufficient", definition: "enough", example: "Sufficient to do sth.", week: 5, source: "MTR W5" },
  { word: "turn out", definition: "prove to be", example: "Turn out well.", week: 5, source: "MTR W5" },
  { word: "capable", definition: "able", example: "Capable of.", week: 5, source: "MTR W5" },
  { word: "progress", definition: "advancement", example: "Make progress.", week: 5, source: "MTR W5" },
  { word: "rapid", definition: "fast", example: "Rapid change.", week: 5, source: "MTR W5" },
  { word: "intense", definition: "strong", example: "Intense interest.", week: 5, source: "MTR W5" },
  { word: "acquire", definition: "get/learn", example: "Acquire a skill.", week: 5, source: "MTR W5" },
  { word: "deliberate", definition: "intentional", example: "Deliberate attempt.", week: 5, source: "MTR W5" },
  { word: "convey", definition: "communicate", example: "Convey a message.", week: 5, source: "MTR W5" },
  { word: "resemble", definition: "look like", example: "Resemble sb.", week: 5, source: "MTR W5" },
  { word: "unique", definition: "one of a kind", example: "Uniquely human.", week: 5, source: "MTR W5" },
  { word: "ability", definition: "skill", example: "Ability to do sth.", week: 5, source: "MTR W5" },
  { word: "capacity", definition: "ability/volume", example: "Capacity for.", week: 5, source: "MTR W5" },
  { word: "prove", definition: "show to be true", example: "Prove sth.", week: 5, source: "MTR W5" },
  { word: "opportunity", definition: "chance", example: "Have opportunity.", week: 5, source: "MTR W5" },
  { word: "pattern", definition: "arrangement", example: "Pattern of sth.", week: 5, source: "MTR W5" },
  { word: "apparently", definition: "seemingly", example: "Apparently true.", week: 5, source: "MTR W5" },
  { word: "struggle", definition: "try hard", example: "Struggle to do sth.", week: 5, source: "MTR W5" },
  { word: "reason", definition: "think logically", example: "To reason.", week: 5, source: "MTR W5" },
  { word: "revolve", definition: "go around", example: "Revolve around.", week: 5, source: "MTR W5" },
  { word: "inspiration", definition: "creative influence", example: "Inspiration.", week: 5, source: "MTR W5" },
  { word: "challenge", definition: "test", example: "Challenge sb.", week: 5, source: "MTR W5" },
  { word: "precise", definition: "exact", example: "Precise.", week: 5, source: "MTR W5" },
  { word: "observe", definition: "watch", example: "To observe.", week: 5, source: "MTR W5" },
  { word: "attribute", definition: "ascribe", example: "Attribute sth to.", week: 5, source: "MTR W5" },
  { word: "constantly", definition: "always", example: "Constantly.", week: 5, source: "MTR W5" },

  // --- More To Read Week 6 ---
  { word: "rely on", definition: "depend on", example: "Rely on sth.", week: 6, source: "MTR W6" },
  { word: "take part", definition: "participate", example: "Take part in.", week: 6, source: "MTR W6" },
  { word: "investigate", definition: "examine", example: "Investigate sth.", week: 6, source: "MTR W6" },
  { word: "prevent", definition: "stop", example: "Prevent sb from.", week: 6, source: "MTR W6" },
  { word: "constant", definition: "continuous", example: "Constant use.", week: 6, source: "MTR W6" },
  { word: "disaster", definition: "catastrophe", example: "Scene of disaster.", week: 6, source: "MTR W6" },
  { word: "escape", definition: "get away", example: "Escape from.", week: 6, source: "MTR W6" },
  { word: "descend", definition: "go down", example: "Descend to.", week: 6, source: "MTR W6" },
  { word: "dominate", definition: "control", example: "Dominate sth.", week: 6, source: "MTR W6" },
  { word: "fuel", definition: "encourage/feed", example: "Fuel rumors.", week: 6, source: "MTR W6" },
  { word: "affluent", definition: "wealthy", example: "Affluent society.", week: 6, source: "MTR W6" },
  { word: "condemn", definition: "disapprove", example: "Condemn sth.", week: 6, source: "MTR W6" },
  { word: "seek", definition: "look for", example: "Seek refuge.", week: 6, source: "MTR W6" },

  // --- More To Read Week 7 ---
  { word: "aware", definition: "knowing", example: "Aware of sth.", week: 7, source: "MTR W7" },
  { word: "suspicion", definition: "distrust", example: "Meet with suspicion.", week: 7, source: "MTR W7" },
  { word: "regard", definition: "consider", example: "Regarded with distrust.", week: 7, source: "MTR W7" },
  { word: "conscious", definition: "aware", example: "Conscious of sth.", week: 7, source: "MTR W7" },
  { word: "associated", definition: "connected", example: "Associated with.", week: 7, source: "MTR W7" },
  { word: "advantage", definition: "benefit", example: "Advantage of.", week: 7, source: "MTR W7" },
  { word: "indicate", definition: "show", example: "Indicate that.", week: 7, source: "MTR W7" },
  { word: "attitude", definition: "opinion", example: "Attitude towards.", week: 7, source: "MTR W7" },
  { word: "artificial", definition: "man-made", example: "Artificial.", week: 7, source: "MTR W7" },
  { word: "prohibit", definition: "forbid", example: "Prohibit from.", week: 7, source: "MTR W7" },
  { word: "recycle", definition: "reuse", example: "Recycle sth.", week: 7, source: "MTR W7" },
  { word: "export", definition: "send abroad", example: "Export goods.", week: 7, source: "MTR W7" },
  { word: "invest", definition: "put money in", example: "Invest in.", week: 7, source: "MTR W7" },
  { word: "gravity", definition: "force", example: "Law of gravity.", week: 7, source: "MTR W7" },
  { word: "extraordinary", definition: "unusual", example: "Extraordinary.", week: 7, source: "MTR W7" },
  { word: "dense", definition: "thick", example: "Dense population.", week: 7, source: "MTR W7" },
  { word: "exert", definition: "apply", example: "Exert force.", week: 7, source: "MTR W7" },
  { word: "emit", definition: "send out", example: "Emit gas.", week: 7, source: "MTR W7" },
  { word: "confine", definition: "restrict", example: "Confine sb to.", week: 7, source: "MTR W7" },
  { word: "barely", definition: "hardly", example: "Barely.", week: 7, source: "MTR W7" },
  { word: "give up", definition: "stop", example: "Give up doing sth.", week: 7, source: "MTR W7" },
  { word: "soar", definition: "rise high", example: "Prices soar.", week: 7, source: "MTR W7" },
];

export const GRAMMAR_TOPICS = [
  {
    title: "Unit 7: The Present Perfect Tense",
    description: "Mastering the bridge between the past and the present.",
    content: `
### **1. Core Concept: Past ➔ Present Connection**
Unlike the Simple Past (which is a closed door, finished time), the **Present Perfect** is an open door. It connects a past action to the present moment.

### **2. When to Use It? (The 3 Main Situations)**
*   **Recent Events / News:** Something happened very recently, and it's news.
    *   *Example:* "I **have lost** my keys." (Result: I don't have them now).
*   **Indefinite Past:** Actions in the past where the *time* is not important or unknown.
    *   *Example:* "I **have seen** that movie." (Time doesn't matter, the experience does).
*   **Unfinished States:** States that started in the past and continue now (with *since* and *for*).
    *   *Example:* "I **have known** her for 10 years." (I still know her).

### **3. Time Markers (The Signal Words)**
Memorize these! If you see them, think Present Perfect.
*   **Just:** Very recent. ("I've **just** finished.")
*   **Already:** Sooner than expected. ("I've **already** done it.")
*   **Yet:** In questions/negatives. ("Have you finished **yet**?", "I haven't finished **yet**.")
*   **Ever:** In questions/superlatives. ("Have you **ever**...?", "This is the best film I have **ever** seen.")
*   **Never:** Negative meaning. ("I have **never** been there.")
*   **So far / Up to now / Until now:** Progress until this moment.
*   **Recently / Lately:** In the near past.

### **4. Critical Distinction: Gone to vs. Been to**
This is a classic exam trap.
*   **Gone to:** The person is **there** or **on their way**. They have not returned.
    *   *Example:* "Ali has **gone to** Ankara." (He is in Ankara now).
*   **Been to:** The person visited and **returned**. It is a completed life experience.
    *   *Example:* "Ali has **been to** Ankara." (He visited sometime in his life, but he is here now).

### **5. Simple Past vs. Present Perfect**
*   **Specific Time?** Use Simple Past. ("I saw him **yesterday**.")
*   **No Specific Time?** Use Present Perfect. ("I **have seen** him.")
*   **Finished Time Period?** Use Simple Past. ("I went there **in 2010**.")
*   **Unfinished Time Period?** Use Present Perfect. ("I have been there **this week**.")
    `
  },
  {
    title: "Unit 8: Verb Patterns & Conditionals",
    description: "Navigating Gerunds, Infinitives, and Real Possibilities.",
    content: `
### **1. Verb Patterns: Gerund (-ing) vs. Infinitive (to V)**
In English, when one verb follows another, the second verb changes its form. You must memorize which verbs trigger which form.

**A. Verbs followed by Gerunds (-ing):**
*   *admit, avoid, can't stand, consider, deny, dislike, enjoy, fancy, finish, give up, imagine, keep, mind, miss, practice, suggest.*
    *   *Example:* "I **enjoy reading** books." (Not 'enjoy to read').

**B. Verbs followed by Infinitives (to + verb):**
*   *afford, agree, allow, appear, arrange, ask, choose, decide, expect, hope, learn, manage, offer, plan, pretend, promise, refuse, seem, want, would like.*
    *   *Example:* "I **decided to go**."

**C. Verbs with Change in Meaning:**
*   **Stop:**
    *   *Stop doing:* Quit an action. ("He stopped **smoking**.")
    *   *Stop to do:* Pause to do something else. ("He stopped **to buy** water.")
*   **Remember:**
    *   *Remember doing:* A memory of the past. ("I remember **locking** the door.")
    *   *Remember to do:* A task to do. ("Remember **to lock** the door.")

### **2. The First Conditional (Real Possibility)**
Used for real situations in the future.
*   **Structure:** \`If + Present Simple, ... Will + Verb\`
*   **Rule:** NEVER put 'will' in the 'If' clause.
    *   *Correct:* "If it **rains**, I **will stay** home."
    *   *Incorrect:* "If it will rain..."
    `
  },
  {
    title: "Unit 8 (GHO8): Relative Clauses",
    description: "Adding information with Who, Which, That, Whose, and Where.",
    content: `
### **1. Defining Relative Clauses**
These clauses give **essential** information. Without them, we don't know who or what you are talking about.
*   **No commas.**
*   **Pronouns:**
    *   *Person:* Who / That
    *   *Thing:* Which / That
    *   *Place:* Where
    *   *Possession:* Whose
*   *Example:* "The man **who stole my bag** has been arrested." (Which man? The specific one who stole the bag).

### **2. Non-Defining Relative Clauses**
These clauses give **extra** information. If you remove them, the sentence still makes sense.
*   **Commas are required.**
*   **Rule:** You CANNOT use 'that'.
*   *Example:* "My brother**, who lives in London,** is a doctor."
    *   *Note:* The sentence "My brother is a doctor" is complete on its own. The location is just extra detail.

### **3. 'Which' modifying a whole sentence**
Sometimes 'which' refers not to a noun, but to the entire previous idea.
*   *Example:* "He was late, **which made me angry**." (His being late is what made me angry).
    `
  },
  {
    title: "Unit 9: Past Perfect & Reported Speech",
    description: "The 'Past of the Past' and Reporting what others said.",
    content: `
### **1. The Past Perfect Tense (Had + V3)**
Think of a timeline.
*   **Now:** Present
*   **Yesterday:** Past Simple
*   **Day Before Yesterday:** Past Perfect

We use Past Perfect to make it clear that Action A happened **before** Action B in the past.
*   *Structure:* \`Subject + had + V3\`
*   *Example:* "When I **arrived** (Past Simple) at the station, the train **had left** (Past Perfect)."
    *   *Meaning:* The train left *before* I arrived. I missed it.

### **2. Reported Speech (Indirect Speech)**
When we report what someone said, we usually move the tense **one step back** into the past.

**Tense Changes (Backshifting):**
*   Present Simple ➔ Past Simple
*   Present Continuous ➔ Past Continuous
*   Present Perfect ➔ Past Perfect
*   Past Simple ➔ Past Perfect
*   Will ➔ Would
*   Can ➔ Could

**Pronoun & Time Changes:**
*   *I* ➔ *He/She*
*   *Now* ➔ *Then*
*   *Today* ➔ *That day*
*   *Tomorrow* ➔ *The following day / The next day*
*   *Yesterday* ➔ *The day before / The previous day*
*   *Here* ➔ *There*

*   *Direct:* "I am leaving now," said Ali.
*   *Reported:* Ali said (that) he **was leaving then**.
    `
  },
  {
    title: "Unit 10: Passive Voice & Second Conditional",
    description: "Shifting focus to the object and hypothetical situations.",
    content: `
### **1. The Passive Voice**
We use the passive when the **action** or the **object** is more important than the doer (subject), or when we don't know who did it.
*   **Structure:** \`Be + V3 (Past Participle)\`
*   **Tense Mapping:**
    *   *Simple Present:* am/is/are + V3 ("English **is spoken** here.")
    *   *Simple Past:* was/were + V3 ("The window **was broken** yesterday.")
    *   *Present Perfect:* have/has been + V3 ("The work **has been done**.")
*   **By + Agent:** Only use "by [person]" if it adds essential new information.

### **2. The Second Conditional (Hypothetical)**
Used for imaginary, impossible, or unlikely situations in the present or future.
*   **Structure:** \`If + Past Simple, ... Would + Verb\`
*   *Example:* "If I **won** the lottery, I **would buy** a boat." (I probably won't win).
*   **Advice:** "If I **were** you, I would study harder." (Use 'were' for all subjects in formal if-clauses).
    `
  },
  {
    title: "High Note 3 Unit 1: Present Tenses & Articles",
    description: "Advanced look at State Verbs and Article usage.",
    content: `
### **1. Present Simple vs. Continuous**
*   **Simple:** Facts, habits, permanent states. ("I live in Turkey.")
*   **Continuous:** Actions happening now, temporary situations, annoying habits (with 'always'). ("I am living in a hotel this week.")

### **2. State Verbs (Non-Action Verbs)**
Some verbs describe a state of being, not an action. They are **rarely** used in continuous tenses.
*   *Mental:* know, believe, understand, think (opinion).
*   *Emotional:* like, love, hate, want, need.
*   *Senses:* see, hear, smell, taste.
*   *Possession:* have, own, belong.

**Exceptions (Meaning Change):**
*   *Think:* "I **think** it's good" (Opinion - State) vs. "I **am thinking** about the exam" (Mental process - Action).
*   *Have:* "I **have** a car" (Possession - State) vs. "I **am having** lunch" (Eating - Action).
*   *See:* "I **see** the bird" (Vision - State) vs. "I **am seeing** the doctor" (Meeting - Action).

### **3. Articles (A/An, The, -)**
*   **A/An:** Singular countable nouns, first mention, one of many. ("I saw **a** cat.")
*   **The:** Specific, second mention, unique things (The sun), superlatives. ("**The** cat was black.")
*   **Zero Article (-):** Plural/Uncountable nouns when talking **in general**. ("**-** Cats are independent animals.")
    `
  },
  {
    title: "High Note 3 Unit 2: Present Perfect Continuous",
    description: "Duration and Activity Evidence.",
    content: `
### **Present Perfect Continuous**
*   **Structure:** \`Have/Has + been + Ving\`
*   **Usage:**
    1.  **Duration:** Focus on how long an activity has been happening. ("I have been waiting **for 2 hours**.")
    2.  **Visible Evidence:** The activity has just stopped, but we see the result/side effect. ("You are panting. **Have you been running?**")
*   **Contrast with Simple:**
    *   *Continuous:* Focus on the activity itself. ("I've been painting the room.") -> It might not be finished. Paint is on my clothes.
    *   *Simple:* Focus on the result/completion. ("I've painted the room.") -> It is finished. The walls are blue.
    `
  }
];
