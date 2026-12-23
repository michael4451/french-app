// The course. Blocks: ['p',html] ['ex',[[fr,en]..]] ['t',[head],[[row]..]] ['tip',html]
// Quiz: ['c',question,[right,wrong,..]] ['f','fr with ___',answer,'en'] ['b','fr sentence','en'] ['l','fr to hear and type']
export const LESSONS = [
{id:'sounds',lv:'A1',t:'Sounds and letters',s:'How French spelling maps to sound',b:[
['p','French uses the same 26 letters as English, plus accents. The spelling looks hard but is <b>regular</b>: once you know the patterns, you can read almost any word aloud. Tap any word in the example sentences to see it explained and to hear it.'],
['p','<b>Most final consonants are silent.</b> The ones usually heard are C, R, F and L (as in “CaReFuL”). A final <b>-e</b> is silent too, but it wakes up the consonant before it.'],
['ex',[['petit','small (final t silent)'],['petite','small, feminine (now you hear the t)'],['avec','with (c is heard)'],['Paris','Paris (s silent)']]],
['t',['Spelling','Sound','Example'],[['ou','oo in “food”','vous'],['u','say “ee” with rounded lips','tu'],['oi','wa','moi'],['au, eau','oh','eau'],['ai, è, ê','e in “bet”','lait'],['é, er, ez','ay, but shorter','café'],['an, en','nasal “ah”','enfant'],['on','nasal “oh”','bon'],['in, ain, un','nasal “a” of “bat”','pain'],['ch','sh','chat'],['gn','ny in “canyon”','montagne'],['ill','y in “yes” (usually)','fille']]],
['p','<b>Liaison:</b> a silent final consonant is often pronounced when the next word starts with a vowel. <i>les amis</i> sounds like “lay-<b>z</b>ami”.'],
['ex',[['les amis','the friends (z sound links them)'],['un petit enfant','a small child (t sound links them)']]],
['tip','Nasal vowels: let the air go through your nose, and do <b>not</b> pronounce the n.']],
v:[['le café','coffee; café'],["l'eau",'water'],['le pain','bread'],['le chat','cat'],["l'enfant",'child'],['la fille','girl; daughter'],['bon','good'],['petit','small'],['avec','with'],['la montagne','mountain']],
q:[['c','Which final consonant is usually pronounced?',['c, as in “avec”','t, as in “petit”','s, as in “Paris”','d, as in “grand”']],['c','How does “oi” sound?',['wa','oy','ee','oh']],['c','What happens in “les amis”?',['The s is heard as z','The s is heard as s','The s is silent','The m is silent']],['l','un petit café'],['l',"le chat et l'enfant"]]},

{id:'hello',lv:'A1',t:'Greetings and politeness',s:'Bonjour, merci, tu and vous',b:[
['p','Always start with <b>bonjour</b>: in a shop, a lift, or an email. Going straight to your question sounds rude in France.'],
['ex',[['Bonjour, madame !','Hello (madam)!'],['Salut, ça va ?','Hi, how are you?'],['Ça va bien, merci. Et toi ?','I’m well, thanks. And you?'],["Je m'appelle Léa.",'My name is Léa.'],['Enchanté !','Pleased to meet you!'],['Au revoir et bonne journée !','Goodbye and have a nice day!']]],
['p','French has two words for “you”. <b>tu</b> is for one friend, family member or child. <b>vous</b> is for strangers, anyone you’d be formal with, and any group.'],
['ex',[['Comment vas-tu ?','How are you? (friend)'],['Comment allez-vous ?','How are you? (formal, or a group)'],["S'il te plaît.",'Please. (friend)'],["S'il vous plaît.",'Please. (formal, or a group)']]],
['tip','If unsure, use <b>vous</b>. People will tell you when to switch: “On peut se tutoyer.”']],
v:[['bonjour','hello; good morning'],['bonsoir','good evening'],['salut','hi; bye (informal)'],['au revoir','goodbye'],['merci','thank you'],['oui','yes'],['non','no'],['pardon','sorry; excuse me'],['bien','well'],['la journée','day']],
q:[['c','You enter a bakery. What do you say first?',['Bonjour, madame.','Salut, toi !','Une baguette.','Bonne nuit.']],['c','Which one is for your boss?',['Comment allez-vous ?','Comment vas-tu ?','Ça va, toi ?']],['f','Je ___ Léa.',"m'appelle",'My name is Léa.'],['b','Ça va bien, merci.','I’m well, thanks.'],['l','au revoir et merci']]},

{id:'etre',lv:'A1',t:'Pronouns and être (to be)',s:'je suis, tu es, il est…',b:[
['p','French verbs change with the person doing the action. <b>être</b> (to be) is the most common verb, and it’s irregular, so learn it by heart.'],
['t',['Person','être','Meaning'],[['je','suis','I am'],['tu','es','you are (friend)'],['il / elle / on','est','he / she / one is'],['nous','sommes','we are'],['vous','êtes','you are (formal or group)'],['ils / elles','sont','they are']]],
['ex',[['Je suis étudiant.','I am a student. (no “a” with jobs)'],['Elle est française.','She is French.'],['Nous sommes à Paris.','We are in Paris.'],['Ils sont fatigués.','They are tired.']]],
['p','<b>on</b> literally means “one”, but in everyday French it usually means “we”. It takes the same form as il/elle.'],
['ex',[['On est prêts !','We’re ready!']]],
['tip','<b>ils</b> is used for men or mixed groups, <b>elles</b> only for all-female groups.']],
v:[['être','to be'],["l'étudiant",'student'],['fatigué','tired'],['prêt','ready'],['français','French'],['ici','here'],['la maison','house; home'],['le professeur','teacher'],['content','happy; pleased'],['aussi','also; too']],
q:[['f','Nous ___ à Paris.','sommes','We are in Paris.'],['f','Tu ___ fatigué ?','es','Are you tired?'],['f','Elles ___ ici.','sont','They are here.'],['c','“On est prêts” usually means…',['We are ready','He is ready','They are ready','I am ready']],['b','Je suis très content.','I am very happy.'],['l','vous êtes à la maison']]},

{id:'gender',lv:'A1',t:'Gender and articles',s:'le, la, l’, les, un, une, des',b:[
['p','Every French noun is <b>masculine</b> or <b>feminine</b>. The words around it change to match. Always learn a noun <i>with</i> its article.'],
['t',['','Masculine','Feminine','Plural'],[['the','le livre','la table','les livres'],['the (before a vowel)',"l'ami","l'école",'les amis'],['a / some','un livre','une table','des livres']]],
['p','English often drops the article; French almost never does. For things in general, use le/la/les.'],
['ex',[["J'aime le chocolat.",'I like chocolate.'],['Les enfants sont à la maison.','The children are at home.'],['Il y a des livres sur la table.','There are (some) books on the table.']]],
['p','<b>Useful clues.</b> Usually feminine: -tion, -té, -ette, -ence, -ie. Usually masculine: -age, -ment, -eau, -isme.'],
['ex',[['la nation, la liberté','the nation, freedom'],['le village, le gouvernement','the village, the government']]],
['p','<b>Plural:</b> add a silent <b>-s</b>. Words in -eau add <b>-x</b>, and most in -al become <b>-aux</b>: <i>le journal → les journaux</i>.'],
['tip','<b>il y a</b> means both “there is” and “there are”.']],
v:[['le livre','book'],['la table','table'],["l'ami",'friend'],["l'école",'school'],['le journal','newspaper'],['la ville','city; town'],['la rue','street'],['le jour','day'],['la voiture','car'],['le pays','country']],
q:[['c','la or le: “___ liberté”?',['la','le']],['c','le or la: “___ gouvernement”?',['le','la']],['c','Plural of “le journal”?',['les journaux','les journals','les journales']],['f',"J'aime ___ chocolat.",'le','I like chocolate.'],['f','Il y a ___ livres sur la table.','des','There are books on the table.'],['b','Les enfants sont à la maison.','The children are at home.']]},

{id:'avoir',lv:'A1',t:'avoir (to have) and age',s:'j’ai, tu as… and what French “has”',b:[
['t',['Person','avoir'],[["j'",'ai'],['tu','as'],['il / elle / on','a'],['nous','avons'],['vous','avez'],['ils / elles','ont']]],
['p','<b>je</b> becomes <b>j’</b> before a vowel. This shortening (elision) also happens with le, la, de, ne, que, me, te, se.'],
['p','French “has” many things that English “is”: age, hunger, thirst, fear, being right.'],
['ex',[["J'ai vingt ans.",'I am twenty. (I have twenty years)'],['Tu as faim ?','Are you hungry?'],['Elle a raison.','She is right.'],['Nous avons besoin de temps.','We need time.'],['Ils ont peur du chien.','They are afraid of the dog.']]],
['tip','Careful: <b>ils ont</b> (z sound) = they have; <b>ils sont</b> (s sound) = they are.']],
v:[['avoir','to have'],['la faim','hunger'],['la soif','thirst'],['la peur','fear'],['avoir raison','to be right'],['avoir besoin de','to need'],["l'an",'year'],['le temps','time; weather'],['le chien','dog'],['le frère','brother'],['la sœur','sister']],
q:[['f',"J'___ faim.",'ai','I am hungry.'],['f','Vous ___ raison.','avez','You are right.'],['c','“She is twenty” is…',['Elle a vingt ans.','Elle est vingt ans.','Elle est vingt.']],['c','“Ils ont un chien” means…',['They have a dog','They are a dog','He has a dog']],['b',"J'ai besoin de temps.",'I need time.'],['l','nous avons un chien']]},

{id:'numbers',lv:'A1',t:'Numbers, days and time',s:'0–100, dates, telling the time',b:[
['t',['','','',''],[['1 un','2 deux','3 trois','4 quatre'],['5 cinq','6 six','7 sept','8 huit'],['9 neuf','10 dix','11 onze','12 douze'],['13 treize','14 quatorze','15 quinze','16 seize'],['20 vingt','30 trente','40 quarante','50 cinquante'],['60 soixante','70 soixante-dix','80 quatre-vingts','90 quatre-vingt-dix'],['100 cent','1 000 mille','un million','un milliard = billion']]],
['p','70 is “sixty-ten”, 80 is “four twenties” and 90 is “four twenties ten”. So 75 = <i>soixante-quinze</i> and 99 = <i>quatre-vingt-dix-neuf</i>.'],
['ex',[['Il est quelle heure ?','What time is it?'],['Il est trois heures et demie.','It is half past three.'],['Le train part à dix-huit heures.','The train leaves at 6 p.m. (18:00)'],["Aujourd'hui, c'est lundi.",'Today is Monday.'],['le quatorze juillet','the fourteenth of July']]],
['tip','Newspapers write <b>2,5 %</b> with a comma and <b>10 000</b> with a space. A <b>milliard</b> is an English billion.']],
v:[['lundi','Monday'],['mardi','Tuesday'],['mercredi','Wednesday'],['jeudi','Thursday'],['vendredi','Friday'],['samedi','Saturday'],['dimanche','Sunday'],["l'heure",'hour; time'],["aujourd'hui",'today'],['demain','tomorrow'],['hier','yesterday'],['la semaine','week'],['le mois','month'],["l'année",'year']],
q:[['c','soixante-quinze =',['75','65','615','85']],['c','quatre-vingt-dix =',['90','80','410','70']],['c','“un milliard d’euros” is…',['a billion euros','a million euros','a thousand euros']],['f','Il est trois heures et ___.','demie','It is half past three.'],['b',"Aujourd'hui, c'est lundi.",'Today is Monday.'],['l','le train part à dix heures']]},

{id:'erverbs',lv:'A1',t:'Regular -er verbs',s:'The pattern behind 90% of French verbs',b:[
['p','Take off <b>-er</b> and add the endings. This one pattern unlocks thousands of verbs.'],
['t',['Person','parler (to speak)'],[['je','parl<b>e</b>'],['tu','parl<b>es</b>'],['il / elle / on','parl<b>e</b>'],['nous','parl<b>ons</b>'],['vous','parl<b>ez</b>'],['ils / elles','parl<b>ent</b>']]],
['p','<b>parle, parles and parlent all sound the same.</b> The endings -e, -es, -ent are silent, so the pronoun does the work.'],
['p','One French present covers three English ones: <i>je parle</i> = I speak, I am speaking, I do speak.'],
['ex',[['Je travaille à Lyon.','I work in Lyon.'],['Elles regardent un film.','They are watching a film.'],["Nous aimons la musique.",'We like music.'],['Vous parlez trop vite !','You speak too fast!']]],
['tip','Tap a verb in any example or article to open its full conjugation table.']],
v:[['parler','to speak; to talk'],['travailler','to work'],['regarder','to watch; to look at'],['aimer','to like; to love'],['habiter','to live (somewhere)'],['chercher','to look for'],['trouver','to find'],['donner','to give'],['demander','to ask'],['penser','to think']],
q:[['f','Nous ___ français. (parler)','parlons','We speak French.'],['f','Ils ___ à Lyon. (travailler)','travaillent','They work in Lyon.'],['c','Which one sounds different?',['parlez','parle','parles','parlent']],['c','“Je cherche” means…',['I am looking for','I am searching my','I church','I give']],['b','Elles regardent un film.','They are watching a film.'],['l',"j'habite à Paris"]]},

{id:'negation',lv:'A1',t:'Saying no',s:'ne … pas, jamais, plus, rien',b:[
['p','Negation wraps around the verb: <b>ne</b> + verb + <b>pas</b>. Before a vowel, ne becomes <b>n’</b>.'],
['ex',[['Je ne parle pas anglais.','I don’t speak English.'],["Ce n'est pas vrai.",'It’s not true.'],["Il n'habite plus ici.",'He no longer lives here.'],['Elle ne travaille jamais le lundi.','She never works on Mondays.'],['Nous ne voyons rien.','We see nothing.'],["Il n'y a personne.",'There is nobody.']]],
['p','After a negative, un/une/des become <b>de</b> (or d’).'],
['ex',[["J'ai un chien. Je n'ai pas de chien.",'I have a dog. I don’t have a dog.']]],
['p','<b>ne … que</b> is not negative: it means <b>only</b>. Newspapers love it.'],
['ex',[['Il ne reste que deux jours.','Only two days are left.']]],
['tip','In speech people drop the ne: “J’sais pas”. In writing, keep it.']],
v:[['ne … pas','not'],['jamais','never'],['plus','more; (with ne) no longer'],['rien','nothing'],['personne','nobody (with ne)'],['vrai','true'],['faux','false; wrong'],['voir','to see'],['rester','to stay; to remain'],['encore','still; again']],
q:[['f','Je ___ parle pas anglais.','ne','I don’t speak English.'],['f',"Je n'ai pas ___ chien.",'de','I don’t have a dog.'],['c','“Il ne reste que deux jours” means…',['Only two days are left','Two days are not left','It has been two days']],['c','“Elle ne travaille plus” means…',['She no longer works','She works more','She never works']],['b',"Ce n'est pas vrai.",'It’s not true.'],['l','il ne travaille jamais']]},

{id:'questions',lv:'A1',t:'Asking questions',s:'est-ce que, qui, quoi, où, quand',b:[
['p','There are three ways to ask the same yes/no question, from casual to formal:'],
['ex',[['Tu parles français ?','(casual: just raise your voice)'],['Est-ce que tu parles français ?','(neutral: put est-ce que in front)'],['Parles-tu français ?','(formal or written: swap verb and pronoun)']]],
['t',['French','English'],[['qui','who'],['que / quoi / qu’est-ce que','what'],['où','where'],['quand','when'],['comment','how'],['pourquoi','why'],['combien','how much / many'],['quel, quelle','which / what']]],
['ex',[['Où habites-tu ?','Where do you live?'],["Qu'est-ce que c'est ?",'What is it?'],['Pourquoi est-ce que tu pleures ?','Why are you crying?'],['Combien ça coûte ?','How much does it cost?'],['A-t-il raison ?','Is he right?']]],
['tip','The <b>-t-</b> in <i>a-t-il</i> has no meaning. It just separates two vowels.']],
v:[['qui','who'],['où','where'],['quand','when'],['comment','how'],['pourquoi','why'],['parce que','because'],['combien','how much; how many'],['quel','which; what'],['coûter','to cost'],['la question','question'],['la réponse','answer']],
q:[['c','“When” is…',['quand','où','comment','combien']],['f','___ habites-tu ?','Où','Where do you live?'],['c','In “A-t-il raison ?”, the t…',['only separates two vowels','means “you”','makes it negative']],['b',"Qu'est-ce que c'est ?",'What is it?'],['l','combien ça coûte'],['c','“Pourquoi ? ___ je suis fatigué.”',['Parce que','Pourquoi','Combien']]]},

{id:'adjectives',lv:'A1',t:'Adjectives',s:'Agreement and position',b:[
['p','Adjectives agree with their noun: usually <b>+e</b> for feminine and <b>+s</b> for plural.'],
['t',['','Singular','Plural'],[['Masculine','grand','grands'],['Feminine','grande','grandes']]],
['p','Some change more:'],
['t',['Masculine','Feminine','Meaning'],[['beau','belle','beautiful'],['nouveau','nouvelle','new'],['vieux','vieille','old'],['heureux','heureuse','happy'],['actif','active','active'],['blanc','blanche','white'],['public','publique','public']]],
['p','Most adjectives come <b>after</b> the noun. A small group comes <b>before</b>: beauty, age, goodness, size (beau, jeune, vieux, nouveau, bon, mauvais, grand, petit).'],
['ex',[['une voiture rouge','a red car'],['une petite voiture','a small car'],['une nouvelle loi européenne','a new European law'],['Ces maisons sont vieilles.','These houses are old.']]],
['tip','Some change meaning with position: <i>un ancien ministre</i> is a former minister, <i>un bâtiment ancien</i> is an old building.']],
v:[['grand','big; tall'],['nouveau','new'],['vieux','old'],['beau','beautiful'],['jeune','young'],['mauvais','bad'],['heureux','happy'],['rouge','red'],['important','important'],['la loi','law'],['ancien','former; old']],
q:[['f','une ___ voiture (petit)','petite','a small car'],['c','Feminine of “nouveau”?',['nouvelle','nouveaue','nouveause']],['c','Which is right?',['une voiture rouge','une rouge voiture','un voiture rouge']],['c','“un ancien ministre” is…',['a former minister','an old man','an antique']],['b','Ces maisons sont vieilles.','These houses are old.'],['l','une grande ville']]},

{id:'possess',lv:'A1',t:'My, your, this, that',s:'mon, ma, mes; ce, cette, ces',b:[
['t',['','Masculine','Feminine','Plural'],[['my','mon','ma','mes'],['your (tu)','ton','ta','tes'],['his / her / its','son','sa','ses'],['our','notre','notre','nos'],['your (vous)','votre','votre','vos'],['their','leur','leur','leurs'],['this / that','ce (cet)','cette','ces']]],
['p','The word agrees with the <b>thing owned</b>, not the owner. <i>sa voiture</i> is his car or her car.'],
['ex',[['Paul aime sa mère.','Paul loves his mother.'],['Marie aime son père.','Marie loves her father.'],['Cet homme est mon voisin.','This man is my neighbour.'],['Leurs enfants sont grands.','Their children are tall.']]],
['tip','Before a vowel, use mon/ton/son even for feminine nouns: <b>mon amie</b>. And ce becomes <b>cet</b>: <b>cet hôtel</b>.']],
v:[['la mère','mother'],['le père','father'],['la famille','family'],["l'homme",'man'],['la femme','woman; wife'],['le voisin','neighbour'],['les parents','parents'],['la vie','life'],['le travail','work; job'],['le nom','name']],
q:[['c','“her father” is…',['son père','sa père','ses père']],['c','“my (female) friend” is…',['mon amie','ma amie','mes amie']],['f','___ enfants sont grands. (their)','Leurs','Their children are tall.'],['f','___ femme est professeur. (this)','Cette','This woman is a teacher.'],['b','Cet homme est mon voisin.','This man is my neighbour.'],['l','ma mère et mon père']]},

{id:'aller',lv:'A1',t:'aller, à and de',s:'Going places, near future, contractions',b:[
['t',['Person','aller (to go)'],[['je','vais'],['tu','vas'],['il / elle / on','va'],['nous','allons'],['vous','allez'],['ils / elles','vont']]],
['p','<b>aller + infinitive</b> = “going to do”. It’s the easiest way to talk about the future.'],
['ex',[['Je vais partir demain.','I’m going to leave tomorrow.'],['Le prix va augmenter.','The price is going to go up.']]],
['p','<b>à</b> (to, at, in) and <b>de</b> (of, from) merge with le and les. This is <b>obligatory</b>:'],
['t',['','+ le','+ la','+ l’','+ les'],[['à','<b>au</b>','à la','à l’','<b>aux</b>'],['de','<b>du</b>','de la','de l’','<b>des</b>']]],
['ex',[['Nous allons au cinéma.','We are going to the cinema.'],['le président du pays','the president of the country'],['Elle parle aux enfants.','She is talking to the children.'],['la fin des vacances','the end of the holidays']]],
['tip','So <b>des</b> has two jobs: “some” (plural of un) and “of the” (de + les). When you tap it, the app tells you which one it is.']],
v:[['aller','to go'],['partir','to leave'],['le prix','price; prize'],['augmenter','to increase'],['le cinéma','cinema'],['la fin','end'],['les vacances','holidays'],['le président','president'],['le bureau','office; desk'],['le magasin','shop']],
q:[['c','“to the cinema” is…',['au cinéma','à le cinéma','du cinéma']],['f','le président ___ pays','du','the president of the country'],['f','Nous ___ partir demain.','allons','We are going to leave tomorrow.'],['c','In “la fin des vacances”, des means…',['of the','some','the']],['b','Le prix va augmenter.','The price is going to go up.'],['l','je vais au bureau']]},

{id:'irregular',lv:'A2',t:'Essential irregular verbs',s:'faire, pouvoir, vouloir, devoir, savoir…',b:[
['t',['','faire','pouvoir','vouloir','devoir'],[['je','fais','peux','veux','dois'],['tu','fais','peux','veux','dois'],['il / elle','fait','peut','veut','doit'],['nous','faisons','pouvons','voulons','devons'],['vous','<b>faites</b>','pouvez','voulez','devez'],['ils / elles','<b>font</b>','peuvent','veulent','doivent']]],
['p','pouvoir (can), vouloir (want) and devoir (must) are followed directly by an <b>infinitive</b>.'],
['ex',[['Je peux venir demain.','I can come tomorrow.'],['Le gouvernement veut changer la loi.','The government wants to change the law.'],['Vous devez répondre.','You must answer.'],['Il fait froid.','It’s cold. (weather uses faire)']]],
['p','Two verbs for “know”: <b>savoir</b> for facts and skills, <b>connaître</b> for people and places.'],
['ex',[['Je sais nager.','I know how to swim.'],['Je connais cette ville.','I know this city.']]],
['tip','<b>il faut</b> + infinitive = “it is necessary to”, “you have to”. It never changes person.']],
v:[['faire','to do; to make'],['pouvoir','can; to be able to'],['vouloir','to want'],['devoir','must; to have to; to owe'],['savoir','to know (a fact)'],['connaître','to know (a person, place)'],['venir','to come'],['dire','to say'],['prendre','to take'],['mettre','to put'],['il faut','it is necessary; must'],['changer','to change']],
q:[['f','Ils ___ venir. (pouvoir)','peuvent','They can come.'],['f','Vous ___ quoi ? (faire)','faites','What are you doing?'],['c','“I know Marie” is…',['Je connais Marie','Je sais Marie','Je peux Marie']],['c','“Il faut partir” means…',['We have to leave','He makes leave','He wants to leave']],['b','Je peux venir demain.','I can come tomorrow.'],['l','il fait froid']]},

{id:'irre',lv:'A2',t:'-ir and -re verbs',s:'finir, vendre and partir patterns',b:[
['t',['','finir (finish)','vendre (sell)','partir (leave)'],[['je','fin<b>is</b>','vend<b>s</b>','par<b>s</b>'],['tu','fin<b>is</b>','vend<b>s</b>','par<b>s</b>'],['il / elle','fin<b>it</b>','vend','par<b>t</b>'],['nous','fin<b>issons</b>','vend<b>ons</b>','part<b>ons</b>'],['vous','fin<b>issez</b>','vend<b>ez</b>','part<b>ez</b>'],['ils / elles','fin<b>issent</b>','vend<b>ent</b>','part<b>ent</b>']]],
['p','Like finir: choisir, réussir, agir, réfléchir, grandir. Like partir: sortir, dormir, servir. Like vendre: attendre, répondre, perdre, entendre.'],
['ex',[['Nous choisissons un livre.','We are choosing a book.'],['Elle attend le bus.','She is waiting for the bus. (no “for” in French)'],['Les enfants dorment.','The children are sleeping.'],["L'entreprise perd de l'argent.",'The company is losing money.']]],
['tip','In most of these verbs you <b>can</b> hear the plural: il finit / ils fini<b>ss</b>ent, il part / ils par<b>t</b>ent.']],
v:[['finir','to finish'],['choisir','to choose'],['réussir','to succeed'],['vendre','to sell'],['attendre','to wait for'],['répondre','to answer'],['perdre','to lose'],['entendre','to hear'],['sortir','to go out'],['dormir','to sleep'],["l'entreprise",'company; business'],["l'argent",'money; silver']],
q:[['f','Nous ___ un livre. (choisir)','choisissons','We are choosing a book.'],['f','Elle ___ le bus. (attendre)','attend','She is waiting for the bus.'],['f','Ils ___ bien. (dormir)','dorment','They sleep well.'],['c','“She waits for the bus”:',['Elle attend le bus','Elle attend pour le bus','Elle attend au bus']],['b',"L'entreprise perd de l'argent.",'The company is losing money.'],['l','ils finissent demain']]},

{id:'partitive',lv:'A2',t:'Quantities: some, much, a lot of',s:'du, de la, des, beaucoup de',b:[
['p','For an unspecified amount, use the <b>partitive</b>: du, de la, de l’. English often says nothing at all.'],
['ex',[['Je mange du pain et de la confiture.','I eat bread and jam.'],["Il boit de l'eau.",'He drinks water.'],['Elle a du courage.','She has courage.']]],
['p','After quantity words and negatives, just <b>de</b>:'],
['ex',[['beaucoup de gens','a lot of people'],['un peu de lait','a little milk'],['trop de problèmes','too many problems'],['plus de travail, moins de temps','more work, less time'],["Je n'ai pas d'argent.",'I don’t have any money.']]],
['p','<b>en</b> replaces “of it / of them”:'],
['ex',[["Tu as des frères ? Oui, j'en ai deux.",'Do you have brothers? Yes, I have two (of them).']]],
['tip','<b>la plupart des</b> (most) and <b>plusieurs</b> (several) are exceptions worth memorising.']],
v:[['manger','to eat'],['boire','to drink'],['beaucoup','a lot; much'],['un peu','a little'],['trop','too much; too many'],['moins','less; fewer'],['assez','enough'],['les gens','people'],['plusieurs','several'],['la plupart','most'],['le lait','milk']],
q:[['f','Je mange ___ pain.','du','I eat bread.'],['f','beaucoup ___ gens','de','a lot of people'],['c','“I have two (of them)”:',["J'en ai deux","J'ai deux en","J'y ai deux"]],['c','“less time” is…',['moins de temps','moins du temps','peu temps']],['b',"Je n'ai pas d'argent.",'I don’t have any money.'],['l','il y a trop de problèmes']]},

{id:'pc1',lv:'A2',t:'Past tense with avoir',s:'passé composé: j’ai parlé',b:[
['p','To say what happened: <b>avoir</b> (present) + <b>past participle</b>. <i>J’ai mangé</i> = I ate / I have eaten.'],
['t',['Infinitive','Participle','Example'],[['-er','→ é','parlé'],['-ir','→ i','fini'],['-re','→ u','vendu']]],
['p','The most common irregular participles, which you’ll meet in every article:'],
['t',['Verb','Participle','Verb','Participle'],[['avoir','eu','être','été'],['faire','fait','dire','dit'],['voir','vu','pouvoir','pu'],['prendre','pris','mettre','mis'],['vouloir','voulu','devoir','dû'],['écrire','écrit','ouvrir','ouvert']]],
['ex',[["J'ai fini mon travail.",'I finished my work.'],['Le ministre a annoncé une réforme.','The minister announced a reform.'],["Nous n'avons pas compris.",'We didn’t understand.'],['Ils ont déjà mangé.','They have already eaten.']]],
['tip','Negation wraps the auxiliary only: je <b>n’</b>ai <b>pas</b> compris.']],
v:[['annoncer','to announce'],['le ministre','minister'],['la réforme','reform'],['comprendre','to understand'],['déjà','already'],['écrire','to write'],['ouvrir','to open'],['décider','to decide'],['le résultat','result'],['le problème','problem']],
q:[['f',"J'ai ___ mon travail. (finir)",'fini','I finished my work.'],['f','Elle a ___ un film. (voir)','vu','She saw a film.'],['c','Participle of “prendre”?',['pris','prendu','prené']],['c','“We didn’t understand”:',["Nous n'avons pas compris","Nous avons ne pas compris","Nous n'avons compris pas"]],['b','Ils ont déjà mangé.','They have already eaten.'],['l','le ministre a annoncé une réforme']]},

{id:'pc2',lv:'A2',t:'Past tense with être',s:'Movement verbs and agreement',b:[
['p','About 15 verbs of movement or change of state use <b>être</b>: aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, devenir, retourner, passer.'],
['p','With être, the participle <b>agrees with the subject</b>:'],
['ex',[['Il est allé à Nice.','He went to Nice.'],['Elle est allée à Nice.','She went to Nice.'],['Ils sont partis.','They left.'],['Elles sont parties.','They (women) left.'],['Elle est née en 1990.','She was born in 1990.'],['Il est mort hier.','He died yesterday.']]],
['p','<b>Reflexive verbs</b> (with se) use être too:'],
['ex',[['Je me suis levé tôt.','I got up early.'],['Ils se sont rencontrés à Lille.','They met in Lille.']]],
['tip','With <b>avoir</b>, the participle agrees only when the object comes <i>before</i> it: <i>la lettre que j’ai écrit<b>e</b></i>.']],
v:[['arriver','to arrive; to happen'],['entrer','to enter'],['monter','to go up'],['descendre','to go down'],['tomber','to fall'],['naître','to be born'],['mourir','to die'],['devenir','to become'],['se lever','to get up'],['rencontrer','to meet'],['tôt','early'],['tard','late']],
q:[['f','Elle est ___ à Nice. (aller)','allée','She went to Nice.'],['f','Ils ___ partis hier.','sont','They left yesterday.'],['c','“He died”:',['Il est mort','Il a mort','Il a mouru']],['c','“Elles sont parties”: why -es?',['The subject is feminine plural','The verb is plural','It is polite']],['b','Je me suis levé tôt.','I got up early.'],['l','elle est née à Paris']]},

{id:'imparfait',lv:'A2',t:'The imperfect',s:'Descriptions and habits in the past',b:[
['p','Take the <b>nous</b> form, drop -ons, and add <b>-ais, -ais, -ait, -ions, -iez, -aient</b>. The only irregular stem is être: <b>ét-</b>.'],
['ex',[["Quand j'étais petit, j'habitais à Lille.",'When I was little, I used to live in Lille.'],['Il faisait froid et il pleuvait.','It was cold and it was raining.'],['Les gens attendaient depuis une heure.','People had been waiting for an hour.']]],
['p','<b>Imperfect</b> = background, habit, what was going on. <b>Passé composé</b> = the event that happened.'],
['ex',[['Je dormais quand le téléphone a sonné.','I was sleeping when the phone rang.']]],
['tip','<b>depuis</b> with the present means “have been … for/since”: <i>J’habite ici depuis dix ans.</i>']],
v:[['pendant','during; for'],['depuis','since; for'],['il pleut','it’s raining'],['froid','cold'],['chaud','hot; warm'],['le téléphone','telephone'],['toujours','always; still'],['souvent','often'],['avant','before'],['après','after'],['quand','when']],
q:[['f',"Quand j'___ petit… (être)",'étais','When I was little…'],['f','Nous ___ à Lille. (habiter)','habitions','We used to live in Lille.'],['c','“Je dormais quand il est arrivé”: the event is…',['il est arrivé','je dormais']],['c','“I have lived here for ten years”:',["J'habite ici depuis dix ans","J'ai habité ici pour dix ans"]],['b','Il faisait froid.','It was cold.'],['l','les gens attendaient']]},

{id:'objects',lv:'A2',t:'Object pronouns',s:'le, la, les, lui, leur, y, en',b:[
['p','Object pronouns go <b>before</b> the verb, unlike in English.'],
['t',['Direct (whom, what)','Indirect (to whom)'],[['me, te, nous, vous','me, te, nous, vous'],['le / la / l’ = him, her, it','lui = to him, to her'],['les = them','leur = to them']]],
['ex',[['Je le vois.','I see him / it.'],['Elle les connaît.','She knows them.'],['Je lui parle.','I speak to him / her.'],['Il leur a donné un livre.','He gave them a book.'],['Je ne la comprends pas.','I don’t understand her / it.']]],
['p','<b>y</b> replaces à + thing or a place; <b>en</b> replaces de + thing.'],
['ex',[["J'y vais.",'I’m going there.'],["J'en parle souvent.",'I often talk about it.']]],
['tip','<b>le, la, les</b> before a noun mean “the”; before a verb they mean “him, her, it, them”.']],
v:[['lui','to him; to her'],['leur','to them; their'],['montrer','to show'],['envoyer','to send'],['aider','to help'],['expliquer','to explain'],['la lettre','letter'],['le message','message'],['ensemble','together'],['chaque','each; every']],
q:[['c','“I see her”:',['Je la vois','Je vois la','Je lui vois']],['c','“She speaks to them”:',['Elle leur parle','Elle les parle','Elle parle leur']],['f',"J'___ vais.",'y','I’m going there.'],['c','In “Il les lit”, les means…',['them','the','their']],['b','Je ne le comprends pas.','I don’t understand him.'],['l','je lui parle souvent']]},

{id:'futur',lv:'A2',t:'The future tense',s:'je parlerai, il sera',b:[
['p','Infinitive (drop a final -e) + <b>-ai, -as, -a, -ons, -ez, -ont</b>: the endings of avoir.'],
['t',['Verb','Future stem','il / elle'],[['parler','parler-','parlera'],['être','ser-','sera'],['avoir','aur-','aura'],['aller','ir-','ira'],['faire','fer-','fera'],['pouvoir','pourr-','pourra'],['devoir','devr-','devra'],['venir','viendr-','viendra'],['voir','verr-','verra']]],
['ex',[['La réunion aura lieu mardi.','The meeting will take place on Tuesday.'],['Nous serons là.','We will be there.'],['Quand il arrivera, nous mangerons.','When he arrives, we will eat. (future after quand)'],['Le texte devra être voté.','The bill will have to be voted on.']]],
['tip','<b>avoir lieu</b> = to take place. You’ll see it constantly in the news.']],
v:[['avoir lieu','to take place'],['la réunion','meeting'],['bientôt','soon'],['prochain','next'],['dernier','last'],['le texte','text; bill'],['voter','to vote'],["l'avenir",'future'],['commencer','to begin'],['continuer','to continue']],
q:[['f','Il ___ là demain. (être)','sera','He will be there tomorrow.'],['f','Nous ___ le temps. (avoir)','aurons','We will have time.'],['c','“elle ira” comes from…',['aller','avoir','être']],['c','“aura lieu” means…',['will take place','will have a bed','had a place']],['b','La réunion aura lieu mardi.','The meeting will take place on Tuesday.'],['l','ils viendront demain']]},

{id:'relative',lv:'B1',t:'Linking ideas: qui, que, dont, où',s:'The key to long newspaper sentences',b:[
['p','<b>qui</b> = subject of what follows (a verb comes next). <b>que</b> = object (a new subject comes next).'],
['ex',[["l'homme qui parle",'the man who is speaking'],["l'homme que je vois",'the man (that) I see'],['la loi que le Sénat a votée','the law the Senate passed']]],
['p','<b>dont</b> = of which, whose (replaces de + …). <b>où</b> = where, but also <b>when</b>.'],
['ex',[['le film dont je parle','the film I’m talking about'],['un pays dont la dette augmente','a country whose debt is rising'],['la ville où je suis né','the city where I was born'],['le jour où il est parti','the day (when) he left']]],
['p','After a preposition: <b>lequel, laquelle, lesquels</b>: <i>la raison pour laquelle…</i> (the reason why…).'],
['tip','In a long sentence, find the main verb first. Then treat every qui / que / dont block as an extra you can set aside.']],
v:[['dont','of which; whose'],['la dette','debt'],['la raison','reason'],['le Sénat','Senate'],["l'État",'state'],['lequel','which'],['selon','according to'],['ainsi','thus; so'],['cependant','however'],['tandis que','while; whereas']],
q:[['c',"l'homme ___ parle",['qui','que','dont']],['c',"l'homme ___ je vois",['que','qui','où']],['c','le film ___ je parle',['dont','que','qui']],['c','“le jour où il est parti” means…',['the day when he left','the day where he left it','the day of the party']],['b','la ville où je suis né','the city where I was born'],['l','un pays dont la dette augmente']]},

{id:'conditionnel',lv:'B1',t:'The conditional',s:'Would, could, and “reportedly”',b:[
['p','Future stem + imperfect endings: je parler<b>ais</b>, il ser<b>ait</b>, nous aur<b>ions</b>.'],
['ex',[['Je voudrais un café.','I would like a coffee.'],["Si j'avais le temps, je lirais plus.",'If I had time, I would read more.'],['Vous devriez partir.','You should leave.'],['On pourrait attendre.','We could wait.']]],
['p','<b>In the news, the conditional means “allegedly”.</b> The journalist is reporting something not confirmed:'],
['ex',[["L'accident aurait fait trois morts.",'The accident reportedly killed three people.'],['Le suspect serait en fuite.','The suspect is said to be on the run.']]],
['tip','“If” sentences: si + <b>imperfect</b>, then <b>conditional</b>. Never put the conditional right after si.']],
v:[['si','if; so; yes (to a negative)'],['lire','to read'],['peut-être','maybe'],["l'accident",'accident'],['le mort','dead person'],['la fuite','escape; leak'],['croire','to believe'],['permettre','to allow'],['proposer','to suggest; to offer'],['mieux','better']],
q:[['f','Je ___ un café. (vouloir)','voudrais','I would like a coffee.'],['c','“Il serait malade” in a news report:',['He is reportedly ill','He will be ill','He was ill']],['c',"Si j'___ le temps…",['avais','aurais','aurai']],['c','“Vous devriez” means…',['you should','you must','you will have to']],['b','On pourrait attendre.','We could wait.'],['l','je voudrais partir']]},

{id:'subjonctif',lv:'B1',t:'The subjunctive',s:'After il faut que, vouloir que, bien que',b:[
['p','The subjunctive follows expressions of <b>necessity, desire, doubt or emotion</b> + que. Take the <b>ils</b> form of the present, drop -ent, and add <b>-e, -es, -e, -ions, -iez, -ent</b>.'],
['t',['','être','avoir','faire','pouvoir','aller'],[['que je','sois','aie','fasse','puisse','aille'],['qu’il','soit','ait','fasse','puisse','aille'],['que nous','soyons','ayons','fassions','puissions','allions'],['qu’ils','soient','aient','fassent','puissent','aillent']]],
['ex',[["Il faut que tu viennes.",'You have to come.'],['Je veux qu’il soit là.','I want him to be there.'],['Bien que le texte soit court, il est difficile.','Although the text is short, it is difficult.'],['Elle travaille pour que ses enfants puissent étudier.','She works so that her children can study.']]],
['tip','For reading, you only need to <b>recognise</b> it. It rarely changes the meaning, but it tells you a feeling or condition is involved.']],
v:[['bien que','although'],['pour que','so that'],['avant que','before'],['afin de','in order to'],['il est possible que','it is possible that'],['craindre','to fear'],['difficile','difficult'],['facile','easy'],['étudier','to study'],['nécessaire','necessary']],
q:[['c','Il faut que tu ___.',['viennes','viens','viendras']],['f','Je veux qu’il ___ là. (être)','soit','I want him to be there.'],['c','“bien que” means…',['although','so that','very well']],['c','“qu’ils puissent” comes from…',['pouvoir','puiser','prendre']],['b','Il faut que tu viennes.','You have to come.'],['l','il faut que je parte']]},

{id:'passive',lv:'B1',t:'Passive, se and participles',s:'How journalists hide the subject',b:[
['p','<b>être + past participle + par</b> = passive. The participle agrees with the subject.'],
['ex',[['La loi a été adoptée par le Parlement.','The law was adopted by Parliament.'],['Deux hommes ont été arrêtés.','Two men were arrested.'],['Les élections sont prévues en mai.','The elections are planned for May.']]],
['p','French also uses <b>on</b> and <b>se</b> where English uses a passive:'],
['ex',[['On a trouvé une solution.','A solution was found.'],['Ce livre se vend bien.','This book sells well.']]],
['p','A <b>present participle</b> (-ant) or a lone past participle can replace a whole clause:'],
['ex',[['une loi interdisant la publicité','a law banning advertising'],['Interrogé par la presse, le maire a refusé de répondre.','Questioned by the press, the mayor refused to answer.'],['en travaillant','while / by working']]],
['tip','Distinguish: <i>il <b>est</b> arrivé</i> (he arrived, a movement verb) and <i>il <b>est</b> arrêté</i> (he is arrested, passive).']],
v:[['adopter','to adopt; to pass (a law)'],['arrêter','to stop; to arrest'],['prévoir','to plan; to forecast'],["l'élection",'election'],['interdire','to forbid'],['le maire','mayor'],['refuser','to refuse'],['la presse','press'],['le Parlement','Parliament'],['la solution','solution']],
q:[['f','Deux hommes ont été ___. (arrêter)','arrêtés','Two men were arrested.'],['c','“On a trouvé une solution” is best translated…',['A solution was found','One finds solutions','We need a solution']],['c','“une loi interdisant…” means…',['a law banning…','a banned law','while banning']],['c','“en travaillant” means…',['by working','in workers','worked']],['b','La loi a été adoptée.','The law was adopted.'],['l','les élections sont prévues en mai']]},

{id:'news',lv:'B1',t:'Reading a newspaper',s:'Headlines, literary tenses and connectors',b:[
['p','<b>Headlines</b> drop verbs and articles and use the present for past events.'],
['ex',[['Grève à la SNCF : trafic très perturbé','Rail strike: services badly disrupted'],['Retraites : le gouvernement recule','Pensions: the government backs down']]],
['p','The <b>passé simple</b> is a written-only past. You just need to recognise it: il <b>fut</b> (was), il <b>eut</b> (had), il <b>fit</b> (did), il <b>annonça</b>, ils <b>décidèrent</b>.'],
['ex',[['Il fut président pendant dix ans.','He was president for ten years.'],['Ils refusèrent de partir.','They refused to leave.']]],
['p','<b>Connectors</b> show the logic of the argument:'],
['t',['French','English'],[['en effet','indeed; this is because'],['en revanche','on the other hand'],['pourtant','yet'],['d’ailleurs','besides'],['toutefois','however'],['alors que','while; whereas'],['à la suite de','following'],['afin de','in order to'],['quant à','as for'],['notamment','in particular']]],
['p','<b>False friends</b> to watch: <i>actuellement</i> = currently, <i>éventuellement</i> = possibly, <i>assister à</i> = to attend, <i>une manifestation</i> = a protest.'],
['tip','Read the headline, then the first paragraph (the <i>chapô</i>). It answers who, what, when and where. Don’t look up every word: aim for the ones that repeat.']],
v:[['la grève','strike'],['le gouvernement','government'],['la retraite','retirement; pension'],['en effet','indeed'],['en revanche','on the other hand'],['pourtant','yet; however'],['notamment','in particular'],['actuellement','currently'],['la manifestation','protest; demonstration'],["l'enquête",'investigation; survey'],['le chiffre','figure; number'],['la hausse','rise; increase'],['la baisse','fall; decrease']],
q:[['c','“actuellement” means…',['currently','actually','finally']],['c','“une manifestation” is…',['a protest','an appearance','a party']],['c','“il fut” is the passé simple of…',['être','faire','fuir']],['c','“en revanche” means…',['on the other hand','in revenge','in advance']],['b','Il fut président pendant dix ans.','He was president for ten years.'],['l','le gouvernement recule']]}
];

