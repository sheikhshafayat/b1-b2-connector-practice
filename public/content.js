const subordinate = 'Put the finite verb at the end of the subordinate clause. If that clause comes first, the finite verb in the main clause follows the comma.';
const adverb = 'If the connector starts the main clause, put the finite verb immediately after it. The connector can often also appear inside the clause.';
const coordinating = 'This connector does not occupy the first position of the following main clause. Keep normal main-clause word order.';
const infinitive = 'Use an infinitive with zu, and separate the phrase with a comma. The implied subject is normally the subject of the main clause.';

export const groups = [
  ['Addition', [
    ['und', 'and', coordinating, 'I’ll make coffee, and you can set the table.', 'Ich mache Kaffee, und du kannst den Tisch decken.'],
    ['auch', 'also', 'Auch usually goes before the part you want to add or emphasize.', 'Nina is coming too.', 'Nina kommt auch.'],
    ['außerdem', 'besides / in addition', adverb, 'The hotel is central. Besides, it’s inexpensive.', 'Das Hotel liegt zentral. Außerdem ist es günstig.'],
    ['zudem', 'moreover', adverb, 'The course is practical. Moreover, it takes place in the evening.', 'Der Kurs ist praxisnah. Zudem findet er abends statt.'],
    ['darüber hinaus', 'furthermore', adverb, 'The library lends books. Furthermore, it offers free workshops.', 'Die Bibliothek verleiht Bücher. Darüber hinaus bietet sie kostenlose Workshops an.'],
  ]],
  ['Reason', [
    ['weil', 'because', subordinate, 'We stayed at home because the roads were icy.', 'Wir sind zu Hause geblieben, weil die Straßen glatt waren.', 'Weil die Straßen glatt waren, sind wir zu Hause geblieben.'],
    ['da', 'since / because', subordinate, 'Since the office is closed today, we’ll call tomorrow.', 'Da das Büro heute geschlossen ist, rufen wir morgen an.'],
    ['denn', 'because / for', coordinating, 'I’ll take the stairs, because the elevator is broken.', 'Ich nehme die Treppe, denn der Aufzug ist kaputt.'],
    ['nämlich', 'you see / because', 'To give a reason, put nämlich inside the follow-up main clause, typically after the finite verb.', 'I’m going home early. You see, I have a headache.', 'Ich gehe früh nach Hause. Ich habe nämlich Kopfschmerzen.'],
    ['zumal', 'especially since', subordinate, 'We should reserve a table, especially since it’s a Saturday.', 'Wir sollten einen Tisch reservieren, zumal es Samstag ist.'],
  ]],
  ['Consequence', [
    ['deshalb', 'therefore / that’s why', adverb, 'The bus was late. That’s why I missed the start.', 'Der Bus hatte Verspätung. Deshalb habe ich den Anfang verpasst.'],
    ['deswegen', 'that’s why', adverb, 'My phone was dead. That’s why I couldn’t call you.', 'Mein Handy war leer. Deswegen konnte ich dich nicht anrufen.'],
    ['daher', 'therefore', adverb, 'The café has no more free tables. Therefore, we’ll eat somewhere else.', 'Das Café hat keine freien Tische mehr. Daher essen wir woanders.'],
    ['darum', 'that’s why', adverb, 'I don’t have cash with me. That’s why I’m paying by card.', 'Ich habe kein Bargeld dabei. Darum bezahle ich mit Karte.'],
    ['folglich', 'consequently', adverb, 'The contract wasn’t signed. Consequently, it isn’t valid.', 'Der Vertrag wurde nicht unterschrieben. Folglich ist er nicht gültig.'],
    ['somit', 'thus', adverb, 'All the documents are here. Thus, the application is complete.', 'Alle Unterlagen sind da. Somit ist der Antrag vollständig.'],
    ['sodass', 'so that / with the result that', 'Use sodass for an actual result. The finite verb goes to the end of the result clause.', 'It snowed all night, so the roads were white in the morning.', 'Es hat die ganze Nacht geschneit, sodass die Straßen am Morgen weiß waren.', 'Es hat die ganze Nacht geschneit, so dass die Straßen am Morgen weiß waren.'],
  ]],
  ['Contrast', [
    ['aber', 'but', coordinating, 'I wanted to go jogging, but it started to rain.', 'Ich wollte joggen gehen, aber es fing an zu regnen.'],
    ['doch', 'but / yet', 'When doch joins two main clauses as a conjunction, keep normal main-clause word order.', 'The journey was long, but nobody complained.', 'Die Reise war lang, doch niemand beschwerte sich.'],
    ['jedoch', 'however', adverb, 'The laptop is fast. However, the battery doesn’t last long.', 'Der Laptop ist schnell. Jedoch hält der Akku nicht lange.', 'Der Laptop ist schnell. Der Akku hält jedoch nicht lange.'],
    ['dagegen', 'by contrast', adverb, 'I like working from home. My colleague, by contrast, prefers the office.', 'Ich arbeite gern von zu Hause. Mein Kollege ist dagegen lieber im Büro.'],
    ['hingegen', 'by contrast', adverb, 'The front room is bright. The back room, by contrast, is quite dark.', 'Das vordere Zimmer ist hell. Das hintere Zimmer ist hingegen ziemlich dunkel.'],
    ['während', 'whereas', subordinate, 'I prefer tea, whereas my sister prefers coffee.', 'Ich trinke lieber Tee, während meine Schwester lieber Kaffee trinkt.'],
  ]],
  ['Concession', [
    ['obwohl', 'although', subordinate, 'Although it was already late, we went for a walk.', 'Obwohl es schon spät war, sind wir spazieren gegangen.', 'Wir sind spazieren gegangen, obwohl es schon spät war.'],
    ['trotzdem', 'nevertheless / still', adverb, 'It was cold outside. Still, the children played in the garden.', 'Draußen war es kalt. Trotzdem spielten die Kinder im Garten.'],
    ['dennoch', 'nevertheless', adverb, 'The first attempt failed. Nevertheless, we tried again.', 'Der erste Versuch ist gescheitert. Dennoch haben wir es noch einmal versucht.'],
    ['obgleich', 'although', subordinate, 'Although the room was small, it felt comfortable.', 'Obgleich das Zimmer klein war, war es gemütlich.'],
    ['auch wenn', 'even if / even though', subordinate, 'Even if the tickets are expensive, I’d like to go.', 'Auch wenn die Karten teuer sind, würde ich gern hingehen.'],
  ]],
  ['Condition', [
    ['wenn', 'if', subordinate, 'If you’re free tomorrow, we can have lunch together.', 'Wenn du morgen Zeit hast, können wir zusammen Mittag essen.'],
    ['falls', 'if / in case', subordinate, 'If the train is canceled, please call me.', 'Falls der Zug ausfällt, ruf mich bitte an.'],
    ['sofern', 'provided that', subordinate, 'You can borrow the car, provided that you bring it back by eight.', 'Du kannst das Auto ausleihen, sofern du es bis acht zurückbringst.'],
    ['sonst', 'otherwise / or else', adverb, 'Take a jacket. Otherwise, you’ll get cold.', 'Nimm eine Jacke mit. Sonst frierst du.'],
    ['andernfalls', 'otherwise', adverb, 'Please send the form by Friday. Otherwise, we can’t process it.', 'Bitte schicken Sie das Formular bis Freitag. Andernfalls können wir es nicht bearbeiten.'],
  ]],
  ['Purpose', [
    ['damit', 'so that / in order that', 'Use damit for an intended goal, including when the two clauses have different subjects. The finite verb goes at the end.', 'I’ll speak more slowly so that everyone can understand me.', 'Ich spreche langsamer, damit mich alle verstehen können.'],
    ['um … zu', 'in order to', infinitive, 'She opened the window to let in some fresh air.', 'Sie öffnete das Fenster, um frische Luft hereinzulassen.'],
    ['dazu', 'for that purpose / for that', adverb, 'I want to paint the wall. For that, I need a ladder.', 'Ich möchte die Wand streichen. Dazu brauche ich eine Leiter.'],
  ]],
  ['Time', [
    ['als', 'when (once in the past)', 'Use temporal als for a single event or period in the past. The finite verb goes at the end of the als clause.', 'When I arrived yesterday, the shop was already closed.', 'Als ich gestern ankam, war der Laden schon geschlossen.'],
    ['wenn', 'when / whenever', 'Use temporal wenn for repeated events and for many present or future events. Put the finite verb at the end of its clause.', 'Whenever I take the train, I read a book.', 'Wenn ich mit dem Zug fahre, lese ich ein Buch.', 'Immer wenn ich mit dem Zug fahre, lese ich ein Buch.'],
    ['bevor', 'before', subordinate, 'Please turn off the light before you leave.', 'Mach bitte das Licht aus, bevor du gehst.'],
    ['nachdem', 'after', 'The nachdem clause describes the earlier event. Its finite verb goes at the end. Use the pluperfect when the main action is narrated in the simple past.', 'After we had eaten, we went for a walk.', 'Nachdem wir gegessen hatten, gingen wir spazieren.'],
    ['während', 'while', subordinate, 'I set the table while my brother cooked.', 'Ich deckte den Tisch, während mein Bruder kochte.'],
    ['seitdem', 'since (a point in time)', subordinate, 'Since she moved to Hamburg, she has been cycling to work.', 'Seitdem sie nach Hamburg gezogen ist, fährt sie mit dem Fahrrad zur Arbeit.'],
    ['bis', 'until', subordinate, 'We’ll wait here until you’re finished.', 'Wir warten hier, bis du fertig bist.'],
    ['sobald', 'as soon as', subordinate, 'I’ll text you as soon as I’m home.', 'Ich schreibe dir, sobald ich zu Hause bin.'],
    ['solange', 'as long as', subordinate, 'You can stay here as long as it’s pouring outside.', 'Du kannst hierbleiben, solange es draußen in Strömen regnet.'],
  ]],
  ['Temporal sequence', [
    ['zuerst', 'first', adverb, 'First I read the instructions, then I got started.', 'Zuerst las ich die Anleitung, dann fing ich an.'],
    ['dann', 'then', adverb, 'We bought the tickets. Then we got something to eat.', 'Wir haben die Karten gekauft. Dann haben wir uns etwas zu essen geholt.'],
    ['danach', 'afterwards', adverb, 'We had lunch. Afterwards, we went to the museum.', 'Wir haben zu Mittag gegessen. Danach sind wir ins Museum gegangen.'],
    ['vorher', 'beforehand', adverb, 'The guests arrive at six. I’ll tidy up beforehand.', 'Die Gäste kommen um sechs. Vorher räume ich auf.'],
    ['anschließend', 'afterwards / subsequently', adverb, 'We discussed the plan. Afterwards, everyone received a copy.', 'Wir haben den Plan besprochen. Anschließend haben alle eine Kopie bekommen.'],
    ['inzwischen', 'meanwhile / by now', adverb, 'I’m taking the dog out. Meanwhile, you can get dinner ready.', 'Ich gehe mit dem Hund raus. Inzwischen kannst du das Abendessen vorbereiten.'],
    ['schließlich', 'finally / in the end', adverb, 'We looked everywhere. Finally, we found the keys under the sofa.', 'Wir haben überall gesucht. Schließlich haben wir die Schlüssel unter dem Sofa gefunden.'],
  ]],
  ['Method', [
    ['indem', 'by doing', 'Use indem to explain how something is done. The finite verb goes at the end of its clause.', 'I save money by making my own lunch.', 'Ich spare Geld, indem ich mein Mittagessen selbst mache.'],
    ['dadurch, dass', 'by doing / through the fact that', 'Dadurch points to the method described in the dass clause, where the finite verb comes last. When the expression is used together as a connector, both dadurch, dass and dadurch dass are possible.', 'They reduced waste by reusing the boxes.', 'Sie haben den Abfall dadurch reduziert, dass sie die Kartons wiederverwendet haben.', 'Sie haben den Abfall reduziert, dadurch dass sie die Kartons wiederverwendet haben.'],
    ['durch …', 'by means of / through', 'Durch is a preposition. Follow it with an accusative noun phrase.', 'He improved his pronunciation through regular practice.', 'Er hat seine Aussprache durch regelmäßiges Üben verbessert.'],
  ]],
  ['Alternative', [
    ['oder', 'or', coordinating, 'We can walk, or we can take the bus.', 'Wir können zu Fuß gehen oder den Bus nehmen.'],
    ['entweder … oder', 'either … or', 'Link parallel options. At the start of a main clause, entweder can be followed by the finite verb or by the full ordinary clause.', 'Either we cook at home or we order a pizza.', 'Entweder kochen wir zu Hause oder wir bestellen eine Pizza.', 'Entweder wir kochen zu Hause oder wir bestellen eine Pizza.'],
    ['alternativ', 'alternatively', adverb, 'You can pay in cash. Alternatively, you can pay by card.', 'Sie können bar bezahlen. Alternativ können Sie mit Karte bezahlen.'],
  ]],
  ['Correction', [
    ['sondern', 'but rather', 'Use sondern after a negated option to replace it with the correct one. Put a comma before sondern.', 'She doesn’t live in Berlin, but in Potsdam.', 'Sie wohnt nicht in Berlin, sondern in Potsdam.'],
    ['vielmehr', 'rather / more precisely', 'Use vielmehr to replace a rejected idea with a stronger or more accurate claim. At the start of a main clause, the finite verb follows.', 'It wasn’t a misunderstanding. Rather, it was a deliberate decision.', 'Es war kein Missverständnis. Vielmehr war es eine bewusste Entscheidung.'],
    ['stattdessen', 'instead', adverb, 'We didn’t go to the movies. Instead, we stayed home.', 'Wir sind nicht ins Kino gegangen. Stattdessen sind wir zu Hause geblieben.'],
  ]],
  ['Comparison', [
    ['wie', 'as (equality)', 'Use so … wie for equality with a positive adjective.', 'This suitcase is as heavy as mine.', 'Dieser Koffer ist so schwer wie meiner.'],
    ['als', 'than (inequality)', 'Use als after a comparative adjective, such as schneller or größer.', 'The new route is shorter than the old one.', 'Die neue Strecke ist kürzer als die alte.'],
    ['als ob', 'as if', 'Put the finite verb at the end of the clause. Konjunktiv II is common for an unreal comparison.', 'He acts as if he knew everything.', 'Er tut so, als ob er alles wüsste.'],
    ['je … desto', 'the more … the more', 'The je clause has a final finite verb. In the main clause, the finite verb follows the entire desto comparative phrase.', 'The more often I practice, the more confident I become.', 'Je öfter ich übe, desto sicherer werde ich.'],
  ]],
  ['Restriction', [
    ['außer wenn', 'except when / unless', subordinate, 'I cycle to work except when it’s snowing.', 'Ich fahre mit dem Fahrrad zur Arbeit, außer wenn es schneit.'],
    ['es sei denn, dass', 'unless', 'The finite verb goes at the end with dass. Es sei denn can also introduce a main clause without dass.', 'We’ll eat outside unless it rains.', 'Wir essen draußen, es sei denn, dass es regnet.'],
    ['insofern als', 'insofar as', 'Use this to limit a statement to the sense explained in the following clause. In the split form insofern, als …, the finite verb of the als clause comes last.', 'The criticism is justified insofar as the deadline really was missed.', 'Die Kritik ist insofern berechtigt, als die Frist tatsächlich verpasst wurde.'],
  ]],
  ['Absence', [
    ['ohne dass', 'without (someone doing something)', 'Use ohne dass for a full clause with a subject. Its finite verb comes last.', 'She left without anyone noticing.', 'Sie ging, ohne dass jemand es bemerkte.'],
    ['ohne … zu', 'without doing', infinitive, 'He signed the contract without reading it.', 'Er unterschrieb den Vertrag, ohne ihn zu lesen.'],
  ]],
  ['Replacement', [
    ['anstatt dass', 'instead of (someone doing something)', 'Use anstatt dass for a full clause with a subject. Its finite verb comes last.', 'Instead of the manager answering, her colleague replied.', 'Anstatt dass die Chefin antwortete, antwortete ihr Kollege.'],
    ['anstatt … zu', 'instead of doing', infinitive, 'Instead of calling me, she sent a message.', 'Anstatt mich anzurufen, schickte sie eine Nachricht.'],
  ]],
  ['Explanation', [
    ['das heißt', 'that is / that means', 'Das heißt can introduce a clarification. You can follow it with a comma and a main clause, or with a dass clause.', 'The store closes early today. That means we have to go now.', 'Der Laden schließt heute früher. Das heißt, wir müssen jetzt los.'],
    ['und zwar', 'specifically / to be precise', 'Use und zwar to add a precise detail. A short phrase can follow it without a verb.', 'We’re meeting tomorrow, at seven to be precise.', 'Wir treffen uns morgen, und zwar um sieben.'],
    ['nämlich', 'namely', 'Nämlich can introduce a detail that identifies or specifies what you just mentioned.', 'I have a problem, namely a broken printer.', 'Ich habe ein Problem, nämlich einen kaputten Drucker.'],
    ['mit anderen Worten', 'in other words', adverb, 'We have no other option. In other words, we have to wait.', 'Wir haben keine andere Wahl. Mit anderen Worten müssen wir warten.', 'Wir haben keine andere Wahl. Mit anderen Worten: Wir müssen warten.'],
  ]],
  ['Complement', [
    ['dass', 'that', subordinate, 'I hope that you can come tomorrow.', 'Ich hoffe, dass du morgen kommen kannst.'],
  ]],
];

const familiar = new Set(['und', 'auch', 'weil', 'aber', 'dass', 'oder', 'zuerst', 'dann']);
export const connectors = groups.flatMap(([group, entries], groupIndex) =>
  entries.map(([name, meaning, rule, english, german, ...variants], index) => {
    const id = `${groupIndex}-${index}`;
    return {
      id, group, name, meaning, rule, familiar: familiar.has(name),
      seed: { id: `seed-${id}`, connector: id, english, german, variants },
    };
  }),
);
export const byId = Object.fromEntries(connectors.map(item => [item.id, item]));
