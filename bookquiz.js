/* The Study: 📚 book quizzes for Reading Stars. Added Dec 8, 2026.
   Dylan: "before he can log the book it asks him is he ready for a quiz on the book from yesterday. Not add it as another optional
   thing cause he'll just ignore it" / "If he passes he keeps his star, if he doesn't then he doesn't get the star".
   Loaded by reading.html and do.html (after science.js).
   - reading.html (his login): when a book here has a Reading Stars entry with no quiz result yet, My Reading Stars opens on
     "Are you ready for a quiz on …?" instead of his stars. Yes → do.html?a=book-<key>. Not yet → back to his day (the stars stay
     closed until he takes it).
   - do.html builds the quiz from here (id book-<key>, science.js quiz tool) and readingQuizDone writes the result onto the entry:
     right ≥ pass keeps the star, less takes it away. First finished try only.
   To add a book: one more entry below (title as typed on Reading Stars, the day it was read, pass, questions in the quiz format:
   question | choice | choice | answer // why).
   Dec 18, 2026: optional from: 'YYYY-MM-DD' = not added to his day before that date (school break). */
const BOOK_QUIZZES = [
  { key: 'pete-mars', title: 'Pete the Cat’s Mars Mission', day: '2026-12-07', pass: 2, questions: [
    'Who is stuck on Mars? | Marty | Grumpy Toad | Callie | Marty // Pete’s friend Marty is stuck on Mars, so Pete blasts off to rescue him!',
    'One wheel is still missing from Marty’s spaceship. How does Pete fix it? | He uses the wheel from his scooter. | He buys a new wheel at the store. | He makes a wheel out of a rock. | He uses the wheel from his scooter. // Pete shares the wheel from his own scooter. What a good friend!',
    'What do Pete and Marty do when the mission is done? | They eat a snack. | They go to sleep. | They play soccer. | They eat a snack. // When the ship is fixed, Pete and Marty celebrate with a snack.'
  ] },
  /* Dec 8, 2026: from his 📸 picture (11:25 AM). "Frankenkitty" by Maudie Powell-Tuck, illustrated by Mini Grey (Tiger Tales, 2026).
     Questions from the publisher's description and reviews: a stitched-together kitten in a haunted castle; everyone blames him for bad
     things; Olive rescues him from the cold and warms him on her lap by the fire. */
  { key: 'frankenkitty', title: 'Frankenkitty', day: '2026-12-08', pass: 2, questions: [
    'What is Frankenkitty? | a kitten stitched together from patches | a puppy with wings | a little gray mouse | a kitten stitched together from patches // Frankenkitty is a kitten sewn together from patches, like a little monster.',
    'Where does Frankenkitty live? | in a spooky castle | in a pet store | on a farm | in a spooky castle // He lives in a dark, haunted castle with ghosts and monsters.',
    'Who rescues Frankenkitty? | Olive | the skull | the cook | Olive // Olive saves him. She brings him in from the cold and cuddles him by the fire.'
  ] },
  /* Dec 10, 2026: from his 📸 picture (Wed 12/9, 1:15 PM). "Pete the Cat: I Love My White Shoes" by Eric Litwin, art by James Dean.
     Pete's new white shoes turn red (strawberries), blue (blueberries) and brown (mud), then the water washes them and they're wet;
     every time, he doesn't cry: he keeps walking along and singing his song. also = other names Dylan might type on Reading Stars. */
  { key: 'pete-shoes', title: 'Pete the Cat: I Love My White Shoes', also: ['I Love My White Shoes', 'Pete the Cat White Shoes', 'Pete the Cat'], day: '2026-12-09', pass: 2, questions: [
    'What does Pete step in that turns his shoes red? | strawberries | mud | blueberries | strawberries // Pete steps in a big pile of strawberries, and his white shoes turn red!',
    'What color do his shoes turn when he steps in mud? | blue | brown | red | brown // The mud turns Pete’s shoes brown.',
    'When his shoes change color, what does Pete do? | He cries. | He keeps walking and singing his song. | He goes home. | He keeps walking and singing his song. // Pete doesn’t cry. Goodness, no! He keeps walking along and singing his song.'
  ] },
  /* Dec 10, 2026 (~2:40 PM): from Dylan's picture of the cover. "First Grade, Here I Come!" by D.J. Steinberg, illustrated by Tracy Bishop
     (Grosset & Dunlap, 2016): short funny poems about a whole year of first grade, first day to last. The poems' own text wasn't
     available to check, so these ask about the book as a whole and the cover; swap in questions about his favorite poems if you like. */
  { key: 'first-grade-here', title: 'First Grade, Here I Come!', also: ['First Grade Here I Come', 'First Grade'], day: '2026-12-10', pass: 2, questions: [
    'What kind of book is First Grade, Here I Come? | a book of short, funny poems | a book of recipes | a book about dinosaurs | a book of short, funny poems // It is full of short, funny poems that rhyme, all about first grade!',
    'What are the poems all about? | a year of first grade | a trip to the zoo | a pirate ship | a year of first grade // The poems go from the first day of first grade all the way to the last day.',
    'On the cover, what is the boy doing? | raising his hand and smiling | sleeping in bed | eating lunch | raising his hand and smiling // The boy on the cover is happy and raising his hand. He is ready for first grade!'
  ] },
  /* Dec 11, 2026: Dylan asked for it by name. "Pete the Cat's Train Trip" by James Dean (My First I Can Read, HarperCollins, 2015).
     Pete rides the train with his mom and his brother Bob to visit Grandma; the conductor gives him a tour, he sees the engine and
     honks the horn, makes new friends and plays games on board. Questions from the publisher's description and reviews (not the
     book's text). day 12-10 so a star dated yesterday (from a picture) still gets the quiz. */
  /* Dec 11 (Dylan): "Since this is now week two, let's increase the questions to 5". Book quizzes from here on: 5 questions, pass 4. */
  { key: 'pete-train', title: 'Pete the Cat’s Train Trip', also: ['Pete the Cat Train Trip', 'Train Trip'], day: '2026-12-10', pass: 4, questions: [
    'Who is Pete going to visit on his train trip? | his teacher | Grandma | Grumpy Toad | Grandma // Pete takes the train to visit his Grandma!',
    'Who rides the train with Pete? | his mom and his brother Bob | Grumpy Toad | his whole class | his mom and his brother Bob // Pete’s mom gets three tickets: one for Pete, one for Bob and one for her.',
    'Who gives Pete a tour of the train? | his brother Bob | a dog | the conductor | the conductor // The conductor takes his ticket and shows Pete all around the train.',
    'What does Pete get to do at the front of the train? | honk the horn | drive a bus | take a nap | honk the horn // Pete sees the engine up close and gets to honk the horn. Toot toot!',
    'What does Pete do with his new friends on the train? | plays games | builds a snowman | goes swimming | plays games // Pete makes new friends on the train, and they play games together.'
  ] },
  /* Dec 14, 2026: from Dylan's picture of the cover (4:13 PM), for his day Tue 12/15. "Mario's Big Adventure" by Mary Man-Kong
     (Step into Reading Step 3, Random House, 2023), a 24-page reader of The Super Mario Bros. Movie. Per the Super Mario Wiki it opens
     with Bowser, Mario and Luigi, then the brothers' plumbing business in Brooklyn, and stops as Mario, Peach, Toad and the Kongs drive
     toward Rainbow Road. Questions stay inside that (from the movie's story, not the book's text). */
  { key: 'mario-big-adventure', title: 'Mario’s Big Adventure', also: ['Marios Big Adventure', 'Mario Big Adventure', 'Super Mario Bros Movie', 'Super Mario'], day: '2026-12-14', pass: 4, questions: [
    'What job do Mario and Luigi have? | chefs | plumbers | firefighters | plumbers // Mario and Luigi are plumbers. They fix pipes!',
    'Who is Mario’s brother? | Luigi | Toad | Bowser | Luigi // Luigi is Mario’s brother. He wears green.',
    'Who does Mario meet in the Mushroom Kingdom? | Toad | Donkey Kong | a dragon | Toad // Toad is a little mushroom friend, and he helps Mario.',
    'Who is the bad guy in the story? | Princess Peach | Bowser | Toad | Bowser // Bowser is the big, mean turtle king.',
    'Who helps Mario on his big adventure? | Princess Peach | the Moon | a fish | Princess Peach // Princess Peach helps Mario get ready for the adventure.'
  ] },
  /* Dec 15, 2026: from the Make the quiz button (/tod-s-bq, read 2026-12-15). "Don't Blow Your Top!" by Ame Dyckman, illustrated by
     Abhi Alwar (Orchard/Scholastic, 2023, 40 pages, level G). Little Volcano and Big Volcano live in Paradise; a bird drops a coconut
     on Little Volcano, and Big Volcano teaches ways to stay calm (breathing, counting, happy thoughts). Next time Little Volcano forgets
     and blows their top, then keeps cool the third time. Questions from the publisher's description and reviews (not the book's text). */
  { key: 'dont-blow-top', title: 'Don’t Blow Your Top!', also: ['Dont Blow Your Top', 'Do not Blow Your Top', 'Blow Your Top', 'Little Volcano'], day: '2026-12-15', pass: 4, questions: [
    'Who is this story about? | a little dragon | Little Volcano | a little bird | Little Volcano // The story is about Little Volcano, who gets really, really mad!',
    'What does the bird drop on Little Volcano? | a coconut | a rock | an egg | a coconut // A bird drops a coconut on Little Volcano’s head. Bonk!',
    'Who helps Little Volcano stay calm? | the bird | Big Volcano | a fish | Big Volcano // Big Volcano is there to help and gives Little Volcano tips to stay calm.',
    'What is one way Big Volcano says to calm down? | yell really loud | run away | take deep breaths | take deep breaths // Big Volcano says to take deep breaths. Counting and thinking happy thoughts help too!',
    'What happens when Little Volcano forgets to stay calm? | Little Volcano blows their top | Little Volcano falls asleep | Little Volcano flies away | Little Volcano blows their top // Little Volcano gets so mad they blow their top! Big Volcano says sometimes it happens.'
  ] },
  { key: 'frog-meets-dog', title: 'Frog Meets Dog', also: ['Frog Meet Dog', 'Frogs Meet Dog', 'Dog Meets Frog'], day: '2026-12-16', pass: 4, questions: [
    'How many frogs are in this story? | one | two | three | three // There are three frogs, and every one of them is named Frog!',
    'What does Dog want to do with the frogs? | eat | play | sleep | play // Dog wants to play with Frog, Frog, and Frog.',
    'The frogs hop. What does Dog do? | Dog flops | Dog flies | Dog swims | Dog flops // The frogs hop, but Dog just flops!',
    'Who comes along and scares the frogs? | a cat | a fish | a bear | a bear // A big, hungry bear comes along, and the frogs are scared.',
    'How does Dog help the frogs? | Dog throws a bee nest at Bear | Dog hides in the pond | Dog runs home | Dog throws a bee nest at Bear // Dog throws the buzzing nest at Bear. Ow! Ow! Ow! Bear runs off, and Dog saves the frogs.'
  ] },
  /* Dec 17, 2026: James Dean (My First I Can Read, 2014). Questions from library and review summaries, not the book's text. */
  { key: 'pete-banana', title: 'Pete the Cat and the Bad Banana', also: ['Pete the Cat Bad Banana', 'Pete and the Bad Banana', 'The Bad Banana', 'Bad Banana'], day: '2026-12-17', pass: 4, questions: [
    'What does Pete love to eat every morning? | a banana | a cookie | a pickle | a banana // Pete the Cat loves bananas. He eats one every morning!',
    'What is wrong with the bad banana? | It is mushy and brown | It is blue | It is frozen | It is mushy and brown // The bad banana is brown and mushy. Yuck! It makes Pete feel sick.',
    'After the bad banana, what does Pete say? | He will never eat bananas again | He wants two more | He will share it with Mom | He will never eat bananas again // Pete says he will never, ever eat a banana again.',
    'Pete’s mom makes banana bread and banana cream pie. What does Pete do? | He eats it all | He won’t eat it | He gives it to a dog | He won’t eat it // Pete says no. He won’t eat anything with banana in it!',
    'What happens before the big race? | Pete tries a banana again, and it is good | Pete goes back to bed | Pete eats a cookie | Pete tries a banana again, and it is good // Pete gives bananas one more try. It is yummy! One bad banana doesn’t mean all bananas are bad.'
  ] },
  /* Dec 18, 2026: from Dylan's picture of the cover. "Grumpy Monkey Get Your Grumps Out" by Suzanne Lang, ill. Max Lang (Step into
     Reading Step 2, Random House 2021, 32 pages, 500L). Questions from the publisher's description and reviews, not the book's text.
     Dylan: "Need the quiz for 01/05/2027 as he wont have school til then", so from: '2027-01-05' (not added to his day before that). */
  { key: 'grumpy-monkey-grumps', title: 'Grumpy Monkey Get Your Grumps Out', also: ['Grump Monkey Get Your Grumps Out', 'Grumpy Monkey Get Your Grump Out', 'Get Your Grumps Out', 'Grumpy Monkey'], day: '2026-12-18', from: '2027-01-05', pass: 4, questions: [
    'What is the grumpy monkey’s name? | Norman | Jim Panzee | Pete | Jim Panzee // The grumpy monkey is Jim Panzee. He is a chimpanzee!',
    'When Jim wakes up, what does he decide? | It is time for a new Jim | He wants to go back to bed | He wants to move away | It is time for a new Jim // Jim wants to be a new Jim for the new year, with no more grumpy feelings.',
    'What does Jim ask his friends to do? | Make him really mad | Bring him bananas | Leave him alone | Make him really mad // Jim asks his jungle friends to make him super mad, so all his grumps will come out.',
    'How does Jim try to get his grumps out? | He takes a nap | He stomps and yells | He sings a song | He stomps and yells // Jim stomps and yells and grumps, trying to get every grumpy feeling out.',
    'At the end, what does Norman tell Jim? | To be himself, grumps and all | To never be grumpy again | To go to bed | To be himself, grumps and all // Norman reminds Jim that it is best to just be himself, even when he feels grumpy. Everybody feels grumpy sometimes!'
  ] }
];const BQ_norm = t => String(t || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim().replace(/^(the|a|an) /, '');
/* Dec 9, 2026 (Dylan: no Frankenkitty quiz on his day): the title he types on Reading Stars may have a space or a typo in it
   ("Franken Kitty", "Frakenkitty"). Same book = same letters with spaces ignored, or (6+ letters) at most 2 letters off. */
function BQ_same(a, b) {
  const x = BQ_norm(a).replace(/ /g, ''), y = BQ_norm(b).replace(/ /g, ''); if (!x || !y) return false; if (x === y) return true;
  if (Math.min(x.length, y.length) < 6 || Math.abs(x.length - y.length) > 2) return false;
  let prev = Array.from({ length: y.length + 1 }, (_, j) => j);
  for (let i = 1; i <= x.length; i++) { const cur = [i]; for (let j = 1; j <= y.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1)); prev = cur; }
  return prev[y.length] <= 2;
}
/* Dec 10, 2026: a book can have other names it might be typed as (q.also). "Pete the Cat" alone only counts when it's not another
   quiz's book (BQ_same with "Pete the Cat’s Mars Mission" fails, so a Mars Mission star never opens the white shoes quiz). */
