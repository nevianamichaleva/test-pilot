/**
 * Тестове по английски език за 5. клас.
 * Избор от 3 отговора и попълване (type: 'text').
 */

export const ENGLISH_LANGUAGE_REVISION_QUESTIONS = [
  // Grammar – verbs (Exercise 1)
  { q: "He's a teacher. He ___ in a school in Madrid.", correct: "works", wrong1: "don't work", wrong2: "comes" },
  { q: "My cousins ___ in the UK. They live in Germany.", correct: "don't live", wrong1: "live", wrong2: "work" },
  { q: "Maria ___ tennis or basketball. She hates sport.", correct: "doesn't play", wrong1: "plays", wrong2: "takes" },
  { q: "I ___ Polish. I only speak English.", correct: "don't speak", wrong1: "speak", wrong2: "come" },
  { q: "My sister ___ very good photos of animals.", correct: "takes", wrong1: "don't take", wrong2: "works" },
  { q: "Do you ___ from America?", correct: "come", wrong1: "not come", wrong2: "speak" },
  // Grammar – pronouns (Exercise 2)
  { q: "A: Do you like rock music? B: No, I hate ___.", correct: "it", wrong1: "him", wrong2: "us" },
  { q: "A: My mum likes The Beatles! B: My mum likes ___, too.", correct: "them", wrong1: "it", wrong2: "her" },
  { q: "A: Is this your book? B: Yes, please give it to ___.", correct: "me", wrong1: "him", wrong2: "us" },
  { q: "A: Do you like Nicole Kidman? B: No, I'm not keen on ___.", correct: "her", wrong1: "him", wrong2: "them" },
  { q: "A: Are these your brothers with you? B: Yes, it's a photo of ___ on our holiday.", correct: "them", wrong1: "us", wrong2: "me" },
  // Vocabulary – jobs and places (Exercise 3)
  { q: "Where does a plumber work?", correct: "building site", wrong1: "hospital", wrong2: "school" },
  { q: "Where does a doctor work?", correct: "hospital", wrong1: "shop", wrong2: "farm" },
  { q: "Where does a teacher work?", correct: "school", wrong1: "film studio", wrong2: "office" },
  { q: "Where does a secretary work?", correct: "office", wrong1: "building site", wrong2: "farm" },
  { q: "Where does a farmer work?", correct: "farm", wrong1: "hospital", wrong2: "shop" },
  { q: "Where does an actor work?", correct: "film studio", wrong1: "school", wrong2: "building site" },
  // Vocabulary – scrambled adjectives (Exercise 4): bretrile, looc, tictafans, gorbin, tagre, tanibrili, drew, fulwa, nynut
  { q: "Rearrange the letters to make an adjective of opinion: bretrile", correct: "terrible", wrong1: "brilliant", wrong2: "tablet" },
  { q: "Rearrange the letters to make an adjective of opinion: looc", correct: "cool", wrong1: "cold", wrong2: "pool" },
  { q: "Rearrange the letters to make an adjective of opinion: tictafans", correct: "fantastic", wrong1: "fantasy", wrong2: "fact" },
  { q: "Rearrange the letters to make an adjective of opinion: gorbin", correct: "boring", wrong1: "going", wrong2: "bring" },
  { q: "Rearrange the letters to make an adjective of opinion: tagre", correct: "great", wrong1: "target", wrong2: "gate" },
  { q: "Rearrange the letters to make an adjective of opinion: tanibrili", correct: "brilliant", wrong1: "terrible", wrong2: "natural" },
  { q: "Rearrange the letters to make an adjective of opinion: drew", correct: "weird", wrong1: "red", wrong2: "word" },
  { q: "Rearrange the letters to make an adjective of opinion: fulwa", correct: "awful", wrong1: "full", wrong2: "law" },
  { q: "Rearrange the letters to make an adjective of opinion: nynut", correct: "funny", wrong1: "nut", wrong2: "tunnel" },
  // Phrases (Exercise 5)
  { q: "A: Can I borrow your camera, please? B: ___", correct: "Yes, OK.", wrong1: "That's right.", wrong2: "Don't look at me!" },
  { q: "A: Look, here's my new iPad. B: ___", correct: "Cool!", wrong1: "Yes, OK.", wrong2: "That's right." },
  // Conversation Rob & Liz (Exercise 6)
  { q: "Rob: Do you want to watch my new DVD? Liz: ___", correct: "Yes, OK. What film is it?", wrong1: "Who's in it?", wrong2: "Oh, I love him." },
  { q: "Rob: It's called Alice in Wonderland. Liz: ___", correct: "Who's in it?", wrong1: "Yes, OK. What film is it?", wrong2: "I'm not keen on her." },
  { q: "Rob: Johnny Depp. Liz: ___", correct: "Oh, I love him. I think he's fantastic.", wrong1: "He's awful.", wrong2: "Who's in it?" },
  { q: "Rob: Me, too. What do you think of Helena Bonham Carter? She's in it, too. Liz: ___", correct: "I'm not keen on her. She's weird.", wrong1: "Oh, I love him.", wrong2: "Yes, OK. What film is it?" },
];

/** Test 1: Have / Go / Do / Get – 5th grade English */
export const ENGLISH_HAVE_GO_DO_GET_QUESTIONS = [
  { q: "I ______ up at 7 o'clock every day.", correct: "get", wrong1: "have", wrong2: "do" },
  { q: "She ______ to school by bus.", correct: "goes", wrong1: "has", wrong2: "gets" },
  { q: "We ______ homework in the afternoon.", correct: "do", wrong1: "have", wrong2: "get" },
  { q: "They ______ breakfast at 8 a.m.", correct: "have", wrong1: "go", wrong2: "do" },
  { q: "He ______ to bed at 10 p.m.", correct: "goes", wrong1: "does", wrong2: "has" },
  { q: "I ______ dressed before school.", correct: "get", wrong1: "go", wrong2: "do" },
  { q: "She ______ a shower in the morning.", correct: "has", wrong1: "does", wrong2: "goes" },
  { q: "We ______ to football practice on Mondays.", correct: "go", wrong1: "have", wrong2: "get" },
  { q: "He ______ his teeth before bed.", correct: "does", wrong1: "gets", wrong2: "goes" },
  { q: "I ______ home at 4 p.m.", correct: "get", wrong1: "do", wrong2: "have" },
  { q: "I ______ lunch at school.", correct: "have", wrong1: "go", wrong2: "get" },
  { q: "She ______ up early.", correct: "gets", wrong1: "has", wrong2: "goes" },
  { q: "We ______ shopping on Saturday.", correct: "go", wrong1: "have", wrong2: "get" },
  { q: "He ______ his homework after dinner.", correct: "does", wrong1: "gets", wrong2: "has" },
  { q: "They ______ to the park in the evening.", correct: "go", wrong1: "have", wrong2: "get" },
  { q: "I ______ dressed quickly.", correct: "get", wrong1: "do", wrong2: "go" },
  { q: "She ______ a bath at night.", correct: "has", wrong1: "gets", wrong2: "goes" },
  { q: "We ______ home late.", correct: "get", wrong1: "have", wrong2: "do" },
  { q: "Match: get ___", correct: "dressed", wrong1: "homework", wrong2: "breakfast" },
  { q: "Match: have ___", correct: "breakfast", wrong1: "to school", wrong2: "homework" },
  { q: "Match: do ___", correct: "homework", wrong1: "to bed", wrong2: "a shower" },
  { q: "Match: go ___", correct: "to school", wrong1: "dressed", wrong2: "breakfast" },
  { q: "Match: have ___ (shower)", correct: "a shower", wrong1: "to school", wrong2: "homework" },
  { q: "Match: go ___ (bed)", correct: "to bed", wrong1: "dressed", wrong2: "breakfast" },
];

/** Test 2: Adverbs of frequency & Transport (by/on/in) – 5th grade English */
export const ENGLISH_ADVERBS_TRANSPORT_QUESTIONS = [
  { q: "I ______ brush my teeth before bed. (every time)", correct: "always", wrong1: "never", wrong2: "sometimes" },
  { q: "She ______ watches TV after school. (3–4 times a week)", correct: "often", wrong1: "never", wrong2: "always" },
  { q: "We ______ eat fast food. (0 times)", correct: "never", wrong1: "always", wrong2: "often" },
  { q: "They ______ go to the park on Sundays.", correct: "usually", wrong1: "never", wrong2: "sometimes" },
  { q: "He ______ forgets his homework. (almost every time)", correct: "often", wrong1: "never", wrong2: "sometimes" },
  { q: "I ______ get up at 7 a.m. (every day)", correct: "always", wrong1: "never", wrong2: "often" },
  { q: "She ______ plays computer games. (2 times a month)", correct: "sometimes", wrong1: "always", wrong2: "never" },
  { q: "We ______ visit our grandparents. (many times)", correct: "often", wrong1: "never", wrong2: "sometimes" },
  { q: "He ______ drinks milk. (not at all)", correct: "never", wrong1: "always", wrong2: "usually" },
  { q: "I ______ help my parents at home.", correct: "usually", wrong1: "never", wrong2: "always" },
  { q: "Which is correct? I go to school by bus. (always)", correct: "I always go to school by bus.", wrong1: "I go always to school by bus.", wrong2: "Always I go to school by bus." },
  { q: "Which is correct? She is late. (never)", correct: "She is never late.", wrong1: "She never is late.", wrong2: "Never she is late." },
  { q: "Which is correct? We play football after school. (often)", correct: "We often play football after school.", wrong1: "We play often football after school.", wrong2: "Often we play football after school." },
  { q: "Which is correct? They are tired in the morning. (sometimes)", correct: "They are sometimes tired in the morning.", wrong1: "They sometimes are tired in the morning.", wrong2: "Sometimes they are tired in the morning." },
  { q: "I go to school ___ bus.", correct: "by", wrong1: "on", wrong2: "in" },
  { q: "She travels ___ train.", correct: "by", wrong1: "on", wrong2: "in" },
  { q: "We go ___ car.", correct: "by", wrong1: "in", wrong2: "on" },
  { q: "They travel ___ plane.", correct: "by", wrong1: "in", wrong2: "on" },
  { q: "He goes to work ___ bike.", correct: "by", wrong1: "on", wrong2: "in" },
  { q: "She travels ___ foot.", correct: "on", wrong1: "by", wrong2: "in" },
];

/** Test 3: Present Simple & at (time) – 5th grade English */
export const ENGLISH_PRESENT_SIMPLE_AT_QUESTIONS = [
  { q: "She ______ school at 8 o'clock. (start / starts)", correct: "starts", wrong1: "start", wrong2: "starting" },
  { q: "I ______ dinner at 7 p.m. (have / has)", correct: "have", wrong1: "has", wrong2: "having" },
  { q: "They ______ football at 5 o'clock. (play / plays)", correct: "play", wrong1: "plays", wrong2: "playing" },
  { q: "He ______ TV at night. (watch / watches)", correct: "watches", wrong1: "watch", wrong2: "watching" },
  { q: "We ______ up at 6:30. (get / gets)", correct: "get", wrong1: "gets", wrong2: "getting" },
  { q: "My dad ______ to work at 9 a.m. (go / goes)", correct: "goes", wrong1: "go", wrong2: "going" },
  { q: "I ______ my homework at 4 o'clock. (do / does)", correct: "do", wrong1: "does", wrong2: "doing" },
  { q: "Anna ______ a book at bedtime. (read / reads)", correct: "reads", wrong1: "read", wrong2: "reading" },
  { q: "The lesson ______ at 2 p.m. (finish / finishes)", correct: "finishes", wrong1: "finish", wrong2: "finishing" },
  { q: "Tom and Ben ______ lunch at noon. (eat / eats)", correct: "eat", wrong1: "eats", wrong2: "eating" },
  { q: "I wake up ___ 7 o'clock.", correct: "at", wrong1: "in", wrong2: "on" },
  { q: "She goes to bed ___ night.", correct: "at", wrong1: "in", wrong2: "on" },
  { q: "We meet ___ 5:30 p.m.", correct: "at", wrong1: "in", wrong2: "on" },
  { q: "He has English ___ noon.", correct: "at", wrong1: "in", wrong2: "on" },
  { q: "They have breakfast ___ 8 a.m.", correct: "at", wrong1: "in", wrong2: "on" },
  { q: "The film starts ___ 6 o'clock.", correct: "at", wrong1: "in", wrong2: "on" },
  { q: "I study ___ the weekend.", correct: "at", wrong1: "in", wrong2: "on" },
  { q: "She calls me ___ midnight.", correct: "at", wrong1: "in", wrong2: "on" },
  { q: "Correct: She go to bed at 10 o'clock.", correct: "She goes to bed at 10 o'clock.", wrong1: "She go to bed at 10 o'clock.", wrong2: "She going to bed at 10 o'clock." },
  { q: "Correct: I has dinner at 7 p.m.", correct: "I have dinner at 7 p.m.", wrong1: "I has dinner at 7 p.m.", wrong2: "I am have dinner at 7 p.m." },
  { q: "Correct: He play football at 5 o'clock.", correct: "He plays football at 5 o'clock.", wrong1: "He play football at 5 o'clock.", wrong2: "He playing football at 5 o'clock." },
  { q: "Correct: We goes to school at 8 a.m.", correct: "We go to school at 8 a.m.", wrong1: "We goes to school at 8 a.m.", wrong2: "We going to school at 8 a.m." },
];

/** Test 4: Time in words and numbers – 5th grade English */
export const ENGLISH_TIME_QUESTIONS = [
  { q: "Write the time in words: 3:00", correct: "three o'clock", wrong1: "half past three", wrong2: "quarter past three" },
  { q: "Write the time in words: 7:15", correct: "quarter past seven", wrong1: "quarter to seven", wrong2: "half past seven" },
  { q: "Write the time in words: 9:30", correct: "half past nine", wrong1: "quarter past nine", wrong2: "quarter to nine" },
  { q: "Write the time in words: 4:45", correct: "quarter to five", wrong1: "quarter past four", wrong2: "half past four" },
  { q: "Write the time in words: 12:00", correct: "twelve o'clock", wrong1: "half past twelve", wrong2: "quarter past twelve" },
  { q: "Write the time in words: 5:10", correct: "ten past five", wrong1: "ten to five", wrong2: "quarter past five" },
  { q: "Write the time in words: 8:20", correct: "twenty past eight", wrong1: "twenty to eight", wrong2: "half past eight" },
  { q: "Write the time in words: 6:35", correct: "twenty-five to seven", wrong1: "twenty-five past six", wrong2: "half past six" },
  { q: "Write the time in words: 10:50", correct: "ten to eleven", wrong1: "ten past ten", wrong2: "quarter to eleven" },
  { q: "Write the time in words: 1:05", correct: "five past one", wrong1: "five to one", wrong2: "quarter past one" },
  { q: "It's half past four. What time is it?", correct: "4:30", wrong1: "4:15", wrong2: "4:45" },
  { q: "It's quarter past nine. What time is it?", correct: "9:15", wrong1: "9:30", wrong2: "9:45" },
  { q: "It's quarter to seven. What time is it?", correct: "6:45", wrong1: "7:15", wrong2: "7:45" },
  { q: "It's ten past three. What time is it?", correct: "3:10", wrong1: "3:50", wrong2: "10:03" },
  { q: "It's twenty to eight. What time is it?", correct: "7:40", wrong1: "8:20", wrong2: "7:20" },
  { q: "It's five past one. What time is it?", correct: "1:05", wrong1: "1:50", wrong2: "5:01" },
  { q: "It's twenty-five past six. What time is it?", correct: "6:25", wrong1: "6:35", wrong2: "5:25" },
  { q: "It's ten to eleven. What time is it?", correct: "10:50", wrong1: "11:10", wrong2: "10:10" },
  { q: "2:30 is:", correct: "half past two", wrong1: "quarter to two", wrong2: "half to two" },
  { q: "11:45 is:", correct: "quarter to twelve", wrong1: "quarter past eleven", wrong2: "half past eleven" },
  { q: "6:15 is:", correct: "quarter past six", wrong1: "quarter to six", wrong2: "half past six" },
  { q: "9:50 is:", correct: "ten to ten", wrong1: "ten past nine", wrong2: "ten to nine" },
  { q: "4:05 is:", correct: "five past four", wrong1: "five to four", wrong2: "half past four" },
  { q: "7:40 is:", correct: "twenty to eight", wrong1: "twenty past seven", wrong2: "forty past seven" },
];

/** История 5 клас – Древна Тракия (по учебника, обобщение и кратки въпроси) */

/** Unit 6c – Once a week: frequency, personality quiz, like/dislike + -ing, surprise & comment */
export const ENGLISH_UNIT_6C_QUESTIONS = [
  // Frequency phrases (quiz options)
  { q: "Which phrase means 'one time in seven days'?", correct: "once a week", wrong1: "once a month", wrong2: "every week" },
  { q: "Which phrase means 'two times in a month'?", correct: "twice a month", wrong1: "twice a week", wrong2: "two months" },
  { q: "Where do we usually put 'every day' in: I play computer games ___?", correct: "at the end: I play computer games every day.", wrong1: "after the verb: I every day play computer games.", wrong2: "at the start: Every day I play computer games." },
  { q: "Complete: How often do you ___ the net?", correct: "surf", wrong1: "surfs", wrong2: "surfing" },
  { q: "Complete: How often do you ___ your English vocabulary?", correct: "revise", wrong1: "revises", wrong2: "revising" },
  { q: "Complete: How often do you ___ out with your friends?", correct: "hang", wrong1: "hangs", wrong2: "hanging" },
  // Like / love / hate + -ing (grammar)
  { q: "I like ___ computer games.", correct: "playing", wrong1: "play", wrong2: "to play" },
  { q: "She loves ___ books.", correct: "reading", wrong1: "read", wrong2: "reads" },
  { q: "I hate ___ English vocabulary.", correct: "revising", wrong1: "revise", wrong2: "revises" },
  { q: "They don't like ___ a sport.", correct: "playing", wrong1: "play", wrong2: "plays" },
  { q: "We can say: I like ___ (noun).", correct: "football", wrong1: "playing football only", wrong2: "to football" },
  // Express surprise and comment
  { q: "Which expression do we use to show surprise?", correct: "Really?", wrong1: "I think so.", wrong2: "Maybe." },
  { q: "Which expression shows positive comment?", correct: "That's great. Well done!", wrong1: "That's awful.", wrong2: "That's not very good." },
  { q: "Which expression shows negative comment?", correct: "That's not very good.", wrong1: "Wow!", wrong2: "That's interesting." },
  { q: "When someone says 'Every day', you can repeat and react with:", correct: "Every day? Wow! That's great.", wrong1: "Every day. So what?", wrong2: "I never." },
  { q: "Which is a way to express surprise?", correct: "You're joking!", wrong1: "That's good.", wrong2: "I don't know." },
  // Activities from the quiz and exercises
  { q: "How often do you go jogging? Choose a frequency phrase.", correct: "three times a week", wrong1: "three weeks", wrong2: "three time a week" },
  { q: "Complete the sentence: Sandra ___ her mobile every evening.", correct: "uses", wrong1: "use", wrong2: "using" },
  { q: "Which sentence is correct?", correct: "I play football twice a week.", wrong1: "I twice a week play football.", wrong2: "I play twice a week football." },
  { q: "How often do you ___ to a party?", correct: "go", wrong1: "goes", wrong2: "going" },
  { q: "How often do you ___ an email?", correct: "write", wrong1: "writes", wrong2: "writing" },
  { q: "How often do you ___ your bike?", correct: "ride", wrong1: "rides", wrong2: "riding" },
  { q: "Which activity fits 'PARTY PERSON'?", correct: "have a barbecue", wrong1: "revise vocabulary", wrong2: "surf the net" },
  { q: "Which activity fits 'COMPUTER KID'?", correct: "chat to friends online", wrong1: "go jogging", wrong2: "have a party" },
  { q: "Which activity fits 'SERIOUS STUDENT'?", correct: "get 100% in a test", wrong1: "ride your bike", wrong2: "hang out with friends" },
  { q: "Which activity fits 'SPORTS STAR'?", correct: "play a sport", wrong1: "write an email", wrong2: "watch a DVD in English" },
  { q: "We ask about frequency with:", correct: "How often do you...?", wrong1: "How many do you...?", wrong2: "How long do you...?" },
  { q: "From the list: get up very late, tidy your bedroom, go to bed early – we use these with:", correct: "How often do you...?", wrong1: "How much...?", wrong2: "Where do you...?" },
];

/**
 * Round up 3 & 6b/6c – въпроси с избор И с написване на отговор.
 * type: 'text' = потребителят пише отговор; acceptedAnswers = приема се всеки от списъка (без значение малки/големи букви).
 */
export const ENGLISH_ROUNDUP_6_WRITE_IN_QUESTIONS = [
  // Round up – Complete the chat (Exercise 1)
  { type: 'text', q: "Where ___ ? (Nero asks DJ Bob)", correct: "do you come from", acceptedAnswers: ["do you come from"] },
  { type: 'text', q: "So, do ___ French?", correct: "you speak", acceptedAnswers: ["you speak"] },
  { type: 'text', q: "My parents ___ English at home, just French.", correct: "don't speak", acceptedAnswers: ["don't speak", "dont speak"] },
  { type: 'text', q: "At school, we ___ in French!", correct: "study", acceptedAnswers: ["study"] },
  { type: 'text', q: "___ come from Argentina? (Do your parents)", correct: "Do your parents", acceptedAnswers: ["Do your parents", "Do your parents "] },
  { type: 'text', q: "Ha, ha, ___. No. (very funny)", correct: "very funny", acceptedAnswers: ["very funny"] },
  { type: 'text', q: "I ___ in Brazil. I live in Argentina!", correct: "don't live", acceptedAnswers: ["don't live", "dont live"] },
  { type: 'text', q: "They ___ in a big hospital here in Buenos Aires.", correct: "work", acceptedAnswers: ["work"] },
  { type: 'text', q: "They're ___. (parents' job)", correct: "doctors", acceptedAnswers: ["doctors"] },
  // Round up – Mike's survey (Exercise 2). Напиши изречението.
  { type: 'text', q: "Mike: He goes to football matches ___. (2 times, month)", correct: "twice a month", acceptedAnswers: ["twice a month", "twice a Month"] },
  { type: 'text', q: "Mike: He ___ three times a week. (take exercise)", correct: "takes exercise", acceptedAnswers: ["takes exercise", "takes exercise three times a week"] },
  { type: 'text', q: "Mike: He visits his grandparents ___. (1 time, month)", correct: "once a month", acceptedAnswers: ["once a month"] },
  { type: 'text', q: "Mike: He eats fast food ___. (2 times, week)", correct: "twice a week", acceptedAnswers: ["twice a week"] },
  { type: 'text', q: "Mike: He eats fruit ___. (3 times, day)", correct: "three times a day", acceptedAnswers: ["three times a day", "3 times a day"] },
  { type: 'text', q: "Mike: He does homework ___. (every, day)", correct: "every day", acceptedAnswers: ["every day"] },
  // 6c – Complete the phrases (frequency)
  { type: 'text', q: "Tuesday / Wednesday / Thursday = ___", correct: "three days a week", acceptedAnswers: ["three days a week", "3 days a week"] },
  { type: 'text', q: "15th May, 30th May, 15th June, 30th June... = ___", correct: "twice a month", acceptedAnswers: ["twice a month", "2 times a month"] },
  { type: 'text', q: "Mon / Tue / Wed / Thu / Fri / Sat / Sun = every day (or ___ )", correct: "seven days a week", acceptedAnswers: ["seven days a week", "every day", "7 days a week"] },
  { type: 'text', q: "10.00, 10.20, 10.40, 11.00... = ___", correct: "every twenty minutes", acceptedAnswers: ["every twenty minutes", "every 20 minutes", "three times an hour"] },
  // 6c – Sort the words: He doesn't like practising the guitar.
  { type: 'text', q: "Sort the words: doesn't / He / the / guitar / like / practising", correct: "He doesn't like practising the guitar.", acceptedAnswers: ["He doesn't like practising the guitar.", "He doesnt like practising the guitar."] },
  { type: 'text', q: "Sort the words: watching / love / DVDs / We", correct: "We love watching DVDs.", acceptedAnswers: ["We love watching DVDs.", "We love watching DVDs"] },
  { type: 'text', q: "Sort the words: like / Does / she / concerts / to / going", correct: "Does she like going to concerts?", acceptedAnswers: ["Does she like going to concerts?", "Does she like going to concerts"] },
  { type: 'text', q: "Sort the words: brother / hates / My / tennis / playing", correct: "My brother hates playing tennis.", acceptedAnswers: ["My brother hates playing tennis.", "My brother hates playing tennis"] },
  // 6b – Put words in order (adverbs of frequency)
  { type: 'text', q: "Put in order: brush / in / my / I / the / always / teeth / morning.", correct: "I always brush my teeth in the morning.", acceptedAnswers: ["I always brush my teeth in the morning.", "I always brush my teeth in the morning"] },
  { type: 'text', q: "Put in order: your / always / eat / breakfast? / sister / Does", correct: "Does your sister always eat breakfast?", acceptedAnswers: ["Does your sister always eat breakfast?", "Does your sister always eat breakfast"] },
  { type: 'text', q: "Put in order: parents / on / work / Sunday. / never / My / go / to", correct: "My parents never go to work on Sunday.", acceptedAnswers: ["My parents never go to work on Sunday.", "My parents never go to work on Sunday"] },
  { type: 'text', q: "Put in order: never / friends / the / evening. / in / phone / I / my", correct: "I never phone my friends in the evening.", acceptedAnswers: ["I never phone my friends in the evening.", "I never phone my friends in the evening"] },
  // Page 32 – Put words in order
  { type: 'text', q: "Put in order: always / bed / go / I / early. / to", correct: "I always go to bed early.", acceptedAnswers: ["I always go to bed early.", "I always go to bed early"] },
  { type: 'text', q: "Put in order: go / We / holiday / twice / on / a / year.", correct: "We go on holiday twice a year.", acceptedAnswers: ["We go on holiday twice a year.", "We go on holiday twice a year"] },
  { type: 'text', q: "Put in order: goes / Sam / swimming / once / a / week.", correct: "Sam goes swimming once a week.", acceptedAnswers: ["Sam goes swimming once a week.", "Sam goes swimming once a week"] },
  { type: 'text', q: "Put in order: sister / My / a / has / shower / twice / day. / a", correct: "My sister has a shower twice a day.", acceptedAnswers: ["My sister has a shower twice a day.", "My sister has a shower twice a day"] },
  // Page 32 – Complete the questions (How often...?)
  { type: 'text', q: "How often ___ to work? (My parents go to work five days a week.)", correct: "do your parents go", acceptedAnswers: ["do your parents go", "do your parents go to work"] },
  { type: 'text', q: "How often ___ English? (I study English twice a week.)", correct: "do you study", acceptedAnswers: ["do you study", "do you study English"] },
  { type: 'text', q: "How often ___ your grandparents? (I visit my grandparents three times a month.)", correct: "do you visit", acceptedAnswers: ["do you visit", "do you visit your grandparents"] },
  { type: 'text', q: "How often ___ TV? (I watch TV every night.)", correct: "do you watch", acceptedAnswers: ["do you watch", "do you watch TV"] },
  // Page 32 – Complete the dialogue (like + -ing)
  { type: 'text', q: "Rob: Yes, I do. I ___ (love/go) to the shopping centre.", correct: "love going", acceptedAnswers: ["love going", "love go"] },
  { type: 'text', q: "Steve: ___ (you/like/surf) the net? Rob: No, I don't.", correct: "Do you like surfing", acceptedAnswers: ["Do you like surfing", "Do you like surfing the net"] },
  { type: 'text', q: "Rob: I ___ (not/like/use) computers.", correct: "don't like using", acceptedAnswers: ["don't like using", "dont like using"] },
  // Donald's week (6b) – избор или кратък текст
  { q: "Donald plays computer games in the evening every day. So he ___ plays computer games in the evening.", correct: "always", wrong1: "sometimes", wrong2: "never" },
  { q: "Donald is late for school on Mon, Tue, Thu but not Wed, Fri. So he is ___ late for school.", correct: "sometimes", wrong1: "always", wrong2: "never" },
];

/**
 * Grammar Summary & 6c/7a – попълване и тестови (a, b, c) по учебника.
 */
