/** Articles about language learning in general (see build-articles.cjs). */
module.exports = [
  {
    slug: 'cefr-levels-explained',
    topic: 'Learning tips',
    title: 'A1, A2, B1, B2, C1, C2: the language levels (CEFR) explained',
    description: 'What each CEFR level means in practice, what you can do at A1 to C2, how many hours each level roughly takes and which level you need for work or study.',
    intro: 'The Common European Framework of Reference (CEFR) describes language ability in six levels. Course books, exams, employers and universities all use it. Here is what the levels mean in real life.',
    body: `
<h2>The six levels</h2>
<table><thead><tr><th>Level</th><th>Name</th><th>What you can do</th></tr></thead><tbody>
<tr><td>A1</td><td>Beginner</td><td>Introduce yourself, ask simple questions, understand slow, clear speech about everyday things.</td></tr>
<tr><td>A2</td><td>Elementary</td><td>Talk about your daily life, shop, order, describe your past in simple sentences.</td></tr>
<tr><td>B1</td><td>Intermediate</td><td>Handle most travel situations, talk about experiences, plans and opinions, follow the main points of clear speech.</td></tr>
<tr><td>B2</td><td>Upper intermediate</td><td>Discuss many topics fluently, understand TV and films, work in the language with some effort.</td></tr>
<tr><td>C1</td><td>Advanced</td><td>Use the language flexibly for work and study, understand implicit meaning, write well-structured texts.</td></tr>
<tr><td>C2</td><td>Proficient</td><td>Understand virtually everything, express yourself precisely with fine shades of meaning.</td></tr>
</tbody></table>

<h2>How long does each level take?</h2>
<p>Commonly quoted estimates (for example from Cambridge for English) speak of roughly <b>180–200 guided learning hours to reach A2</b>, <b>350–400 for B1</b>, <b>500–600 for B2</b>, <b>700–800 for C1</b> and about <b>1,000–1,200 for C2</b> – counted from zero. For languages far from your own (for English speakers: Russian, Arabic, Japanese), plan considerably more.</p>

<h2>Which level do you need?</h2>
<ul>
<li><b>Travel:</b> A2 makes trips much more enjoyable.</li>
<li><b>Living in a country, citizenship:</b> often B1 (for example for German citizenship).</li>
<li><b>Work:</b> B2 for most office jobs, C1 for jobs that are mainly about communication.</li>
<li><b>University:</b> usually B2–C1 (for German universities, DSH-2 or TestDaF 4 – roughly C1).</li>
</ul>

<h2>The plateau at B1</h2>
<p>Many learners stall between B1 and B2: you can “survive”, so the pressure disappears. The way out is precise grammar (subjunctive, connectors, nuances) and a lot of real input. That is why the GrammarBay courses go all the way to C1 and C2 with topics like hedging, register and reading between the lines.</p>`,
    links: ['german/index', 'english/index', 'spanish/index', 'french/index'],
    faq: [
      ['What does B1 mean?', 'B1 is the intermediate level: you can handle everyday situations, talk about experiences and plans and give simple opinions.'],
      ['Is B2 fluent?', 'B2 is often called “independent user” – you can talk fluently about many topics, but still make mistakes and miss nuances.'],
      ['Which level do I need to study in Germany?', 'Usually C1, proven for example with DSH-2, TestDaF (TDN 4) or Goethe C1.'],
    ],
  },
  {
    slug: 'how-to-remember-vocabulary',
    topic: 'Learning tips',
    title: 'How to remember vocabulary: spaced repetition and 7 proven techniques',
    description: 'Why you forget new words, how spaced repetition beats the forgetting curve and 7 techniques that make vocabulary stick – backed by memory research.',
    intro: 'You learn 20 new words, and three days later 15 are gone. That is not a lack of talent – it is how memory works. The good news: memory research tells us exactly how to fix it.',
    body: `
<h2>The forgetting curve</h2>
<p>In the 1880s, Hermann Ebbinghaus measured how quickly we forget: without review, a large part of new material is lost within a day or two. Every time you successfully recall something, however, the memory lasts longer than before.</p>

<h2>Spaced repetition</h2>
<p>The solution is to review each word <b>just before you would forget it</b>: after one day, then three days, then a week, then a month. Words you know well come back rarely; difficult words come back often. Apps can calculate these intervals for you.</p>

<h2>7 techniques that work</h2>
<ol>
<li><b>Active recall instead of re-reading.</b> Cover the translation and try to produce the word. Effortful recall is what strengthens memory.</li>
<li><b>Learn words in sentences.</b> <i>Ich habe Hunger</i> is easier to remember – and to use – than <i>der Hunger</i>.</li>
<li><b>Learn nouns with their gender</b> (der/die/das, el/la, le/la).</li>
<li><b>Say words out loud.</b> Speaking and hearing adds a second memory route.</li>
<li><b>Use mnemonics for stubborn words.</b> Spanish <i>cansado</i> (tired) – “can't sit, so tired”.</li>
<li><b>Prioritise frequency.</b> The 1,000 most common words cover a large share of everyday texts. Learn those first.</li>
<li><b>Sleep.</b> Memory is consolidated during sleep – a short review before bed helps.</li>
</ol>

<h2>How many words a day?</h2>
<p>For most people, <b>10–15 new words a day</b> with consistent review is sustainable. That is over 3,500 words a year – enough for B2 vocabulary.</p>

<h2>How GrammarBay does it</h2>
<p>In the GrammarBay app, every word comes inside a sentence and a lesson. Your daily review automatically brings back what you are about to forget, and the vocabulary trainer shows which words are already in your long-term memory.</p>`,
    links: ['german/words-first-words', 'english/words-first-words', 'spanish/words-first-words', 'french/words-first-words'],
    faq: [
      ['What is spaced repetition?', 'A learning method that reviews material at increasing intervals – just before you would forget it – so that it moves into long-term memory.'],
      ['How many new words should I learn per day?', 'About 10–15 with regular review is sustainable for most learners.'],
    ],
  },
  {
    slug: 'why-grammar-first',
    topic: 'Learning tips',
    title: 'Do you need grammar to learn a language? Why grammar first works',
    description: 'Can you learn a language without grammar? What research says about explicit grammar, why adults benefit from rules and how to learn grammar without boredom.',
    intro: '“Children learn without grammar, so should you” is a popular claim. But adults are not children – and research shows that explicit grammar teaching helps adults learn faster.',
    body: `
<h2>Adults are not children</h2>
<p>Children have thousands of hours of input, caregivers who repeat everything and no fear of mistakes. Adults have limited time – but they have something children lack: the ability to understand patterns and rules. Using that ability is a shortcut.</p>

<h2>What research says</h2>
<p>Large reviews of second-language studies (for example Norris &amp; Ortega, 2000) found that <b>explicit instruction</b> – explaining a rule and practising it – leads to clearly better results than pure exposure, and the effects are lasting. The best results combine both: understand the rule, then use it in meaningful practice.</p>

<h2>Grammar is a tool, not the goal</h2>
<p>Grammar first does not mean memorising tables for months. It means: <b>one rule at a time, with many examples, immediately used in sentences</b>. A rule becomes useful when you can apply it without thinking.</p>

<h2>Signs that grammar is missing</h2>
<ul>
<li>You know many words but cannot build sentences.</li>
<li>You understand a lot but freeze when you need to speak.</li>
<li>You have been “stuck” at the same level for months.</li>
</ul>

<h2>The GrammarBay approach</h2>
<p>Every GrammarBay lesson follows the same pattern: a short rule, a pattern, examples, a tip – and then exercises where you build, choose, listen and translate. Rules are explained in your own language (English, German, Spanish or Russian), and the course is ordered so each rule builds on the last.</p>`,
    links: ['german/index', 'english/index', 'spanish/index', 'french/index', 'italian/index', 'russian/index'],
    faq: [
      ['Can you learn a language without grammar?', 'You can pick up a lot through input, but adults reach accuracy and fluency faster with explicit grammar combined with practice.'],
      ['Is grammar-first boring?', 'Not if each rule is short and immediately practised in sentences, games and listening exercises.'],
    ],
  },
  {
    slug: 'easiest-languages-for-english-speakers',
    topic: 'Choosing a language',
    title: 'The easiest languages for English speakers (and how long they take)',
    description: 'Which languages are easiest for English speakers? FSI difficulty categories, learning times and why Spanish, Dutch and Norwegian are quick wins.',
    intro: 'How hard a language is depends on your starting point. For English speakers, the US Foreign Service Institute (FSI) has published learning-time estimates for decades. Here is what they mean.',
    body: `
<h2>The FSI categories</h2>
<table><thead><tr><th>Category</th><th>Languages (examples)</th><th>Estimated class time</th></tr></thead><tbody>
<tr><td>I</td><td>Spanish, French, Italian, Portuguese, Dutch, Norwegian, Swedish</td><td>24–30 weeks (600–750 hours)</td></tr>
<tr><td>II</td><td>German, Indonesian, Swahili</td><td>36 weeks (about 900 hours)</td></tr>
<tr><td>III</td><td>Russian, Polish, Greek, Turkish, Hindi and many others</td><td>44 weeks (about 1,100 hours)</td></tr>
<tr><td>IV</td><td>Arabic, Chinese, Japanese, Korean</td><td>88 weeks (about 2,200 hours)</td></tr>
</tbody></table>
<p>These numbers are for intensive full-time classes aiming at professional proficiency – but the ratios are useful for everyone.</p>

<h2>Why Spanish and Dutch are “easy”</h2>
<ul>
<li><b>Shared vocabulary:</b> thousands of words come from Latin/French (<i>información, posible</i>) or are Germanic cousins (<i>water, boek</i>).</li>
<li><b>Familiar sentence structure</b> – subject, verb, object.</li>
<li><b>Same alphabet</b> and spelling that is close to pronunciation (Spanish especially).</li>
</ul>

<h2>Why German is in category II</h2>
<p>German vocabulary is very close to English (<i>Haus, Hand, trinken</i>), but it has four cases, three genders and flexible word order. With a structured approach, these are learnable systems – not chaos.</p>

<h2>The real deciding factor: motivation</h2>
<p>A “hard” language you love will beat an “easy” one you don't care about. Choose the language connected to your life – family, partner, work, a country you want to live in.</p>
<p>GrammarBay has full courses for German, English, Spanish, French, Italian, Russian, Swiss German and many more, plus free grammar overviews for over 60 languages.</p>`,
    links: ['spanish/index', 'dutch/index', 'norwegian/index', 'german/index', 'russian/index', 'japanese/index'],
    faq: [
      ['What is the easiest language for English speakers?', 'According to the FSI, languages like Spanish, Dutch, Norwegian, Italian and Portuguese take the least time (Category I).'],
      ['Is German hard for English speakers?', 'The FSI places it in Category II (about 900 class hours). Vocabulary is close to English; cases and word order take practice.'],
    ],
  },
  {
    slug: 'learn-a-language-15-minutes-a-day',
    topic: 'Learning tips',
    title: 'Can you learn a language in 15 minutes a day? A routine that works',
    description: 'What 15 minutes of daily practice really achieves, how to split the time for maximum effect and how to build a habit that lasts.',
    intro: 'Most people don\'t fail at languages because they lack talent, but because they stop. Fifteen minutes a day is small enough to do every day – and that is exactly why it works.',
    body: `
<h2>What 15 minutes a day adds up to</h2>
<p>15 minutes × 365 days ≈ <b>90 hours a year</b>. That is roughly a full intensive course. Combined with some listening in “dead time” (commute, cooking), many learners reach A2 in a year and B1 in two.</p>

<h2>The perfect 15 minutes</h2>
<table><thead><tr><th>Minutes</th><th>Activity</th><th>Why</th></tr></thead><tbody>
<tr><td>0–4</td><td>Review</td><td>Bring back what you are about to forget.</td></tr>
<tr><td>4–12</td><td>One new lesson</td><td>One rule or word field, with active exercises.</td></tr>
<tr><td>12–15</td><td>Speak</td><td>Repeat sentences out loud or describe your day.</td></tr>
</tbody></table>

<h2>Making it a habit</h2>
<ul>
<li><b>Attach it to something you already do</b> – after the first coffee, on the train.</li>
<li><b>Never miss twice.</b> Missing one day is normal; two days starts a new habit.</li>
<li><b>Make it small on bad days.</b> One lesson is enough to keep the chain going.</li>
<li><b>Track your streak</b> – visible progress is motivating.</li>
</ul>

<h2>When 15 minutes isn't enough</h2>
<p>If you have an exam or a move abroad coming, add a second session or an hour of listening. But for long-term progress, consistency is more important than intensity.</p>
<p>GrammarBay lessons are designed for exactly this: one lesson takes a few minutes, your daily review is prepared for you, and the path shows how far you have come.</p>`,
    links: ['german/index', 'english/index', 'spanish/index'],
    faq: [
      ['Is 15 minutes a day enough to learn a language?', 'It is enough for steady progress – about 90 hours a year. For faster results, add listening or a second session.'],
      ['What is the best time of day to learn?', 'The time you can do it every day. A short review before sleep can also help memory consolidation.'],
    ],
  },
  {
    slug: 'speaking-a-language-confidently',
    topic: 'Learning tips',
    title: 'Afraid to speak? 8 ways to start speaking a foreign language',
    description: 'Why we freeze when speaking a new language and 8 practical steps – from shadowing to prepared phrases – to start speaking with confidence.',
    intro: 'You understand quite a lot, but when someone speaks to you, your mind goes blank. Speaking anxiety is extremely common – and it can be trained away step by step.',
    body: `
<h2>Why we freeze</h2>
<p>Speaking requires choosing words, grammar and pronunciation in real time. If these are not automatic, your working memory overloads – especially under stress. The solution is not more courage, but more automation.</p>

<h2>8 steps</h2>
<ol>
<li><b>Prepare your “survival phrases”</b>: <i>Can you repeat that? How do you say …? Slower, please.</i> They buy you time.</li>
<li><b>Talk to yourself.</b> Describe what you are doing while cooking. No audience, no stress.</li>
<li><b>Shadowing:</b> listen to a short sentence and repeat it immediately, copying rhythm and melody.</li>
<li><b>Learn chunks, not single words:</b> <i>Ich hätte gern …, Me gustaría …</i> – whole phrases come out faster.</li>
<li><b>Prepare typical conversations</b> – introducing yourself, small talk at work – and practise them out loud.</li>
<li><b>Record yourself</b> once a week. You will hear progress that you don't notice day to day.</li>
<li><b>Lower the stakes:</b> start with patient people – a tutor, a language exchange.</li>
<li><b>Accept mistakes as data.</b> Native speakers care about communication, not perfection.</li>
</ol>

<h2>The role of grammar</h2>
<p>Many speaking blocks are really grammar blocks: you don't know how to form the past tense, so you avoid the sentence. Learning core patterns well – and practising them until they are automatic – makes speaking much easier.</p>
<p>The GrammarBay app includes listening and speaking exercises, plus conversation lessons for real situations like phone calls, meetings and the doctor's office.</p>`,
    links: ['german/am-telefon', 'german/smalltalk-im-buro', 'english/small-talk-at-work', 'spanish/al-telefono', 'french/au-telephone'],
    faq: [
      ['How can I speak a foreign language without fear?', 'Automate key phrases and patterns first, practise alone (talking to yourself, shadowing), then move to low-stakes conversations.'],
      ['What is shadowing?', 'A technique where you listen to native audio and repeat it immediately, copying pronunciation, rhythm and intonation.'],
    ],
  },
];
