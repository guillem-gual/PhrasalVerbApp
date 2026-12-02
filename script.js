// Each item: sentence ({{verb}} is highlighted), correct meaning, explanation,
        // and two wrong choices with a short note on why they do not fit.
        const ITEMS = [
            {
                s: "The meeting was supposed to start at nine, but the manager {{called it off}} because of the storm.",
                c: "cancelled it", e: "“Call off” means to cancel something that was planned.",
                w: [["made it shorter", "Not quite. A storm would not shorten a meeting; the manager decided there would be no meeting at all."], ["moved it to a bigger room", "Not quite. “Call off” is about cancelling, not changing the place."]]
            },
            {
                s: "I can’t hear the film. Could you {{turn}} the volume {{up}} a little?",
                c: "make it louder", e: "“Turn up” means to increase the volume, heat or strength of something.",
                w: [["switch it off", "Not quite. That would be “turn off”."], ["make it quieter", "Not quite. That is the opposite: “turn down”."]]
            },
            {
                s: "Leo {{ran into}} his old teacher at the supermarket yesterday.",
                c: "met by chance", e: "“Run into” means to meet someone unexpectedly, without planning it.",
                w: [["hit with his car", "Not quite. “Run into” can mean a crash with objects, but here a person is met in a shop, so it is a surprise meeting."], ["chased angrily", "Not quite. Nothing in the situation suggests a chase."]]
            },
            {
                s: "The plane {{took off}} ten minutes late because of the fog.",
                c: "left the ground", e: "“Take off” is what a plane does when it leaves the ground and starts to fly.",
                w: [["landed safely", "Not quite. Landing is the opposite of taking off."], ["was repaired", "Not quite. The sentence is about the start of the flight, not a repair."]]
            },
            {
                s: "I don’t know this word, so I’ll {{look}} it {{up}} in a dictionary.",
                c: "search for information about it", e: "“Look up” means to search for information in a book, a dictionary or online.",
                w: [["look at it quickly", "Not quite. “Look at” is just using your eyes; “look up” means searching for an answer."], ["ignore it", "Not quite. The speaker wants to find the meaning, not ignore it."]]
            },
            {
                s: "Please {{fill in}} this form with your name and address.",
                c: "complete it by writing information", e: "“Fill in” means to write the missing information on a form.",
                w: [["throw it away", "Not quite. A form is filled in so that it can be used."], ["read it aloud", "Not quite. “Fill in” is about writing, not speaking."]]
            },
            {
                s: "The test was very hard, but Sara didn’t {{give up}}. She kept trying until the end.",
                c: "stop trying", e: "“Give up” means to stop trying to do something because it feels too difficult.",
                w: [["feel proud", "Not quite. The second sentence shows she continued, which is the opposite of stopping."], ["ask for help", "Not quite. “Give up” means to quit, not to ask for support."]]
            },
            {
                s: "We {{ran out of}} milk, so I couldn’t make pancakes.",
                c: "had none left", e: "“Run out of” means to use all of something so that there is none left.",
                w: [["bought too much", "Not quite. If you had too much, you could still make pancakes."], ["spilled by accident", "Not quite. “Run out of” is about finishing a supply, not about spilling it."]]
            },
            {
                s: "The teacher {{handed out}} the worksheets at the start of class.",
                c: "gave one to each student", e: "“Hand out” means to give something to several people.",
                w: [["collected them", "Not quite. Collecting is the opposite: “hand in” or “collect”."], ["lost them", "Not quite. “Hand out” means to distribute, not to lose."]]
            },
            {
                s: "Don’t worry, you’ll {{get over}} your cold in a few days.",
                c: "recover from it", e: "“Get over” means to become well again after an illness or a sad experience.",
                w: [["catch it again", "Not quite. “Get over” means to recover, not to become ill again."], ["travel across it", "Not quite. That is a literal meaning, but a cold is an illness, so here it means to recover."]]
            },
            {
                s: "Our car {{broke down}} on the highway, so we had to wait for help.",
                c: "stopped working", e: "“Break down” means that a machine or vehicle stops working.",
                w: [["drove very fast", "Not quite. The family needed help, so the car could not move."], ["got cleaned", "Not quite. Nothing in the situation is about cleaning."]]
            },
            {
                s: "Tom {{grew up}} in a small town by the sea.",
                c: "spent his childhood", e: "“Grow up” means to develop from a child into an adult, or to spend your childhood somewhere.",
                w: [["built a house", "Not quite. “Grow up” describes a person’s childhood, not building."], ["moved to a big city", "Not quite. The sentence says where he spent his childhood, not where he moved."]]
            },
            {
                s: "I’ll {{pick}} you {{up}} at the station at six.",
                c: "collect you and take you somewhere", e: "“Pick up” means to collect a person or thing, often by car.",
                w: [["call you on the phone", "Not quite. The speaker will be at the station, so this is about meeting and collecting you."], ["carry you in his arms", "Not quite. Here “pick up” is about collecting a person, not lifting them."]]
            },
            {
                s: "It’s cold outside, so {{put on}} your jacket.",
                c: "wear it", e: "“Put on” means to place clothes on your body.",
                w: [["take it off", "Not quite. That is the opposite: “take off”."], ["wash it", "Not quite. The cold weather is a reason to wear the jacket, not to wash it."]]
            },
            {
                s: "She {{turned down}} the job offer because the salary was too low.",
                c: "refused it", e: "“Turn down” means to say no to an offer or request.",
                w: [["accepted it happily", "Not quite. A low salary is a reason to refuse, not to accept."], ["read it carefully", "Not quite. “Turn down” is about the decision she made, not reading."]]
            },
            {
                s: "I {{found out}} the truth when I read the email.",
                c: "discovered it", e: "“Find out” means to learn a fact or discover information.",
                w: [["forgot it", "Not quite. Reading the email gave her new information."], ["hid it", "Not quite. “Find out” is about learning something, not hiding it."]]
            },
            {
                s: "Our teacher {{set up}} the projector before the lesson.",
                c: "prepared it for use", e: "“Set up” means to arrange or prepare equipment so that it is ready.",
                w: [["broke it", "Not quite. Preparing for a lesson means getting things ready, not damaging them."], ["carried it home", "Not quite. The projector is needed in the lesson, so the teacher prepared it."]]
            },
            {
                s: "Please {{carry on}} reading while I check the attendance.",
                c: "continue", e: "“Carry on” means to continue doing something.",
                w: [["stop immediately", "Not quite. The teacher wants the students to keep reading."], ["read more loudly", "Not quite. “Carry on” is about continuing, not about volume."]]
            },
            {
                s: "It took me an hour to {{figure out}} the answer to the puzzle.",
                c: "understand or solve it", e: "“Figure out” means to find a solution or understand something by thinking.",
                w: [["copy it from a friend", "Not quite. “Figure out” means solving it by yourself."], ["give it to a teacher", "Not quite. The sentence is about thinking until the answer is found."]]
            },
            {
                s: "Ana goes to the gym to {{work out}} three times a week.",
                c: "do physical exercise", e: "“Work out” means to exercise to keep your body fit.",
                w: [["clean the building", "Not quite. People go to a gym to exercise."], ["meet new friends", "Not quite. She may do that too, but “work out” means exercise."]]
            },
            {
                s: "That milk is old, so {{throw}} it {{away}}.",
                c: "put it in the bin", e: "“Throw away” means to get rid of something you no longer want.",
                w: [["drink it quickly", "Not quite. Old milk is not good to drink."], ["keep it for later", "Not quite. “Throw away” is the opposite of keeping."]]
            },
            {
                s: "While cleaning, I {{came across}} an old photo of my grandmother.",
                c: "found it by chance", e: "“Come across” means to find or meet something unexpectedly.",
                w: [["looked for it on purpose", "Not quite. The word “while” shows it was a surprise, not a search."], ["tore it in half", "Not quite. “Come across” is about finding, not damaging."]]
            },
            {
                s: "My brother and I {{get along}} very well.",
                c: "have a friendly relationship", e: "“Get along” means to have a good relationship with someone.",
                w: [["argue all the time", "Not quite. “Very well” shows the relationship is good."], ["live far apart", "Not quite. “Get along” is about the relationship, not distance."]]
            },
            {
                s: "You’re driving too fast. Please {{slow down}}.",
                c: "reduce your speed", e: "“Slow down” means to go more slowly.",
                w: [["go even faster", "Not quite. That is the opposite."], ["turn the car around", "Not quite. The problem is speed, so the driver should go slower."]]
            },
            {
                s: "My alarm rings at seven, but I usually {{wake up}} at six.",
                c: "stop sleeping", e: "“Wake up” means to stop sleeping.",
                w: [["go to bed", "Not quite. That is the opposite."], ["dream about work", "Not quite. “Wake up” is about ending sleep."]]
            },
            {
                s: "On Sundays I never {{get up}} before ten.",
                c: "leave my bed", e: "“Get up” means to leave your bed after sleeping or resting.",
                w: [["go to school", "Not quite. The verb is about leaving bed, not going somewhere."], ["stay awake all night", "Not quite. Getting up happens after the night, in the morning."]]
            },
            {
                s: "After class, we like to {{hang out}} in the park.",
                c: "spend relaxed time together", e: "“Hang out” means to spend free time somewhere, usually with friends.",
                w: [["hang the washing", "Not quite. That is a different meaning of “hang”; here friends are relaxing."], ["clean the park", "Not quite. “Hang out” is about relaxing, not working."]]
            },
            {
                s: "Can you {{look after}} my dog while I’m on holiday?",
                c: "take care of it", e: "“Look after” means to take care of a person, an animal or a thing.",
                w: [["look for it", "Not quite. “Look for” means to search; here the dog needs care."], ["take it for a trip", "Not quite. The owner is away, so someone must care for the dog."]]
            },
            {
                s: "I’m really {{looking forward to}} the school trip next week.",
                c: "feeling excited about it", e: "“Look forward to” means to feel happy about something that will happen.",
                w: [["feeling worried about it", "Not quite. “Look forward to” is positive."], ["looking at it from far away", "Not quite. It is a feeling about the future, not a view."]]
            },
            {
                s: "Don’t {{put off}} your homework until the last minute.",
                c: "delay it", e: "“Put off” means to move something to a later time.",
                w: [["do it quickly", "Not quite. “Last minute” shows a delay, the opposite of doing it now."], ["lose it", "Not quite. “Put off” is about delay, not losing."]]
            },
            {
                s: "The guests didn’t {{show up}} until ten o’clock.",
                c: "arrive", e: "“Show up” means to arrive, especially when people are waiting for you.",
                w: [["leave", "Not quite. That is the opposite."], ["hide", "Not quite. “Show up” means to appear."]]
            },
            {
                s: "Please {{turn off}} your phones during the exam.",
                c: "stop them working", e: "“Turn off” means to stop a machine or light with a switch or button.",
                w: [["turn them on", "Not quite. That is “turn on”, the opposite."], ["put them on the desk", "Not quite. The rule is about switching them off."]]
            },
            {
                s: "We {{checked in}} at the hotel at three in the afternoon.",
                c: "registered on arrival", e: "“Check in” means to register when you arrive at a hotel or airport.",
                w: [["paid and left", "Not quite. That is “check out”."], ["cleaned the room", "Not quite. “Check in” is about arriving."]]
            },
            {
                s: "My dad {{dropped}} me {{off}} at school this morning.",
                c: "took me there and left me", e: "“Drop off” means to take someone to a place and leave them there.",
                w: [["let me fall", "Not quite. Here it is a trip by car, not an accident."], ["waited with me", "Not quite. “Drop off” means the driver leaves."]]
            },
            {
                s: "Hurry up! The bus is coming, and we need to {{get on}} now.",
                c: "enter it", e: "“Get on” means to enter a bus, train, plane or bike.",
                w: [["wash it", "Not quite. We are waiting to travel."], ["leave it", "Not quite. That is “get off”."]]
            },
            {
                s: "Excuse me, I need to {{get off}} at the next stop.",
                c: "leave the bus", e: "“Get off” means to leave a bus, train, plane or bike.",
                w: [["enter the bus", "Not quite. That is “get on”."], ["pay the driver", "Not quite. The verb is about leaving the bus."]]
            },
            {
                s: "He went to Paris for a year and then {{came back}} to Madrid.",
                c: "returned", e: "“Come back” means to return to a place.",
                w: [["stayed forever", "Not quite. “Then” shows he returned."], ["travelled further away", "Not quite. “Come back” means to return."]]
            },
            {
                s: "Let’s {{go out}} for dinner tonight instead of cooking.",
                c: "leave home to do something", e: "“Go out” means to leave home to enjoy yourself, for example at a restaurant.",
                w: [["stop burning", "Not quite. That is another meaning, for fire or lights."], ["cook outside", "Not quite. The speaker does not want to cook."]]
            },
            {
                s: "{{Hold on}} a second. I’ll find my keys.",
                c: "wait", e: "“Hold on” means to wait for a short time.",
                w: [["hurry", "Not quite. The speaker needs time."], ["hold my hand", "Not quite. Here it is a request to wait."]]
            },
            {
                s: "The little boy {{made up}} a story about a talking cat.",
                c: "invented it", e: "“Make up” means to invent something such as a story or an excuse.",
                w: [["read it", "Not quite. A talking cat story is imaginary, so he invented it."], ["forgot it", "Not quite. “Make up” is about creating."]]
            },
            {
                s: "Emma really {{takes after}} her mother. They both love painting.",
                c: "is similar to", e: "“Take after” means to look or behave like an older family member.",
                w: [["follows in a car", "Not quite. The sentence compares personalities and interests."], ["argues with", "Not quite. They share a hobby, so they are alike."]]
            },
            {
                s: "In class, she {{brought up}} the problem of too much homework.",
                c: "started to talk about it", e: "“Bring up” means to introduce a topic in a conversation.",
                w: [["carried it upstairs", "Not quite. A problem is a topic, not an object."], ["solved it", "Not quite. She only mentioned it."]]
            },
            {
                s: "After three years, Mia and Jack decided to {{break up}}.",
                c: "end their relationship", e: "“Break up” means to end a romantic relationship.",
                w: [["get married", "Not quite. That is the opposite."], ["move house", "Not quite. “Break up” is about the relationship."]]
            },
            {
                s: "Everyone must {{clean up}} the classroom before leaving.",
                c: "make it tidy", e: "“Clean up” means to make a place clean and tidy.",
                w: [["decorate it", "Not quite. The rule is about tidying."], ["lock it", "Not quite. “Clean up” means to tidy."]]
            },
            {
                s: "The doctor told him to {{cut down on}} sugar.",
                c: "eat less of it", e: "“Cut down on” means to reduce the amount of something.",
                w: [["buy more of it", "Not quite. A doctor gives advice to reduce sugar."], ["cut it with a knife", "Not quite. Here it means to reduce a habit."]]
            },
            {
                s: "We took the wrong train and {{ended up}} in a different city.",
                c: "finally were in a place", e: "“End up” means to be in a place or situation at the end, often by surprise.",
                w: [["planned to arrive", "Not quite. “Wrong train” shows it was not planned."], ["finished a journey early", "Not quite. The point is the unexpected place."]]
            },
            {
                s: "My little sister kept asking, so Dad finally {{gave in}} and bought her an ice cream.",
                c: "agreed after resisting", e: "“Give in” means to agree to something after refusing at first.",
                w: [["became angry", "Not quite. He bought the ice cream, so he agreed."], ["gave her money", "Not quite. “Give in” is about changing your mind."]]
            },
            {
                s: "{{Hurry up}}, or we’ll miss the train!",
                c: "go faster", e: "“Hurry up” means to do something more quickly.",
                w: [["stay calm and slow", "Not quite. Missing the train means there is little time."], ["stop here", "Not quite. “Hurry up” is about speed."]]
            },
            {
                s: "The game looked fun, so I decided to {{join in}}.",
                c: "take part", e: "“Join in” means to take part in an activity.",
                w: [["watch quietly", "Not quite. “Join in” means to participate."], ["stop it", "Not quite. The game looked fun, so he wanted to play."]]
            },
            {
                s: "It’s hard to {{keep up with}} Nora. She walks so fast!",
                c: "stay at the same speed as", e: "“Keep up with” means to go at the same speed or level as someone.",
                w: [["stay in touch with", "Not quite. The problem is walking speed."], ["argue with", "Not quite. Nobody is arguing here."]]
            },
            {
                s: "I always {{mix up}} the twins’ names because they look so similar.",
                c: "confuse them", e: "“Mix up” means to confuse one thing or person with another.",
                w: [["remember them", "Not quite. The names are confused, so they are not remembered clearly."], ["stir them together", "Not quite. Here “mix up” is about confusion."]]
            },
            {
                s: "Thanks for lending me ten euros. I’ll {{pay}} you {{back}} on Friday.",
                c: "return the money", e: "“Pay back” means to return money you borrowed.",
                w: [["ask for more", "Not quite. The speaker borrowed money and will return it."], ["pay for the next meal", "Not quite. “Pay back” is about the ten euros."]]
            },
            {
                s: "The teacher {{pointed out}} a mistake in my essay.",
                c: "showed me clearly", e: "“Point out” means to draw attention to something.",
                w: [["corrected my handwriting", "Not quite. She only mentioned the mistake."], ["pointed a finger at the door", "Not quite. She used words to show the mistake."]]
            },
            {
                s: "Last year my cousin {{took up}} the guitar, and now he plays every day.",
                c: "started as a hobby", e: "“Take up” means to start a new hobby or activity.",
                w: [["lifted it from the floor", "Not quite. Here it is about starting a hobby."], ["sold it", "Not quite. He plays it every day."]]
            },
            {
                s: "Can I {{try on}} this jacket, please?",
                c: "wear it to see if it fits", e: "“Try on” means to put on clothes to check size and style.",
                w: [["buy it online", "Not quite. The customer wants to wear it in the shop."], ["wash it", "Not quite. “Try on” is for checking the fit."]]
            },
            {
                s: "We need to {{sort out}} this problem before the party starts.",
                c: "solve it", e: "“Sort out” means to solve a problem or organise something.",
                w: [["make it worse", "Not quite. They need to fix it before the party."], ["forget it", "Not quite. “Sort out” is about solving."]]
            },
            {
                s: "If you want to join the chess club, {{sign up}} on the list by Friday.",
                c: "put your name on it", e: "“Sign up” means to add your name to join a course or activity.",
                w: [["sign a cheque", "Not quite. Here it means to join a club."], ["leave the club", "Not quite. “Sign up” means to join."]]
            },
            {
                s: "I can’t hear you. Please {{speak up}}!",
                c: "talk more loudly", e: "“Speak up” means to talk louder so people can hear you.",
                w: [["stop talking", "Not quite. The listener wants to hear more."], ["talk more slowly", "Not quite. The problem is volume."]]
            },
            {
                s: "The baby was crying, but she {{calmed down}} when she heard her mother’s voice.",
                c: "became quiet and relaxed", e: "“Calm down” means to become less upset or excited.",
                w: [["started laughing", "Not quite. “Calm down” is about becoming quiet and relaxed."], ["became ill", "Not quite. Her mother’s voice helped her relax."]]
            },
            {
                s: "Tom was sad about his exam, so his friends tried to {{cheer}} him {{up}}.",
                c: "make him feel happier", e: "“Cheer up” means to make someone feel happier.",
                w: [["give him homework", "Not quite. Friends want to help him feel better."], ["leave him alone", "Not quite. “Cheer up” means to comfort someone."]]
            }
        ];

        const $ = id => document.getElementById(id);
        const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
        let order, idx, score, answered, log;
        const seen = new Set(); // phrasal verbs already used, so each new play offers fresh ones

        function start() {
            let fresh = shuffle(ITEMS.filter(x => !seen.has(x)));
            if (fresh.length < 12) { const rest = shuffle(ITEMS.filter(x => !fresh.includes(x))); seen.clear(); fresh = fresh.concat(rest); }
            order = shuffle(fresh.slice(0, 12)); order.forEach(x => seen.add(x));
            idx = 0; score = 0; log = [];
            $("game").classList.remove("hidden"); $("end").classList.add("hidden"); $("hint").classList.remove("hidden");
            show();
        }
        function updateScore() {
            $("score").textContent = "Score: " + score + " / " + log.length;
        }
        function show() {
            answered = false;
            const it = order[idx];
            $("situation").innerHTML = it.s.replace(/\{\{(.+?)\}\}/g, "<mark>$1</mark>");
            const opts = shuffle([{ t: it.c, ok: true, n: "" }].concat(it.w.map(x => ({ t: x[0], ok: false, n: x[1] }))));
            const ul = $("opts"); ul.innerHTML = "";
            opts.forEach((o, i) => {
                const li = document.createElement("li");
                const b = document.createElement("button");
                b.type = "button"; b.className = "opt";
                b.innerHTML = "<b>" + (i + 1) + "</b><span></span>";
                b.lastChild.textContent = o.t;
                b.onclick = () => answer(b, o, opts, it);
                li.appendChild(b); ul.appendChild(li);
            });
            $("fb").className = "fb hidden"; $("next").classList.add("hidden");
            $("count").textContent = "Question " + (idx + 1) + " of " + order.length;
            $("fill").style.width = (idx / order.length * 100) + "%";
            $("pb").setAttribute("aria-valuenow", idx);
            updateScore();
        }
        function answer(btn, o, opts, it) {
            if (answered) return; answered = true;
            const btns = [...document.querySelectorAll(".opt")];
            btns.forEach((b, i) => { b.disabled = true; if (opts[i].ok) b.classList.add("ok"); else if (b !== btn) b.classList.add("dim"); });
            if (o.ok) score++; else btn.classList.add("bad");
            log.push({ v: (it.s.match(/\{\{(.+?)\}\}/g) || []).map(x => x.slice(2, -2)).join(" … "), ok: o.ok });
            const fb = $("fb");
            fb.className = "fb " + (o.ok ? "ok" : "bad");
            fb.innerHTML = "<strong>" + (o.ok ? "Correct!" : "Not this time.") + "</strong>";
            const p1 = document.createElement("p");
            p1.textContent = o.ok ? it.e : o.n;
            fb.appendChild(p1);
            if (!o.ok) { const p2 = document.createElement("p"); p2.textContent = "Right answer: " + it.c + ". " + it.e; fb.appendChild(p2); }
            updateScore();
            $("fill").style.width = ((idx + 1) / order.length * 100) + "%";
            const nx = $("next"); nx.textContent = idx === order.length - 1 ? "See results" : "Next question";
            nx.classList.remove("hidden"); nx.focus();
        }
        function next() {
            if (idx < order.length - 1) { idx++; show(); } else finish();
        }
        function finish() {
            $("game").classList.add("hidden"); $("hint").classList.add("hidden"); $("end").classList.remove("hidden");
            const n = order.length;
            $("final").textContent = score + " / " + n;
            $("msg").textContent = score === n ? "Perfect score. Excellent work!" : score >= n * 0.75 ? "Great job. You understand most phrasal verbs in context." : score >= n * 0.5 ? "Good start. Try again to improve your score." : "Keep practising. Read each situation carefully and try again.";
            const r = $("review"); r.innerHTML = "";
            log.forEach(l => { const li = document.createElement("li"); const a = document.createElement("span"); a.textContent = l.v; const b = document.createElement("span"); b.className = l.ok ? "tick" : "cross"; b.textContent = l.ok ? "Correct" : "Review"; li.append(a, b); r.appendChild(li); });
            $("count").textContent = "Finished"; $("fill").style.width = "100%";
            $("restart").focus();
        }
        $("next").onclick = next;
        $("restart").onclick = start;
        $("restartTop").onclick = start;
        document.addEventListener("keydown", e => {
            if (e.key >= "1" && e.key <= "3" && !answered && !$("game").classList.contains("hidden")) {
                const b = document.querySelectorAll(".opt")[+e.key - 1]; if (b) b.click();
            }
        });
        start();