export const ENGLISH_GRAMMAR_6ABC_QUESTIONS = [
  // —— Grammar Summary: Possessive of (попълване) ——
  { type: 'text', q: "Write your name at the ___ (top/the page), please.", correct: "top of the page", acceptedAnswers: ["top of the page", "the top of the page"] },
  { type: 'text', q: "Sofia is the ___ (capital/Bulgaria).", correct: "capital of Bulgaria", acceptedAnswers: ["capital of Bulgaria"] },
  { type: 'text', q: "This is the ___ (end/the story).", correct: "end of the story", acceptedAnswers: ["end of the story", "the end of the story"] },
  // —— Object pronouns (Lesson 5c): избор a,b,c ——
  { q: "I like football, but Adam doesn't like ___.", correct: "it", wrong1: "him", wrong2: "them" },
  { q: "Are they your new friends? Can I meet ___?", correct: "them", wrong1: "they", wrong2: "us" },
  { q: "My sister loves that song. Play ___ again.", correct: "it", wrong1: "her", wrong2: "she" },
  { q: "Where is Tom? I need to talk to ___.", correct: "him", wrong1: "he", wrong2: "his" },
  { q: "Mum is waiting. Let's go with ___.", correct: "her", wrong1: "she", wrong2: "us" },
  { q: "The teacher asked ___ a question. (I)", correct: "me", wrong1: "I", wrong2: "my" },
  // —— Present simple + at (попълване) ——
  { type: 'text', q: "What time does the concert start? It ___ seven o'clock.", correct: "starts at", acceptedAnswers: ["starts at", "starts at seven o'clock"] },
  { type: 'text', q: "And what time does it ___? (finish)", correct: "finish", acceptedAnswers: ["finish", "finish at"] },
  { q: "The museum opens ___ nine o'clock.", correct: "at", wrong1: "in", wrong2: "on" },
  { q: "We have English ___ noon.", correct: "at", wrong1: "in", wrong2: "on" },
  // —— Adverbs of frequency (6b): попълване и избор ——
  { type: 'text', q: "I ___ go to bed at nine o'clock. (never) – напишете изречението.", correct: "I never go to bed at nine o'clock.", acceptedAnswers: ["I never go to bed at nine o'clock.", "I never go to bed at nine o'clock"] },
  { q: "Where do we put 'always' in: He is late? (He ___ is late.)", correct: "He is always late.", wrong1: "He always is late.", wrong2: "Always he is late." },
  { q: "My sister ___ has breakfast at home.", correct: "usually", wrong1: "never", wrong2: "sometimes" },
  { q: "We ___ go to school by bus.", correct: "often", wrong1: "never", wrong2: "hardly ever" },
  // —— Lesson 6c: How often + adverbial (попълване) ——
  { type: 'text', q: "How often do you brush your teeth? (twice a day) – кратък отговор.", correct: "Twice a day.", acceptedAnswers: ["Twice a day.", "Twice a day", "I brush my teeth twice a day."] },
  { type: 'text', q: "Do you like surfing the net? – напишете въпроса с you/like/surf.", correct: "Do you like surfing the net?", acceptedAnswers: ["Do you like surfing the net?", "Do you like surfing the net"] },
  { type: 'text', q: "I love ___ to friends on the phone. (chat)", correct: "chatting", acceptedAnswers: ["chatting", "chat to friends"] },
  { type: 'text', q: "I ___ like cooking. (not)", correct: "don't like", acceptedAnswers: ["don't like", "dont like", "do not like"] },
  { type: 'text', q: "She ___ playing the piano. (hate)", correct: "hates", acceptedAnswers: ["hates", "hate"] },
  // —— Lesson 7a: Present continuous – избор a,b,c (по картинките) ——
  { q: "What is she eating? (picture: apple) a) an apple  b) an orange  c) a banana", correct: "an apple", wrong1: "an orange", wrong2: "a banana" },
  { q: "What is he playing? (picture: football) a) tennis  b) football  c) basketball", correct: "football", wrong1: "tennis", wrong2: "basketball" },
  { q: "What is she reading? (picture: magazine) a) a book  b) a magazine  c) a newspaper", correct: "a magazine", wrong1: "a book", wrong2: "a newspaper" },
  { q: "What is he listening to? (picture: MP3) a) the radio  b) an MP3 player  c) a podcast", correct: "an MP3 player", wrong1: "the radio", wrong2: "a podcast" },
  { q: "What is your dad cooking? (picture: chips) a) a cake  b) chips  c) pizza", correct: "chips", wrong1: "a cake", wrong2: "pizza" },
  { q: "What's the weather like? (picture: snow) a) It's raining  b) It's snowing  c) It's sunny", correct: "It's snowing", wrong1: "It's raining", wrong2: "It's sunny" },
  // —— Cinema timetable (Grammar Summary) – избор ——
  { q: "The film 'Not Fair!' has two showings. One is at 18.45. The other is at:", correct: "22.15", wrong1: "19.35", wrong2: "17.20" },
  { q: "Which film has a showing at 19.35?", correct: "Men On Mars", wrong1: "Three In A Boat", wrong2: "The Rock Star" },
  { q: "The Rock Star – second showing is at:", correct: "22.15", wrong1: "18.45", wrong2: "19.35" },
];

/**
 * 6a – Present simple с фиксирани часове, предлог at, имейл със разписания, Marco's routine.
 * По картинките: Grammar (fixed times + at) и Workbook 6a.
 */
export const ENGLISH_6A_FIXED_TIMES_QUESTIONS = [
  // —— Present simple + at, граматика (попълване и избор) ——
  { type: 'text', q: "The museum ___ at nine o'clock. (open)", correct: "opens", acceptedAnswers: ["opens", "opens at nine o'clock"] },
  { type: 'text', q: "The shop ___ at 6 p.m. (close)", correct: "closes", acceptedAnswers: ["closes", "closes at 6 p.m."] },
  { type: 'text', q: "The bus ___ at 11.40 a.m. (arrive)", correct: "arrives", acceptedAnswers: ["arrives", "arrives at 11.40 a.m."] },
  { type: 'text', q: "The match ___ at 4.45 p.m. (finish)", correct: "finishes", acceptedAnswers: ["finishes", "finishes at 4.45 p.m."] },
  { q: "With times we use the preposition:", correct: "at", wrong1: "on", wrong2: "in" },
  { q: "Correct form: The bus ___ at 4 p.m.", correct: "leaves", wrong1: "leave", wrong2: "leaving" },
  { q: "Correct question: ___ the shops open?", correct: "What time do", wrong1: "What time the", wrong2: "What time does the" },
  { q: "School starts ___ 9 a.m.", correct: "at", wrong1: "on", wrong2: "in" },
  // —— Email: European concerts trip (разписания) – избор a,b,c ——
  { q: "Banks ___ at half past nine. (schedule: National Bank 09.30–15.30)", correct: "open", wrong1: "start", wrong2: "leave" },
  { q: "The plane ___ London at twenty past ten.", correct: "leaves", wrong1: "starts", wrong2: "opens" },
  { q: "The plane ___ in Amsterdam at ten past eleven.", correct: "arrives", wrong1: "finishes", wrong2: "closes" },
  { q: "The doors ___ at six. (Concert: Doors open 6 p.m.)", correct: "open", wrong1: "start", wrong2: "arrive" },
  { q: "The concert ___ at quarter past seven.", correct: "starts", wrong1: "opens", wrong2: "arrives" },
  { q: "The concert ___ at ten thirty-five.", correct: "finishes", wrong1: "closes", wrong2: "leaves" },
  { q: "The train to Berlin ___ at five to eleven. (Amsterdam 22.55)", correct: "leaves", wrong1: "opens", wrong2: "starts" },
  { q: "We ___ in Berlin at twenty to six in the morning. (Berlin 05.40)", correct: "arrive", wrong1: "finish", wrong2: "close" },
  // —— Workbook 6a: Complete the sentences (попълване) ——
  { type: 'text', q: "This shop ___ (open) at half past eight.", correct: "opens", acceptedAnswers: ["opens"] },
  { type: 'text', q: "Lessons at our school ___ (start) at eight o'clock.", correct: "start", acceptedAnswers: ["start"] },
  { type: 'text', q: "My last lesson ___ (finish) at half past three.", correct: "finishes", acceptedAnswers: ["finishes"] },
  { type: 'text', q: "My father's office ___ (close) at six p.m.", correct: "closes", acceptedAnswers: ["closes"] },
  { type: 'text', q: "Your train ___ (leave) at ten past nine.", correct: "leaves", acceptedAnswers: ["leaves"] },
  { type: 'text', q: "Trains from London ___ (arrive) here at five past three.", correct: "arrive", acceptedAnswers: ["arrive"] },
  // —— Write questions and answers (попълване) ——
  { type: 'text', q: "What time does the English class start? (5.00) – кратък отговор.", correct: "It starts at five o'clock.", acceptedAnswers: ["It starts at five o'clock.", "It starts at 5.00.", "At five o'clock."] },
  { type: 'text', q: "What time does the concert finish? (9.45) – отговор с It.", correct: "It finishes at 9.45.", acceptedAnswers: ["It finishes at 9.45.", "It finishes at nine forty-five."] },
  { type: 'text', q: "What time does the film start? (6.00) – въпрос с does.", correct: "What time does the film start?", acceptedAnswers: ["What time does the film start?", "What time does the film start"] },
  // —— Marco's daily routine (chart) – избор и попълване ——
  { q: "What time does Marco get up? (chart)", correct: "7.15", wrong1: "7.35", wrong2: "8.15" },
  { q: "What time does Marco have breakfast?", correct: "7.35", wrong1: "7.15", wrong2: "8.15" },
  { q: "What time does Marco go to school?", correct: "8.15", wrong1: "7.35", wrong2: "16.30" },
  { q: "Marco has lunch from 12.30 to 13.30. What does he eat? (chart)", correct: "Pizza and fruit", wrong1: "Eggs", wrong2: "Nothing" },
  { q: "What does Marco never do? (chart)", correct: "Watch TV", wrong1: "Do homework", wrong2: "Play computer games" },
  { q: "When does Marco play computer games? (chart)", correct: "Always, after dinner", wrong1: "Never", wrong2: "In the morning" },
  { type: 'text', q: "Marco goes to bed at ___. (chart: 22.30)", correct: "22.30", acceptedAnswers: ["22.30", "10.30 p.m.", "half past ten"] },
  { type: 'text', q: "Marco has breakfast at 7.35. He eats ___ for breakfast. (chart: Eggs)", correct: "eggs", acceptedAnswers: ["eggs", "Eggs"] },
];

/**
 * Unit 7c – Don't look at the ground: йога инструкции, здравни съвети,
 * части на тялото и болести. Два теста:
 * 1) попълване на упражненията (императиви и здравни съвети);
 * 2) проверка за думи – части на тялото и болести (значение + правопис).
 */

// 1) Попълване на упражненията – страница 92–93 (йога пози + здравни съвети).
export const ENGLISH_UNIT_7C_FILL_QUESTIONS = [
  // Yoga instructions – imperatives (Exercise "Try the tree")
  {
    type: 'text',
    q: "Complete the instruction: ___ look down.",
    correct: "Don't",
    acceptedAnswers: ["Don't", "dont"],
  },
  {
    type: 'text',
    q: "Complete the instruction: Stand with your feet together and your arms down. ___.",
    correct: "Relax",
    acceptedAnswers: ["Relax"],
  },
  {
    type: 'text',
    q: "Complete the instruction: You must wear ___ clothes.",
    correct: "comfortable",
    acceptedAnswers: ["comfortable"],
  },
  {
    type: 'text',
    q: "Complete the instruction: You must '___' to your body.",
    correct: "listen",
    acceptedAnswers: ["listen"],
  },
  // Health rules – practice exercise (Don't/Do + verb)
  {
    type: 'text',
    q: "Complete the rule: ___ go to bed late on school days.",
    correct: "Don't",
    acceptedAnswers: ["Don't", "dont"],
  },
  {
    type: 'text',
    q: "Complete the rule: ___ sport, yoga or other exercise for 20–30 minutes, five days a week.",
    correct: "Do",
    acceptedAnswers: ["Do"],
  },
  {
    type: 'text',
    q: "Complete the rule: ___ plenty of fruit and vegetables.",
    correct: "Eat",
    acceptedAnswers: ["Eat"],
  },
  {
    type: 'text',
    q: "Complete the rule: ___ breakfast every day.",
    correct: "Have",
    acceptedAnswers: ["Have"],
  },
  {
    type: 'text',
    q: "Complete the rule: ___ a lot of chocolate. It’s bad for your teeth.",
    correct: "Don't eat",
    acceptedAnswers: ["Don't eat", "dont eat", "do not eat"],
  },
  {
    type: 'text',
    q: "Complete the rule: ___ TV for hours. It’s bad for your eyes.",
    correct: "Don't watch",
    acceptedAnswers: ["Don't watch", "dont watch", "do not watch"],
  },
  {
    type: 'text',
    q: "Complete the rule: ___ sunglasses and a hat in the sun.",
    correct: "Wear",
    acceptedAnswers: ["Wear"],
  },
];

// 2) Думи – части на тялото и болести: значението и правописът.
export const ENGLISH_UNIT_7C_VOCAB_QUESTIONS = [
  // Parts of the body – matching EN → BG
  {
    type: 'matching',
    q: "Match the parts of the body with their Bulgarian meaning.",
    pairs: [
      ["ankle", "глезен"],
      ["arm", "ръка (цяла)"],
      ["back", "гръб"],
      ["chest", "гръден кош"],
      ["ear", "ухо"],
      ["elbow", "лакът"],
      ["eye", "око"],
      ["face", "лице"],
      ["finger", "пръст (на ръката)"],
      ["foot", "стъпало"],
      ["hair", "коса"],
      ["hand", "длан/ръка"],
      ["head", "глава"],
      ["knee", "коляно"],
      ["leg", "крак"],
      ["mouth", "уста"],
      ["neck", "врат"],
      ["nose", "нос"],
      ["shoulder", "рамо"],
      ["stomach", "стомах/корем"],
      ["teeth", "зъби"],
      ["thumb", "палец (на ръката)"],
      ["toe", "пръст (на крака)"],
      ["tooth", "зъб"],
    ],
  },
  // Spelling – students write the English word from Bulgarian meaning
  {
    type: 'text',
    q: "Write in English: „глезен“. ",
    correct: "ankle",
    acceptedAnswers: ["ankle"],
  },
  {
    type: 'text',
    q: "Write in English: „гръб“. ",
    correct: "back",
    acceptedAnswers: ["back"],
  },
  {
    type: 'text',
    q: "Write in English: „коляно“. ",
    correct: "knee",
    acceptedAnswers: ["knee"],
  },
  {
    type: 'text',
    q: "Write in English: „стъпало“. ",
    correct: "foot",
    acceptedAnswers: ["foot"],
  },
  {
    type: 'text',
    q: "Write in English: „зъби“. ",
    correct: "teeth",
    acceptedAnswers: ["teeth"],
  },
  // Illness vocabulary – matching
  {
    type: 'matching',
    q: "Match each problem with the correct illness/symptom.",
    pairs: [
      ["a headache", "главоболие"],
      ["a stomachache", "болки в стомаха"],
      ["a toothache", "зъбобол"],
      ["a sore throat", "болно гърло"],
      ["a temperature", "температура"],
      ["a cough", "кашлица"],
      ["a cold", "настинка"],
      ["flu", "грип"],
      ["I feel sick / ill.", "Чувствам се зле / болен."],
    ],
  },
  // Illness – spelling
  {
    type: 'text',
    q: "Write in English: „зъбобол“ (with article).",
    correct: "a toothache",
    acceptedAnswers: ["a toothache", "toothache"],
  },
  {
    type: 'text',
    q: "Write in English: „температура“ (като симптом, with article).",
    correct: "a temperature",
    acceptedAnswers: ["a temperature", "temperature"],
  },
];

/**
 * Unit 8a – The Past: was/were (affirmative/negative/questions),
 * past phrases (yesterday, last week, etc.) и типични изрази от диалога.
 * Смесен тест: попълване + избор.
 */
export const ENGLISH_UNIT_8A_PAST_QUESTIONS = [
  // Grammar: was / were – affirmative
  { type: 'text', q: "Complete: I ___ at home all evening.", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "Complete: They ___ at the cinema yesterday.", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "Complete: It ___ very cold last night.", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "Complete: We ___ in London last year.", correct: "were", acceptedAnswers: ["were"] },

  // Negative
  { type: 'text', q: "Complete: I ___ at school yesterday. (negative)", correct: "wasn't", acceptedAnswers: ["wasn't", "was not"] },
  { type: 'text', q: "Complete: They ___ at home last weekend. (negative)", correct: "weren't", acceptedAnswers: ["weren't", "were not"] },

  // Questions with was/were
  { type: 'text', q: "Write the question: you / at the drama club / yesterday evening?", correct: "Were you at the drama club yesterday evening?", acceptedAnswers: ["Were you at the drama club yesterday evening?", "Were you at the drama club yesterday evening"] },
  { type: 'text', q: "Write the question: Where / he / last night?", correct: "Where was he last night?", acceptedAnswers: ["Where was he last night?", "Where was he last night"] },

  // Short answers
  { q: "Choose the correct short answer: Were you at home yesterday?", correct: "Yes, I was.", wrong1: "Yes, I were.", wrong2: "Yes, I am." },
  { q: "Choose the correct short answer: Was she at the sports centre?", correct: "No, she wasn't.", wrong1: "No, she weren't.", wrong2: "No, she didn't." },

  // Past time phrases – vocabulary
  { q: "Which phrase means 'вчера'? ", correct: "yesterday", wrong1: "last week", wrong2: "tomorrow" },
  { q: "Which phrase means 'миналата седмица'?", correct: "last week", wrong1: "next week", wrong2: "this week" },
  { q: "Which phrase means 'вчера вечерта'?", correct: "yesterday evening", wrong1: "this evening", wrong2: "last morning" },
  { q: "Which phrase means 'миналата година'?", correct: "last year", wrong1: "next year", wrong2: "this year" },

  // Dialogue phrases from the lesson (checking meaning/usage)
  { q: "Choose the best reply: 'I was at home all evening.'", correct: "Really? Why?", wrong1: "How often?", wrong2: "Where are you now?" },
  { q: "Choose the best reply: 'The film was really good.'", correct: "That's great.", wrong1: "What time is it?", wrong2: "Never mind." },
  { q: "Choose the best reply: 'My day was terrible.'", correct: "Oh no. Why?", wrong1: "Really? That's great.", wrong2: "See you next week." },

  // Word building: past of be in context
  { type: 'text', q: "Complete the sentence: My friends ___ at my house last Saturday. (be)", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "Complete the sentence: The weather ___ fantastic yesterday. (be)", correct: "was", acceptedAnswers: ["was"] },
];

/**
 * Unit 8a – Practice 1–5 (учебник стр. 40–41):
 * само попълване по изреченията от упражненията.
 */
export const ENGLISH_UNIT_8A_PAST_FILL_QUESTIONS = [
  // Exercise 1 – Circle the correct words (превръщаме в попълване)
  { type: 'text', q: "I ___ late for school yesterday. (was / were)", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "Noah ___ at the club on Saturday. (was / were)", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "The football match ___ very exciting. (was / were)", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "Kate and Emma ___ in my class last year. (was / were)", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "You ___ tired this morning. (was / were)", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "Mel ___ great at the concert last week. (was / were)", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "My friends and I ___ on holiday in Italy last year. (was / were)", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "Yesterday's homework ___ very difficult. (was / were)", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "John's cousins ___ at the café last Saturday. (was / were)", correct: "were", acceptedAnswers: ["were"] },

  // Exercise 2 – Complete the second sentence
  { type: 'text', q: "Today, I'm on holiday. Yesterday, I ___ at school.", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "Today it's sunny. Last week, it ___ sunny.", correct: "wasn't", acceptedAnswers: ["wasn't", "was not"] },
  { type: 'text', q: "Today, we are in English. At nine o'clock this morning, we ___ in an English lesson.", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "At the moment, I'm in my bedroom. Yesterday evening, I ___ in the living room.", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "Today, my parents are at work. Yesterday, they ___ at home.", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "My computer is very old now. In 2005, it ___ very new.", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "Today, Lisa's at a concert. Last night, she ___ at home.", correct: "was", acceptedAnswers: ["was"] },

  // Exercise 3 – Molly's letter (was / were / wasn't / weren't)
  { type: 'text', q: "Dear Sophie, I ___ in London yesterday. (Molly's letter)", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "I ___ on a school trip. (Molly's letter)", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "We ___ on the bus for two hours. (Molly's letter)", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "At 9.15, we ___ outside Buckingham Palace. (Molly's letter)", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "The Queen and Prince Philip ___ there! (Molly's letter)", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "They ___ in Australia. (Molly's letter – negative)", correct: "weren't", acceptedAnswers: ["weren't", "were not"] },
  { type: 'text', q: "At half past eleven, I ___ on the London Eye. (Molly's letter)", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "It ___ very exciting. (Molly's letter)", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "I ___ hungry, but it was lunchtime. (Molly's letter – negative)", correct: "wasn't", acceptedAnswers: ["wasn't", "was not"] },
  { type: 'text', q: "There ___ a long walk along the river first. (Molly's letter)", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "It ___ sunny, but it ___ very hot. (Molly's letter)", correct: "was", acceptedAnswers: ["was"], },

  // Exercise 4 – Questions about the school trip timetable (was / were)
  { type: 'text', q: "Complete the question: What time ___ the students at the bus station at 8 a.m.?", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "Complete the question: Where ___ Molly at 9.15 a.m.?", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "Complete the question: What time ___ she at the London Eye?", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "Complete the question: Where ___ the students from 5 p.m. to 8 p.m.?", correct: "were", acceptedAnswers: ["were"] },

  // Exercise 5 – There was / There were
  { type: 'text', q: "Complete: There ___ some flowers in the vase yesterday morning. (was / were)", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "Complete: There ___ my books in my bag yesterday evening. (was / were)", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "Complete: Today there is only one shop in my street. In 1980, there ___ two shops.", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "Complete: There ___ a lot of people in the park yesterday.", correct: "were", acceptedAnswers: ["were"] },
];

/**
 * Англ. 14.04.2026 – 8a (Past simple of to be / There was-were / past phrases).
 * По упражненията от страниците + подобни задачи.
 */
export const ENGLISH_14_04_2026_QUESTIONS = [
  // По упражнение 1 (was/were)
  { type: 'text', q: "I ___ late for school yesterday. (was/were)", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "Noah ___ at the club on Saturday. (was/were)", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "The football match ___ awesome last night. (was/were)", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "Kate and Emma ___ in my class last year. (was/were)", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "You ___ very tired this morning. (was/were)", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "Mel ___ great in the concert last week. (was/were)", correct: "was", acceptedAnswers: ["was"] },

  // По упражнение 2
  { type: 'text', q: "Today I'm on holiday. Yesterday I ___ at school.", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "Today it's sunny. Last week it ___ sunny.", correct: "wasn't", acceptedAnswers: ["wasn't", "was not"] },
  { type: 'text', q: "At the moment, we're in an English lesson. At nine o'clock this morning we ___ in a maths lesson.", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "Today my parents are at home. Yesterday they ___ at work.", correct: "were", acceptedAnswers: ["were"] },

  // По упражнение 3 (Molly's letter)
  { type: 'text', q: "Dear Sophie, I ___ in London yesterday.", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "At 9.15 we ___ outside Buckingham Palace.", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "They ___ in Australia. (negative)", correct: "weren't", acceptedAnswers: ["weren't", "were not"] },
  { type: 'text', q: "I ___ on the London Eye at half past eleven.", correct: "was", acceptedAnswers: ["was"] },

  // По упражнение 4–5
  { type: 'text', q: "What time ___ the students at the bus station at 8 a.m.?", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "Where ___ Molly at 9.15 a.m.?", correct: "was", acceptedAnswers: ["was"] },
  { type: 'text', q: "There ___ some books in my bag yesterday evening.", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "There ___ some money in my pocket today but last night I had 0.", correct: "wasn't", acceptedAnswers: ["wasn't", "was not"] },

  // Още 10+ подобни задачи от другата страница (grammar + phrases)
  { q: "Choose the correct negative form:", correct: "She wasn't hungry.", wrong1: "She weren't hungry.", wrong2: "She not was hungry." },
  { q: "Choose the correct question:", correct: "Were you late?", wrong1: "You were late?", wrong2: "Was you late?" },
  { q: "Choose the correct short answer: Was it sunny?", correct: "Yes, it was.", wrong1: "Yes, it were.", wrong2: "Yes, it is." },
  { q: "Choose the correct short answer: Were they famous?", correct: "No, they weren't.", wrong1: "No, they wasn't.", wrong2: "No, they aren't." },
  { q: "Complete: We were at school ___ morning.", correct: "yesterday", wrong1: "tomorrow", wrong2: "next" },
  { q: "Complete: He was at the cinema ___ night.", correct: "last", wrong1: "next", wrong2: "tomorrow" },
  { type: 'text', q: "Wh-question: Where ___ you last night?", correct: "were", acceptedAnswers: ["were"] },
  { type: 'text', q: "Wh-question: What ___ there on TV last night?", correct: "was", acceptedAnswers: ["was"] },
  { q: "Choose the correct sentence:", correct: "There was a film on TV.", wrong1: "There were a film on TV.", wrong2: "There was film on TV." },
  { q: "Choose the correct sentence:", correct: "There weren't any chat shows.", wrong1: "There wasn't any chat shows.", wrong2: "There weren't some chat shows." },
  { type: 'text', q: "Correct the mistake: They were here yesterday-night. -> They were here ___ ___.", correct: "last night", acceptedAnswers: ["last night"] },
  { type: 'text', q: "Correct the mistake: Where she was? -> ___ ___ ___?", correct: "Where was she", acceptedAnswers: ["Where was she", "where was she"] },
];

/**
 * Unit 8b – Past Simple of regular verbs + prepositions of motion
 * (по упражненията от страниците 42–43).
 */
export const ENGLISH_UNIT_8B_REGULAR_VERBS_MOTION_QUESTIONS = [
  // Exercise 1: story (past simple)
  { type: 'text', q: "Complete the story: Suddenly, we ___ an old house. (notice)", correct: "noticed", acceptedAnswers: ["noticed"] },
  { type: 'text', q: "Complete the story: We ___ up to the big old door. (walk)", correct: "walked", acceptedAnswers: ["walked"] },
  { type: 'text', q: "Complete the story: Dan ___ at the door. (knock)", correct: "knocked", acceptedAnswers: ["knocked"] },
  { type: 'text', q: "Complete the story: There wasn't anybody there. I ___ to leave. (want)", correct: "wanted", acceptedAnswers: ["wanted"] },
  { type: 'text', q: "Complete the story: We ___ and we ___. (wait / listen)", correct: "waited", acceptedAnswers: ["waited"] },
  { type: 'text', q: "Complete the story: ... and we ___ after five minutes. (listen)", correct: "listened", acceptedAnswers: ["listened"] },
  { type: 'text', q: "Complete the story: The door ___ with a loud BANG! (close)", correct: "closed", acceptedAnswers: ["closed"] },

  // Past simple forms: affirmative/negative
  { q: "Choose the correct affirmative form of 'finish':", correct: "finished", wrong1: "finishd", wrong2: "finisht" },
  { q: "Choose the correct negative sentence:", correct: "I didn't watch a film.", wrong1: "I didn't watched a film.", wrong2: "I not watch a film." },
  { q: "Choose the correct negative sentence:", correct: "He didn't notice us.", wrong1: "He not noticed us.", wrong2: "He didn't noticed us." },
  { q: "Choose the correct sentence:", correct: "They phoned you yesterday.", wrong1: "They phone you yesterday.", wrong2: "They did phoned you yesterday." },

  // Exercise 3: complete with past simple
  { type: 'text', q: "I ___ basketball when I was young. (play)", correct: "played", acceptedAnswers: ["played"] },
  { type: 'text', q: "We ___ to school every day. (walk)", correct: "walked", acceptedAnswers: ["walked"] },
  { type: 'text', q: "I ___ a video last week. (watch)", correct: "watched", acceptedAnswers: ["watched"] },
  { type: 'text', q: "Yesterday, my sister and I ___ dinner. (cook)", correct: "cooked", acceptedAnswers: ["cooked"] },
  { type: 'text', q: "My sister ___ French last year. (study)", correct: "studied", acceptedAnswers: ["studied"] },
  { type: 'text', q: "He ___ in a hospital in 2005. (work)", correct: "worked", acceptedAnswers: ["worked"] },
  { type: 'text', q: "They ___ their English exam last week. (finish)", correct: "finished", acceptedAnswers: ["finished"] },

  // Exercise 4: negatives
  { type: 'text', q: "Darren ___ to go to the concert. (decide, negative)", correct: "didn't decide", acceptedAnswers: ["didn't decide", "did not decide"] },
  { type: 'text', q: "I ___ hard for my exams last week. (study, negative)", correct: "didn't study", acceptedAnswers: ["didn't study", "did not study"] },
  { type: 'text', q: "My parents ___ to go to Spain on holiday. (want, negative)", correct: "didn't want", acceptedAnswers: ["didn't want", "did not want"] },
  { type: 'text', q: "Nelly ___ when she watched the sad film. (cry, negative)", correct: "didn't cry", acceptedAnswers: ["didn't cry", "did not cry"] },

  // Prepositions of motion + exercise 2 rewrites
  { q: "Complete: He walked ___ the house. (out of / across / up)", correct: "out of", wrong1: "across", wrong2: "up" },
  { q: "Complete: He walked ___ the road. (along / into / past)", correct: "along", wrong1: "into", wrong2: "past" },
  { q: "Complete: He climbed ___ the stairs. (up / across / out of)", correct: "up", wrong1: "across", wrong2: "out of" },
  { q: "Complete: He climbed ___ the stairs. (down / into / along)", correct: "down", wrong1: "into", wrong2: "along" },
  { q: "Complete: We looked ___ all the rooms. (in / out of / down)", correct: "in", wrong1: "out of", wrong2: "down" },
  { q: "Complete: Kelly answered the man and talked ___ him. (to / into / across)", correct: "to", wrong1: "into", wrong2: "across" },
];

/**
 * Unit 8b – само попълване (regular verbs + prepositions of motion).
 */