// Graded texts written for this course: [French, English] per sentence.
export const STORIES = [
{id:'s1',lv:'A1',t:'Le chat de Marie',x:[['Marie a un chat.','Marie has a cat.'],["Il s'appelle Minou.",'His name is Minou.'],['Minou est petit et noir.','Minou is small and black.'],['Il aime le lait et le poisson.','He likes milk and fish.'],['Le matin, il dort sur la chaise.','In the morning, he sleeps on the chair.'],['Le soir, il joue avec Marie.','In the evening, he plays with Marie.'],['Marie aime beaucoup son chat.','Marie loves her cat very much.'],["Mais aujourd'hui, Minou n'est pas à la maison.",'But today, Minou is not at home.'],['Où est-il ?','Where is he?'],['Il est dans le jardin, avec un autre chat !','He is in the garden, with another cat!']]},
{id:'s2',lv:'A1',t:'Une journée à Paris',x:[['Paul habite à Paris avec sa famille.','Paul lives in Paris with his family.'],['Il a trente ans et il travaille dans un bureau.','He is thirty and works in an office.'],['Tous les jours, il prend le métro à huit heures.','Every day, he takes the metro at eight o’clock.'],['À midi, il mange un sandwich avec ses collègues.','At noon, he eats a sandwich with his colleagues.'],['Ils parlent du travail et du week-end.','They talk about work and the weekend.'],['Le soir, Paul va au marché.','In the evening, Paul goes to the market.'],['Il achète du pain, du fromage et des pommes.','He buys bread, cheese and apples.'],['Il rentre à la maison à sept heures.','He gets home at seven o’clock.'],['Ses enfants sont contents de le voir.','His children are happy to see him.'],['Demain, ils vont visiter un musée ensemble.','Tomorrow, they are going to visit a museum together.']]},
{id:'s3',lv:'A2',t:'Le marché du village',x:[['Chaque samedi, il y a un grand marché dans notre village.','Every Saturday, there is a big market in our village.'],['Les agriculteurs de la région vendent leurs légumes et leurs fruits.','Farmers from the region sell their vegetables and fruit.'],['Samedi dernier, je suis allé au marché avec ma grand-mère.','Last Saturday, I went to the market with my grandmother.'],['Elle voulait acheter des tomates pour faire une soupe.','She wanted to buy tomatoes to make a soup.'],['Le vendeur nous a dit que la récolte était mauvaise cette année.','The seller told us that the harvest was bad this year.'],["Il n'a pas assez plu, et les prix ont augmenté.",'It hasn’t rained enough, and prices have gone up.'],['Ma grand-mère a quand même acheté deux kilos de tomates.','My grandmother bought two kilos of tomatoes anyway.'],["Je lui ai demandé pourquoi elle n'allait pas au supermarché.",'I asked her why she didn’t go to the supermarket.'],['« Ici, je connais les gens », a-t-elle répondu.','“Here, I know the people,” she replied.']]},
{id:'s4',lv:'A2',t:'La lettre perdue',x:[["Quand Claire était petite, elle écrivait souvent à son oncle, qui habitait au Canada.",'When Claire was little, she often wrote to her uncle, who lived in Canada.'],['Un jour, elle a envoyé une lettre, mais son oncle ne l’a jamais reçue.','One day, she sent a letter, but her uncle never received it.'],['Vingt ans plus tard, un facteur a sonné à sa porte.','Twenty years later, a postman rang at her door.'],['Il tenait une vieille enveloppe jaune.','He was holding an old yellow envelope.'],['On avait retrouvé la lettre derrière une machine, dans un centre de tri.','The letter had been found behind a machine, in a sorting office.'],["Claire l'a ouverte et elle a commencé à rire.",'Claire opened it and began to laugh.'],['Dans la lettre, elle demandait un cheval pour Noël.','In the letter, she was asking for a horse for Christmas.'],['Elle a téléphoné à son oncle pour lui raconter cette histoire.','She phoned her uncle to tell him this story.'],['« Il est trop tard pour le cheval, a-t-il dit, mais tu peux venir me voir. »','“It’s too late for the horse,” he said, “but you can come and see me.”']]},
{id:'s5',lv:'B1',t:'Une bibliothèque sauvée par ses lecteurs',x:[['La petite bibliothèque de Valmont devait fermer ses portes à la fin de l’année.','Valmont’s small library was due to close at the end of the year.'],['Faute d’argent, la mairie avait décidé de supprimer ce service, qui existait depuis 1954.','For lack of money, the town hall had decided to cut this service, which had existed since 1954.'],['Mais les habitants ne l’entendaient pas ainsi.','But the residents would not hear of it.'],['En quelques semaines, une association a été créée et plus de deux mille signatures ont été recueillies.','Within a few weeks, an association was created and more than two thousand signatures were collected.'],['« Ce lieu est le seul où les enfants peuvent se retrouver gratuitement après l’école », explique Nadia, dont la fille y passe tous ses mercredis.','“This place is the only one where children can meet for free after school,” explains Nadia, whose daughter spends every Wednesday there.'],['Face à cette mobilisation, le maire a finalement changé d’avis.','Faced with this campaign, the mayor finally changed his mind.'],['La bibliothèque restera ouverte, à condition que des bénévoles puissent assurer une partie du travail.','The library will stay open, provided that volunteers can do part of the work.'],['Une cinquantaine de personnes se seraient déjà inscrites.','About fifty people have reportedly already signed up.']]},
{id:'s6',lv:'B1',t:'Le retour du train de nuit',x:[['Longtemps abandonnés, les trains de nuit séduisent de nouveau les voyageurs européens.','Long abandoned, night trains are once again winning over European travellers.'],['Moins polluants que l’avion, ils permettent aussi d’économiser une nuit d’hôtel.','Less polluting than planes, they also save the cost of a hotel night.'],['Pourtant, leur développement se heurte à plusieurs obstacles.','Yet their growth is running into several obstacles.'],['Les wagons-lits coûtent cher à fabriquer, et il en manque aujourd’hui.','Sleeping cars are expensive to build, and there is currently a shortage of them.'],['En outre, les travaux sur les voies ont souvent lieu la nuit, ce qui provoque des retards.','Moreover, track work often takes place at night, which causes delays.'],['Selon les associations d’usagers, il faudrait que les États investissent davantage.','According to passenger associations, governments ought to invest more.'],['« La demande existe, mais les places sont vendues en quelques heures », regrette l’une d’elles.','“The demand exists, but the seats sell out within hours,” one of them laments.'],['Si rien ne change, ce retour pourrait donc rester limité.','If nothing changes, this comeback could therefore remain limited.']]}
];