const BQ_is = (t, q) => [q.title, ...(q.also || [])].some(x => BQ_same(t, x)) && !BOOK_QUIZZES.some(o => o !== q && BQ_same(t, o.title));
function BQ_entry(R, q) {   // Dec 8: the newest Reading Stars entry for this book that has no quiz result yet (a re-read after a fail counts)
  const L = Object.entries((R && R.log) || {}).filter(([, e]) => e && !e.del && !e.again && !e.quiz && e.title && BQ_is(e.title, q) && !(q.day && e.d && e.d < q.day));   // Dec 10: not a star from before the book's day
  L.sort((a, b) => (b[1].t || 0) - (a[1].t || 0));
  return L[0] || null;
}
const BQ_doneHere = () => { try { return JSON.parse(localStorage.getItem('study-bookquiz-done') || '{}') || {}; } catch (e) { return {}; } };
/* quizzes he still has to take: the book has a star and no result yet (and wasn't just finished on this iPad) */
function BQ_pending(R) { const done = BQ_doneHere(); return BOOK_QUIZZES.filter(q => { const e = BQ_entry(R, q); return e && !(done[q.key] && done[q.key] > Math.max(e[1].t || 0, e[1].u || 0)); }); }   // done here = finished on this iPad after that star was added
function BQ_assignment(key) {   // do.html
  const q = BOOK_QUIZZES.find(x => x.key === key); if (!q || typeof LT === 'undefined' || !LT.quiz) return null;
  return { id: 'book-' + q.key, tool: 'quiz', title: `📚 Book quiz: “${q.title}”`, auto: true,
    data: LT.quiz.data({ heading: `Book Quiz: ${q.title}`, questions: q.questions.join('\n'), book: { title: q.title, day: q.day, key: q.key }, pass: q.pass }) };
}
/* Dec 8, 2026, 11:23 (Dylan: "do not let him retake the quiz… If he takes the quiz he does not get to do it a second time"): every saved
   try at a book's quiz since that star was added (study_log sheet results). The FIRST one is the only one that counts. */
async function BQ_results(sb, q, since) {
  const { data, error } = await sb.from('study_log').select('t,data').eq('kind', 'sheet').gte('t', new Date(since || 0).toISOString()).order('t'); if (error) throw error;
  let RM = new Set(); try { const { data: rs } = await sb.from('study_state').select('data').eq('key', 'rmsheets').maybeSingle(); RM = new Set((rs && rs.data && rs.data.ids) || []); } catch (e) { }   // Dec 8: removed on the Today page
  return (data || []).map(r => ({ ...r.data, _t: new Date(r.t).getTime() })).filter(r => !r.testing && !RM.has(r.id) && (/^book-/.test(r.aid || '') || /^📚 Book quiz/.test(r.title || '')) && BQ_is(String(r.title || '').replace(/^.*?“|”.*$/g, ''), q));
}
const BQ_quizOf = (r, q) => ({ ok: (+r.right || 0) >= (q.pass || 2), right: +r.right || 0, of: +r.of || 0, at: r._t || r.t });