export const ENGLISH_UNIT_8B_FILL_ONLY_QUESTIONS = [
  // Exercise 1
  { type: 'text', q: "Suddenly, we ___ an old house. (notice)", correct: "noticed", acceptedAnswers: ["noticed"] },
  { type: 'text', q: "We ___ up to the big old door. (walk)", correct: "walked", acceptedAnswers: ["walked"] },
  { type: 'text', q: "Dan ___ at the door. (knock)", correct: "knocked", acceptedAnswers: ["knocked"] },
  { type: 'text', q: "I ___ to leave, but we ___ and we ___. (want / wait / listen) – first blank", correct: "wanted", acceptedAnswers: ["wanted"] },
  { type: 'text', q: "I wanted to leave, but we ___ and we listened. (wait)", correct: "waited", acceptedAnswers: ["waited"] },
  { type: 'text', q: "I wanted to leave, but we waited and we ___. (listen)", correct: "listened", acceptedAnswers: ["listened"] },
  { type: 'text', q: "The door ___ with a loud BANG! (close)", correct: "closed", acceptedAnswers: ["closed"] },

  // Exercise 2
  { type: 'text', q: "Dan didn't like to open the door. -> Dan ___ to open the door.", correct: "tried", acceptedAnswers: ["tried"] },
  { type: 'text', q: "They waited for ten minutes. -> They ___ for ten minutes.", correct: "waited", acceptedAnswers: ["waited"] },
  { type: 'text', q: "They climbed down the stairs. -> They ___ down the stairs.", correct: "climbed", acceptedAnswers: ["climbed"] },
  { type: 'text', q: "They looked through the window. -> They ___ through the window.", correct: "looked", acceptedAnswers: ["looked"] },
  { type: 'text', q: "A man asked: 'What do you want?' -> A man ___ 'What do you want?'", correct: "asked", acceptedAnswers: ["asked"] },
  { type: 'text', q: "Kelly answered the man. -> Kelly ___ the man.", correct: "answered", acceptedAnswers: ["answered"] },

  // Exercise 3
  { type: 'text', q: "I ___ basketball when I was young. (play)", correct: "played", acceptedAnswers: ["played"] },
  { type: 'text', q: "I ___ a video last week. (watch)", correct: "watched", acceptedAnswers: ["watched"] },
  { type: 'text', q: "Yesterday, my sister and I ___ dinner. (cook)", correct: "cooked", acceptedAnswers: ["cooked"] },
  { type: 'text', q: "My sister ___ French last year. (study)", correct: "studied", acceptedAnswers: ["studied"] },
  { type: 'text', q: "He ___ in a hospital in 2005. (work)", correct: "worked", acceptedAnswers: ["worked"] },
  { type: 'text', q: "They ___ their English exam last week. (finish)", correct: "finished", acceptedAnswers: ["finished"] },

  // Exercise 4 (negative)
  { type: 'text', q: "Darren ___ to go to the concert. (decide, negative)", correct: "didn't decide", acceptedAnswers: ["didn't decide", "did not decide"] },
  { type: 'text', q: "I ___ hard for my exams last week. (study, negative)", correct: "didn't study", acceptedAnswers: ["didn't study", "did not study"] },
  { type: 'text', q: "My parents ___ to go to Spain on holiday. (want, negative)", correct: "didn't want", acceptedAnswers: ["didn't want", "did not want"] },
  { type: 'text', q: "Nelly ___ when she watched the sad film. (cry, negative)", correct: "didn't cry", acceptedAnswers: ["didn't cry", "did not cry"] },

  // Exercise 5 (webpage + prepositions from box)
  { type: 'text', q: "The first people ___ in our island in 676. (arrive)", correct: "arrived", acceptedAnswers: ["arrived"] },
  { type: 'text', q: "The people ___ the city Willstown because... (call)", correct: "called", acceptedAnswers: ["called"] },
  { type: 'text', q: "In 1821, 73 men ___ the first game of football on the island. (play)", correct: "played", acceptedAnswers: ["played"] },
  { type: 'text', q: "Click here to ___ up the hill and look over the city. (climb)", correct: "climb", acceptedAnswers: ["climb"] },
  { type: 'text', q: "There's a restaurant here. You can eat local fish. Click again to climb ___ the museum. (to)", correct: "to", acceptedAnswers: ["to"] },
  { type: 'text', q: "Click here to go ___ the museum and look at some things inside. (into)", correct: "into", acceptedAnswers: ["into"] },
];

/**
 * Unit 8c – Past Simple of regular verbs: questions and short answers.
 * По модела от учебника: попълване с did/didn't и подреждане на въпроси.
 */
export const ENGLISH_UNIT_8C_PAST_SIMPLE_QUESTIONS = [
  // did / didn't (short answers)
  { type: 'text', q: "Did Emma finish school at 3:30 p.m.? -> No, she ___.", correct: "didn't", acceptedAnswers: ["didn't", "did not"] },
  { type: 'text', q: "Did Emma walk home with Tanya? -> Yes, she ___.", correct: "did", acceptedAnswers: ["did"] },
  { type: 'text', q: "Did they look at clothes? -> No, they ___.", correct: "didn't", acceptedAnswers: ["didn't", "did not"] },
  { type: 'text', q: "Did Emma arrive home at 5 p.m.? -> Yes, she ___.", correct: "did", acceptedAnswers: ["did"] },
  { type: 'text', q: "Did Leo email at about 8 o'clock? -> Yes, he ___.", correct: "did", acceptedAnswers: ["did"] },
  { type: 'text', q: "Did they decide to go to the cinema the next day? -> Yes, they ___.", correct: "did", acceptedAnswers: ["did"] },

  // Complete questions with did + base verb
  { type: 'text', q: "What time ___ she ___ school? (finish)", correct: "did finish", acceptedAnswers: ["did finish", "did she finish", "did, finish"] },
  { type: 'text', q: "Where ___ she ___ with Tanya? (walk)", correct: "did walk", acceptedAnswers: ["did walk", "did she walk", "did, walk"] },
  { type: 'text', q: "What ___ they ___ at? (look)", correct: "did look", acceptedAnswers: ["did look", "did they look", "did, look"] },
  { type: 'text', q: "What time ___ she ___ home? (arrive)", correct: "did arrive", acceptedAnswers: ["did arrive", "did she arrive", "did, arrive"] },
  { type: 'text', q: "What ___ her aunt and uncle ___ her about? (ask)", correct: "did ask", acceptedAnswers: ["did ask", "did her aunt and uncle ask", "did, ask"] },
  { type: 'text', q: "What time ___ Leo ___? (phone)", correct: "did phone", acceptedAnswers: ["did phone", "did leo phone", "did, phone"] },

  // Make questions from prompts
  { type: 'text', q: "Make a question: Emma / finish school at 3.30 p.m. ?", correct: "Did Emma finish school at 3.30 p.m.?", acceptedAnswers: ["Did Emma finish school at 3.30 p.m.?", "Did Emma finish school at 3:30 p.m.?"] },
  { type: 'text', q: "Make a question: they / look at clothes ?", correct: "Did they look at clothes?", acceptedAnswers: ["Did they look at clothes?"] },
  { type: 'text', q: "Make a question: her uncle and aunt / ask her about pop music ?", correct: "Did her uncle and aunt ask her about pop music?", acceptedAnswers: ["Did her uncle and aunt ask her about pop music?"] },
  { type: 'text', q: "Make a question: Leo / email at about 8 p.m. ?", correct: "Did Leo email at about 8 p.m.?", acceptedAnswers: ["Did Leo email at about 8 p.m.?", "Did Leo email at about 8 pm?"] },

  // Choose correct Past Simple question forms
  { q: "Choose the correct question:", correct: "Did you open the door?", wrong1: "Did you opened the door?", wrong2: "You did open the door?" },
  { q: "Choose the correct question:", correct: "Did they walk to school?", wrong1: "Did they walked to school?", wrong2: "They did walk to school?" },
  { q: "Choose the correct question:", correct: "Did she phone Leo?", wrong1: "Did she phoned Leo?", wrong2: "Did she phones Leo?" },
  { q: "Choose the correct question:", correct: "Where did they live?", wrong1: "Where they did live?", wrong2: "Where did they lived?" },

  // Mixed quick practice
  { type: 'text', q: "Complete: We ___ to the cinema yesterday. (walk)", correct: "walked", acceptedAnswers: ["walked"] },
  { type: 'text', q: "Complete: They ___ dinner at home. (cook)", correct: "cooked", acceptedAnswers: ["cooked"] },
  { type: 'text', q: "Complete: I ___ my homework last night. (finish)", correct: "finished", acceptedAnswers: ["finished"] },
  { type: 'text', q: "Complete: She ___ to her friend on the phone. (talk)", correct: "talked", acceptedAnswers: ["talked"] },
  { q: "Negative form is:", correct: "didn't + base verb", wrong1: "didn't + past verb", wrong2: "don't + past verb" },
];

/**
 * Unit 8b – They noticed a large animal:
 * попълване по текста + учене на нови думи (vocabulary & prepositions of motion).
 */
export const ENGLISH_UNIT_8B_TIGER_FILL_AND_VOCAB_QUESTIONS = [
  // Read text: true story (fill in with past simple)
  { type: 'text', q: "Alan Fox was on a walk near Marwell golf club. He ___ a strange animal in the long grass. (notice)", correct: "noticed", acceptedAnswers: ["noticed"] },
  { type: 'text', q: "The animal ___ up a tree with its binoculars. (climb)", correct: "climbed", acceptedAnswers: ["climbed"] },
  { type: 'text', q: "The police car ___ at the golf club in minutes. (arrive)", correct: "arrived", acceptedAnswers: ["arrived"] },
  { type: 'text', q: "The players ___ their games and ___ into the club house. (stop / walk)", correct: "stopped", acceptedAnswers: ["stopped"] },
  { type: 'text', q: "Then the players stopped their games and ___ into the club house. (walk)", correct: "walked", acceptedAnswers: ["walked"] },
  { type: 'text', q: "A helicopter ___ and the police officer ___ the animal onto its back. (arrive / push)", correct: "arrived", acceptedAnswers: ["arrived"] },
  { type: 'text', q: "A helicopter arrived and the police officer ___ the animal onto its back. (push)", correct: "pushed", acceptedAnswers: ["pushed"] },
  { type: 'text', q: "Then they ___ that it wasn't a real tiger. (realise)", correct: "realised", acceptedAnswers: ["realised", "realized"] },

  // Grammar focus: affirmative / negative
  { q: "Choose the correct sentence:", correct: "The players didn't stop their games.", wrong1: "The players didn't stopped their games.", wrong2: "The players not stop their games." },
  { q: "Choose the correct sentence:", correct: "We noticed a strange animal.", wrong1: "We notice a strange animal.", wrong2: "We did noticed a strange animal." },
  { q: "Choose the correct sentence:", correct: "They didn't arrive late.", wrong1: "They didn't arrived late.", wrong2: "They don't arrived late." },

  // Vocabulary from the page
  {
    type: 'matching',
    q: "Match the new words with the Bulgarian meaning.",
    pairs: [
      ["true story", "истинска история"],
      ["spring", "пролет"],
      ["helicopter", "хеликоптер"],
      ["real", "истински"],
      ["toy", "играчка"],
      ["club house", "клубна сграда"],
      ["player", "играч"],
      ["grass", "трева"],
    ],
  },
  {
    type: 'matching',
    q: "Match years with words.",
    pairs: [
      ["1789", "seventeen eighty-nine"],
      ["1908", "nineteen oh eight"],
      ["2000", "two thousand"],
      ["2001", "two thousand and one"],
      ["2012", "twenty twelve"],
    ],
  },

  // Prepositions of motion (from the box)
  { type: 'text', q: "Complete with a preposition of motion: The boy ran ___ the road. (across/along/into)", correct: "across", acceptedAnswers: ["across"] },
  { type: 'text', q: "Complete with a preposition of motion: He walked ___ the street for ten minutes. (along)", correct: "along", acceptedAnswers: ["along"] },
  { type: 'text', q: "Complete with a preposition of motion: The cat jumped ___ the box. (into)", correct: "into", acceptedAnswers: ["into"] },
  { type: 'text', q: "Complete with a preposition of motion: She went ___ the house quickly. (out of)", correct: "out of", acceptedAnswers: ["out of"] },
  { type: 'text', q: "Complete with a preposition of motion: The climber went ___ the ladder. (up)", correct: "up", acceptedAnswers: ["up"] },
  { type: 'text', q: "Complete with a preposition of motion: They walked ___ the old building. (past)", correct: "past", acceptedAnswers: ["past"] },

  // Extra fill-in for learning new verbs
  { type: 'text', q: "Complete with past simple: I ___ at his door at 4 p.m. (knock)", correct: "knocked", acceptedAnswers: ["knocked"] },
  { type: 'text', q: "Complete with past simple: We ___ for ten minutes in the cold. (wait)", correct: "waited", acceptedAnswers: ["waited"] },
  { type: 'text', q: "Complete with past simple: He ___ to my email in the evening. (answer)", correct: "answered", acceptedAnswers: ["answered"] },
  { type: 'text', q: "Complete with past simple: They ___ their bikes home after school. (cycle)", correct: "cycled", acceptedAnswers: ["cycled"] },
];

/**
 * Unit 8d – Modern inventions: Calling the world!
 * 5. клас – учене на думи, само попълване.
 */
export const ENGLISH_UNIT_8D_MOBILE_VOCAB_FILL_QUESTIONS = [
  { type: 'text', q: 'Write in English: „изобретение“.', correct: 'invention', acceptedAnswers: ['invention', 'inventions'] },
  { type: 'text', q: 'Write in English: „изобретявам“.', correct: 'invent', acceptedAnswers: ['invent'] },
  { type: 'text', q: 'Write in English: „обаждам се“.', correct: 'call', acceptedAnswers: ['call'] },
  { type: 'text', q: 'Write in English: „тежък“.', correct: 'heavy', acceptedAnswers: ['heavy'] },
  { type: 'text', q: 'Write in English: „тежа“.', correct: 'weigh', acceptedAnswers: ['weigh'] },
  { type: 'text', q: 'Write in English: „милиард“.', correct: 'billion', acceptedAnswers: ['billion'] },
  { type: 'text', q: 'Write in English: „стационарен телефон“.', correct: 'landline', acceptedAnswers: ['landline', 'a landline'] },
  { type: 'text', q: 'Write in English: „популярен“.', correct: 'popular', acceptedAnswers: ['popular'] },
  { type: 'text', q: 'Complete the phrase: make a phone ______.', correct: 'call', acceptedAnswers: ['call', 'phone call'] },
  { type: 'text', q: 'Complete the phrase: take ______.', correct: 'photos', acceptedAnswers: ['photos'] },
  { type: 'text', q: 'Complete the phrase: alarm ______.', correct: 'clock', acceptedAnswers: ['clock', 'an alarm clock'] },
  { type: 'text', q: 'Complete: I am ______ to my mobile phone. (пристрастен)', correct: 'addicted', acceptedAnswers: ['addicted'] },
  { type: 'text', q: 'Complete: Martin Cooper ______ the mobile phone in 1973. (past simple)', correct: 'invented', acceptedAnswers: ['invented'] },
  { type: 'text', q: 'Complete: The first mobile phone arrived in the shops in ______.', correct: '1983', acceptedAnswers: ['1983'] },
  { type: 'text', q: 'Complete: The first mobile phone was big and ______.', correct: 'heavy', acceptedAnswers: ['heavy'] },
  { type: 'text', q: 'Complete: Today, about three ______ people in the world have got a mobile phone.', correct: 'billion', acceptedAnswers: ['billion'] },
  { type: 'text', q: 'Complete: In the UK, 60 million people use ______ phones.', correct: 'mobile', acceptedAnswers: ['mobile', 'mobile phones'] },
  { type: 'text', q: 'Complete: In Africa, around 350 million people use a mobile phone but many have got no ______.', correct: 'landlines', acceptedAnswers: ['landlines', 'landline', 'a landline'] },
  { type: 'text', q: 'Complete: Tanyа says: I ______ to my friends, I chat online, and I look at photos.', correct: 'talk', acceptedAnswers: ['talk', 'talk to'] },
  { type: 'text', q: 'Complete: Dan says: It has my alarm ______ and my dictionary.', correct: 'clock', acceptedAnswers: ['clock', 'alarm clock'] },
];

/**
 * Unit 8 – Skills/Language Revision:
 * 5. клас – подготовка за контролно (grammar, vocabulary, phrases, reading).
 */
export const ENGLISH_UNIT_8_REVISION_TEST_QUESTIONS = [
  // Grammar – was / were
  { type: 'text', q: "Complete: A: ___ Carinna's party last night? (be)", correct: 'Was', acceptedAnswers: ['Was', 'was'] },
  { type: 'text', q: "Complete: A: Was it good? B: No, it ___ . (negative short form)", correct: "wasn't", acceptedAnswers: ["wasn't", 'was not'] },
  { type: 'text', q: "Complete: There ___ any nice people. (negative, plural)", correct: "weren't", acceptedAnswers: ["weren't", 'were not'] },
  { type: 'text', q: "Complete: There ___ any good music. (negative, uncountable)", correct: "wasn't", acceptedAnswers: ["wasn't", 'was not'] },
  { type: 'text', q: "Complete the question: ___ Sasha and Will there?", correct: 'Were', acceptedAnswers: ['Were', 'were'] },
  { type: 'text', q: "Complete the short answer: No, they ___ .", correct: "weren't", acceptedAnswers: ["weren't", 'were not'] },

  // Grammar – prepositions of motion
  { q: "Complete: Walk ___ the cafe and the cinema is on your right.", correct: 'past', wrong1: 'along', wrong2: 'into' },
  { q: "Complete: I ran ___ then I climbed ___ the stairs.", correct: 'up, up', wrong1: 'out of, down', wrong2: 'along, into' },
  { q: "Complete: He was very hot so he jumped ___ the lake.", correct: 'into', wrong1: 'past', wrong2: 'out of' },
  { q: "Complete: She cycled ___ the river for ten minutes.", correct: 'along', wrong1: 'into', wrong2: 'up' },
  { q: "Complete: He got ___ the bath and answered the phone.", correct: 'out of', wrong1: 'into', wrong2: 'across' },

  // Grammar – past simple regular verbs
  { type: 'text', q: 'Complete: Last summer, Michel ___ in Paris. (visit)', correct: 'visited', acceptedAnswers: ['visited'] },
  { type: 'text', q: 'Complete: After that, he ___ his trip to France. (plan)', correct: 'planned', acceptedAnswers: ['planned'] },
  { type: 'text', q: 'Complete: He and Michel ___ bicycles. (cycle)', correct: 'cycled', acceptedAnswers: ['cycled'] },
  { type: 'text', q: 'Complete: He ___ his French there. (practise)', correct: 'practised', acceptedAnswers: ['practised', 'practiced'] },
  { type: 'text', q: "Complete (negative): He ___ English once. (not talk)", correct: "didn't talk", acceptedAnswers: ["didn't talk", 'did not talk'] },
  { type: 'text', q: 'Complete: They ___ French TV and DVDs. (watch)', correct: 'watched', acceptedAnswers: ['watched'] },

  // Vocabulary – adjectives of feeling
  { q: "Luke is ___ . His mobile phone is broken again.", correct: 'fed up', wrong1: 'frightened', wrong2: 'excited' },
  { q: "Jo's really ___ . She's got £100 from her uncle for her birthday.", correct: 'happy', wrong1: 'worried', wrong2: 'bored' },
  { q: "Fran's ___ . Her grandfather is in hospital.", correct: 'sad', wrong1: 'glad', wrong2: 'surprised' },
  { q: "I'm ___ . There's a big concert in our park next week.", correct: 'excited', wrong1: 'frightened', wrong2: 'fed up' },
  { q: "Vicki watched a film about vampires and now she's ___ of the dark.", correct: 'frightened', wrong1: 'proud', wrong2: 'interested' },
  { q: "Lizzie's ___ . She stayed up very late last night.", correct: 'tired', wrong1: 'angry', wrong2: 'hungry' },

  // Phrases / use your English
  { q: "A: Let's go to the cinema. B: There's a cool film... A: Can I eat one of your sandwiches? B: ___", correct: "No way!", wrong1: 'Good idea!', wrong2: 'So' },
  { q: "A: I'm sorry I'm late. B: ___", correct: "It's all right.", wrong1: 'No way!', wrong2: 'Good idea!' },
  { q: "A: My phone's broken. B: ___", correct: 'Bad luck!', wrong1: "It's all right.", wrong2: 'No way!' },
  { q: "A: How did it happen? B: My laptop's from that shop... A: ___", correct: 'How much was it?', wrong1: "What's the matter?", wrong2: 'Never mind.' },

  // Reading – Matthew's diary (True/False)
  { q: 'Stonehenge is about 1,000 years old.', correct: 'False', wrong1: 'True', wrong2: 'Not given' },
  { q: "They arrived at their camp at one o'clock.", correct: 'True', wrong1: 'False', wrong2: 'Not given' },
  { q: 'Matthew is in a tent with three other people.', correct: 'True', wrong1: 'False', wrong2: 'Not given' },
  { q: "Matthew doesn't like visiting old buildings.", correct: 'False', wrong1: 'True', wrong2: 'Not given' },
  { q: "Matthew can't swim.", correct: 'False', wrong1: 'True', wrong2: 'Not given' },
];

/**
 * Diagnostic English Test – Grade 6 (Preparation)
 * PART A Grammar (20 pts) + PART B Vocabulary (10 pts) + PART C Reading (10 pts) = 40 pts
 * По 2 точки за верен отговор. Скала: 36–40 Отличен; 28–35 Мн. добър; 18–27 Добър; 10–17 Среден; <10 преговор.
 */
export const ENGLISH_6_DIAGNOSTIC_PREP_QUESTIONS = [
  // —— PART A: GRAMMAR ——
  {
    q: '1. My family and I usually go to the mountains in summer, but this month we __________ at a seaside resort.',
    points: 2,
    options: ['A) stay', 'B) are staying', 'C) stays', 'D) staying'],
    correct: 'B) are staying',
  },
  {
    q: '2. “Where is Alex?” – “He is in his room. He __________ for his English test.”',
    points: 2,
    options: ['A) studies', 'B) study', 'C) is studying', 'D) studying'],
    correct: 'C) is studying',
  },
  {
    q: '3. Sarah is very athletic. She __________ gymnastics three times a week.',
    points: 2,
    options: ['A) does', 'B) is doing', 'C) makes', 'D) do'],
    correct: 'A) does',
  },
  {
    q: '4. Listen! Someone __________ the piano upstairs. Who could it be?',
    points: 2,
    options: ['A) plays', 'B) is playing', 'C) play', 'D) are playing'],
    correct: 'B) is playing',
  },
  {
    q: '5. How __________ water do you usually drink during a football match?',
    points: 2,
    options: ['A) many', 'B) standard', 'C) much', 'D) any'],
    correct: 'C) much',
  },
  {
    q: '6. My parents don’t like horror movies. They __________ watch them.',
    points: 2,
    options: ['A) always', 'B) often', 'C) usually', 'D) hardly ever'],
    correct: 'D) hardly ever',
  },
  {
    q: '7. Look at those boys! Do you know __________? They are in our brother’s class.',
    points: 2,
    options: ['A) they', 'B) them', 'C) their', 'D) theirs'],
    correct: 'B) them',
  },
  {
    q: '8. That new smartphone belongs to me. It is __________!',
    points: 2,
    options: ['A) mine', 'B) my', 'C) me', 'D) myself'],
    correct: 'A) mine',
  },
  {
    q: '9. This lesson is too difficult. I __________ understand this grammar rule at all.',
    points: 2,
    options: ["A) doesn't", 'B) am not', "C) don't", 'D) not'],
    correct: "C) don't",
  },
  {
    q: '10. What time __________ your father arrive home from work on Fridays?',
    points: 2,
    options: ['A) is', 'B) do', 'C) does', 'D) are'],
    correct: 'C) does',
  },

  // —— PART B: VOCABULARY ——
  {
    type: 'text',
    q: '11. My sister loves playing the guitar. Her favourite free-time a_ _ _ _ _ _ _ is music.',
    points: 2,
    correct: 'activity',
    acceptedAnswers: ['activity'],
  },
  {
    type: 'text',
    q: '12. I always help my parents around the house and do my h_ _ _ _ _ _ _ _ every Saturday morning.',
    points: 2,
    correct: 'housework',
    acceptedAnswers: ['housework'],
  },
  {
    type: 'text',
    q: '13. Football and basketball are team sports, but tennis and swimming are i_ _ _ _ _ _ _ _ _ _ sports.',
    points: 2,
    correct: 'individual',
    acceptedAnswers: ['individual'],
  },
  {
    type: 'text',
    q: '14. Mark never tells the truth. He is not a very h_ _ _ _ _ person.',
    points: 2,
    correct: 'honest',
    acceptedAnswers: ['honest'],
  },
  {
    type: 'text',
    q: '15. Before I go to bed, I always brush my teeth and put on my p_ _ _ _ _ _ .',
    points: 2,
    correct: 'pyjamas',
    acceptedAnswers: ['pyjamas', 'pajamas'],
  },

  // —— PART C: READING COMPREHENSION ——
  {
    readingContextEndQIndex: 19,
    sectionIntro: `An Unusual Hobby

Most teenagers in my class love playing video games or going out with friends, but my friend Kevin has a very different hobby. He is twelve years old and he loves birdwatching. Every weekend, he wakes up at 5:00 AM, takes his camera and binoculars, and goes to the forest near Varna.

Right now, Kevin is sitting quietly behind a big tree. He is waiting to see a rare black stork. He usually spends four or five hours waiting. Kevin says his hobby is great because it helps him relax after a long week at school and teaches him a lot about nature.`,
    q: '16. Kevin’s classmates share the same hobby as him.',
    points: 2,
    options: ['True (T)', 'False (F)'],
    correct: 'False (F)',
  },
  {
    q: '17. Kevin goes to the forest on Saturdays and Sundays.',
    points: 2,
    options: ['True (T)', 'False (F)'],
    correct: 'True (T)',
  },
  {
    q: '18. Kevin is looking for a regular white stork at the moment.',
    points: 2,
    options: ['True (T)', 'False (F)'],
    correct: 'False (F)',
  },
  {
    q: '19. Kevin doesn’t spend more than two hours in the forest.',
    points: 2,
    options: ['True (T)', 'False (F)'],
    correct: 'False (F)',
  },
  {
    q: '20. Birdwatching helps Kevin feel less stressed about school.',
    points: 2,
    options: ['True (T)', 'False (F)'],
    correct: 'True (T)',
  },
];


/**
 * Diagnostic test A (Grammar + Vocabulary + Communication).
 * /100 marks style worksheet digitized for online practice.
 */
export const ENGLISH_6_DIAGNOSTIC_TEST_A_QUESTIONS = [
  // —— 1. Conversation: choose the correct option ——
  {
    q: '1. A: Hi, my name is Diana. What ___ your name?\nB: I am Isabel.',
    options: ['is', 'are'],
    correct: 'is',
  },
  {
    q: '1. B: I ___ Isabel. Are you a new student?',
    options: ['is', 'am'],
    correct: 'am',
  },
  {
    q: '1. B: Are you ___ new student?',
    options: ['a', 'an'],
    correct: 'a',
  },
  {
    q: '1. A: Yes, I ___. Is that your tennis racket?',
    options: ['is', 'am'],
    correct: 'am',
  },
  {
    q: '1. A: Is that ___ tennis racket?',
    options: ['your', 'you'],
    correct: 'your',
  },
  {
    q: '1. B: Yes, ___ is. Can you play tennis?',
    options: ['it', 'they'],
    correct: 'it',
  },
  {
    q: '1. B: Can you ___ tennis?',
    options: ['play', 'playing'],
    correct: 'play',
  },
  {
    q: '1. A: Yes, I ___. Let’s have a game some time.',
    options: ['can', 'do'],
    correct: 'can',
  },
  {
    q: '1. A: Let’s have ___ game some time.',
    options: ['a', 'an'],
    correct: 'a',
  },
  {
    q: '1. A: I can borrow my ___ racket.',
    options: ['brother', "brother's"],
    correct: "brother's",
  },

  // —— 2. Choose the correct options ——
  {
    q: '2. ___ aren’t any books in my bag.',
    options: ['There', 'They'],
    correct: 'There',
  },
  {
    q: '2. ___ there any chairs in the kitchen?',
    options: ['Are', 'Is'],
    correct: 'Are',
  },
  {
    q: '2. ___ you got any cake?',
    options: ['Have', 'Do'],
    correct: 'Have',
  },
  {
    q: '2. There isn’t ___ water in the fridge.',
    options: ['some', 'any'],
    correct: 'any',
  },
  {
    q: '2. Has she got any ___?',
    options: ['sandwich', 'sandwiches'],
    correct: 'sandwiches',
  },
  {
    q: '2. My birthday is ___ December.',
    options: ['in', 'on'],
    correct: 'in',
  },
  {
    q: '2. The bank is next ___ the station.',
    options: ['of', 'to'],
    correct: 'to',
  },
  {
    q: '2. Three ___ are in the café.',
    options: ['mans', 'men'],
    correct: 'men',
  },
  {
    q: '2. We’re going to the cinema ___ Friday.',
    options: ['on', 'in'],
    correct: 'on',
  },
  {
    q: '2. Have you got a ___?',
    options: ['bread', 'banana'],
    correct: 'banana',
  },

  // —— 3. Complete the conversation (Present Simple) ——
  {
    type: 'text',
    q: '3. A: What does your brother ___? (job)',
    correct: 'do',
    acceptedAnswers: ['do'],
  },
  {
    type: 'text',
    q: '3. B: He ___ in a restaurant. He’s a chef.',
    correct: 'works',
    acceptedAnswers: ['works'],
  },
  {
    type: 'text',
    q: '3. A: What time ___ he finish work?',
    correct: 'does',
    acceptedAnswers: ['does'],
  },
  {
    type: 'text',
    q: '3. B: He ___ work at 11 p.m.',
    correct: 'finishes',
    acceptedAnswers: ['finishes'],
  },
  {
    type: 'text',
    q: '3. B: He finishes work ___ 11 p.m.',
    correct: 'at',
    acceptedAnswers: ['at'],
  },
  {
    type: 'text',
    q: '3. A: ___ your parents work there, too?',
    correct: 'Do',
    acceptedAnswers: ['Do', 'do'],
  },
  {
    type: 'text',
    q: '3. B: No, they ___.',
    correct: "don't",
    acceptedAnswers: ["don't", 'dont', 'do not'],
  },
  {
    type: 'text',
    q: '3. B: They ___ in a shop.',
    correct: 'work',
    acceptedAnswers: ['work'],
  },
  {
    type: 'text',
    q: '3. A: How ___ do you see your brother?',
    correct: 'often',
    acceptedAnswers: ['often'],
  },
  {
    type: 'text',
    q: '3. B: I see ___ once or twice a week.',
    correct: 'him',
    acceptedAnswers: ['him'],
  },

  // —— 4. Verb forms (letter to Amy) ——
  {
    type: 'text',
    q: '4. We ___ (arrive) in Majorca two days ago.',
    correct: 'arrived',
    acceptedAnswers: ['arrived'],
  },
  {
    type: 'text',
    q: '4. On Saturday, we ___ (visit) a castle…',
    correct: 'visited',
    acceptedAnswers: ['visited'],
  },
  {
    type: 'text',
    q: '4. …and ___ (sail) on a boat.',
    correct: 'sailed',
    acceptedAnswers: ['sailed'],
  },
  {
    type: 'text',
    q: '4. I like ___ (sail). It’s fun!',
    correct: 'sailing',
    acceptedAnswers: ['sailing'],
  },
  {
    type: 'text',
    q: '4. Yesterday, the weather ___ (not be) cold…',
    correct: "wasn't",
    acceptedAnswers: ["wasn't", 'was not', 'wasnt'],
  },
  {
    type: 'text',
    q: '4. …it ___ (be) really sunny.',
    correct: 'was',
    acceptedAnswers: ['was'],
  },
  {
    type: 'text',
    q: '4. But today it ___ (rain)…',
    correct: 'is raining',
    acceptedAnswers: ['is raining', "it's raining", 'its raining', "'s raining"],
  },
  {
    type: 'text',
    q: '4. …and we ___ (have to) stay in our hotel.',
    correct: 'have to',
    acceptedAnswers: ['have to'],
  },
  {
    type: 'text',
    q: '4. We ___ (not can) swim…',
    correct: "can't",
    acceptedAnswers: ["can't", 'cannot', 'cant', 'can not'],
  },
  {
    type: 'text',
    q: '4. …so we ___ (watch) a film on TV.',
    correct: 'are watching',
    acceptedAnswers: ['are watching', "'re watching"],
  },

  // —— 5. One word in each gap ——
  {
    type: 'text',
    q: '5. I finished school two hours ___.',
    correct: 'ago',
    acceptedAnswers: ['ago'],
  },
  {
    type: 'text',
    q: '5. The library is ___ to the bank.',
    correct: 'next',
    acceptedAnswers: ['next'],
  },
  {
    type: 'text',
    q: '5. Your house is bigger ___ my house.',
    correct: 'than',
    acceptedAnswers: ['than'],
  },
  {
    type: 'text',
    q: '5. He is ___ fastest runner in our class.',
    correct: 'the',
    acceptedAnswers: ['the'],
  },
  {
    type: 'text',
    q: '5. We ___ go to school yesterday.',
    correct: "didn't",
    acceptedAnswers: ["didn't", 'didnt', 'did not'],
  },
  {
    type: 'text',
    q: '5. We travelled to France ___ train.',
    correct: 'by',
    acceptedAnswers: ['by'],
  },
  {
    type: 'text',
    q: '5. Please ___ me your name.',
    correct: 'tell',
    acceptedAnswers: ['tell'],
  },
  {
    type: 'text',
    q: '5. They ___ visiting a museum today.',
    correct: 'are',
    acceptedAnswers: ['are'],
  },
  {
    type: 'text',
    q: '5. My mum bought ___ a new phone for my birthday.',
    correct: 'me',
    acceptedAnswers: ['me'],
  },
  {
    type: 'text',
    q: '5. Please ___ forget to phone me tomorrow.',
    correct: "don't",
    acceptedAnswers: ["don't", 'dont', 'do not'],
  },

  // —— 6. Next word in the list ——
  {
    type: 'text',
    q: '6. twelve, thirteen, ___',
    correct: 'fourteen',
    acceptedAnswers: ['fourteen', '14'],
  },
  {
    type: 'text',
    q: '6. third, fourth, fifth, ___',
    correct: 'sixth',
    acceptedAnswers: ['sixth', '6th'],
  },
  {
    type: 'text',
    q: '6. May, June, July, ___',
    correct: 'August',
    acceptedAnswers: ['August', 'august'],
  },
  {
    type: 'text',
    q: '6. Monday, Tuesday, ___',
    correct: 'Wednesday',
    acceptedAnswers: ['Wednesday', 'wednesday'],
  },

  // —— 7. Label the pictures (described) ——
  {
    type: 'text',
    q: '7. Label: a sports shoe / trainer.',
    correct: 'shoe',
    acceptedAnswers: ['shoe', 'shoes', 'trainer', 'trainers', 'sneaker', 'sneakers'],
  },
  {
    type: 'text',
    q: '7. Label: short trousers for sport / summer.',
    correct: 'shorts',
    acceptedAnswers: ['shorts'],
  },
  {
    type: 'text',
    q: '7. Label: you wear it on your wrist to see the time.',
    correct: 'watch',
    acceptedAnswers: ['watch', 'wristwatch', 'a watch'],
  },
  {
    type: 'text',
    q: '7. Label: a cold sweet on a cone.',
    correct: 'ice cream',
    acceptedAnswers: ['ice cream', 'icecream', 'ice-cream', 'an ice cream'],
  },

  // —— 8. Categories (word box) ——
  {
    type: 'text',
    q: '8. Food (write one): armchair, uncle, bread, tall, cheese, desk, brother, spring, August, rice, thin — bread is example. Food word 1:',
    correct: 'cheese',
    acceptedAnswers: ['cheese', 'rice'],
  },
  {
    type: 'text',
    q: '8. Food word 2 (the other food word from the box):',
    correct: 'rice',
    acceptedAnswers: ['cheese', 'rice'],
  },
  {
    type: 'text',
    q: '8. Furniture word 1:',
    correct: 'armchair',
    acceptedAnswers: ['armchair', 'desk'],
  },
  {
    type: 'text',
    q: '8. Furniture word 2:',
    correct: 'desk',
    acceptedAnswers: ['armchair', 'desk'],
  },
  {
    type: 'text',
    q: '8. Months and seasons word 1:',
    correct: 'spring',
    acceptedAnswers: ['spring', 'August', 'august'],
  },
  {
    type: 'text',
    q: '8. Months and seasons word 2:',
    correct: 'August',
    acceptedAnswers: ['spring', 'August', 'august'],
  },
  {
    type: 'text',
    q: '8. Family word 1:',
    correct: 'uncle',
    acceptedAnswers: ['uncle', 'brother'],
  },
  {
    type: 'text',
    q: '8. Family word 2:',
    correct: 'brother',
    acceptedAnswers: ['uncle', 'brother'],
  },

  // —— 9. Match clues to words ——
  {
    q: '9. Match: place for sick people',
    options: ['hospital', 'farmer', 'sand', 'minutes'],
    correct: 'hospital',
  },
  {
    q: '9. Match: this person grows food',
    options: ['farmer', 'restaurant', 'finish', 'answer'],
    correct: 'farmer',
  },
  {
    q: '9. Match: opposite of ask',
    options: ['answer', 'finish', 'brilliant', 'sand'],
    correct: 'answer',
  },
  {
    q: '9. Match: one hour has sixty ___',
    options: ['minutes', 'sand', 'hospital', 'farmer'],
    correct: 'minutes',
  },
  {
    q: '9. Match: you find this on a beach',
    options: ['sand', 'restaurant', 'finish', 'answer'],
    correct: 'sand',
  },
  {
    q: '9. Match: opposite of start',
    options: ['finish', 'answer', 'brilliant', 'farmer'],
    correct: 'finish',
  },
  {
    q: '9. Match: fantastic',
    options: ['brilliant', 'hospital', 'sand', 'minutes'],
    correct: 'brilliant',
  },
  {
    q: '9. Match: a place to eat',
    options: ['restaurant', 'hospital', 'farmer', 'finish'],
    correct: 'restaurant',
  },

  // —— 10. Cloze (Max) ——
  {
    type: 'text',
    q: '10. Word box: across, excited, exciting, playing, riding, swimming, take, warm, yesterday.\nI like ___ the guitar…',
    correct: 'playing',
    acceptedAnswers: ['playing'],
  },
  {
    type: 'text',
    q: '10. …and ___ my bike.',
    correct: 'riding',
    acceptedAnswers: ['riding'],
  },
  {
    type: 'text',
    q: '10. I sometimes go ___ with my friends when it is warm.',
    correct: 'swimming',
    acceptedAnswers: ['swimming'],
  },
  {
    type: 'text',
    q: '10. …when it is ___.',
    correct: 'warm',
    acceptedAnswers: ['warm'],
  },
  {
    type: 'text',
    q: '10. I often ___ photos of animals or birds…',
    correct: 'take',
    acceptedAnswers: ['take'],
  },
  {
    type: 'text',
    q: '10. ___, I saw a cat hiding under a tree.',
    correct: 'Yesterday',
    acceptedAnswers: ['Yesterday', 'yesterday'],
  },
  {
    type: 'text',
    q: '10. Then it ran ___ the garden to catch a bird…',
    correct: 'across',
    acceptedAnswers: ['across'],
  },
  {
    type: 'text',
    q: '10. I was so ___!',
    correct: 'excited',
    acceptedAnswers: ['excited'],
  },

  // —— 11. Odd one out ——
  {
    q: '11. House – odd one out: bathroom / kitchen / garden / star',
    options: ['bathroom', 'kitchen', 'garden', 'star'],
    correct: 'star',
  },
  {
    q: '11. Landscape – odd one out: coast / river / mountain / cat',
    options: ['coast', 'river', 'mountain', 'cat'],
    correct: 'cat',
  },
  {
    q: '11. Holiday activities – odd one out: studying / swimming / skiing / sightseeing',
    options: ['studying', 'swimming', 'skiing', 'sightseeing'],
    correct: 'studying',
  },
  {
    q: '11. Places in town – odd one out: supermarket / beach / bank / station',
    options: ['supermarket', 'beach', 'bank', 'station'],
    correct: 'beach',
  },
  {
    q: '11. Adjectives of quality – odd one out: dangerous / attractive / beautiful / useful',
    options: ['dangerous', 'attractive', 'beautiful', 'useful'],
    correct: 'dangerous',
  },
  {
    q: '11. Negative adjectives of feeling – odd one out: angry / bored / fed up / excited',
    options: ['angry', 'bored', 'fed up', 'excited'],
    correct: 'excited',
  },
  {
    q: '11. Body – odd one out: arm / knee / foot / tennis',
    options: ['arm', 'knee', 'foot', 'tennis'],
    correct: 'tennis',
  },
  {
    q: '11. Adjectives to describe a bicycle – odd one out: dirty / heavy / young / cheap',
    options: ['dirty', 'heavy', 'young', 'cheap'],
    correct: 'young',
  },

  // —— 12. Best response ——
  {
    q: '12. See you later.',
    options: ['a) Goodbye.', 'b) Sorry.', 'c) Thank you.'],
    correct: 'a) Goodbye.',
  },
  {
    q: '12. Can I have some juice, please?',
    options: ["a) No, there aren't.", 'b) Here you are.', 'c) Yes, we do.'],
    correct: 'b) Here you are.',
  },
  {
    q: '12. Can you lend me your key?',
    options: ['a) Yes, of course.', 'b) Yes, it is.', "c) No, it isn't."],
    correct: 'a) Yes, of course.',
  },
  {
    q: '12. I love football.',
    options: ["a) That's true.", 'b) I think so.', 'c) Me, too.'],
    correct: 'c) Me, too.',
  },
  {
    q: '12. I lost my phone.',
    options: ['a) Good idea.', "b) That's a surprise.", 'c) Bad luck!'],
    correct: 'c) Bad luck!',
  },
  {
    q: '12. Do you want some carrots?',
    options: ["a) No, it isn't.", "b) No, there aren't.", 'c) No, thanks.'],
    correct: 'c) No, thanks.',
  },
  {
    q: '12. Where is the library?',
    options: ["a) No, it isn't.", "b) It's not here.", 'c) Next to the park.'],
    correct: 'c) Next to the park.',
  },
  {
    q: '12. Do you speak Spanish?',
    options: ["a) No, I'm not.", 'b) Yes, a little.', 'c) Yes, OK.'],
    correct: 'b) Yes, a little.',
  },
  {
    q: '12. What is your maths teacher like?',
    options: ['a) I like her.', 'b) She likes me.', "c) She's nice."],
    correct: "c) She's nice.",
  },
  {
    q: '12. I got a new phone for my birthday.',
    options: ['a) Lucky you!', 'b) Thank you.', 'c) Yes, I did.'],
    correct: 'a) Lucky you!',
  },
];

/**
 * Diagnostic test B (Grammar + Vocabulary + Communication).
 */
export const ENGLISH_6_DIAGNOSTIC_TEST_B_QUESTIONS = [
  // —— 1. Conversation ——
  {
    q: '1. B: Hello! I ___ Lucia. Where are you from?',
    options: ['is', 'am'],
    correct: 'am',
  },
  {
    q: '1. B: Where ___ you from?',
    options: ['is', 'are'],
    correct: 'are',
  },
  {
    q: '1. A: I ___ from Scotland…',
    options: ['is', 'am'],
    correct: 'am',
  },
  {
    q: '1. A: …but ___ dad is from Jamaica.',
    options: ['my', 'his'],
    correct: 'my',
  },
  {
    q: '1. A: Are ___ your books?',
    options: ['this', 'these'],
    correct: 'these',
  },
  {
    q: "1. B: No, ___ aren't.",
    options: ['it', 'they'],
    correct: 'they',
  },
  {
    q: "1. B: They are my ___.",
    options: ["sister's", 'sister'],
    correct: "sister's",
  },
  {
    q: '1. A: And what is ___?',
    options: ['that', 'those'],
    correct: 'that',
  },
  {
    q: "1. B: It's ___ MP3 player.",
    options: ['a', 'an'],
    correct: 'an',
  },
  {
    q: '1. A: Can I ___ it?',
    options: ['borrow', 'to borrow'],
    correct: 'borrow',
  },

  // —— 2. Choose the correct options ——
  {
    q: '2. ___ is a big park near my school.',
    options: ['There', 'It'],
    correct: 'There',
  },
  {
    q: '2. ___ there a computer in the library?',
    options: ['Is', 'Are'],
    correct: 'Is',
  },
  {
    q: "2. I haven't got ___ cake.",
    options: ['any', 'some'],
    correct: 'any',
  },
  {
    q: "2. They ___ got a car.",
    options: ["haven't", "hasn't"],
    correct: "haven't",
  },
  {
    q: '2. The park is in front ___ the library.',
    options: ['of', 'to'],
    correct: 'of',
  },
  {
    q: '2. My birthday is ___ 24th June.',
    options: ['in', 'on'],
    correct: 'on',
  },
  {
    q: '2. They have got three ___.',
    options: ['child', 'children'],
    correct: 'children',
  },
  {
    q: '2. Have you got any ___?',
    options: ['apple', 'cheese'],
    correct: 'cheese',
  },
  {
    q: '2. There is a concert ___ Saturday.',
    options: ['in', 'on'],
    correct: 'on',
  },
  {
    q: "2. We ___ got a cat.",
    options: ["haven't", "don't"],
    correct: "haven't",
  },

  // —— 3. Complete the conversation ——
  {
    type: 'text',
    q: '3. A: What does your mum ___?',
    correct: 'do',
    acceptedAnswers: ['do'],
  },
  {
    type: 'text',
    q: '3. B: She ___ in a hospital. She’s a nurse.',
    correct: 'works',
    acceptedAnswers: ['works'],
  },
  {
    type: 'text',
    q: '3. A: What time ___ she start work?',
    correct: 'does',
    acceptedAnswers: ['does'],
  },
  {
    type: 'text',
    q: '3. B: She ___ work at 8 a.m.',
    correct: 'starts',
    acceptedAnswers: ['starts'],
  },
  {
    type: 'text',
    q: '3. B: She starts work ___ 8 a.m.',
    correct: 'at',
    acceptedAnswers: ['at'],
  },
  {
    type: 'text',
    q: '3. A: ___ your sister work there, too?',
    correct: 'Does',
    acceptedAnswers: ['Does', 'does'],
  },
  {
    type: 'text',
    q: '3. B: No, she ___.',
    correct: "doesn't",
    acceptedAnswers: ["doesn't", 'doesnt', 'does not'],
  },
  {
    type: 'text',
    q: '3. B: She ___ in a bank.',
    correct: 'works',
    acceptedAnswers: ['works'],
  },
  {
    type: 'text',
    q: '3. A: How ___ do you see her?',
    correct: 'often',
    acceptedAnswers: ['often'],
  },
  {
    type: 'text',
    q: '3. A: How often do you see ___?',
    correct: 'her',
    acceptedAnswers: ['her'],
  },

  // —— 4. Verb forms ——
  {
    type: 'text',
    q: '4. We ___ (arrive) in Majorca two days ago.',
    correct: 'arrived',
    acceptedAnswers: ['arrived'],
  },
  {
    type: 'text',
    q: '4. On Saturday, we ___ (walk) into the village…',
    correct: 'walked',
    acceptedAnswers: ['walked'],
  },
  {
    type: 'text',
    q: '4. …and ___ (look) at the shops.',
    correct: 'looked',
    acceptedAnswers: ['looked'],
  },
  {
    type: 'text',
    q: '4. I like ___ (shop). It’s fun!',
    correct: 'shopping',
    acceptedAnswers: ['shopping'],
  },
  {
    type: 'text',
    q: '4. Yesterday, the weather ___ (not be) warm…',
    correct: "wasn't",
    acceptedAnswers: ["wasn't", 'was not', 'wasnt'],
  },
  {
    type: 'text',
    q: '4. …it ___ (be) cold and rainy.',
    correct: 'was',
    acceptedAnswers: ['was'],
  },
  {
    type: 'text',
    q: '4. But today the sun ___ (shine)…',
    correct: 'is shining',
    acceptedAnswers: ['is shining', "'s shining"],
  },
  {
    type: 'text',
    q: '4. …and we ___ (sit) on the beach.',
    correct: 'are sitting',
    acceptedAnswers: ['are sitting', "'re sitting"],
  },
  {
    type: 'text',
    q: '4. I ___ (not can) swim very well…',
    correct: "can't",
    acceptedAnswers: ["can't", 'cannot', 'cant', 'can not'],
  },
  {
    type: 'text',
    q: '4. …so I ___ (read) a book.',
    correct: 'am reading',
    acceptedAnswers: ['am reading', "'m reading", 'm reading'],
  },

  // —— 5. One word in each gap ——
  {
    type: 'text',
    q: '5. I usually go to school ___ bus.',
    correct: 'by',
    acceptedAnswers: ['by'],
  },
  {
    type: 'text',
    q: '5. I went to the dentist three days ___.',
    correct: 'ago',
    acceptedAnswers: ['ago'],
  },
  {
    type: 'text',
    q: '5. My phone is smaller ___ your phone.',
    correct: 'than',
    acceptedAnswers: ['than'],
  },
  {
    type: 'text',
    q: '5. This is ___ best restaurant in town.',
    correct: 'the',
    acceptedAnswers: ['the'],
  },
  {
    type: 'text',
    q: '5. ___ city do you like best?',
    correct: 'Which',
    acceptedAnswers: ['Which', 'which'],
  },
  {
    type: 'text',
    q: '5. This is the ___ expensive hotel in our town.',
    correct: 'most',
    acceptedAnswers: ['most'],
  },
  {
    type: 'text',
    q: '5. Please ___ talk so loudly!',
    correct: "don't",
    acceptedAnswers: ["don't", 'dont', 'do not'],
  },
  {
    type: 'text',
    q: '5. We ___ going to Italy this week.',
    correct: 'are',
    acceptedAnswers: ['are'],
  },
  {
    type: 'text',
    q: '5. I ___ watch TV last night.',
    correct: "didn't",
    acceptedAnswers: ["didn't", 'didnt', 'did not'],
  },
  {
    type: 'text',
    q: '5. Our teacher ___ us a lot of homework last week.',
    correct: 'gave',
    acceptedAnswers: ['gave'],
  },

  // —— 6. Next word ——
  {
    type: 'text',
    q: '6. sixteen, seventeen, ___',
    correct: 'eighteen',
    acceptedAnswers: ['eighteen', '18'],
  },
  {
    type: 'text',
    q: '6. eighth, ninth, tenth, ___',
    correct: 'eleventh',
    acceptedAnswers: ['eleventh', '11th'],
  },
  {
    type: 'text',
    q: '6. January, February, March, ___',
    correct: 'April',
    acceptedAnswers: ['April', 'april'],
  },
  {
    type: 'text',
    q: '6. Thursday, Friday, ___',
    correct: 'Saturday',
    acceptedAnswers: ['Saturday', 'saturday'],
  },

  // —— 7. Label pictures ——
  {
    type: 'text',
    q: '7. Label: a woman’s bag.',
    correct: 'bag',
    acceptedAnswers: ['bag', 'handbag', 'purse', 'a bag', 'a handbag'],
  },
  {
    type: 'text',
    q: '7. Label: jewellery you wear on your ears.',
    correct: 'earrings',
    acceptedAnswers: ['earrings', 'earring', 'ear rings'],
  },
  {
    type: 'text',
    q: '7. Label: you wear it on your wrist to see the time.',
    correct: 'watch',
    acceptedAnswers: ['watch', 'wristwatch', 'a watch'],
  },
  {
    type: 'text',
    q: '7. Label: bread with filling (food).',
    correct: 'sandwich',
    acceptedAnswers: ['sandwich', 'a sandwich', 'hamburger', 'burger'],
  },

  // —— 8. Categories ——
  {
    type: 'text',
    q: '8. Box: bed, June, bread, cake, chair, wavy, crisps, sister, summer, short, aunt. Food word 1 (bread = example):',
    correct: 'cake',
    acceptedAnswers: ['cake', 'crisps'],
  },
  {
    type: 'text',
    q: '8. Food word 2:',
    correct: 'crisps',
    acceptedAnswers: ['cake', 'crisps'],
  },
  {
    type: 'text',
    q: '8. Furniture word 1:',
    correct: 'bed',
    acceptedAnswers: ['bed', 'chair'],
  },
  {
    type: 'text',
    q: '8. Furniture word 2:',
    correct: 'chair',
    acceptedAnswers: ['bed', 'chair'],
  },
  {
    type: 'text',
    q: '8. Months and seasons word 1:',
    correct: 'June',
    acceptedAnswers: ['June', 'june', 'summer'],
  },
  {
    type: 'text',
    q: '8. Months and seasons word 2:',
    correct: 'summer',
    acceptedAnswers: ['June', 'june', 'summer'],
  },
  {
    type: 'text',
    q: '8. Family word 1:',
    correct: 'sister',
    acceptedAnswers: ['sister', 'aunt'],
  },
  {
    type: 'text',
    q: '8. Family word 2:',
    correct: 'aunt',
    acceptedAnswers: ['sister', 'aunt'],
  },

  // —— 9. Match ——
  {
    q: '9. Match: you can ___ the net',
    options: ['surf', 'leave', 'hate', 'vet'],
    correct: 'surf',
  },
  {
    q: '9. Match: this person makes paintings',
    options: ['artist', 'nurse', 'vet', 'awful'],
    correct: 'artist',
  },
  {
    q: '9. Match: opposite of arrive',
    options: ['leave', 'hate', 'surf', 'nurse'],
    correct: 'leave',
  },
  {
    q: '9. Match: this person helps sick animals',
    options: ['vet', 'nurse', 'artist', 'surf'],
    correct: 'vet',
  },
  {
    q: '9. Match: opposite of love',
    options: ['hate', 'leave', 'awful', 'surf'],
    correct: 'hate',
  },
  {
    q: "9. Match: we're going to ___ a party",
    options: ['have', 'hate', 'leave', 'surf'],
    correct: 'have',
  },
  {
    q: '9. Match: terrible',
    options: ['awful', 'artist', 'vet', 'nurse'],
    correct: 'awful',
  },
  {
    q: '9. Match: this person helps sick people',
    options: ['nurse', 'vet', 'artist', 'surf'],
    correct: 'nurse',
  },

  // —— 10. Cloze (Amanda) ——
  {
    type: 'text',
    q: '10. Word box: bored, boring, fed, last, playing, raining, riding, skiing, up.\nI like ___ basketball…',
    correct: 'playing',
    acceptedAnswers: ['playing'],
  },
  {
    type: 'text',
    q: '10. …and ___ my horse.',
    correct: 'riding',
    acceptedAnswers: ['riding'],
  },
  {
    type: 'text',
    q: '10. I sometimes go ___ with my parents in the winter.',
    correct: 'skiing',
    acceptedAnswers: ['skiing'],
  },
  {
    type: 'text',
    q: '10. I often climb ___ mountains or hills at the weekend.',
    correct: 'up',
    acceptedAnswers: ['up'],
  },
  {
    type: 'text',
    q: '10. ___ Saturday, I wanted to go climbing…',
    correct: 'Last',
    acceptedAnswers: ['Last', 'last'],
  },
  {
    type: 'text',
    q: '10. …but it was ___ so I stayed at home…',
    correct: 'raining',
    acceptedAnswers: ['raining'],
  },
  {
    type: 'text',
    q: '10. …and I was ___ and fed up.',
    correct: 'bored',
    acceptedAnswers: ['bored'],
  },
  {
    type: 'text',
    q: '10. …I was bored and ___ up.',
    correct: 'fed',
    acceptedAnswers: ['fed'],
  },

  // —— 11. Odd one out ——
  {
    q: '11. House – odd one out: hall / shop / window / fridge',
    options: ['hall', 'shop', 'window', 'fridge'],
    correct: 'shop',
  },
  {
    q: '11. Landscape – odd one out: dog / field / island / sea',
    options: ['dog', 'field', 'island', 'sea'],
    correct: 'dog',
  },
  {
    q: '11. Holiday activities – odd one out: sailing / surfing / cleaning / swimming',
    options: ['sailing', 'surfing', 'cleaning', 'swimming'],
    correct: 'cleaning',
  },
  {
    q: '11. Places in town – odd one out: bank / post office / pharmacy / car',
    options: ['bank', 'post office', 'pharmacy', 'car'],
    correct: 'car',
  },
  {
    q: '11. Positive adjectives – odd one out: talented / frightening / interesting / clean',
    options: ['talented', 'frightening', 'interesting', 'clean'],
    correct: 'frightening',
  },
  {
    q: '11. Negative adjectives – odd one out: ugly / nice / terrible / stupid',
    options: ['ugly', 'nice', 'terrible', 'stupid'],
    correct: 'nice',
  },
  {
    q: '11. Body – odd one out: leg / rain / hand / wrist',
    options: ['leg', 'rain', 'hand', 'wrist'],
    correct: 'rain',
  },
  {
    q: '11. Adjectives of quality – odd one out: dangerous / exiting / famous / tired',
    options: ['dangerous', 'exiting', 'famous', 'tired'],
    correct: 'tired',
  },

  // —— 12. Best response ——
  {
    q: '12. Hello!',
    options: ['a) Nice to meet you.', 'b) See you later.', 'c) Thank you.'],
    correct: 'a) Nice to meet you.',
  },
  {
    q: '12. How much is the cake?',
    options: ['a) Here you are.', "b) It's very big.", "c) It's £3.50."],
    correct: "c) It's £3.50.",
  },
  {
    q: '12. Is there a bank near here?',
    options: ["a) No, it isn't.", "b) No, there isn't.", "c) No, we don't."],
    correct: "b) No, there isn't.",
  },
  {
    q: '12. Can I sit here?',
    options: ['a) Yes, I can.', 'b) Yes, you do.', 'c) Yes, of course.'],
    correct: 'c) Yes, of course.',
  },
  {
    q: '12. This film is great!',
    options: ['a) Good idea.', 'b) I think so.', "c) That's nice."],
    correct: 'b) I think so.',
  },
  {
    q: '12. Are you OK?',
    options: ["a) I'm fine.", 'b) No, thanks.', 'c) No problem.'],
    correct: "a) I'm fine.",
  },
  {
    q: '12. Can you help me?',
    options: ['a) Yes, of course.', 'b) Yes, I do.', 'c) Yes, I am.'],
    correct: 'a) Yes, of course.',
  },
  {
    q: '12. Are you Italian?',
    options: ['a) Not very well.', "b) It's very good.", "c) No, I'm not."],
    correct: "c) No, I'm not.",
  },
  {
    q: '12. Do you like maths?',
    options: ['a) Yes, I like her.', 'b) Yes, I do.', 'c) Yes, I like.'],
    correct: 'b) Yes, I do.',
  },
  {
    q: '12. Do you want some ice cream?',
    options: ['a) No, thanks.', "b) No, you don't.", "c) No, it isn't."],
    correct: 'a) No, thanks.',
  },
];

/**
 * Unit test 1A – Grade 6 (Grammar + Vocabulary + Function).
 * Total ~50 marks worksheet digitized for online practice.
 */
export const ENGLISH_6_UNIT_TEST_1A_QUESTIONS = [
  // —— 1. Present simple ——
  {
    type: 'text',
    q: '1. A: Do you live in London?\nB: Yes, I ___.',
    correct: 'do',
    acceptedAnswers: ['do'],
  },
  {
    type: 'text',
    q: '1. A: Dave ___ (come) from Canada.',
    correct: 'comes',
    acceptedAnswers: ['comes'],
  },
  {
    type: 'text',
    q: '1. B: ___ (he / go) to your school?',
    correct: 'Does he go',
    acceptedAnswers: ['Does he go', 'does he go'],
  },
  {
    type: 'text',
    q: "1. A: No, he ___.",
    correct: "doesn't",
    acceptedAnswers: ["doesn't", 'doesnt', 'does not'],
  },
  {
    type: 'text',
    q: '1. A: He ___ (go) to a different school.',
    correct: 'goes',
    acceptedAnswers: ['goes'],
  },

  // —— 2. have got ——
  {
    type: 'text',
    q: '2. Write a question: Lilia / a brother?',
    correct: 'Has Lilia got a brother?',
    acceptedAnswers: [
      'Has Lilia got a brother?',
      'Has she got a brother?',
      'has Lilia got a brother?',
      'Has Lilia got a brother',
      'Has she got a brother',
    ],
  },
  {
    type: 'text',
    q: '2. B: Yes, she ___. (have got – short answer)',
    correct: 'has',
    acceptedAnswers: ['has', "she's", 'she has'],
  },
  {
    type: 'text',
    q: '2. Write a negative sentence: They / not / brown eyes',
    correct: "They haven't got brown eyes.",
    acceptedAnswers: [
      "They haven't got brown eyes.",
      "They haven't got brown eyes",
      'They have not got brown eyes.',
      'They have not got brown eyes',
    ],
  },
  {
    type: 'text',
    q: '2. Write a question: you / a tennis racket?',
    correct: 'Have you got a tennis racket?',
    acceptedAnswers: [
      'Have you got a tennis racket?',
      'Have you got a tennis racket',
      'have you got a tennis racket?',
    ],
  },
  {
    type: 'text',
    q: "2. B: No, I ___. (have got – short answer)",
    correct: "haven't",
    acceptedAnswers: ["haven't", 'havent', 'have not'],
  },

  // —— 3. there is / are ——
  {
    type: 'text',
    q: '3. ___ twelve people in the class.',
    correct: 'There are',
    acceptedAnswers: ['There are', 'there are'],
  },
  {
    type: 'text',
    q: '3. A: ___ a photo on your phone?',
    correct: 'Is there',
    acceptedAnswers: ['Is there', 'is there'],
  },
  {
    type: 'text',
    q: '3. B: Yes, ___.',
    correct: 'there is',
    acceptedAnswers: ['there is', "there's", 'There is', "There's"],
  },
  {
    type: 'text',
    q: '3. A: ___ books in your bag?',
    correct: 'Are there',
    acceptedAnswers: ['Are there', 'are there'],
  },
  {
    type: 'text',
    q: "3. B: No, ___.",
    correct: "there aren't",
    acceptedAnswers: ["there aren't", 'there arent', 'there are not', "There aren't"],
  },

  // —— 4. Present continuous ——
  {
    type: 'text',
    q: '4. Verbs: do, drink, listen, talk.\nA: What is Naomi doing?\nB: She ___ coffee.',
    correct: "'s drinking",
    acceptedAnswers: ["'s drinking", 'is drinking', 's drinking'],
  },
  {
    type: 'text',
    q: '4. A: ___ she ___ on the phone? (talk)',
    correct: 'Is she talking',
    acceptedAnswers: ['Is she talking', 'is she talking', 'Is ... talking'],
  },
  {
    type: 'text',
    q: '4. B: Yes, she ___.',
    correct: 'is',
    acceptedAnswers: ['is'],
  },
  {
    type: 'text',
    q: '4. A: ___ Sam and Jo ___ to music? (listen)',
    correct: 'Are Sam and Jo listening',
    acceptedAnswers: [
      'Are Sam and Jo listening',
      'are Sam and Jo listening',
      'Are they listening',
    ],
  },
  {
    type: 'text',
    q: "4. B: No, they ___.",
    correct: "aren't",
    acceptedAnswers: ["aren't", 'arent', 'are not'],
  },

  // —— 5. Country / nationality ——
  {
    type: 'text',
    q: '5. Hanna is from Poland. She is ___.',
    correct: 'Polish',
    acceptedAnswers: ['Polish', 'polish'],
  },
  {
    type: 'text',
    q: '5. Gabriela is Russian. She is from ___.',
    correct: 'Russia',
    acceptedAnswers: ['Russia', 'russia'],
  },
  {
    type: 'text',
    q: '5. Leo is from France. He is ___.',
    correct: 'French',
    acceptedAnswers: ['French', 'french'],
  },
  {
    type: 'text',
    q: '5. Martina is from Greece. She is ___.',
    correct: 'Greek',
    acceptedAnswers: ['Greek', 'greek'],
  },
  {
    type: 'text',
    q: '5. Nassim is from Turkey. He is ___.',
    correct: 'Turkish',
    acceptedAnswers: ['Turkish', 'turkish'],
  },

  // —— 6. Family & jobs (MC) ——
  {
    q: '6. Lucy is my cousin. Her father is my ___.',
    options: ['a) brother', 'b) uncle', 'c) son'],
    correct: 'b) uncle',
  },
  {
    q: '6. Michelle is my mother. Her mother is my ___.',
    options: ['a) granddaughter', 'b) grandfather', 'c) grandmother'],
    correct: 'c) grandmother',
  },
  {
    q: '6. Jake is my father. His son is my ___.',
    options: ['a) brother', 'b) cousin', 'c) nephew'],
    correct: 'a) brother',
  },
  {
    q: "6. Ella cuts hair. She's a ___.",
    options: ['a) mechanic', 'b) cashier', 'c) hairdresser'],
    correct: 'c) hairdresser',
  },
  {
    q: "6. Dan works with animals. He's a ___.",
    options: ['a) mechanic', 'b) vet', 'c) pilot'],
    correct: 'b) vet',
  },

  // —— 7. go / play / watch ——
  {
    type: 'text',
    q: '7. Word box: a DVD, basketball, jogging, swimming, tennis, TV.\ngo: jogging (example). go: ___',
    correct: 'swimming',
    acceptedAnswers: ['swimming'],
  },
  {
    type: 'text',
    q: '7. play: write one sport from the box.',
    correct: 'basketball',
    acceptedAnswers: ['basketball', 'tennis'],
  },
  {
    type: 'text',
    q: '7. play: write the other sport from the box.',
    correct: 'tennis',
    acceptedAnswers: ['basketball', 'tennis'],
  },
  {
    type: 'text',
    q: '7. watch: write one from the box.',
    correct: 'TV',
    acceptedAnswers: ['TV', 'tv', 'a DVD', 'DVD', 'dvd', 'a dvd'],
  },
  {
    type: 'text',
    q: '7. watch: write the other from the box.',
    correct: 'a DVD',
    acceptedAnswers: ['TV', 'tv', 'a DVD', 'DVD', 'dvd', 'a dvd'],
  },

  // —— 8. Describe the man ——
  {
    q: '8. Look at the man: His hair is ___.',
    options: ['long', 'short'],
    correct: 'short',
  },
  {
    q: "8. He's got a ___.",
    options: ['moustache', 'beard'],
    correct: 'beard',
  },
  {
    q: '8. He ___ wearing glasses.',
    options: ['is', "isn't"],
    correct: 'is',
  },
  {
    q: '8. His hair is ___.',
    options: ['straight', 'curly'],
    correct: 'curly',
  },
  {
    q: '8. His hair is ___.',
    options: ['blond', 'dark'],
    correct: 'dark',
  },

  // —— 9. Function dialogue ——
  {
    type: 'text',
    q: '9. Words: can, from, Julia, languages, love, old, Spanish, twice, want, What.\nA: Hi! What\'s your name?\nB: I\'m ___.',
    correct: 'Julia',
    acceptedAnswers: ['Julia', 'julia'],
  },
  {
    type: 'text',
    q: '9. A: I\'m Lucia. Where are you ___?',
    correct: 'from',
    acceptedAnswers: ['from'],
  },
  {
    type: 'text',
    q: '9. A: What ___ do you speak?',
    correct: 'languages',
    acceptedAnswers: ['languages'],
  },
  {
    type: 'text',
    q: '9. B: ___ and English.',
    correct: 'Spanish',
    acceptedAnswers: ['Spanish', 'spanish'],
  },
  {
    type: 'text',
    q: '9. A: ___ do you think of England?',
    correct: 'What',
    acceptedAnswers: ['What', 'what'],
  },
  {
    type: 'text',
    q: '9. B: I ___ it! But it\'s cold here.',
    correct: 'love',
    acceptedAnswers: ['love'],
  },
  {
    type: 'text',
    q: '9. B: How ___ are you?',
    correct: 'old',
    acceptedAnswers: ['old'],
  },
  {
    type: 'text',
    q: '9. B: What sports ___ you play?',
    correct: 'can',
    acceptedAnswers: ['can'],
  },
  {
    type: 'text',
    q: '9. A: I can swim. I go swimming ___ a week.',
    correct: 'twice',
    acceptedAnswers: ['twice'],
  },
  {
    type: 'text',
    q: '9. B: That sounds cool. I ___ to go swimming, too.',
    correct: 'want',
    acceptedAnswers: ['want'],
  },
];

/**
 * Unit test 1B (6. клас) – Present simple, have got, there is/are,
 * present continuous, countries/nationalities, family & jobs, go/ride/play,
 * describing a person, function dialogue.
 * Total: 50 marks (45 scored items; examples excluded).
 */
export const ENGLISH_6_UNIT_TEST_1B_QUESTIONS = [
  // —— 1. Present simple ——
  {
    type: 'text',
    q: '1. A: Do you live in London?\nB: No, I ___.',
    correct: "don't",
    acceptedAnswers: ["don't", 'dont', 'do not'],
  },
  {
    type: 'text',
    q: '1. A: ___ (you / know) Alison?',
    correct: 'Do you know',
    acceptedAnswers: ['Do you know', 'do you know'],
  },
  {
    type: 'text',
    q: '1. B: Yes, I ___.',
    correct: 'do',
    acceptedAnswers: ['do'],
  },
  {
    type: 'text',
    q: '1. A: ___ (she / live) near you?',
    correct: 'Does she live',
    acceptedAnswers: ['Does she live', 'does she live'],
  },
  {
    type: 'text',
    q: '1. B: Yes, she ___ (live) in my street.',
    correct: 'lives',
    acceptedAnswers: ['lives'],
  },

  // —— 2. have got ——
  {
    type: 'text',
    q: '2. Write a question: Lucy and Mark / a car?',
    correct: 'Have Lucy and Mark got a car?',
    acceptedAnswers: [
      'Have Lucy and Mark got a car?',
      'Have Lucy and Mark got a car',
      'have Lucy and Mark got a car?',
      'Have they got a car?',
      'Have they got a car',
    ],
  },
  {
    type: 'text',
    q: "2. B: No, they ___. (have got – short answer)",
    correct: "haven't",
    acceptedAnswers: ["haven't", 'havent', 'have not'],
  },
  {
    type: 'text',
    q: '2. Write a negative sentence: She / not / long hair',
    correct: "She hasn't got long hair.",
    acceptedAnswers: [
      "She hasn't got long hair.",
      "She hasn't got long hair",
      'She has not got long hair.',
      'She has not got long hair',
    ],
  },
  {
    type: 'text',
    q: '2. Write a question: your brother / a camera?',
    correct: 'Has your brother got a camera?',
    acceptedAnswers: [
      'Has your brother got a camera?',
      'Has your brother got a camera',
      'has your brother got a camera?',
      'Has he got a camera?',
      'Has he got a camera',
    ],
  },
  {
    type: 'text',
    q: '2. B: Yes, he ___. (have got – short answer)',
    correct: 'has',
    acceptedAnswers: ['has', "he's", 'he has'],
  },

  // —— 3. there is / are ——
  {
    type: 'text',
    q: '3. A: ___ a phone in your bag?',
    correct: 'Is there',
    acceptedAnswers: ['Is there', 'is there'],
  },
  {
    type: 'text',
    q: "3. B: No, ___.",
    correct: "there isn't",
    acceptedAnswers: ["there isn't", 'there isnt', 'there is not', "There isn't"],
  },
  {
    type: 'text',
    q: '3. B: ___ two sandwiches in my bag.',
    correct: 'There are',
    acceptedAnswers: ['There are', 'there are'],
  },
  {
    type: 'text',
    q: '3. A: ___ food on the table?',
    correct: 'Is there',
    acceptedAnswers: ['Is there', 'is there'],
  },
  {
    type: 'text',
    q: '3. B: Yes, ___.',
    correct: 'there is',
    acceptedAnswers: ['there is', "there's", 'There is', "There's"],
  },

  // —— 4. Present continuous ——
  {
    type: 'text',
    q: '4. Verbs: do, eat, sit, watch.\nA: What is Naomi doing?\nB: She ___ in the park.',
    correct: "'s sitting",
    acceptedAnswers: ["'s sitting", 'is sitting', 's sitting'],
  },
  {
    type: 'text',
    q: '4. A: ___ she ___ lunch? (eat)',
    correct: 'Is she eating',
    acceptedAnswers: ['Is she eating', 'is she eating'],
  },
  {
    type: 'text',
    q: "4. B: No, she ___.",
    correct: "isn't",
    acceptedAnswers: ["isn't", 'isnt', 'is not'],
  },
  {
    type: 'text',
    q: '4. A: ___ you ___ TV? (watch)',
    correct: 'Are you watching',
    acceptedAnswers: ['Are you watching', 'are you watching'],
  },
  {
    type: 'text',
    q: "4. B: No, I ___.",
    correct: "'m not",
    acceptedAnswers: ["'m not", 'am not', "I'm not", 'im not'],
  },

  // —— 5. Country / nationality ——
  {
    type: 'text',
    q: '5. Jessica is Mexican. She is from ___.',
    correct: 'Mexico',
    acceptedAnswers: ['Mexico', 'mexico'],
  },
  {
    type: 'text',
    q: '5. Hideki is from Japan. He is ___.',
    correct: 'Japanese',
    acceptedAnswers: ['Japanese', 'japanese'],
  },
  {
    type: 'text',
    q: '5. Mark is from the USA. He is ___.',
    correct: 'American',
    acceptedAnswers: ['American', 'american'],
  },
  {
    type: 'text',
    q: '5. Mika is Canadian. She is from ___.',
    correct: 'Canada',
    acceptedAnswers: ['Canada', 'canada'],
  },
  {
    type: 'text',
    q: '5. Isabel is from Brazil. She is ___.',
    correct: 'Brazilian',
    acceptedAnswers: ['Brazilian', 'brazilian'],
  },

  // —— 6. Family & jobs (MC) ——
  {
    q: '6. Marina is my grandmother. Her daughter is my ___.',
    options: ['a) sister', 'b) granddaughter', 'c) mother'],
    correct: 'c) mother',
  },
  {
    q: '6. Fernando is my cousin. His father is my ___.',
    options: ['a) brother', 'b) uncle', 'c) grandfather'],
    correct: 'b) uncle',
  },
  {
    q: '6. Louisa is my aunt. My mother is her ___.',
    options: ['a) sister', 'b) cousin', 'c) daughter'],
    correct: 'a) sister',
  },
  {
    q: "6. Jacky makes tables and chairs. He's a ___.",
    options: ['a) dentist', 'b) carpenter', 'c) vet'],
    correct: 'b) carpenter',
  },
  {
    q: "6. Ellen puts on make-up. She's a ___.",
    options: ['a) politician', 'b) engineer', 'c) beautician'],
    correct: 'c) beautician',
  },

  // —— 7. go / ride / play ——
  {
    type: 'text',
    q: '7. Word box: a bike, football, the guitar, a horse, jogging, shopping.\ngo: jogging (example). go: ___',
    correct: 'shopping',
    acceptedAnswers: ['shopping'],
  },
  {
    type: 'text',
    q: '7. ride: write one from the box.',
    correct: 'a bike',
    acceptedAnswers: ['a bike', 'bike', 'a horse', 'horse'],
  },
  {
    type: 'text',
    q: '7. ride: write the other from the box.',
    correct: 'a horse',
    acceptedAnswers: ['a bike', 'bike', 'a horse', 'horse'],
  },
  {
    type: 'text',
    q: '7. play: write one from the box.',
    correct: 'football',
    acceptedAnswers: ['football', 'the guitar', 'guitar'],
  },
  {
    type: 'text',
    q: '7. play: write the other from the box.',
    correct: 'the guitar',
    acceptedAnswers: ['football', 'the guitar', 'guitar'],
  },

  // —— 8. Describe the woman ——
  {
    q: '8. Look at the woman: Her hair is ___.',
    options: ['long', 'short'],
    correct: 'long',
    imageSrc: '/images/english/unit-test-1b-woman.jpg',
    imageAlt: 'A young woman with long hair and glasses',
  },
  {
    q: '8. She ___ got glasses.',
    options: ['has', "hasn't"],
    correct: 'has',
    imageSrc: '/images/english/unit-test-1b-woman.jpg',
    imageAlt: 'A young woman with long hair and glasses',
  },
  {
    q: '8. She ___ smiling.',
    options: ['is', "isn't"],
    correct: 'is',
    imageSrc: '/images/english/unit-test-1b-woman.jpg',
    imageAlt: 'A young woman with long hair and glasses',
  },
  {
    q: '8. Her hair is ___.',
    options: ['straight', 'curly'],
    correct: 'straight',
    imageSrc: '/images/english/unit-test-1b-woman.jpg',
    imageAlt: 'A young woman with long hair and glasses',
  },
  {
    q: '8. Her hair is ___.',
    options: ['light', 'dark'],
    correct: 'light',
    imageSrc: '/images/english/unit-test-1b-woman.jpg',
    imageAlt: 'A young woman with long hair and glasses',
  },

  // —— 9. Function dialogue ——
  {
    type: 'text',
    q: "9. Words: name, from, great, like, Let's, often, times, can, When, Who, you.\nA: Hi! What's your name?\nB: I'm Katriona. How about ___?",
    correct: 'you',
    acceptedAnswers: ['you'],
  },
  {
    type: 'text',
    q: "9. A: My name's Fernando. I'm ___ Italy.",
    correct: 'from',
    acceptedAnswers: ['from'],
  },
  {
    type: 'text',
    q: '9. B: What sports ___ you play?',
    correct: 'can',
    acceptedAnswers: ['can'],
  },
  {
    type: 'text',
    q: '9. B: Really? How ___ do you play?',
    correct: 'often',
    acceptedAnswers: ['often'],
  },
  {
    type: 'text',
    q: '9. A: About three ___ a week.',
    correct: 'times',
    acceptedAnswers: ['times'],
  },
  {
    type: 'text',
    q: "9. B: ___'s your favourite tennis player?",
    correct: 'Who',
    acceptedAnswers: ['Who', 'who'],
  },
  {
    type: 'text',
    q: "9. A: Rafael Nadal. He's ___!",
    correct: 'great',
    acceptedAnswers: ['great'],
  },
  {
    type: 'text',
    q: '9. B: Do you ___ this school?',
    correct: 'like',
    acceptedAnswers: ['like'],
  },
  {
    type: 'text',
    q: '9. A: It\'s nice! ___ do you finish your lessons?',
    correct: 'When',
    acceptedAnswers: ['When', 'when'],
  },
  {
    type: 'text',
    q: "9. A: ___ go for an ice cream after school!",
    correct: "Let's",
    acceptedAnswers: ["Let's", 'Lets', "let's", 'lets'],
  },
];

/**
 * Unit test 2A (6. клас) – Present simple/continuous, verb+gerund,
 * quantifiers, sports, sports places, food, suggestions.
 */
export const ENGLISH_6_UNIT_TEST_2A_QUESTIONS = [
  // —— 1. Present simple / continuous ——
  {
    type: 'text',
    q: '1. They ___ dinner right now. (eat)',
    correct: 'are eating',
    acceptedAnswers: ['are eating', "'re eating", 're eating'],
  },
  {
    type: 'text',
    q: '1. Kylie ___ her computer at the moment. (not use)',
    correct: "isn't using",
    acceptedAnswers: ["isn't using", 'isnt using', 'is not using', "'s not using"],
  },
  {
    type: 'text',
    q: '1. My friend sometimes ___ articles for a magazine. (write)',
    correct: 'writes',
    acceptedAnswers: ['writes'],
  },
  {
    type: 'text',
    q: '1. We ___ up early on Sundays. (not get)',
    correct: "don't get",
    acceptedAnswers: ["don't get", 'dont get', 'do not get'],
  },
  {
    type: 'text',
    q: '1. Tony ___ to school by bus every day. (go)',
    correct: 'goes',
    acceptedAnswers: ['goes'],
  },
  {
    type: 'text',
    q: '1. My mum ___ music at my school every week. (teach)',
    correct: 'teaches',
    acceptedAnswers: ['teaches'],
  },
  {
    type: 'text',
    q: '1. Jake and Luisa ___ in the garden today. (work)',
    correct: 'are working',
    acceptedAnswers: ['are working', "'re working", 're working'],
  },
  {
    type: 'text',
    q: '1. Greg usually ___ to bed early. (not go)',
    correct: "doesn't go",
    acceptedAnswers: ["doesn't go", 'doesnt go', 'does not go'],
  },

  // —— 2. Verb + gerund ——
  {
    type: 'text',
    q: '2. I ___ to school in the morning. (cycle, not mind)',
    correct: "don't mind cycling",
    acceptedAnswers: ["don't mind cycling", 'dont mind cycling', 'do not mind cycling'],
  },
  {
    type: 'text',
    q: '2. My sister ___ in the park. (run, love)',
    correct: 'loves running',
    acceptedAnswers: ['loves running', 'love running'],
  },
  {
    type: 'text',
    q: '2. We ___ football in the rain. (play, not like)',
    correct: "don't like playing",
    acceptedAnswers: ["don't like playing", 'dont like playing', 'do not like playing'],
  },
  {
    type: 'text',
    q: '2. Jessie ___ team sports. (do, hate)',
    correct: 'hates doing',
    acceptedAnswers: ['hates doing', 'hate doing'],
  },
  {
    type: 'text',
    q: '2. Max and Lisa ___ in the sea. (swim, enjoy)',
    correct: 'enjoy swimming',
    acceptedAnswers: ['enjoy swimming', 'enjoys swimming'],
  },
  {
    type: 'text',
    q: '2. My dad ___ to ice skating. (ski, prefer)',
    correct: 'prefers skiing',
    acceptedAnswers: ['prefers skiing', 'prefer skiing'],
  },

  // —— 3. Choose the correct options ——
  {
    q: "3. There isn't ___ milk.",
    options: ['some', 'any'],
    correct: 'any',
  },
  {
    q: '3. ___ there any tomatoes?',
    options: ['Is', 'Are'],
    correct: 'Are',
  },
  {
    q: '3. There ___ no mushrooms.',
    options: ['are', "aren't"],
    correct: 'are',
  },
  {
    q: '3. There ___ some yoghurt.',
    options: ['is', 'are'],
    correct: 'is',
  },
  {
    q: '3. There ___ any milk.',
    options: ["isn't", 'is'],
    correct: "isn't",
  },
  {
    q: "3. We haven't got ___ lettuce.",
    options: ['any', 'no'],
    correct: 'any',
  },

  // —— 4. Write the sports ——
  {
    type: 'text',
    q: '4. Look at the pictures. Write the sport for picture 1 (person on a board with a sail on water).',
    correct: 'windsurfing',
    acceptedAnswers: ['windsurfing', 'Windsurfing', 'wind surfing'],
    imageSrc: '/images/english/unit-test-2a-sports.jpg',
    imageAlt: 'Sports pictures for Unit test 2A',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '4. Picture 2 (two people in martial arts uniforms).',
    correct: 'judo',
    acceptedAnswers: ['judo', 'Judo', 'karate', 'Karate'],
    imageSrc: '/images/english/unit-test-2a-sports.jpg',
    imageAlt: 'Sports pictures for Unit test 2A',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '4. Picture 3 (small racing cars / go-karts).',
    correct: 'karting',
    acceptedAnswers: ['karting', 'Karting', 'go-karting', 'go karting', 'go-karting'],
    imageSrc: '/images/english/unit-test-2a-sports.jpg',
    imageAlt: 'Sports pictures for Unit test 2A',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '4. Picture 4 (person on a bicycle).',
    correct: 'cycling',
    acceptedAnswers: ['cycling', 'Cycling', 'bike riding', 'riding a bike'],
    imageSrc: '/images/english/unit-test-2a-sports.jpg',
    imageAlt: 'Sports pictures for Unit test 2A',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '4. Picture 5 (person on a skateboard).',
    correct: 'skateboarding',
    acceptedAnswers: ['skateboarding', 'Skateboarding', 'skateboarding'],
    imageSrc: '/images/english/unit-test-2a-sports.jpg',
    imageAlt: 'Sports pictures for Unit test 2A',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '4. Picture 6 (people hiking / walking with backpacks).',
    correct: 'hiking',
    acceptedAnswers: ['hiking', 'Hiking', 'rollerblading', 'Rollerblading', 'skating', 'Skating', 'roller skating'],
    imageSrc: '/images/english/unit-test-2a-sports.jpg',
    imageAlt: 'Sports pictures for Unit test 2A',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '4. Picture 7 (person on skis).',
    correct: 'skiing',
    acceptedAnswers: ['skiing', 'Skiing'],
    imageSrc: '/images/english/unit-test-2a-sports.jpg',
    imageAlt: 'Sports pictures for Unit test 2A',
    imageLarge: true,
  },

  // —— 5. Sports places / verbs ——
  {
    q: '5. a swimming ___',
    options: ['a) pitch', 'b) pool', 'c) rink'],
    correct: 'b) pool',
  },
  {
    q: '5. a boxing ___',
    options: ['a) pool', 'b) ring', 'c) rink'],
    correct: 'b) ring',
  },
  {
    q: '5. a basketball ___',
    options: ['a) court', 'b) course', 'c) pitch'],
    correct: 'a) court',
  },
  {
    q: '5. a golf ___',
    options: ['a) pitch', 'b) course', 'c) rink'],
    correct: 'b) course',
  },
  {
    q: '5. an ice-skating ___',
    options: ['a) pool', 'b) track', 'c) rink'],
    correct: 'c) rink',
  },
  {
    q: '5. a karting ___',
    options: ['a) track', 'b) pitch', 'c) course'],
    correct: 'a) track',
  },
  {
    q: '5. ___ rugby',
    options: ['a) do', 'b) go', 'c) play'],
    correct: 'c) play',
  },
  {
    q: '5. ___ running',
    options: ['a) do', 'b) go', 'c) play'],
    correct: 'b) go',
  },

  // —— 6. Food in the fridge ——
  {
    type: 'text',
    q: '6. Words: beans, beef, cream, olives, strawberries, yoghurt.\nLook at the fridge. What is number 1?',
    correct: 'yoghurt',
    acceptedAnswers: ['yoghurt', 'Yoghurt', 'yogurt', 'Yogurt'],
    imageSrc: '/images/english/unit-test-2a-fridge.jpg',
    imageAlt: 'Fridge picture for Unit test 2A',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '6. What is number 2 in the fridge?',
    correct: 'olives',
    acceptedAnswers: ['olives', 'Olives'],
    imageSrc: '/images/english/unit-test-2a-fridge.jpg',
    imageAlt: 'Fridge picture for Unit test 2A',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '6. What is number 3 in the fridge?',
    correct: 'strawberries',
    acceptedAnswers: ['strawberries', 'Strawberries'],
    imageSrc: '/images/english/unit-test-2a-fridge.jpg',
    imageAlt: 'Fridge picture for Unit test 2A',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '6. What is number 4 in the fridge?',
    correct: 'beans',
    acceptedAnswers: ['beans', 'Beans'],
    imageSrc: '/images/english/unit-test-2a-fridge.jpg',
    imageAlt: 'Fridge picture for Unit test 2A',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '6. What is number 5 in the fridge?',
    correct: 'beef',
    acceptedAnswers: ['beef', 'Beef'],
    imageSrc: '/images/english/unit-test-2a-fridge.jpg',
    imageAlt: 'Fridge picture for Unit test 2A',
    imageLarge: true,
  },

  // —— 7. Function ——
  {
    type: 'text',
    q: "7. Words: about, do, don't, fancy, feel, good, idea, Let's, shall, That's, What.\nLiz: What shall we ___ this weekend?",
    correct: 'do',
    acceptedAnswers: ['do'],
  },
  {
    type: 'text',
    q: '7. Tim: ___ about going to the funfair?',
    correct: 'What',
    acceptedAnswers: ['What', 'what', 'How', 'how'],
  },
  {
    type: 'text',
    q: "7. Liz: No, I don't ___ like it.",
    correct: 'feel',
    acceptedAnswers: ['feel'],
  },
  {
    type: 'text',
    q: "7. Liz: Why ___ we go ice-skating?",
    correct: "don't",
    acceptedAnswers: ["don't", 'dont', 'do not'],
  },
  {
    type: 'text',
    q: '7. Tim: Good ___!',
    correct: 'idea',
    acceptedAnswers: ['idea'],
  },
  {
    type: 'text',
    q: '7. Jamie: How ___ going for a walk this weekend?',
    correct: 'about',
    acceptedAnswers: ['about'],
  },
  {
    type: 'text',
    q: "7. Alex: ___ a bit boring.",
    correct: "That's",
    acceptedAnswers: ["That's", 'Thats', "that's", 'thats'],
  },
  {
    type: 'text',
    q: '7. Alex: Do you ___ going to the beach?',
    correct: 'fancy',
    acceptedAnswers: ['fancy'],
  },
  {
    type: 'text',
    q: "7. Jamie: That's a ___ idea.",
    correct: 'good',
    acceptedAnswers: ['good'],
  },
  {
    type: 'text',
    q: '7. Jamie: ___ ask Sam to come, too!',
    correct: "Let's",
    acceptedAnswers: ["Let's", 'Lets', "let's", 'lets'],
  },
];

/**
 * Unit test 2B (6. клас) – Present simple/continuous, verb+gerund,
 * quantifiers, sports, sports places, food, suggestions.
 */
export const ENGLISH_6_UNIT_TEST_2B_QUESTIONS = [
  // —— 1. Present simple / continuous ——
  {
    type: 'text',
    q: '1. Julie and Anna ___ dinner on Saturdays. (cook)',
    correct: 'cook',
    acceptedAnswers: ['cook'],
  },
  {
    type: 'text',
    q: '1. My dad ___ to work every day. (drive)',
    correct: 'drives',
    acceptedAnswers: ['drives'],
  },
  {
    type: 'text',
    q: '1. We ___ out on weekdays. (not eat)',
    correct: "don't eat",
    acceptedAnswers: ["don't eat", 'dont eat', 'do not eat'],
  },
  {
    type: 'text',
    q: '1. I ___ football at school every day. (play)',
    correct: 'play',
    acceptedAnswers: ['play'],
  },
  {
    type: 'text',
    q: '1. Tina ___ TV right now. (watch)',
    correct: 'is watching',
    acceptedAnswers: ['is watching', "'s watching", 's watching'],
  },
  {
    type: 'text',
    q: '1. We ___ art at my school. (not study)',
    correct: "don't study",
    acceptedAnswers: ["don't study", 'dont study', 'do not study'],
  },
  {
    type: 'text',
    q: '1. Max ___ on weekends. (not work)',
    correct: "doesn't work",
    acceptedAnswers: ["doesn't work", 'doesnt work', 'does not work'],
  },
  {
    type: 'text',
    q: '1. Max ___ at the moment. (not work)',
    correct: "isn't working",
    acceptedAnswers: ["isn't working", 'isnt working', 'is not working', "'s not working"],
  },

  // —— 2. Verb + gerund ——
  {
    type: 'text',
    q: '2. Jim and Kyla ___ in the pool. (swim, enjoy)',
    correct: 'enjoy swimming',
    acceptedAnswers: ['enjoy swimming', 'enjoys swimming'],
  },
  {
    type: 'text',
    q: '2. Nick ___ in hot weather. (run, hate)',
    correct: 'hates running',
    acceptedAnswers: ['hates running', 'hate running'],
  },
  {
    type: 'text',
    q: '2. We ___ football in the rain. (play, not mind)',
    correct: "don't mind playing",
    acceptedAnswers: ["don't mind playing", 'dont mind playing', 'do not mind playing'],
  },
  {
    type: 'text',
    q: '2. Jessie ___ to golf. (ice-skate, prefer)',
    correct: 'prefers ice-skating',
    acceptedAnswers: [
      'prefers ice-skating',
      'prefer ice-skating',
      'prefers ice skating',
      'prefer ice skating',
      'prefers iceskating',
    ],
  },
  {
    type: 'text',
    q: '2. I ___ over on the ice. (fall, hate)',
    correct: 'hate falling',
    acceptedAnswers: ['hate falling', 'hates falling'],
  },
  {
    type: 'text',
    q: '2. My friends ___ team sports. (do, not like)',
    correct: "don't like doing",
    acceptedAnswers: ["don't like doing", 'dont like doing', 'do not like doing'],
  },

  // —— 3. Choose the correct options ——
  {
    q: '3. Is there ___ bread?',
    options: ['a', 'any'],
    correct: 'any',
  },
  {
    q: '3. ___ there any mushrooms?',
    options: ['Is', 'Are'],
    correct: 'Are',
  },
  {
    q: '3. There ___ any chicken.',
    options: ['is', "isn't"],
    correct: "isn't",
  },
  {
    q: '3. There ___ some strawberries.',
    options: ['is', 'are'],
    correct: 'are',
  },
  {
    q: '3. Have you got ___ yoghurt?',
    options: ['a', 'any'],
    correct: 'any',
  },
  {
    q: '3. There is ___ cake.',
    options: ['any', 'no'],
    correct: 'no',
  },

  // —— 4. Write the sports ——
  {
    type: 'text',
    q: '4. Look at the pictures. Write the sport for picture 1 (person swimming).',
    correct: 'swimming',
    acceptedAnswers: ['swimming', 'Swimming', 'running', 'Running'],
    imageSrc: '/images/english/unit-test-2b-page1.jpg',
    imageAlt: 'Unit test 2B – page with sports pictures (section 4)',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '4. Picture 2 (go-karts / motor racing).',
    correct: 'karting',
    acceptedAnswers: [
      'karting',
      'Karting',
      'go-karting',
      'go karting',
      'motor racing',
      'Motor racing',
      'motorbike racing',
    ],
    imageSrc: '/images/english/unit-test-2b-page1.jpg',
    imageAlt: 'Unit test 2B – page with sports pictures (section 4)',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '4. Picture 3 (two people in martial arts uniforms / judo).',
    correct: 'judo',
    acceptedAnswers: ['judo', 'Judo', 'karate', 'Karate', 'tennis', 'Tennis'],
    imageSrc: '/images/english/unit-test-2b-page1.jpg',
    imageAlt: 'Unit test 2B – page with sports pictures (section 4)',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '4. Picture 4 (person on a skateboard).',
    correct: 'skateboarding',
    acceptedAnswers: ['skateboarding', 'Skateboarding'],
    imageSrc: '/images/english/unit-test-2b-page1.jpg',
    imageAlt: 'Unit test 2B – page with sports pictures (section 4)',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '4. Picture 5 (person on a board with a sail).',
    correct: 'windsurfing',
    acceptedAnswers: ['windsurfing', 'Windsurfing', 'wind surfing', 'sailing', 'Sailing'],
    imageSrc: '/images/english/unit-test-2b-page1.jpg',
    imageAlt: 'Unit test 2B – page with sports pictures (section 4)',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '4. Picture 6 (person on skis).',
    correct: 'skiing',
    acceptedAnswers: ['skiing', 'Skiing'],
    imageSrc: '/images/english/unit-test-2b-page1.jpg',
    imageAlt: 'Unit test 2B – page with sports pictures (section 4)',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '4. Picture 7 (person on a bicycle).',
    correct: 'cycling',
    acceptedAnswers: ['cycling', 'Cycling', 'bike riding', 'riding a bike'],
    imageSrc: '/images/english/unit-test-2b-page1.jpg',
    imageAlt: 'Unit test 2B – page with sports pictures (section 4)',
    imageLarge: true,
  },

  // —— 5. Sports places / verbs ——
  {
    q: '5. a ___ pool',
    options: ['a) skating', 'b) swimming', 'c) golf'],
    correct: 'b) swimming',
  },
  {
    q: '5. a ___ track',
    options: ['a) karting', 'b) golf', 'c) football'],
    correct: 'a) karting',
  },
  {
    q: '5. a ___ court',
    options: ['a) boxing', 'b) basketball', 'c) skating'],
    correct: 'b) basketball',
  },
  {
    q: '5. a ___ rink',
    options: ['a) golf', 'b) swimming', 'c) skating'],
    correct: 'c) skating',
  },
  {
    q: '5. a ___ course',
    options: ['a) basketball', 'b) golf', 'c) skating'],
    correct: 'b) golf',
  },
  {
    q: '5. a ___ ring',
    options: ['a) boxing', 'b) basketball', 'c) karting'],
    correct: 'a) boxing',
  },
  {
    q: '5. go ___',
    options: ['a) cycling', 'b) gymnastics', 'c) tennis'],
    correct: 'a) cycling',
  },
  {
    q: '5. do ___',
    options: ['a) basketball', 'b) athletics', 'c) swimming'],
    correct: 'b) athletics',
  },

  // —— 6. Food in the fridge ——
  {
    type: 'text',
    q: '6. Words: cake, cream, lettuce, mushrooms, olive oil, pears.\nLook at the fridge. What is number 1?',
    correct: 'lettuce',
    acceptedAnswers: ['lettuce', 'Lettuce'],
    imageSrc: '/images/english/unit-test-2b-fridge.jpg',
    imageAlt: 'Fridge picture for Unit test 2B',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '6. What is number 2 in the fridge?',
    correct: 'mushrooms',
    acceptedAnswers: ['mushrooms', 'Mushrooms'],
    imageSrc: '/images/english/unit-test-2b-fridge.jpg',
    imageAlt: 'Fridge picture for Unit test 2B',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '6. What is number 3 in the fridge?',
    correct: 'olive oil',
    acceptedAnswers: ['olive oil', 'Olive oil'],
    imageSrc: '/images/english/unit-test-2b-fridge.jpg',
    imageAlt: 'Fridge picture for Unit test 2B',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '6. What is number 4 in the fridge?',
    correct: 'cake',
    acceptedAnswers: ['cake', 'Cake'],
    imageSrc: '/images/english/unit-test-2b-fridge.jpg',
    imageAlt: 'Fridge picture for Unit test 2B',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '6. What is number 5 in the fridge?',
    correct: 'pears',
    acceptedAnswers: ['pears', 'Pears'],
    imageSrc: '/images/english/unit-test-2b-fridge.jpg',
    imageAlt: 'Fridge picture for Unit test 2B',
    imageLarge: true,
  },

  // —— 7. Function ——
  {
    type: 'text',
    q: "7. Words: about, boring, great, How, idea, joking, Let's, shall, shall, visiting, Why.\nTim: ___ about visiting a museum?",
    correct: 'How',
    acceptedAnswers: ['How', 'how'],
  },
  {
    type: 'text',
    q: '7. Tim: How about ___ a museum?',
    correct: 'visiting',
    acceptedAnswers: ['visiting'],
  },
  {
    type: 'text',
    q: "7. Liz: No, that's a bit ___.",
    correct: 'boring',
    acceptedAnswers: ['boring'],
  },
  {
    type: 'text',
    q: '7. Liz: ___ go ice-skating.',
    correct: "Let's",
    acceptedAnswers: ["Let's", 'Lets', "let's", 'lets'],
  },
  {
    type: 'text',
    q: "7. Tim: You're ___!",
    correct: 'joking',
    acceptedAnswers: ['joking'],
  },
  {
    type: 'text',
    q: "7. Jamie: ___ don't we go out for a snack?",
    correct: 'Why',
    acceptedAnswers: ['Why', 'why'],
  },
  {
    type: 'text',
    q: "7. Alex: That's a ___ idea.",
    correct: 'great',
    acceptedAnswers: ['great'],
  },
  {
    type: 'text',
    q: "7. Alex: That's a great ___.",
    correct: 'idea',
    acceptedAnswers: ['idea'],
  },
  {
    type: 'text',
    q: '7. Jamie: Where ___ we go?',
    correct: 'shall',
    acceptedAnswers: ['shall'],
  },
  {
    type: 'text',
    q: '7. Jamie: How ___ that new pizza place?',
    correct: 'about',
    acceptedAnswers: ['about'],
  },
];

const ENGLISH_6_SKILLS_1_READING_INTRO = `Read the two blogs.

Alex's School Blog
I go to an international school. There are students here from all over the world. All our lessons are in English, except Spanish and French lessons, of course! There are twenty students in my class. We start the day with a general assembly. Each day, a student from a different country tells a story or a poem from their country. Our lessons start at nine o'clock. We have a break for lunch at noon and then we go back to class until four in the afternoon. I'm in the computer club and we meet twice a week. There aren't any computers in our classroom, so we go to the library and use the computers there. Right now I'm learning a new computer program to make our own games.

Laura's School Blog
My school is a dance academy. It's just like a normal school except we have dance lessons every day as well as our normal academic subjects. It's a boarding school so all the students live here during term time. We start the day with breakfast at seven o'clock. Lessons start at half past eight. Every morning we have four hours of academic study and two hours of ballet class. We sometimes have more dance classes in the afternoons. Then we do an hour of homework and after that we usually have some free time before dinner. Sometimes I watch a film on my laptop or play games in the common room. Right now we're very busy because we are working on a dance for the final exam.`;

/**
 * Skills test 1A (Units 1 & 2) – Reading (Alex & Laura blogs)
 */
export const ENGLISH_6_SKILLS_TEST_1A_QUESTIONS = [
  {
    readingContextEndQIndex: 14,
    sectionIntro: ENGLISH_6_SKILLS_1_READING_INTRO,
    q: '1. Who starts lessons at 8.30 a.m.?',
    options: ['A) Alex', 'B) Laura'],
    correct: 'B) Laura',
  },
  {
    q: '2. Who studies with students from different countries?',
    options: ['A) Alex', 'B) Laura'],
    correct: 'A) Alex',
  },
  {
    q: '3. Who finishes school at 4.00 p.m.?',
    options: ['A) Alex', 'B) Laura'],
    correct: 'A) Alex',
  },
  {
    q: '4. Who plays computer games?',
    options: ['A) Alex', 'B) Laura'],
    correct: 'B) Laura',
  },
  {
    q: '5. Who does homework at school?',
    options: ['A) Alex', 'B) Laura'],
    correct: 'B) Laura',
  },
  {
    q: "6. ___ of Alex's lessons are in English.",
    options: ['A) Most', 'B) All'],
    correct: 'A) Most',
  },
  {
    q: '7. There are ___ students in Alex\'s class.',
    options: ['A) twelve', 'B) twenty'],
    correct: 'B) twenty',
  },
  {
    q: '8. General assembly is at the ___ of the day.',
    options: ['A) beginning', 'B) end'],
    correct: 'A) beginning',
  },
  {
    q: '9. Alex has lunch at ___.',
    options: ['A) 12.00 p.m.', 'B) 1.00 p.m.'],
    correct: 'A) 12.00 p.m.',
  },
  {
    q: '10. There are computers in the ___.',
    options: ['A) classroom', 'B) library'],
    correct: 'B) library',
  },
  {
    q: '11. Laura ___ at 7.00 a.m.',
    options: ['A) gets up', 'B) has breakfast'],
    correct: 'B) has breakfast',
  },
  {
    q: '12. She has ___ hours of dance classes in the morning.',
    options: ['A) two', 'B) four'],
    correct: 'A) two',
  },
  {
    q: '13. She sometimes studies dance in the ___.',
    options: ['A) afternoon', 'B) evening'],
    correct: 'A) afternoon',
  },
  {
    q: '14. She usually has some free time ___ dinner.',
    options: ['A) before', 'B) after'],
    correct: 'A) before',
  },
  {
    q: '15. She ___ practising for a dance performance for her final exam now.',
    options: ['A) is', "B) isn't"],
    correct: 'A) is',
  },
];

/**
 * Skills test 1B (Units 1 & 2) – Reading (Alex & Laura blogs)
 */
export const ENGLISH_6_SKILLS_TEST_1B_QUESTIONS = [
  {
    readingContextEndQIndex: 14,
    sectionIntro: ENGLISH_6_SKILLS_1_READING_INTRO,
    q: '1. Who starts lessons at 8.30 a.m.?',
    options: ['A) Alex', 'B) Laura'],
    correct: 'B) Laura',
  },
  {
    q: '2. Who studies with students from different countries?',
    options: ['A) Alex', 'B) Laura'],
    correct: 'A) Alex',
  },
  {
    q: '3. Who finishes school at 4.00 p.m.?',
    options: ['A) Alex', 'B) Laura'],
    correct: 'A) Alex',
  },
  {
    q: '4. Who plays computer games?',
    options: ['A) Alex', 'B) Laura'],
    correct: 'B) Laura',
  },
  {
    q: '5. Who does homework at school?',
    options: ['A) Alex', 'B) Laura'],
    correct: 'B) Laura',
  },
  {
    q: "6. Alex's school has got students from ___.",
    options: ['A) many countries', 'B) one country'],
    correct: 'A) many countries',
  },
  {
    q: "7. Some of Alex's lessons ___ in English.",
    options: ['A) are', "B) aren't"],
    correct: "B) aren't",
  },
  {
    q: '8. General assembly is ___.',
    options: ['A) every day', 'B) once a week'],
    correct: 'A) every day',
  },
  {
    q: '9. Lessons start at ___.',
    options: ['A) 9.00 a.m.', 'B) 9.30 a.m.'],
    correct: 'A) 9.00 a.m.',
  },
  {
    q: "10. There aren't any computers in the ___.",
    options: ['A) classroom', 'B) library'],
    correct: 'A) classroom',
  },
  {
    q: '11. The computer club meets ___ a week.',
    options: ['A) one day', 'B) two days'],
    correct: 'B) two days',
  },
  {
    q: '12. Laura studies dance ___.',
    options: ['A) once a week', 'B) every day'],
    correct: 'B) every day',
  },
  {
    q: '13. She studies ___ in the afternoons.',
    options: ['A) dance', 'B) music'],
    correct: 'A) dance',
  },
  {
    q: '14. She does ___ of homework.',
    options: ['A) one hour', 'B) two hours'],
    correct: 'A) one hour',
  },
  {
    q: '15. She is ___ a dance for her final exam now.',
    options: ['A) practising', 'B) watching'],
    correct: 'A) practising',
  },
];

/**
 * Grade 6, lesson 2c – Are there any mushrooms?
 * Food vocabulary and countable/uncountable nouns with some, any and no.
 */
export const ENGLISH_6_UNIT_2C_MUSHROOMS_QUESTIONS = [
  {
    q: '1. Which foods are vegetables?',
    options: ['A) peas and beans', 'B) lamb and cream', 'C) pear and peach', 'D) cake and melon'],
    correct: 'A) peas and beans',
  },
  {
    q: '2. Lamb is ___.',
    options: ['A) a fruit', 'B) meat', 'C) a dairy product', 'D) a vegetable'],
    correct: 'B) meat',
  },
  {
    q: '3. Which sentence about cake is true?',
    options: [
      'A) Cake is a dairy product.',
      "B) Cake isn't dairy, but sometimes it's got cream on it.",
      'C) Cake is a big yellow fruit.',
      'D) Cake is a vegetable.',
    ],
    correct: "B) Cake isn't dairy, but sometimes it's got cream on it.",
  },
  {
    q: '4. A pear is ___.',
    options: ['A) meat', 'B) a dairy product', 'C) a fruit', 'D) a vegetable'],
    correct: 'C) a fruit',
  },
  {
    q: '5. Cream is ___.',
    options: ['A) a dairy product', 'B) a big yellow fruit', 'C) meat', 'D) a vegetable'],
    correct: 'A) a dairy product',
  },
  {
    q: '6. Which fruit is orange or pink?',
    options: ['A) melon', 'B) pear', 'C) peach', 'D) beans'],
    correct: 'C) peach',
  },
  {
    q: '7. A melon is ___.',
    options: ['A) a small green vegetable', 'B) a big yellow fruit', 'C) a dairy product', 'D) meat'],
    correct: 'B) a big yellow fruit',
  },
  {
    q: '8. Which pair is correct for a countable noun?',
    options: ['A) melon – melons', 'B) meat – meats', 'C) olive oil – olive oils', 'D) cream – creams'],
    correct: 'A) melon – melons',
  },
  {
    q: '9. Which sentence is correct?',
    options: [
      'A) There is an olive oil.',
      'B) There is a melon.',
      'C) There are a melon.',
      'D) There is some melons.',
    ],
    correct: 'B) There is a melon.',
  },
  {
    q: '10. Which affirmative sentence is correct?',
    options: [
      'A) There is some vinegar.',
      'B) There are any peas.',
      'C) There is some peas.',
      'D) There are some vinegar.',
    ],
    correct: 'A) There is some vinegar.',
  },
  {
    q: '11. Which negative sentence is correct?',
    options: [
      "A) There isn't any lamb.",
      'B) There are any peas.',
      "C) There aren't no mushrooms.",
      "D) There isn't no olive oil.",
    ],
    correct: "A) There isn't any lamb.",
  },
  {
    q: '12. There ___ any mushrooms.',
    options: ['A) is', 'B) are', "C) aren't", 'D) is no'],
    correct: "C) aren't",
  },
  {
    q: '13. There ___ some olive oil.',
    options: ['A) are', "B) aren't", 'C) is', "D) isn't"],
    correct: 'C) is',
  },
  {
    q: '14. There ___ no cream.',
    options: ['A) are', 'B) is', "C) aren't", "D) isn't"],
    correct: 'B) is',
  },
  {
    q: '15. Which sentence is correct?',
    options: [
      "A) I haven't got any peaches.",
      "B) I haven't got no peaches.",
      "C) I've got any peaches.",
      'D) There are any peas.',
    ],
    correct: "A) I haven't got any peaches.",
  },
  {
    q: '16. Which question is correct?',
    options: [
      'A) Are there any mushrooms?',
      'B) Are there no mushrooms?',
      'C) Is there a beef?',
      'D) Have you got no any meat?',
    ],
    correct: 'A) Are there any mushrooms?',
  },
  {
    q: '17. Are there any melons on the table in the picture?',
    options: ['A) Yes, there are.', "B) No, there aren't.", 'C) Yes, there is.', "D) No, there isn't."],
    correct: 'A) Yes, there are.',
  },
  {
    q: '18. Is there any meat on the table in the picture?',
    options: ['A) Yes, there is.', "B) No, there isn't.", 'C) Yes, there are.', "D) No, there aren't."],
    correct: 'A) Yes, there is.',
  },
  {
    q: '19. Are there any strawberries on the table in the picture?',
    options: ['A) Yes, there are.', "B) No, there aren't.", 'C) Yes, there is.', "D) No, there isn't."],
    correct: 'A) Yes, there are.',
  },
  {
    q: '20. Is there any olive oil on the table in the picture?',
    options: ['A) Yes, there is.', "B) No, there isn't.", 'C) Yes, there are.', "D) No, there aren't."],
    correct: 'A) Yes, there is.',
  },
];

/**
 * English 6 – Unit test 3A (worksheet).
 * Grammar: comparative/superlative, quantifiers, How + adjective.
 * Vocabulary: house labels, uncountable nouns, large numbers.
 * Function: asking for permission / polite refusals.
 * Total: 50 marks.
 */
export const ENGLISH_6_UNIT_TEST_3A_QUESTIONS = [
  // —— 1. Comparative / superlative (Emily's letter) —— /8
  {
    type: 'text',
    q: "1. Hi Lindsey! We're having a fantastic time here on the island. The weather is nicer (nice) and ___ (warm) than back home.",
    correct: 'warmer',
    acceptedAnswers: ['warmer'],
  },
  {
    type: 'text',
    q: '1. The food is ___ (tasty), too.',
    correct: 'tastier',
    acceptedAnswers: ['tastier'],
  },
  {
    type: 'text',
    q: '1. Our hotel is the ___ (small) hotel in town',
    correct: 'smallest',
    acceptedAnswers: ['smallest', 'the smallest'],
  },
  {
    type: 'text',
    q: "1. but I think it's ___ (comfortable) than the others.",
    correct: 'more comfortable',
    acceptedAnswers: ['more comfortable'],
  },
  {
    type: 'text',
    q: "1. I'm staying in the ___ (big) room in the hotel",
    correct: 'biggest',
    acceptedAnswers: ['biggest', 'the biggest'],
  },
  {
    type: 'text',
    q: '1. and it has the ___ (good) view!',
    correct: 'best',
    acceptedAnswers: ['best', 'the best'],
  },
  {
    type: 'text',
    q: '1. The birds and flowers here are ___ (beautiful) than back home,',
    correct: 'more beautiful',
    acceptedAnswers: ['more beautiful'],
  },
  {
    type: 'text',
    q: '1. and the people are ___ (friendly), too.',
    correct: 'friendlier',
    acceptedAnswers: ['friendlier', 'more friendly'],
  },

  // —— 2. Choose the correct options —— /7
  {
    q: "2. There aren't ___ books in my bag.",
    options: ['much', 'many'],
    correct: 'many',
  },
  {
    q: '2. How ___ milk have we got?',
    options: ['much', 'many'],
    correct: 'much',
  },
  {
    q: "2. I've got ___ DVDs at home.",
    options: ['a little', 'a few'],
    correct: 'a few',
  },
  {
    q: "2. It's late! You haven't got ___ time.",
    options: ['much', 'many'],
    correct: 'much',
  },
  {
    q: '2. There are ___ cars on the road.',
    options: ['a few', 'a little'],
    correct: 'a few',
  },
  {
    q: '2. How ___ money have you got?',
    options: ['much', 'many'],
    correct: 'much',
  },
  {
    q: '2. Have you got ___ homework today?',
    options: ['a lot of', 'a few'],
    correct: 'a lot of',
  },

  // —— 3. Complete the questions (How + adjective) —— /5
  {
    type: 'text',
    q: '3. A: How ___ is your bag?\nB: It\'s 15 kilos.\n(far • heavy • high • long • tall • wide)',
    correct: 'heavy',
    acceptedAnswers: ['heavy'],
  },
  {
    type: 'text',
    q: '3. A: How ___ is the River Thames?\nB: It\'s 346 kilometres from beginning to end.',
    correct: 'long',
    acceptedAnswers: ['long'],
  },
  {
    type: 'text',
    q: '3. A: How ___ is the River Thames at Tower Bridge?\nB: It\'s 265 metres across.',
    correct: 'wide',
    acceptedAnswers: ['wide'],
  },
  {
    type: 'text',
    q: '3. A: How ___ is it from London to Paris?\nB: It is 343.96 kilometres by plane.',
    correct: 'far',
    acceptedAnswers: ['far'],
  },
  {
    type: 'text',
    q: '3. A: How ___ is Mount Everest?\nB: It\'s 8,848 metres.',
    correct: 'high',
    acceptedAnswers: ['high'],
  },

  // —— 4. Label the picture (house) —— /6
  {
    type: 'text',
    q: '4. Label the house. 0 = garden. 1 starts with f…',
    correct: 'fence',
    acceptedAnswers: ['fence', 'a fence', 'the fence'],
  },
  {
    type: 'text',
    q: '4. Label 2 starts with b… (outside an upstairs window)',
    correct: 'balcony',
    acceptedAnswers: ['balcony', 'a balcony', 'the balcony'],
  },
  {
    type: 'text',
    q: '4. Label 3 starts with l… (space under the roof)',
    correct: 'loft',
    acceptedAnswers: ['loft', 'a loft', 'the loft'],
  },
  {
    type: 'text',
    q: '4. Label 4 starts with s… (outside steps to the door)',
    correct: 'steps',
    acceptedAnswers: ['steps', 'the steps'],
  },
  {
    type: 'text',
    q: '4. Label 5 starts with b… (room for washing)',
    correct: 'bathroom',
    acceptedAnswers: ['bathroom', 'a bathroom', 'the bathroom'],
  },
  {
    type: 'text',
    q: '4. Label 6 starts with f… (level of a building / surface you walk on)',
    correct: 'floor',
    acceptedAnswers: ['floor', 'a floor', 'the floor'],
  },

  // —— 5. Uncountable nouns —— /7
  {
    type: 'text',
    q: '5. Write the uncountable noun: furniture — chair, table, desk. Now: ___ — apples, bread, cheese',
    correct: 'food',
    acceptedAnswers: ['food'],
  },
  {
    type: 'text',
    q: '5. ___ — five seconds, two minutes, three hours',
    correct: 'time',
    acceptedAnswers: ['time'],
  },
  {
    type: 'text',
    q: '5. ___ — 20p coin, £1 coin, £5 note',
    correct: 'money',
    acceptedAnswers: ['money'],
  },
  {
    type: 'text',
    q: '5. ___ — cars, buses, lorries',
    correct: 'traffic',
    acceptedAnswers: ['traffic'],
  },
  {
    type: 'text',
    q: '5. ___ — exercises, essays, projects',
    correct: 'homework',
    acceptedAnswers: ['homework'],
  },
  {
    type: 'text',
    q: '5. ___ — bag, rucksack, suitcase',
    correct: 'luggage',
    acceptedAnswers: ['luggage', 'baggage'],
  },
  {
    type: 'text',
    q: '5. ___ — empty tins, bottles, old newspapers',
    correct: 'rubbish',
    acceptedAnswers: ['rubbish'],
  },

  // —— 6. Write the numbers in words —— /7
  {
    type: 'text',
    q: '6. Write the number in words: 843 (… and …)',
    correct: 'eight hundred and forty-three',
    acceptedAnswers: [
      'eight hundred and forty-three',
      'eight hundred and forty three',
      'eight hundred forty-three',
      'eight hundred forty three',
    ],
  },
  {
    type: 'text',
    q: '6. Write the number in words: 2,065 (… and …)',
    correct: 'two thousand and sixty-five',
    acceptedAnswers: [
      'two thousand and sixty-five',
      'two thousand and sixty five',
      'two thousand sixty-five',
      'two thousand sixty five',
    ],
  },
  {
    type: 'text',
    q: '6. Write the number in words: 12,020 (… and …)',
    correct: 'twelve thousand and twenty',
    acceptedAnswers: ['twelve thousand and twenty', 'twelve thousand twenty'],
  },
  {
    type: 'text',
    q: '6. Write the number in words: 500,000',
    correct: 'five hundred thousand',
    acceptedAnswers: ['five hundred thousand'],
  },
  {
    type: 'text',
    q: '6. Write the number in words: 12,000,000',
    correct: 'twelve million',
    acceptedAnswers: ['twelve million'],
  },
  {
    type: 'text',
    q: '6. Write the number in words: 6,000,000,000',
    correct: 'six billion',
    acceptedAnswers: ['six billion', 'six thousand million'],
  },
  {
    type: 'text',
    q: '6. Write the number in words: 9,000,000,000,000',
    correct: 'nine trillion',
    acceptedAnswers: ['nine trillion', 'nine million million'],
  },

  // —— 7. Put the words in the correct order —— /10
  {
    type: 'text',
    q: '7. Put the words in the correct order.\nOK / is / if / use / chair / this / it / I',
    correct: 'Is it OK if I use this chair?',
    acceptedAnswers: [
      'Is it OK if I use this chair?',
      'Is it OK if I use this chair',
      'Is it okay if I use this chair?',
      'Is it okay if I use this chair',
    ],
  },
  {
    type: 'text',
    q: '7. Put the words in the correct order.\nusing / sorry / is / it / my friend',
    correct: 'Sorry, my friend is using it.',
    acceptedAnswers: [
      'Sorry, my friend is using it.',
      'Sorry, my friend is using it',
      "Sorry, my friend's using it.",
      "Sorry, my friend's using it",
      'Sorry my friend is using it.',
      'Sorry my friend is using it',
      "Sorry my friend's using it.",
      "Sorry my friend's using it",
    ],
  },
  {
    type: 'text',
    q: '7. Put the words in the correct order.\nborrow / camera / I / can / your',
    correct: 'Can I borrow your camera?',
    acceptedAnswers: ['Can I borrow your camera?', 'Can I borrow your camera'],
  },
  {
    type: 'text',
    q: "7. Put the words in the correct order.\ndifficult / a bit / actually / it's",
    correct: "Actually, it's a bit difficult.",
    acceptedAnswers: [
      "Actually, it's a bit difficult.",
      "Actually, it's a bit difficult",
      'Actually, it is a bit difficult.',
      'Actually, it is a bit difficult',
      "It's a bit difficult, actually.",
      "It's a bit difficult, actually",
      'It is a bit difficult, actually.',
      'It is a bit difficult, actually',
      "Actually it's a bit difficult.",
      "Actually it's a bit difficult",
    ],
  },
  {
    type: 'text',
    q: '7. Put the words in the correct order.\ntable / at / sit / your / I / may',
    correct: 'May I sit at your table?',
    acceptedAnswers: ['May I sit at your table?', 'May I sit at your table'],
  },
  {
    type: 'text',
    q: "7. Put the words in the correct order.\nthere / much / space / actually / isn't",
    correct: "Actually, there isn't much space.",
    acceptedAnswers: [
      "Actually, there isn't much space.",
      "Actually, there isn't much space",
      'Actually, there is not much space.',
      'Actually, there is not much space',
      "There isn't much space, actually.",
      "There isn't much space, actually",
      'There is not much space, actually.',
      'There is not much space, actually',
      "Actually there isn't much space.",
      "Actually there isn't much space",
    ],
  },
  {
    type: 'text',
    q: '7. Put the words in the correct order.\nI / all / laptop / use / your / right / it / is / if',
    correct: 'Is it all right if I use your laptop?',
    acceptedAnswers: [
      'Is it all right if I use your laptop?',
      'Is it all right if I use your laptop',
      'Is it alright if I use your laptop?',
      'Is it alright if I use your laptop',
    ],
  },
  {
    type: 'text',
    q: "7. Put the words in the correct order.\nit's / not / sorry / working",
    correct: "Sorry, it's not working.",
    acceptedAnswers: [
      "Sorry, it's not working.",
      "Sorry, it's not working",
      'Sorry, it is not working.',
      'Sorry, it is not working',
      "Sorry it's not working.",
      "Sorry it's not working",
      'Sorry it is not working.',
      'Sorry it is not working',
    ],
  },
  {
    type: 'text',
    q: '7. Put the words in the correct order.\nyour / I / house / at / stay / can',
    correct: 'Can I stay at your house?',
    acceptedAnswers: ['Can I stay at your house?', 'Can I stay at your house'],
  },
  {
    type: 'text',
    q: '7. Put the words in the correct order.\ncourse / of / yes',
    correct: 'Yes, of course.',
    acceptedAnswers: ['Yes, of course.', 'Yes, of course', 'Yes of course.', 'Yes of course'],
  },
];

/**
 * English 6 – Unit test 3B (worksheet).
 * Grammar: comparative/superlative, quantifiers, How + adjective.
 * Vocabulary: house labels, uncountable nouns, large numbers.
 * Function: asking for permission / polite refusals.
 * Total: 50 marks.
 */
export const ENGLISH_6_UNIT_TEST_3B_QUESTIONS = [
  // —— 1. Comparative / superlative (Emily's letter – St. Thomas) —— /8
  {
    type: 'text',
    q: "1. Hi Lindsey! We're having a fantastic time here in St. Thomas. The weather is nicer (nice) and ___ (sunny) than back home.",
    correct: 'sunnier',
    acceptedAnswers: ['sunnier'],
  },
  {
    type: 'text',
    q: '1. The food is ___ (good), too.',
    correct: 'better',
    acceptedAnswers: ['better'],
  },
  {
    type: 'text',
    q: '1. Our hotel is the ___ (old) hotel in town',
    correct: 'oldest',
    acceptedAnswers: ['oldest', 'the oldest'],
  },
  {
    type: 'text',
    q: "1. and it's ___ (cheap) than the others.",
    correct: 'cheaper',
    acceptedAnswers: ['cheaper'],
  },
  {
    type: 'text',
    q: "1. I'm staying in the ___ (small) room in the hotel",
    correct: 'smallest',
    acceptedAnswers: ['smallest', 'the smallest'],
  },
  {
    type: 'text',
    q: '1. but it has the ___ (interesting) view!',
    correct: 'most interesting',
    acceptedAnswers: ['most interesting', 'the most interesting'],
  },
  {
    type: 'text',
    q: '1. The birds and flowers here are ___ (exciting) than back home,',
    correct: 'more exciting',
    acceptedAnswers: ['more exciting'],
  },
  {
    type: 'text',
    q: '1. and the spiders are ___ (big), too.',
    correct: 'bigger',
    acceptedAnswers: ['bigger'],
  },

  // —— 2. Choose the correct options —— /7
  {
    q: '2. Is there ___ going on in town today?',
    options: ['much', 'many'],
    correct: 'much',
  },
  {
    q: "2. I've got ___ CDs at home.",
    options: ['a lot of', 'a little'],
    correct: 'a lot of',
  },
  {
    q: "2. There aren't ___ rooms in this house.",
    options: ['much', 'many'],
    correct: 'many',
  },
  {
    q: "2. We haven't got ___ space in the car.",
    options: ['much', 'many'],
    correct: 'much',
  },
  {
    q: "2. There's ___ traffic on the road today.",
    options: ['a lot of', 'much'],
    correct: 'a lot of',
  },
  {
    q: '2. The film starts in ___ minutes.',
    options: ['a little', 'a few'],
    correct: 'a few',
  },
  {
    q: '2. How ___ time have you got for lunch?',
    options: ['much', 'many'],
    correct: 'much',
  },

  // —— 3. Complete the questions (How + adjective) —— /5
  {
    type: 'text',
    q: "3. A: How ___ is the Mississippi River?\nB: It's 3,770 kilometres from beginning to end.\n(far • heavy • high • long • tall • wide)",
    correct: 'long',
    acceptedAnswers: ['long'],
  },
  {
    type: 'text',
    q: "3. A: How ___ is your cat?\nB: About 5 kilos.",
    correct: 'heavy',
    acceptedAnswers: ['heavy'],
  },
  {
    type: 'text',
    q: '3. A: How ___ is it from New York to London?\nB: It is 5,575 kilometres by plane.',
    correct: 'far',
    acceptedAnswers: ['far'],
  },
  {
    type: 'text',
    q: "3. A: How ___ is Mount Kilimanjaro?\nB: It's 5,895 metres.",
    correct: 'high',
    acceptedAnswers: ['high'],
  },
  {
    type: 'text',
    q: "3. A: How ___ is the English Channel?\nB: It's 34 kilometres at its narrowest point.",
    correct: 'wide',
    acceptedAnswers: ['wide'],
  },

  // —— 4. Label the house —— /6
  {
    type: 'text',
    q: '4. Label the house. 0 = garden. 1 starts with g… (entrance in a fence/wall)',
    correct: 'gate',
    acceptedAnswers: ['gate', 'a gate', 'the gate'],
  },
  {
    type: 'text',
    q: '4. Label 2 starts with c… (pipe on the roof for smoke)',
    correct: 'chimney',
    acceptedAnswers: ['chimney', 'a chimney', 'the chimney'],
  },
  {
    type: 'text',
    q: '4. Label 3 starts with r… (cover on top of the house)',
    correct: 'roof',
    acceptedAnswers: ['roof', 'a roof', 'the roof'],
  },
  {
    type: 'text',
    q: '4. Label 4 starts with s… (inside steps between floors)',
    correct: 'stairs',
    acceptedAnswers: ['stairs', 'the stairs'],
  },
  {
    type: 'text',
    q: '4. Label 5 starts with b… (room under the ground floor)',
    correct: 'basement',
    acceptedAnswers: ['basement', 'a basement', 'the basement'],
  },
  {
    type: 'text',
    q: '4. Label 6 starts with l… (area at the top of the stairs)',
    correct: 'landing',
    acceptedAnswers: ['landing', 'a landing', 'the landing'],
  },

  // —— 5. Uncountable nouns —— /7
  {
    type: 'text',
    q: '5. Write the uncountable noun: furniture — chair, table, desk. Now: ___ — pop, rap, rock',
    correct: 'music',
    acceptedAnswers: ['music'],
  },
  {
    type: 'text',
    q: '5. ___ — old paper bags, empty biscuit packets, bottles',
    correct: 'rubbish',
    acceptedAnswers: ['rubbish'],
  },
  {
    type: 'text',
    q: '5. ___ — milk, peaches, yoghurt',
    correct: 'food',
    acceptedAnswers: ['food'],
  },
  {
    type: 'text',
    q: '5. ___ — reading list, maths problems, essays',
    correct: 'homework',
    acceptedAnswers: ['homework'],
  },
  {
    type: 'text',
    q: '5. ___ — 10 pence coin, £20 note, £1 coin',
    correct: 'money',
    acceptedAnswers: ['money'],
  },
  {
    type: 'text',
    q: '5. ___ — motorbikes, coaches, cars',
    correct: 'traffic',
    acceptedAnswers: ['traffic'],
  },
  {
    type: 'text',
    q: '5. ___ — half an hour, twenty minutes, two seconds',
    correct: 'time',
    acceptedAnswers: ['time'],
  },

  // —— 6. Write the numbers in words —— /7
  {
    type: 'text',
    q: '6. Write the number in words: 653 (… and …)',
    correct: 'six hundred and fifty-three',
    acceptedAnswers: [
      'six hundred and fifty-three',
      'six hundred and fifty three',
      'six hundred fifty-three',
      'six hundred fifty three',
    ],
  },
  {
    type: 'text',
    q: '6. Write the number in words: 4,015 (… and …)',
    correct: 'four thousand and fifteen',
    acceptedAnswers: ['four thousand and fifteen', 'four thousand fifteen'],
  },
  {
    type: 'text',
    q: '6. Write the number in words: 18,090 (… and …)',
    correct: 'eighteen thousand and ninety',
    acceptedAnswers: ['eighteen thousand and ninety', 'eighteen thousand ninety'],
  },
  {
    type: 'text',
    q: '6. Write the number in words: 900,000',
    correct: 'nine hundred thousand',
    acceptedAnswers: ['nine hundred thousand'],
  },
  {
    type: 'text',
    q: '6. Write the number in words: 14,000,000',
    correct: 'fourteen million',
    acceptedAnswers: ['fourteen million'],
  },
  {
    type: 'text',
    q: '6. Write the number in words: 8,000,000,000',
    correct: 'eight billion',
    acceptedAnswers: ['eight billion', 'eight thousand million'],
  },
  {
    type: 'text',
    q: '6. Write the number in words: 3,000,000,000,000',
    correct: 'three trillion',
    acceptedAnswers: ['three trillion', 'three million million'],
  },

  // —— 7. Put the words in the correct order —— /10
  {
    type: 'text',
    q: '7. Put the words in the correct order.\nright / is / sit / if / here / all / it / I\n(Do not use the word "this".)',
    correct: 'Is it all right if I sit here?',
    acceptedAnswers: [
      'Is it all right if I sit here?',
      'Is it all right if I sit here',
      'Is it alright if I sit here?',
      'Is it alright if I sit here',
    ],
  },
  {
    type: 'text',
    q: "7. Put the words in the correct order.\nspace / isn't / actually / there / much",
    correct: "Actually, there isn't much space.",
    acceptedAnswers: [
      "Actually, there isn't much space.",
      "Actually, there isn't much space",
      'Actually, there is not much space.',
      'Actually, there is not much space',
      "There isn't much space, actually.",
      "There isn't much space, actually",
      'There is not much space, actually.',
      'There is not much space, actually',
      "Actually there isn't much space.",
      "Actually there isn't much space",
    ],
  },
  {
    type: 'text',
    q: '7. Put the words in the correct order.\ndictionary / borrow / I / may / your',
    correct: 'May I borrow your dictionary?',
    acceptedAnswers: ['May I borrow your dictionary?', 'May I borrow your dictionary'],
  },
  {
    type: 'text',
    q: "7. Put the words in the correct order.\nusing / sorry / I'm / it / I'm",
    correct: "I'm sorry, I'm using it.",
    acceptedAnswers: [
      "I'm sorry, I'm using it.",
      "I'm sorry, I'm using it",
      'I am sorry, I am using it.',
      'I am sorry, I am using it',
      "I'm sorry, I am using it.",
      "I am sorry, I'm using it.",
      "Sorry, I'm using it.",
      "Sorry, I'm using it",
      'Sorry, I am using it.',
      'Sorry, I am using it',
    ],
  },
  {
    type: 'text',
    q: '7. Put the words in the correct order.\nOK / it / is / table / at / sit / your / I / if',
    correct: 'Is it OK if I sit at your table?',
    acceptedAnswers: [
      'Is it OK if I sit at your table?',
      'Is it OK if I sit at your table',
      'Is it okay if I sit at your table?',
      'Is it okay if I sit at your table',
    ],
  },
  {
    type: 'text',
    q: '7. Put the words in the correct order.\nis / there / someone / actually / sitting',
    correct: 'Actually, there is someone sitting there.',
    acceptedAnswers: [
      'Actually, there is someone sitting there.',
      'Actually, there is someone sitting there',
      "Actually, there's someone sitting there.",
      "Actually, there's someone sitting there",
      'There is someone sitting there, actually.',
      'There is someone sitting there, actually',
      "There's someone sitting there, actually.",
      "There's someone sitting there, actually",
      'Actually, there is someone sitting.',
      'Actually, there is someone sitting',
      "Actually there's someone sitting there.",
      "Actually there's someone sitting there",
    ],
  },
  {
    type: 'text',
    q: '7. Put the words in the correct order.\nI / can / headphones / use / your',
    correct: 'Can I use your headphones?',
    acceptedAnswers: ['Can I use your headphones?', 'Can I use your headphones'],
  },
  {
    type: 'text',
    q: "7. Put the words in the correct order.\nthey / aren't / sorry / working",
    correct: "Sorry, they aren't working.",
    acceptedAnswers: [
      "Sorry, they aren't working.",
      "Sorry, they aren't working",
      'Sorry, they are not working.',
      'Sorry, they are not working',
      "Sorry they aren't working.",
      "Sorry they aren't working",
    ],
  },
  {
    type: 'text',
    q: '7. Put the words in the correct order.\nyour / I / magazine / read / can',
    correct: 'Can I read your magazine?',
    acceptedAnswers: ['Can I read your magazine?', 'Can I read your magazine'],
  },
  {
    type: 'text',
    q: '7. Put the words in the correct order.\nno / course / of / not',
    correct: 'No, of course not.',
    acceptedAnswers: ['No, of course not.', 'No, of course not', 'No of course not.', 'No of course not'],
  },
];

/**
 * Контролно по английски по част 2 – Unit test 2A, непроменени изречения и ключ.
 */
export const ENGLISH_6_KONTROLNO_CHAST_2_QUESTIONS = [
  {
    type: 'text',
    sectionIntro: `1 Complete the sentences with the present simple or present continuous.
0 Alex usually plays tennis once a week. (play)`,
    readingContextEndQIndex: 7,
    q: '1. They ________ dinner right now. (eat)',
    correct: 'are eating',
    acceptedAnswers: ['are eating', "'re eating", 're eating'],
  },
  {
    type: 'text',
    q: '2. Kylie ________ her computer at the moment. (not use)',
    correct: "isn't using",
    acceptedAnswers: ["isn't using", 'isnt using', 'is not using'],
  },
  {
    type: 'text',
    q: '3. My friend sometimes ________ articles for a magazine. (write)',
    correct: 'writes',
    acceptedAnswers: ['writes'],
  },
  {
    type: 'text',
    q: '4. We ________ up early on Sundays. (not get)',
    correct: "don't get",
    acceptedAnswers: ["don't get", 'dont get', 'do not get'],
  },
  {
    type: 'text',
    q: '5. Tony ________ to school by bus every day. (go)',
    correct: 'goes',
    acceptedAnswers: ['goes'],
  },
  {
    type: 'text',
    q: '6. My mum ________ music at my school every week. (teach)',
    correct: 'teaches',
    acceptedAnswers: ['teaches'],
  },
  {
    type: 'text',
    q: '7. Jake and Luisa ________ in the garden today. (work)',
    correct: 'are working',
    acceptedAnswers: ['are working', "'re working", 're working'],
  },
  {
    type: 'text',
    q: '8. Greg usually ________ to bed early. (not go)',
    correct: "doesn't go",
    acceptedAnswers: ["doesn't go", 'doesnt go', 'does not go'],
  },
  {
    type: 'text',
    sectionIntro: `2 Complete the sentences with the verb + gerund (-ing) form.
0 I love watching basketball on TV. (watch, love)`,
    readingContextEndQIndex: 13,
    q: '1. I ________ to school in the morning. (cycle, not mind)',
    correct: "don't mind cycling",
    acceptedAnswers: ["don't mind cycling", 'dont mind cycling', 'do not mind cycling'],
  },
  {
    type: 'text',
    q: '2. My sister ________ in the park. (run, love)',
    correct: 'loves running',
    acceptedAnswers: ['loves running'],
  },
  {
    type: 'text',
    q: '3. We ________ football in the rain. (play, not like)',
    correct: "don't like playing",
    acceptedAnswers: ["don't like playing", 'dont like playing', 'do not like playing'],
  },
  {
    type: 'text',
    q: '4. Jessie ________ team sports. (do, hate)',
    correct: 'hates doing',
    acceptedAnswers: ['hates doing'],
  },
  {
    type: 'text',
    q: '5. Max and Lisa ________ in the sea. (swim, enjoy)',
    correct: 'enjoy swimming',
    acceptedAnswers: ['enjoy swimming'],
  },
  {
    type: 'text',
    q: '6. My dad ________ to ice skating. (ski, prefer)',
    correct: 'prefers skiing',
    acceptedAnswers: ['prefers skiing'],
  },
  {
    sectionIntro: '3 Choose the correct options.',
    readingContextEndQIndex: 19,
    q: "1. There isn't some / any milk.",
    options: ['some', 'any'],
    correct: 'any',
  },
  {
    q: '2. Is / Are there any tomatoes?',
    options: ['Is', 'Are'],
    correct: 'Are',
  },
  {
    q: "3. There are / aren't no mushrooms.",
    options: ['are', "aren't"],
    correct: 'are',
  },
  {
    q: '4. There is / are some yoghurt.',
    options: ['is', 'are'],
    correct: 'is',
  },
  {
    q: "5. There isn't / is any milk.",
    options: ["isn't", 'is'],
    correct: "isn't",
  },
  {
    q: "6. We haven't got any / no lettuce.",
    options: ['any', 'no'],
    correct: 'any',
  },
  {
    type: 'text',
    sectionIntro: '4 Write the sports.',
    readingContextEndQIndex: 26,
    q: '1',
    correct: 'windsurfing',
    acceptedAnswers: ['windsurfing'],
    imageSrc: '/images/english/unit-test-2a-sports.jpg',
    imageAlt: 'Sports pictures',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '2',
    correct: 'judo',
    acceptedAnswers: ['judo'],
    imageSrc: '/images/english/unit-test-2a-sports.jpg',
    imageAlt: 'Sports pictures',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '3',
    correct: 'carting',
    acceptedAnswers: ['carting', 'car racing', 'carting/car racing'],
    imageSrc: '/images/english/unit-test-2a-sports.jpg',
    imageAlt: 'Sports pictures',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '4',
    correct: 'cycling',
    acceptedAnswers: ['cycling'],
    imageSrc: '/images/english/unit-test-2a-sports.jpg',
    imageAlt: 'Sports pictures',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '5',
    correct: 'skateboarding',
    acceptedAnswers: ['skateboarding'],
    imageSrc: '/images/english/unit-test-2a-sports.jpg',
    imageAlt: 'Sports pictures',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '6',
    correct: 'rugby',
    acceptedAnswers: ['rugby'],
    imageSrc: '/images/english/unit-test-2a-sports.jpg',
    imageAlt: 'Sports pictures',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '7',
    correct: 'skiing',
    acceptedAnswers: ['skiing'],
    imageSrc: '/images/english/unit-test-2a-sports.jpg',
    imageAlt: 'Sports pictures',
    imageLarge: true,
  },
  {
    sectionIntro: '5 Choose the correct options.',
    readingContextEndQIndex: 34,
    q: '1. a swimming ______',
    options: ['a) pitch', 'b) pool', 'c) rink'],
    correct: 'b) pool',
  },
  {
    q: '2. a boxing ______',
    options: ['a) pool', 'b) ring', 'c) rink'],
    correct: 'b) ring',
  },
  {
    q: '3. a basketball ______',
    options: ['a) court', 'b) course', 'c) pitch'],
    correct: 'a) court',
  },
  {
    q: '4. a golf ______',
    options: ['a) pitch', 'b) course', 'c) rink'],
    correct: 'b) course',
  },
  {
    q: '5. an ice-skating ______',
    options: ['a) pool', 'b) track', 'c) rink'],
    correct: 'c) rink',
  },
  {
    q: '6. a karting ______',
    options: ['a) track', 'b) pitch', 'c) course'],
    correct: 'a) track',
  },
  {
    q: '7. ______ rugby',
    options: ['a) do', 'b) go', 'c) play'],
    correct: 'c) play',
  },
  {
    q: '8. ______ running',
    options: ['a) do', 'b) go', 'c) play'],
    correct: 'b) go',
  },
  {
    type: 'text',
    sectionIntro: `6 Label the picture with words from the box.
beans • beef • cream • olives • strawberries • yoghurt`,
    readingContextEndQIndex: 39,
    q: '1',
    correct: 'yoghurt',
    acceptedAnswers: ['yoghurt', 'yogurt'],
    imageSrc: '/images/english/unit-test-2a-fridge.jpg',
    imageAlt: 'Fridge picture',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '2',
    correct: 'strawberries',
    acceptedAnswers: ['strawberries'],
    imageSrc: '/images/english/unit-test-2a-fridge.jpg',
    imageAlt: 'Fridge picture',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '3',
    correct: 'olives',
    acceptedAnswers: ['olives'],
    imageSrc: '/images/english/unit-test-2a-fridge.jpg',
    imageAlt: 'Fridge picture',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '4',
    correct: 'beans',
    acceptedAnswers: ['beans'],
    imageSrc: '/images/english/unit-test-2a-fridge.jpg',
    imageAlt: 'Fridge picture',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '5',
    correct: 'beef',
    acceptedAnswers: ['beef'],
    imageSrc: '/images/english/unit-test-2a-fridge.jpg',
    imageAlt: 'Fridge picture',
    imageLarge: true,
  },
  {
    type: 'text',
    sectionIntro: `7 Complete the conversations with words from the box.
about • do • don't • fancy • feel • good • idea • Let's • shall • That's • What

A
Liz: What shall we 1 ________ this weekend?
Tim: 2 ________ about going to the funfair?
Liz: No, I don't 3 ________ like it. Why 4 ________ we go ice-skating?
Tim: Good 5 ________!

B
Jamie: How 6 ________ going for a walk this weekend?
Alex: 7 ________ a bit boring. Do you 8 ________ going to the beach?
Jamie: That's a 9 ________ idea. 10 ________ ask Sam to come, too!`,
    readingContextEndQIndex: 49,
    q: '1. Liz: What shall we ________ this weekend?',
    correct: 'do',
    acceptedAnswers: ['do'],
  },
  {
    type: 'text',
    q: '2. Tim: ________ about going to the funfair?',
    correct: 'What',
    acceptedAnswers: ['What', 'what'],
  },
  {
    type: 'text',
    q: "3. Liz: No, I don't ________ like it.",
    correct: 'feel',
    acceptedAnswers: ['feel'],
  },
  {
    type: 'text',
    q: '4. Liz: Why ________ we go ice-skating?',
    correct: "don't",
    acceptedAnswers: ["don't", 'dont', 'do not'],
  },
  {
    type: 'text',
    q: '5. Tim: Good ________!',
    correct: 'idea',
    acceptedAnswers: ['idea'],
  },
  {
    type: 'text',
    q: '6. Jamie: How ________ going for a walk this weekend?',
    correct: 'about',
    acceptedAnswers: ['about'],
  },
  {
    type: 'text',
    q: '7. Alex: ________ a bit boring.',
    correct: "That's",
    acceptedAnswers: ["That's", 'Thats', "that's", 'thats'],
  },
  {
    type: 'text',
    q: '8. Alex: Do you ________ going to the beach?',
    correct: 'fancy',
    acceptedAnswers: ['fancy'],
  },
  {
    type: 'text',
    q: '9. Jamie: That\'s a ________ idea.',
    correct: 'good',
    acceptedAnswers: ['good'],
  },
  {
    type: 'text',
    q: '10. Jamie: ________ ask Sam to come, too!',
    correct: "Let's",
    acceptedAnswers: ["Let's", 'Lets', "let's", 'lets'],
  },
];

/**
 * Контролно по английски по част 2B – Unit test 2B, непроменени изречения и ключ.
 */
export const ENGLISH_6_KONTROLNO_CHAST_2B_QUESTIONS = [
  {
    type: 'text',
    sectionIntro: `1 Complete the sentences with the present simple or present continuous.
0 Alex usually plays tennis once a week. (play)`,
    readingContextEndQIndex: 7,
    q: '1. Julie and Anna ________ dinner on Saturdays. (cook)',
    correct: 'cook',
    acceptedAnswers: ['cook'],
  },
  {
    type: 'text',
    q: '2. My dad ________ to work every day. (drive)',
    correct: 'drives',
    acceptedAnswers: ['drives'],
  },
  {
    type: 'text',
    q: '3. We ________ out on weekdays. (not eat)',
    correct: "don't eat",
    acceptedAnswers: ["don't eat", 'dont eat', 'do not eat'],
  },
  {
    type: 'text',
    q: '4. I ________ football at school every day. (play)',
    correct: 'play',
    acceptedAnswers: ['play'],
  },
  {
    type: 'text',
    q: '5. Tina ________ TV right now. (watch)',
    correct: 'is watching',
    acceptedAnswers: ['is watching', "'s watching", 's watching'],
  },
  {
    type: 'text',
    q: '6. We ________ art at my school. (not study)',
    correct: "don't study",
    acceptedAnswers: ["don't study", 'dont study', 'do not study'],
  },
  {
    type: 'text',
    q: '7. Max ________ (not work) on weekends.',
    correct: "doesn't work",
    acceptedAnswers: ["doesn't work", 'doesnt work', 'does not work'],
  },
  {
    type: 'text',
    q: '8. Max ________ (not work) at the moment.',
    correct: "isn't working",
    acceptedAnswers: ["isn't working", 'isnt working', 'is not working'],
  },
  {
    type: 'text',
    sectionIntro: `2 Complete the sentences with the verb + gerund (-ing) form.
0 I love watching basketball on TV. (watch, love)`,
    readingContextEndQIndex: 13,
    q: '1. Jim and Kyla ________ in the pool. (swim, enjoy)',
    correct: 'enjoy swimming',
    acceptedAnswers: ['enjoy swimming'],
  },
  {
    type: 'text',
    q: '2. Nick ________ in hot weather. (run, hate)',
    correct: 'hates running',
    acceptedAnswers: ['hates running'],
  },
  {
    type: 'text',
    q: '3. We ________ football in the rain. (play, not mind)',
    correct: "don't mind playing",
    acceptedAnswers: ["don't mind playing", 'dont mind playing', 'do not mind playing'],
  },
  {
    type: 'text',
    q: '4. Jessie ________ to golf. (ice-skate, prefer)',
    correct: 'prefers ice-skating',
    acceptedAnswers: ['prefers ice-skating', 'prefers ice skating'],
  },
  {
    type: 'text',
    q: '5. I ________ over on the ice. (fall, hate)',
    correct: 'hate falling',
    acceptedAnswers: ['hate falling'],
  },
  {
    type: 'text',
    q: '6. My friends ________ team sports. (do, not like)',
    correct: "don't like doing",
    acceptedAnswers: ["don't like doing", 'dont like doing', 'do not like doing'],
  },
  {
    sectionIntro: '3 Choose the correct options.',
    readingContextEndQIndex: 19,
    q: '1. Is there a / any bread?',
    options: ['a', 'any'],
    correct: 'any',
  },
  {
    q: '2. Is / Are there any mushrooms?',
    options: ['Is', 'Are'],
    correct: 'Are',
  },
  {
    q: "3. There is / isn't any chicken.",
    options: ['is', "isn't"],
    correct: "isn't",
  },
  {
    q: '4. There is / are some strawberries.',
    options: ['is', 'are'],
    correct: 'are',
  },
  {
    q: '5. Have you got a / any yoghurt?',
    options: ['a', 'any'],
    correct: 'any',
  },
  {
    q: '6. There is any / no cake.',
    options: ['any', 'no'],
    correct: 'no',
  },
  {
    type: 'text',
    sectionIntro: '4 Write the sports.',
    readingContextEndQIndex: 26,
    q: '1',
    correct: 'rugby',
    acceptedAnswers: ['rugby'],
    imageSrc: '/images/english/unit-test-2b-sports.jpg',
    imageAlt: 'Sports pictures',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '2',
    correct: 'karting',
    acceptedAnswers: ['karting', 'car racing', 'racing'],
    imageSrc: '/images/english/unit-test-2b-sports.jpg',
    imageAlt: 'Sports pictures',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '3',
    correct: 'judo',
    acceptedAnswers: ['judo'],
    imageSrc: '/images/english/unit-test-2b-sports.jpg',
    imageAlt: 'Sports pictures',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '4',
    correct: 'skateboarding',
    acceptedAnswers: ['skateboarding'],
    imageSrc: '/images/english/unit-test-2b-sports.jpg',
    imageAlt: 'Sports pictures',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '5',
    correct: 'windsurfing',
    acceptedAnswers: ['windsurfing'],
    imageSrc: '/images/english/unit-test-2b-sports.jpg',
    imageAlt: 'Sports pictures',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '6',
    correct: 'skiing',
    acceptedAnswers: ['skiing'],
    imageSrc: '/images/english/unit-test-2b-sports.jpg',
    imageAlt: 'Sports pictures',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '7',
    correct: 'cycling',
    acceptedAnswers: ['cycling'],
    imageSrc: '/images/english/unit-test-2b-sports.jpg',
    imageAlt: 'Sports pictures',
    imageLarge: true,
  },
  {
    sectionIntro: '5 Choose the correct options.',
    readingContextEndQIndex: 34,
    q: '1. a ______ pool',
    options: ['a) skating', 'b) swimming', 'c) golf'],
    correct: 'b) swimming',
  },
  {
    q: '2. a ______ track',
    options: ['a) karting', 'b) golf', 'c) football'],
    correct: 'a) karting',
  },
  {
    q: '3. a ______ court',
    options: ['a) boxing', 'b) basketball', 'c) skating'],
    correct: 'b) basketball',
  },
  {
    q: '4. a ______ rink',
    options: ['a) golf', 'b) swimming', 'c) skating'],
    correct: 'c) skating',
  },
  {
    q: '5. a ______ course',
    options: ['a) basketball', 'b) golf', 'c) skating'],
    correct: 'b) golf',
  },
  {
    q: '6. a ______ ring',
    options: ['a) boxing', 'b) basketball', 'c) karting'],
    correct: 'a) boxing',
  },
  {
    q: '7. ______ go',
    options: ['a) cycling', 'b) gymnastics', 'c) tennis'],
    correct: 'a) cycling',
  },
  {
    q: '8. ______ do',
    options: ['a) basketball', 'b) athletics', 'c) swimming'],
    correct: 'b) athletics',
  },
  {
    type: 'text',
    sectionIntro: `6 Label the picture with words from the box.
cake • cream • lettuce • mushrooms • olive oil • pears`,
    readingContextEndQIndex: 39,
    q: '1',
    correct: 'mushrooms',
    acceptedAnswers: ['mushrooms'],
    imageSrc: '/images/english/unit-test-2b-fridge.jpg',
    imageAlt: 'Fridge picture',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '2',
    correct: 'pears',
    acceptedAnswers: ['pears'],
    imageSrc: '/images/english/unit-test-2b-fridge.jpg',
    imageAlt: 'Fridge picture',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '3',
    correct: 'olive oil',
    acceptedAnswers: ['olive oil'],
    imageSrc: '/images/english/unit-test-2b-fridge.jpg',
    imageAlt: 'Fridge picture',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '4',
    correct: 'cake',
    acceptedAnswers: ['cake'],
    imageSrc: '/images/english/unit-test-2b-fridge.jpg',
    imageAlt: 'Fridge picture',
    imageLarge: true,
  },
  {
    type: 'text',
    q: '5',
    correct: 'lettuce',
    acceptedAnswers: ['lettuce'],
    imageSrc: '/images/english/unit-test-2b-fridge.jpg',
    imageAlt: 'Fridge picture',
    imageLarge: true,
  },
  {
    type: 'text',
    sectionIntro: `7 Complete the conversations with words from the box.
about • boring • great • How • idea • joking • Let's • shall • visiting • Why

A
Liz: What shall we do this weekend?
Tim: 1 ________ about 2 ________ a museum?
Liz: No, that's a bit 3 ________.
4 ________ go ice-skating.
Tim: You're 5 ________!

B
Jamie: 6 ________ don't we go out for a snack?
Alex: That's a 7 ________ idea.
Where 8 ________ we go?
Jamie: How 9 ________ that new pizza place?
Alex: Good 10 ________!`,
    readingContextEndQIndex: 49,
    q: '1. Tim: ________ about visiting a museum?',
    correct: 'How',
    acceptedAnswers: ['How', 'how'],
  },
  {
    type: 'text',
    q: '2. Tim: How about ________ a museum?',
    correct: 'visiting',
    acceptedAnswers: ['visiting'],
  },
  {
    type: 'text',
    q: "3. Liz: No, that's a bit ________.",
    correct: 'boring',
    acceptedAnswers: ['boring'],
  },
  {
    type: 'text',
    q: '4. ________ go ice-skating.',
    correct: "Let's",
    acceptedAnswers: ["Let's", 'Lets', "let's", 'lets'],
  },
  {
    type: 'text',
    q: "5. Tim: You're ________!",
    correct: 'joking',
    acceptedAnswers: ['joking'],
  },
  {
    type: 'text',
    q: "6. Jamie: ________ don't we go out for a snack?",
    correct: 'Why',
    acceptedAnswers: ['Why', 'why'],
  },
  {
    type: 'text',
    q: "7. Alex: That's a ________ idea.",
    correct: 'great',
    acceptedAnswers: ['great'],
  },
  {
    type: 'text',
    q: '8. Alex: Where ________ we go?',
    correct: 'shall',
    acceptedAnswers: ['shall'],
  },
  {
    type: 'text',
    q: '9. Jamie: How ________ that new pizza place?',
    correct: 'about',
    acceptedAnswers: ['about'],
  },
  {
    type: 'text',
    q: '10. Alex: Good ________!',
    correct: 'idea',
    acceptedAnswers: ['idea'],
  },
];

/**
 * English 6 – 3b You’ve got a lot of luggage!
 * Grammar: much / many / a lot of / a few / a little
 * Vocabulary + spelling; permission (can / could / may)
 */
export const ENGLISH_6_UNIT_3B_LUGGAGE_QUESTIONS = [
  {
    q: '1. Choose the correct option: She’s got ___ T-shirts and dresses.',
    options: ['A) a little', 'B) much', 'C) a lot of', 'D) a'],
    correct: 'C) a lot of',
  },
  {
    q: '2. Choose the correct option: How ___ pairs of shoes has she got?',
    options: ['A) many', 'B) a little', 'C) much', 'D) lot'],
    correct: 'A) many',
  },
  {
    q: '3. Choose the correct option: She hasn’t got ___ shoes.',
    options: ['A) much', 'B) many', 'C) a little', 'D) a lot'],
    correct: 'B) many',
  },
  {
    q: '4. Choose the correct option: She’s got ___ magazines to read on the plane.',
    options: ['A) a little', 'B) much', 'C) many of', 'D) a few'],
    correct: 'D) a few',
  },
  {
    q: '5. Choose the correct option: How ___ money has she got?',
    options: ['A) many', 'B) a few', 'C) lots', 'D) much'],
    correct: 'D) much',
  },
  {
    q: '6. Choose the correct option: We haven’t got ___ time. Hurry up!',
    options: ['A) much', 'B) a few', 'C) many', 'D) lots'],
    correct: 'A) much',
  },
  {
    q: '7. Which sentence is correct?',
    options: [
      'A) There isn’t many space.',
      'B) There aren’t much books.',
      'C) There is many space.',
      'D) There isn’t much space.',
    ],
    correct: 'D) There isn’t much space.',
  },
  {
    q: '8. Which sentence is correct?',
    options: [
      'A) Are there many books?',
      'B) Are there much books?',
      'C) Is there many books?',
      'D) How much books are there?',
    ],
    correct: 'A) Are there many books?',
  },
  {
    q: '9. Which word is uncountable?',
    options: ['A) luggage', 'B) book', 'C) shoe', 'D) magazine'],
    correct: 'A) luggage',
  },
  {
    q: '10. Which word is countable?',
    options: ['A) furniture', 'B) traffic', 'C) money', 'D) rucksack'],
    correct: 'D) rucksack',
  },
  {
    type: 'matching',
    q: '11. Match each uncountable noun with a countable example from the lesson.',
    pairs: [
      ['food', 'a pear'],
      ['furniture', 'a table'],
      ['homework', 'an exercise'],
      ['luggage', 'a rucksack'],
      ['money', 'a £5 note'],
      ['music', 'an MP3 file'],
      ['rubbish', 'a dirty plastic bottle'],
      ['time', 'a minute'],
      ['traffic', 'a car'],
    ],
  },
  {
    q: '12. Which uncountable noun from the lesson list has NO countable pair (a–i)?',
    options: ['A) food', 'B) space', 'C) luggage', 'D) music'],
    correct: 'B) space',
  },
  {
    type: 'text',
    q: '13. Complete: I’ve got ___ ___ tonight: six exercises and an English project. (a lot of + word from the box)',
    correct: 'a lot of homework',
    acceptedAnswers: ['a lot of homework', 'lots of homework'],
  },
  {
    type: 'text',
    q: '14. Complete: Are there ___ ___ on the road at 5 a.m.?',
    correct: 'many cars',
    acceptedAnswers: ['many cars'],
  },
  {
    type: 'text',
    q: '15. Complete: I usually read magazines. I haven’t got ___ ___.',
    correct: 'many books',
    acceptedAnswers: ['many books'],
  },
  {
    type: 'text',
    q: '16. Complete: I love films. I’ve got ___ ___ at home: about forty.',
    correct: 'a lot of DVDs',
    acceptedAnswers: ['a lot of DVDs', 'a lot of dvds', 'lots of DVDs', 'lots of dvds'],
  },
  {
    type: 'text',
    q: '17. Complete: There’s ___ ___ in the fridge, but not much.',
    correct: 'a little food',
    acceptedAnswers: ['a little food'],
  },
  {
    type: 'text',
    q: '18. Complete: I think the programme begins in ___ ___.',
    correct: 'a few minutes',
    acceptedAnswers: ['a few minutes'],
  },
  {
    type: 'text',
    q: '19. Complete: Hurry up. We haven’t got ___ ___.',
    correct: 'much time',
    acceptedAnswers: ['much time'],
  },
  {
    type: 'text',
    q: '20. Complete: Is there ___ ___ in your bedroom? No, just a bed and a wardrobe.',
    correct: 'much furniture',
    acceptedAnswers: ['much furniture'],
  },
  {
    q: '21. Choose the best way to ask permission:',
    options: [
      'A) Can / Could / May I use your laptop?',
      'B) You give me your laptop.',
      'C) I use your laptop now.',
      'D) Must I use your laptop?',
    ],
    correct: 'A) Can / Could / May I use your laptop?',
  },
  {
    q: '22. Choose a polite positive reply to “Can I sit here?”',
    options: [
      'A) Sorry, but someone’s sitting there.',
      'B) Yes, of course. / Sure. / No problem!',
      'C) Actually, there isn’t much space.',
      'D) You can’t never sit.',
    ],
    correct: 'B) Yes, of course. / Sure. / No problem!',
  },
  {
    type: 'text',
    q: '23. Spelling: Unscramble → gugelag (bag(s) you take on a trip)',
    correct: 'luggage',
    acceptedAnswers: ['luggage'],
  },
  {
    type: 'text',
    q: '24. Spelling: Unscramble → runifteuf (tables, chairs, beds…)',
    correct: 'furniture',
    acceptedAnswers: ['furniture'],
  },
  {
    type: 'text',
    q: '25. Spelling: Unscramble → ckasruck (a bag you wear on your back)',
    correct: 'rucksack',
    acceptedAnswers: ['rucksack'],
  },
  {
    type: 'text',
    q: '26. Spelling: Unscramble → fiactfr (cars on the road)',
    correct: 'traffic',
    acceptedAnswers: ['traffic'],
  },
  {
    type: 'text',
    q: '27. Spelling: Unscramble → bishbru (things you throw away)',
    correct: 'rubbish',
    acceptedAnswers: ['rubbish'],
  },
  {
    type: 'text',
    q: '28. Spelling: Write the word for „домашна работа“.',
    correct: 'homework',
    acceptedAnswers: ['homework'],
  },
  {
    type: 'text',
    q: '29. Spelling: Write the plural of “shoe”.',
    correct: 'shoes',
    acceptedAnswers: ['shoes'],
  },
  {
    type: 'text',
    q: '30. Write one countable noun for the uncountable noun “money”.',
    correct: 'a £5 note',
    acceptedAnswers: [
      'a £5 note',
      'a 5 pound note',
      'a five-pound note',
      'a coin',
      'coins',
      'a note',
      'a pound',
      'pounds',
      'a dollar',
      'dollars',
      'a euro',
      'euros',
    ],
  },
];

/**
 * English 6 – 3b You’ve got a lot of luggage! (workbook / practice)
 * Vocabulary matching, corrections, picture sentences, ask permission.
 */
export const ENGLISH_6_UNIT_3B_LUGGAGE_PRACTICE_QUESTIONS = [
  {
    type: 'matching',
    q: '1. Match the uncountable nouns with the examples.',
    pairs: [
      ['food', 'beans, meat'],
      ['time', 'hours, minutes'],
      ['traffic', 'lorries, cars'],
      ['rubbish', 'broken glass, bits of paper'],
      ['furniture', 'armchair, table'],
      ['homework', 'exercises, projects'],
      ['luggage', 'suitcases, backpacks'],
      ['money', 'pounds, coins'],
      ['music', 'songs, CDs'],
    ],
  },
  {
    type: 'text',
    q: '2. Complete: Lots of cars create lots of ______.',
    correct: 'traffic',
    acceptedAnswers: ['traffic'],
  },
  {
    type: 'text',
    q: '3. Complete: Hurry! We haven’t got much ______!',
    correct: 'time',
    acceptedAnswers: ['time'],
  },
  {
    type: 'text',
    q: '4. Complete: Throw your ______ in the bin.',
    correct: 'rubbish',
    acceptedAnswers: ['rubbish'],
  },
  {
    type: 'text',
    q: '5. Complete: I need a sofa and other ______ for my house.',
    correct: 'furniture',
    acceptedAnswers: ['furniture'],
  },
  {
    type: 'text',
    q: '6. Complete: I love ______, but I haven’t got many CDs.',
    correct: 'music',
    acceptedAnswers: ['music'],
  },
  {
    type: 'text',
    q: '7. Complete: My teacher gave me a lot of ______.',
    correct: 'homework',
    acceptedAnswers: ['homework'],
  },
  {
    type: 'text',
    q: '8. Complete: I can’t carry this ______; it’s heavy.',
    correct: 'luggage',
    acceptedAnswers: ['luggage'],
  },
  {
    type: 'text',
    q: '9. Correct the sentence: We haven’t got many homework to do.',
    correct: "We haven't got much homework to do.",
    acceptedAnswers: [
      "We haven't got much homework to do.",
      'We have not got much homework to do.',
      "We don't have much homework to do.",
      'We do not have much homework to do.',
    ],
  },
  {
    type: 'text',
    q: '10. Correct the sentence: How much bedrooms are there?',
    correct: 'How many bedrooms are there?',
    acceptedAnswers: ['How many bedrooms are there?', 'How many bedrooms are there'],
  },
  {
    type: 'text',
    q: '11. Correct the sentence: I’ve only got a few space in my bedroom.',
    correct: "I've only got a little space in my bedroom.",
    acceptedAnswers: [
      "I've only got a little space in my bedroom.",
      'I have only got a little space in my bedroom.',
      "I've got only a little space in my bedroom.",
    ],
  },
  {
    type: 'text',
    q: '12. Correct the sentence: We haven’t got many furniture.',
    correct: "We haven't got much furniture.",
    acceptedAnswers: [
      "We haven't got much furniture.",
      'We have not got much furniture.',
      "We don't have much furniture.",
    ],
  },
  {
    type: 'text',
    q: '13. Correct the sentence: I’ve only got a little CDs.',
    correct: "I've only got a few CDs.",
    acceptedAnswers: [
      "I've only got a few CDs.",
      'I have only got a few CDs.',
      "I've got only a few CDs.",
      "I've only got a few CD's.",
    ],
  },
  {
    type: 'text',
    q: '14. Correct the sentence: He hasn’t got much friends.',
    correct: "He hasn't got many friends.",
    acceptedAnswers: [
      "He hasn't got many friends.",
      'He has not got many friends.',
      "He doesn't have many friends.",
    ],
  },
  {
    type: 'text',
    q: '15. Picture (chips/food): There are a lot of ______.',
    correct: 'chips',
    acceptedAnswers: ['chips', 'There are a lot of chips.', 'There are a lot of chips'],
  },
  {
    type: 'text',
    q: '16. Picture (chips/food): There is a lot of ______.',
    correct: 'food',
    acceptedAnswers: ['food', 'There is a lot of food.', 'There is a lot of food'],
  },
  {
    type: 'text',
    q: '17. Picture (train 09:58 → 10:00): There are only ______ minutes. (a few / a little)',
    correct: 'a few',
    acceptedAnswers: [
      'a few',
      'a few minutes',
      'There are only a few minutes.',
      'There are only a few minutes',
    ],
  },
  {
    type: 'text',
    q: '18. Picture (train): There is only ______ time. (a few / a little)',
    correct: 'a little',
    acceptedAnswers: [
      'a little',
      'a little time',
      'There is only a little time.',
      'There is only a little time',
    ],
  },
  {
    type: 'text',
    q: '19. Picture (tourist): There are a lot of ______.',
    correct: 'suitcases',
    acceptedAnswers: [
      'suitcases',
      'There are a lot of suitcases.',
      'There are a lot of suitcases',
      'backpacks',
      'suitcases and backpacks',
    ],
  },
  {
    type: 'text',
    q: '20. Picture (tourist): There is a lot of ______.',
    correct: 'luggage',
    acceptedAnswers: ['luggage', 'There is a lot of luggage.', 'There is a lot of luggage'],
  },
  {
    type: 'text',
    q: '21. Rewrite with MAY: Can I use your computer? → ______ I use your computer?',
    correct: 'May',
    acceptedAnswers: ['May', 'May I use your computer?', 'May I use your computer'],
  },
  {
    type: 'text',
    q: "22. Rewrite with BUT: Actually, I need to use it. → I'm ______ ______ I need to use it.",
    correct: 'sorry, but',
    acceptedAnswers: ['sorry, but', 'sorry but', "I'm sorry, but", "I'm sorry but"],
  },
  {
    type: 'text',
    q: '23. Rewrite with RIGHT: Can I have something to eat? → Is it all ______ if I have something to eat?',
    correct: 'right',
    acceptedAnswers: [
      'right',
      'Is it all right if I have something to eat?',
      'Is it all right if I have something to eat',
      'all right',
    ],
  },
  {
    type: 'text',
    q: '24. Rewrite with COURSE: Sure. → Yes, of ______.',
    correct: 'course',
    acceptedAnswers: ['course', 'of course', 'Yes, of course.', 'Yes, of course'],
  },
  {
    type: 'text',
    q: '25. Rewrite with OK: Can I watch TV before I do my homework? → Is it ______ if I watch TV before I do my homework?',
    correct: 'OK',
    acceptedAnswers: [
      'OK',
      'ok',
      'Okay',
      'okay',
      'Is it OK if I watch TV before I do my homework?',
      'Is it ok if I watch TV before I do my homework?',
    ],
  },
  {
    type: 'text',
    q: '26. Rewrite with PROBLEM: Sure. → Yes, no ______!',
    correct: 'problem',
    acceptedAnswers: ['problem', 'no problem', 'Yes, no problem!', 'Yes, no problem'],
  },
  {
    type: 'text',
    q: '27. Dialogue: Mum, ______ I stay out a bit later tonight?',
    correct: 'can',
    acceptedAnswers: ['can', 'could', 'may', 'Can', 'Could', 'May'],
  },
  {
    type: 'text',
    q: "28. Dialogue: I'm sorry, ______ you've got exams and you need to study.",
    correct: 'but',
    acceptedAnswers: ['but'],
  },
  {
    type: 'text',
    q: '29. Dialogue: ______ it all right if I sit here?',
    correct: 'Is',
    acceptedAnswers: ['Is', 'is'],
  },
  {
    type: 'text',
    q: '30. Dialogue: Is it all ______ if I sit here?',
    correct: 'right',
    acceptedAnswers: ['right'],
  },
  {
    type: 'text',
    q: '31. Dialogue: Of ______.',
    correct: 'course',
    acceptedAnswers: ['course', 'Of course', 'of course'],
  },
  {
    type: 'text',
    q: '32. Dialogue: Is it OK ______ I use your phone?',
    correct: 'if',
    acceptedAnswers: ['if', 'If'],
  },
  {
    type: 'text',
    q: '33. Dialogue: Yes, no ______.',
    correct: 'problem',
    acceptedAnswers: ['problem', 'no problem'],
  },
  {
    type: 'text',
    q: '34. Dialogue: ______ I come in?',
    correct: 'Can',
    acceptedAnswers: ['Can', 'Could', 'May', 'can', 'could', 'may'],
  },
  {
    type: 'text',
    q: "35. Dialogue: ______, it's a bit difficult at the moment.",
    correct: 'Sorry',
    acceptedAnswers: ['Sorry', 'sorry'],
  },
  {
    type: 'text',
    q: "36. Dialogue: Sorry, it's a ______ difficult at the moment.",
    correct: 'bit',
    acceptedAnswers: ['bit'],
  },
  {
    q: '37. Choose the correct sentence:',
    options: [
      'A) I’ve got much money.',
      'B) I’ve got a lot of money.',
      'C) How many money have you got?',
      'D) There aren’t much cars.',
    ],
    correct: 'B) I’ve got a lot of money.',
  },
  {
    q: '38. Choose the correct question:',
    options: [
      'A) How many money have you got?',
      'B) How much moneys have you got?',
      'C) How much money have you got?',
      'D) How many moneys have you got?',
    ],
    correct: 'C) How much money have you got?',
  },
  {
    q: '39. a few is used with ______ nouns in affirmative sentences.',
    options: ['A) uncountable', 'B) countable', 'C) only money', 'D) only time'],
    correct: 'B) countable',
  },
  {
    q: '40. a little is used with ______ nouns in affirmative sentences.',
    options: ['A) countable', 'B) plural only', 'C) uncountable', 'D) people only'],
    correct: 'C) uncountable',
  },
];

/**
 * 6. клас – упражнения към урока за степенуване на прилагателните.
 * Верните форми са по правилото, не по грешно попълнените редове в тетрадката.
 */
export const ENGLISH_6_STEPENUVANE_QUESTIONS = [
  {
    type: 'text',
    sectionIntro:
      '1 Label the parts of the house. The numbers match the picture in the book.',
    readingContextEndQIndex: 8,
    q: '1. The covering on top of the house.',
    correct: 'roof',
    acceptedAnswers: ['roof', 'the roof'],
  },
  {
    type: 'text',
    q: '2. The pipe on the roof.',
    correct: 'chimney',
    acceptedAnswers: ['chimney', 'the chimney'],
  },
  {
    type: 'text',
    q: '3. The room at the top where someone works.',
    correct: 'study',
    acceptedAnswers: ['study', 'the study'],
  },
  {
    type: 'text',
    q: '4. The place with a railing outside an upstairs room.',
    correct: 'balcony',
    acceptedAnswers: ['balcony', 'the balcony'],
  },
  {
    type: 'text',
    q: '5. The space upstairs, next to the top of the stairs.',
    correct: 'landing',
    acceptedAnswers: ['landing', 'the landing'],
  },
  {
    type: 'text',
    q: '6. The long wooden barrier in the garden.',
    correct: 'fence',
    acceptedAnswers: ['fence', 'the fence'],
  },
  {
    type: 'text',
    q: '7. The steps between the floors.',
    correct: 'stairs',
    acceptedAnswers: ['stairs', 'the stairs'],
  },
  {
    type: 'text',
    q: '8. The small door in the fence.',
    correct: 'gate',
    acceptedAnswers: ['gate', 'the gate'],
  },
  {
    type: 'text',
    q: '9. The room under the house.',
    correct: 'basement',
    acceptedAnswers: ['basement', 'the basement'],
  },
  {
    type: 'text',
    sectionIntro: '2 Complete the words. One letter in each space.',
    readingContextEndQIndex: 18,
    q: '10. It is a room where someone works. s _ _ _ y',
    correct: 'study',
    acceptedAnswers: ['study'],
  },
  {
    type: 'text',
    q: '11. It is the room at the top of a house. l _ _ t',
    correct: 'loft',
    acceptedAnswers: ['loft'],
  },
  {
    type: 'text',
    q: '12. It keeps food cold. f r _ _ g e',
    correct: 'fridge',
    acceptedAnswers: ['fridge'],
  },
  {
    type: 'text',
    q: '13. You can look at yourself in this. m _ _ _ _ r',
    correct: 'mirror',
    acceptedAnswers: ['mirror'],
  },
  {
    type: 'text',
    q: '14. You put your clothes in this. w _ _ _ _ _ _ e',
    correct: 'wardrobe',
    acceptedAnswers: ['wardrobe'],
  },
  {
    type: 'text',
    q: '15. Two or three people can sit on it. s _ _ a',
    correct: 'sofa',
    acceptedAnswers: ['sofa'],
  },
  {
    type: 'text',
    q: '16. Bedrooms are often here. u _ _ _ _ _ _ s',
    correct: 'upstairs',
    acceptedAnswers: ['upstairs'],
  },
  {
    type: 'text',
    q: '17. You close these in the evening and open them in the morning. c _ _ _ _ _ _ s',
    correct: 'curtains',
    acceptedAnswers: ['curtains'],
  },
  {
    type: 'text',
    q: '18. In some rooms, people have this on the floor. c _ _ _ _ t',
    correct: 'carpet',
    acceptedAnswers: ['carpet'],
  },
  {
    type: 'text',
    q: '19. A room has four walls, a floor and this. c _ _ _ _ _ g',
    correct: 'ceiling',
    acceptedAnswers: ['ceiling'],
  },
  {
    type: 'text',
    sectionIntro: '3 Complete with the correct form of the adjective in brackets.',
    readingContextEndQIndex: 28,
    q: "20. Our house is ______ (old) than most of my friends' houses.",
    correct: 'older',
    acceptedAnswers: ['older'],
  },
  {
    type: 'text',
    q: '21. … but it is ______ (big) too.',
    correct: 'bigger',
    acceptedAnswers: ['bigger'],
  },
  {
    type: 'text',
    q: '22. The ______ (good) thing about it is my balcony.',
    correct: 'best',
    acceptedAnswers: ['best'],
  },
  {
    type: 'text',
    q: '23. My bedroom is the ______ (small) bedroom in the house.',
    correct: 'smallest',
    acceptedAnswers: ['smallest'],
  },
  {
    type: 'text',
    q: '24. The basement is ______ (good) than the loft.',
    correct: 'better',
    acceptedAnswers: ['better'],
  },
  {
    type: 'text',
    q: '25. … because it is ______ (clean).',
    correct: 'cleaner',
    acceptedAnswers: ['cleaner'],
  },
  {
    type: 'text',
    q: '26. … and it is ______ (easy) to get to.',
    correct: 'easier',
    acceptedAnswers: ['easier'],
  },
  {
    type: 'text',
    q: '27. The ______ (bad) thing about the house is that it is cold in the winter.',
    correct: 'worst',
    acceptedAnswers: ['worst'],
  },
  {
    type: 'text',
    q: '28. The ______ (cold) room is my bedroom.',
    correct: 'coldest',
    acceptedAnswers: ['coldest'],
  },
  {
    type: 'text',
    q: '29. I do my homework in the kitchen because it is ______ (warm) than my bedroom.',
    correct: 'warmer',
    acceptedAnswers: ['warmer'],
  },
  {
    type: 'text',
    sectionIntro: '4 Use the prompts to write sentences.',
    readingContextEndQIndex: 36,
    q: '30. My bedroom / big / bedroom in the house',
    correct: 'My bedroom is the biggest bedroom in the house.',
    acceptedAnswers: [
      'My bedroom is the biggest bedroom in the house.',
      'My bedroom is the biggest bedroom in the house',
    ],
  },
  {
    type: 'text',
    q: "31. It / big / my parents' room",
    correct: "It's bigger than my parents' room.",
    acceptedAnswers: [
      "It's bigger than my parents' room.",
      "It's bigger than my parents' room",
      "It is bigger than my parents' room.",
      "It is bigger than my parents' room",
      "It's bigger than my parents room.",
      "It is bigger than my parents room.",
    ],
  },
  {
    type: 'text',
    q: '32. The armchair / comfortable / chair in the living room',
    correct: 'The armchair is the most comfortable chair in the living room.',
    acceptedAnswers: [
      'The armchair is the most comfortable chair in the living room.',
      'The armchair is the most comfortable chair in the living room',
    ],
  },
  {
    type: 'text',
    q: '33. It / comfortable / the sofa',
    correct: "It's more comfortable than the sofa.",
    acceptedAnswers: [
      "It's more comfortable than the sofa.",
      "It's more comfortable than the sofa",
      'It is more comfortable than the sofa.',
      'It is more comfortable than the sofa',
    ],
  },
  {
    type: 'text',
    q: '34. The loft / dark / the basement',
    correct: 'The loft is darker than the basement.',
    acceptedAnswers: [
      'The loft is darker than the basement.',
      'The loft is darker than the basement',
    ],
  },
  {
    type: 'text',
    q: '35. The basement / cold / the loft',
    correct: 'The basement is colder than the loft.',
    acceptedAnswers: [
      'The basement is colder than the loft.',
      'The basement is colder than the loft',
    ],
  },
  {
    type: 'text',
    q: '36. The washing machine / useful / the dishwasher',
    correct: 'The washing machine is more useful than the dishwasher.',
    acceptedAnswers: [
      'The washing machine is more useful than the dishwasher.',
      'The washing machine is more useful than the dishwasher',
    ],
  },
  {
    type: 'text',
    q: "37. The / useful thing I've got is my computer",
    correct: "The most useful thing I've got is my computer.",
    acceptedAnswers: [
      "The most useful thing I've got is my computer.",
      "The most useful thing I've got is my computer",
      'The most useful thing I have got is my computer.',
      'The most useful thing I have got is my computer',
      'The most useful thing I have is my computer.',
      'The most useful thing I have is my computer',
    ],
  },
  {
    type: 'text',
    sectionIntro: `5 Write sentences. Living room 25 m², bedroom 20 m², kitchen 15 m². Fridge £250, cooker £420, dishwasher £370. DVD player – good, computer – great, CD player – not good.`,
    readingContextEndQIndex: 45,
    q: '38. The living room / room in the house',
    correct: 'The living room is the biggest room in the house.',
    acceptedAnswers: [
      'The living room is the biggest room in the house.',
      'The living room is the biggest room in the house',
    ],
  },
  {
    type: 'text',
    q: '39. The bedroom / the kitchen',
    correct: 'The bedroom is bigger than the kitchen.',
    acceptedAnswers: [
      'The bedroom is bigger than the kitchen.',
      'The bedroom is bigger than the kitchen',
    ],
  },
  {
    type: 'text',
    q: '40. The kitchen / the bedroom',
    correct: 'The kitchen is smaller than the bedroom.',
    acceptedAnswers: [
      'The kitchen is smaller than the bedroom.',
      'The kitchen is smaller than the bedroom',
    ],
  },
  {
    type: 'text',
    q: '41. The cooker / the dishwasher',
    correct: 'The cooker is more expensive than the dishwasher.',
    acceptedAnswers: [
      'The cooker is more expensive than the dishwasher.',
      'The cooker is more expensive than the dishwasher',
    ],
  },
  {
    type: 'text',
    q: '42. The cooker / fitting in the house',
    correct: 'The cooker is the most expensive fitting in the house.',
    acceptedAnswers: [
      'The cooker is the most expensive fitting in the house.',
      'The cooker is the most expensive fitting in the house',
    ],
  },
  {
    type: 'text',
    q: '43. The fridge / the dishwasher',
    correct: 'The fridge is cheaper than the dishwasher.',
    acceptedAnswers: [
      'The fridge is cheaper than the dishwasher.',
      'The fridge is cheaper than the dishwasher',
    ],
  },
  {
    type: 'text',
    q: '44. The computer / the DVD player',
    correct: 'The computer is better than the DVD player.',
    acceptedAnswers: [
      'The computer is better than the DVD player.',
      'The computer is better than the DVD player',
    ],
  },
  {
    type: 'text',
    q: '45. The CD player / the DVD player',
    correct: 'The CD player is worse than the DVD player.',
    acceptedAnswers: [
      'The CD player is worse than the DVD player.',
      'The CD player is worse than the DVD player',
    ],
  },
  {
    type: 'text',
    q: '46. The computer / thing in my bedroom',
    correct: 'The computer is the best thing in my bedroom.',
    acceptedAnswers: [
      'The computer is the best thing in my bedroom.',
      'The computer is the best thing in my bedroom',
    ],
  },
];
