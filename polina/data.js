// Содержание адвента. Чтобы поменять задание, правьте этот файл.
// listen: b = текст до пропуска, w = ответ, a = текст после.  talk: s = кто говорит.
// words = слова дня с переводом, ask = вопрос для разговора на уроке.
const DAYS = [

{type:'fil', title:'Филворд: успех и характер', key:'fil1',
 words:[['struggle','трудность; с трудом делать'],['dignity','достоинство'],['effort','усилие'],['deserve','заслуживать'],['journey','путь, путешествие'],['praise','хвалить; похвала'],['advice','совет (неисчисляемое)'],['sustain','поддерживать (длительно)']],
 clues:['a difficult fight or effort; to find something very hard','calm behaviour that makes people respect you','the energy you put into doing something','to have earned something by what you did','a trip, or a long process of change','to say that someone did something well','an opinion about what someone should do','to make something continue for a long time'],
 ask:'Which of these words describes your year best? Why?'},

{type:'listen', title:'Послушайте и впишите: предпраздничная суета',
 items:[
 {b:'We always',w:'stock up',a:'on snacks before the holidays.'},
 {b:'If you book the tickets',w:'in advance',a:', you\'ll save a lot of money.'},
 {b:'Could you',w:'double-check',a:'the address before we leave?'},
 {b:'My favourite boots have',w:'worn out',a:', so I need a new pair.'},
 {b:'Don\'t forget your',w:'toiletries',a:'; the hotel only provides shampoo.'},
 {b:'I',w:'get distracted',a:'by my phone every five minutes.'}],
 words:[['stock up on','закупать впрок'],['in advance','заранее'],['double-check','перепроверять'],['wear out (wore, worn)','износиться'],['toiletries','туалетные принадлежности'],['get distracted by','отвлекаться на']],
 ask:'What do you always do in advance, and what do you leave until the last minute?'},

{type:'build', title:'Соберите предложения: когда всё получается',
 items:[
 ['Losing that job','turned out','to be','a blessing','in disguise.'],
 ['A good night\'s sleep','makes','all the difference','to','my mood.'],
 ['Their small café','is going','from strength','to strength.'],
 ['The new schedule','is working','like','a dream.'],
 ['You','don\'t have','the ghost','of a chance','without a plan.'],
 ['A cup of tea','and a short walk','usually','do','the trick.']],
 words:[['a blessing in disguise','нет худа без добра'],['make all the difference to','существенно менять к лучшему'],['go from strength to strength','становиться всё успешнее'],['work like a dream','работать идеально'],['not have the ghost of a chance','не иметь ни малейшего шанса'],['do the trick','помочь, дать нужный результат']],
 ask:'Tell a story from this year that turned out to be a blessing in disguise.'},

{type:'talk', title:'Подслушанный разговор: идти или не идти?',
 lines:[
 {s:'Emma',b:'Are you coming to the party tonight?'},
 {s:'Tom',b:'To be honest, I\'m a bit',w:'reluctant',a:'to go. I\'m exhausted.'},
 {s:'Emma',b:'Oh, come on! Just come and soak in the',w:'atmosphere',a:'.'},
 {s:'Tom',b:'There\'ll be so many strangers. I won\'t have anything in',w:'common',a:'with them.'},
 {s:'Emma',b:'You always say that, and then you\'re the last to leave.'},
 {s:'Tom',b:'Fine. But tomorrow I\'m switching off my phone and',w:'winding down',a:'.'},
 {s:'Emma',b:'Great idea. We can go for a walk in the park and',w:'touch grass',a:'.'},
 {s:'Tom',b:'In December? You mean touch snow!'}],
 words:[['be reluctant to do','делать неохотно'],['soak in the atmosphere','впитывать атмосферу'],['have sth in common with','иметь общее с кем-то'],['wind down','расслабляться после дел'],['touch grass','«потрогать траву», выйти из онлайна']],
 ask:'Are you more like Emma or Tom before a party?'},

{type:'cross', title:'Кроссворд: характеры', key:'cross1',
 words:[['anxious','тревожный'],['spoiled','избалованный'],['gifted','одарённый'],['reluctant','делающий неохотно'],['arrogant','высокомерный'],['cautious','осторожный'],['greedy','жадный'],['curious','любопытный'],['sensible','здравомыслящий'],['loyal','верный, преданный']],
 ask:'Describe someone from a film or series with three words from the crossword.'},

{type:'text', title:'Nina and the treadmill',
 text:'Every January, Nina joined a gym. She was determined to run on the treadmill five times a week, and for a while it worked like a dream. Then a busy week came, she missed a few days, felt guilty and stopped going altogether. It was a vicious circle. This year, she decided to look at the situation from a different angle. She doesn\'t have a gym membership any more. Instead, she goes for a walk every evening, at her own pace and without headphones. "It\'s not about intensity," she says. "It\'s about consistency. And it turns out that persistence pays off."',
 q:[{q:'Why did Nina use to give up the gym?',o:['She found it too expensive','She missed a few days and felt guilty','She got injured on the treadmill'],a:1},
    {q:'True or false? Nina listens to music on her evening walks.',o:['True','False'],a:1}],
 fill:{b:'Nina thinks that',w:'consistency',a:'matters more than intensity.'},
 words:[['be determined to do','твёрдо решить что-то сделать'],['treadmill','беговая дорожка'],['vicious circle','порочный круг'],['from a different angle','под другим углом'],['pace','темп'],['consistency','постоянство, регулярность'],['persistence pays off','настойчивость приносит плоды']],
 ask:'Which habit have you managed to keep, and what helped you?'},

{type:'listen', title:'Послушайте и впишите: люди и отношения',
 items:[
 {b:'He\'s a real people',w:'pleaser',a:': he can never say no.'},
 {b:'I',w:'couldn\'t care less',a:'about what the neighbours think.'},
 {b:'I trusted him, and he',w:'let me down',a:'.'},
 {b:'I hate camping, but he loves it. Different',w:'strokes',a:'for different folks!'},
 {b:'I have a',w:'gut feeling',a:'that they will get on well.'},
 {b:'We only see each other',w:'every now and then',a:', but we\'re still close.'}],
 words:[['people pleaser','тот, кто старается всем угодить'],['couldn\'t care less about','быть абсолютно всё равно'],['let sb down','подводить кого-то'],['different strokes for different folks','каждому своё'],['gut feeling','интуиция, чутьё'],['every now and then','время от времени']],
 ask:'Do you trust your gut feeling about people? Has it ever let you down?'},

{type:'emoji', title:'Какое слово загадано?',
 items:[
 {e:'🛍️ 💳 🤪',o:['shopaholic','seer','heretic'],a:0},
 {e:'🥂 🌙 ➡️ ☀️ 🤕',o:['hairstyle','hangover','handouts'],a:1},
 {e:'🐑 🐑 🐑 🧠',o:['self-esteem','digital footprint','herd mentality'],a:2},
 {e:'🗺️ ✂️ 🏁',o:['shortcut','shortage','treadmill'],a:0},
 {e:'🍷 🔥 🍊',o:['honey cake','mulled wine','chestnut'],a:1},
 {e:'☕ 💸 💸 💸 😡',o:['a coincidence','a first aid kit','a rip-off'],a:2}],
 words:[['shopaholic','шопоголик'],['hangover','похмелье'],['herd mentality','стадное мышление'],['shortcut','короткий путь'],['mulled wine','глинтвейн'],['a rip-off','обдираловка']],
 ask:'Make your own emoji riddle with any word from your list. Your teacher will guess it.'},

{type:'post', title:'Восстановите пост', who:'Marina, minus shopping', head:'30 days without shopping',
 text:'I used to be a real {0}. Every sale felt like my last chance, so I would {1} on things I didn\'t need. A month ago I decided to stop. The first week was pure {2}: I kept opening shopping apps out of habit. But by week three I felt strangely calm. I finally {3} the clothes I never wear, and I no longer {4} about discounts. Who else wants to try?',
 tags:'#nospend #consumerism #slowliving', likes:'2 417',
 gaps:[{o:['shopaholic','people pleaser','seer'],a:0},{o:['wrap up','find out','stock up'],a:2},{o:['fame','misery','praise'],a:1},{o:['got rid of','kept up with','let down'],a:0},{o:['sit back','get wound up','give off a vibe'],a:1}],
 words:[['consumerism','культура потребления'],['misery','страдание, мучение'],['get wound up about','сильно переживать, заводиться из-за'],['stock up on','закупать впрок'],['get rid of','избавиться от']],
 ask:'Could you go 30 days without buying anything new? What would be hardest?'},

{type:'listen', title:'Послушайте и впишите: рабочие будни',
 items:[
 {b:'Let\'s',w:'wrap up',a:'the meeting; it\'s almost six.'},
 {b:'I need to',w:'find out',a:'who\'s responsible for this project.'},
 {b:'My daily',w:'commute',a:'takes almost an hour.'},
 {b:'Talks with the client are still',w:'ongoing',a:'.'},
 {b:'He',w:'makes a living',a:'as a street musician.'},
 {b:'We should',w:'take into account',a:'everyone\'s opinion.'}],
 words:[['wrap up','завершать, подводить итоги'],['find out','выяснить'],['commute','дорога на работу и обратно'],['ongoing','текущий, продолжающийся'],['make a living','зарабатывать на жизнь'],['take into account','учитывать']],
 ask:'What should people take into account before they change jobs?'},

{type:'right', title:'Отметьте только правильные предложения',
 items:[
 {s:'I\'m determined to finish this course.',ok:1},
 {s:'She struggles with get up early.',fix:'She struggles to get up early. (struggle to do / struggle with sth)'},
 {s:'Thanks to your help, I passed the exam.',ok:1},
 {s:'I prefer tea than coffee.',fix:'I prefer tea to coffee.'},
 {s:'They are putting me under the pressure.',fix:'They are putting me under pressure. (без артикля)'},
 {s:'I\'ve finally got used to getting up early.',ok:1},
 {s:'She gave me two useful advices.',fix:'She gave me two useful pieces of advice. (advice неисчисляемое)'},
 {s:'We put a lot of effort into this party.',ok:1}],
 words:[['struggle to do / with sth','с трудом делать / испытывать трудности с'],['prefer A to B','предпочитать А, а не Б'],['get used to doing','привыкнуть что-то делать'],['put sb under pressure','давить на кого-то'],['a piece of advice','(один) совет'],['put effort into','вкладывать усилия в'],['thanks to','благодаря']],
 ask:'Finish the sentence in three ways: "I sometimes struggle to…"'},

{type:'talk', title:'Подслушанный разговор: после собеседования',
 lines:[
 {s:'Ben',b:'So, how did the interview go?'},
 {s:'Mia',b:'I',w:'blew it',a:'. I forgot half of my answers.'},
 {s:'Ben',b:'Come on, it can\'t be that bad. Did they ask about your experience?'},
 {s:'Mia',b:'Yes, but I felt so',w:'intimidated',a:'that I could hardly speak.'},
 {s:'Ben',b:'Well, you always make a good',w:'impression',a:'on people. That counts.'},
 {s:'Mia',b:'Maybe. They said they\'d call me',w:'within',a:'a week.'},
 {s:'Ben',b:'See? And if they don\'t, it might be a blessing in disguise.'},
 {s:'Mia',b:'You\'re right. There\'s no point in getting',w:'wound up',a:'about it.'}],
 words:[['blow it (blew, blown)','запороть, упустить шанс'],['feel intimidated','робеть, чувствовать себя запуганным'],['make an impression on','произвести впечатление на'],['within a week','в течение недели'],['get wound up about','сильно переживать из-за']],
 ask:'Have you ever thought you blew it, but everything ended well?'},

{type:'fil', title:'Филворд: деньги и общество', key:'fil2',
 words:[['refund','возврат денег'],['shortage','нехватка'],['welfare','благосостояние; соцобеспечение'],['evidence','доказательства (неисчисляемое)'],['mortgage','ипотека'],['survey','опрос'],['income','доход'],['greed','жадность']],
 clues:['money you get back when you return something to a shop','a situation when there is not enough of something','help from the state for people in need','facts that show something is true','a long-term loan you take to buy a home','a set of questions to find out what people think','the money you earn or receive','a strong wish to have more than you need'],
 ask:'What was your best purchase this year? And the worst one?'},

{type:'build', title:'Соберите предложения: разговорные идиомы',
 items:[
 ['To cut','a long story','short,','we missed','the plane.'],
 ['You','should look','at the situation','from a','different angle.'],
 ['She','wants','to make','a name','for herself.'],
 ['It','ultimately','comes down to','trust','and honesty.'],
 ['Social media','and low self-esteem','often','go','hand in hand.'],
 ['It\'s time','to stop','sitting back','in your','comfort zone.']],
 words:[['to cut a long story short','короче говоря'],['from a different angle','под другим углом'],['make a name for oneself','сделать себе имя'],['come down to','сводиться к чему-то'],['go hand in hand','идти рука об руку'],['sit back in a comfort zone','перестать стараться']],
 ask:'Tell a travel story in one minute. Use "to cut a long story short".'},

{type:'listen', title:'Послушайте и впишите: новости общества',
 items:[
 {b:'Better healthcare increases life',w:'expectancy',a:'.'},
 {b:'There\'s a',w:'shortage',a:'of doctors in rural areas.'},
 {b:'Many families find it hard to',w:'cope with',a:'rising prices.'},
 {b:'It\'s hard to',w:'make ends meet',a:'on one salary.'},
 {b:'Young parents may get',w:'tax breaks',a:'next year.'},
 {b:'The company had to pay a fine after a data',w:'leak',a:'.'}],
 words:[['life expectancy','ожидаемая продолжительность жизни'],['shortage of','нехватка'],['rural','сельский'],['cope with','справляться с'],['make ends meet','сводить концы с концами'],['tax breaks','налоговые льготы'],['data leak','утечка данных'],['fine','штраф']],
 ask:'Would you like to live in a rural area? What would you miss?'},

{type:'cross', title:'Кроссворд: планы и прогнозы', key:'cross2',
 words:[['predict','предсказывать'],['inevitable','неизбежный'],['mandatory','обязательный'],['adjust','подстраивать, приспосабливаться'],['forecast','прогноз; прогнозировать'],['burden','бремя'],['drawback','недостаток, минус'],['consume','потреблять'],['expire','истекать (о сроке)'],['intend','намереваться']],
 ask:'Make three predictions about your next year. Use will, might and be likely to.'},

{type:'emoji', title:'Какая идиома загадана?',
 items:[
 {e:'🌧️ 🎭 🎁',o:['a blessing in disguise','the be-all and end-all','a tough sell'],a:0},
 {e:'😬 🎭 ➡️ 😎 🏆',o:['touch grass','fake it till you make it','sit back in a comfort zone'],a:1},
 {e:'🪨 🏠 💪',o:['a leaking roof','a one-way street','a rock-solid foundation'],a:2},
 {e:'🐧 🐧 🦩 🐧 🐧',o:['the odd one out','a rough diamond','a blind spot'],a:0},
 {e:'💼 🪜 📈',o:['keep a low profile','climb the career ladder','fall behind schedule'],a:1},
 {e:'😴 🥊 💤',o:['be under strain','get distracted','be out cold'],a:2}],
 words:[['a blessing in disguise','нет худа без добра'],['fake it till you make it','притворяйся, пока не получится'],['a rock-solid foundation','прочный как скала фундамент'],['the odd one out','не такой, как остальные'],['climb the career ladder','подниматься по карьерной лестнице'],['be out cold','спать без задних ног']],
 ask:'"Fake it till you make it": good advice or bad advice?'},

{type:'talk', title:'Подслушанный разговор: на ярмарке',
 lines:[
 {s:'Kate',b:'What\'s that amazing smell?'},
 {s:'Leo',b:'It\'s',w:'mulled wine',a:'with cloves and tangerines. Do you want some?'},
 {s:'Kate',b:'Just a',w:'sip',a:', please. I\'ve got work tomorrow.'},
 {s:'Leo',b:'You\'ve gone quiet. A',w:'penny',a:'for your thoughts?'},
 {s:'Kate',b:'I was just remembering my childhood. How cool it was',w:'back then',a:'. No deadlines, no obligations.'},
 {s:'Leo',b:'So what do you want from next year?'},
 {s:'Kate',b:'Less rushing around. I want to live at my own',w:'pace',a:'.'},
 {s:'Leo',b:'And I want to stop worrying about things that are',w:'inevitable',a:'. Like Mondays.'}],
 words:[['mulled wine','глинтвейн'],['clove','гвоздика (пряность)'],['tangerine','мандарин'],['sip','глоток'],['back then','тогда, в то время'],['a penny for your thoughts?','о чём задумалась?'],['inevitable','неизбежный']],
 ask:'What was cool "back then", when you were ten?'},

{type:'text', title:'The honey cake argument',
 text:'At the New Year\'s dinner, my cousin announced that she had quit her job to open a tiny bakery. Silence. Uncle Victor was the first to speak: "You don\'t have the ghost of a chance." My cousin had anticipated this reaction, so she just smiled and put a honey cake on the table. Ten minutes later, there was nothing left but crumbs. Then Grandma, who is famous for her unwelcome advice, said something surprising: "When I was your age, I blamed circumstances for everything. Don\'t make my mistake. Put some effort into it, and you\'ll go places." Uncle Victor said nothing. He was busy writing down the recipe.',
 q:[{q:'How did the cousin respond to Uncle Victor?',o:['She let her cake speak for itself','She started an argument','She asked Grandma for help'],a:0},
    {q:'True or false? The cousin was shocked by her uncle\'s reaction.',o:['True','False'],a:1}],
 fill:{b:'Grandma regrets that she used to',w:'blame',a:'circumstances for everything.'},
 words:[['cousin','двоюродный брат / сестра'],['anticipate','ожидать, предвидеть'],['honey cake','медовик'],['crumbs','крошки'],['unwelcome advice','непрошеный совет'],['circumstances','обстоятельства'],['go places','далеко пойти']],
 ask:'What is the best or the worst advice your family has ever given you?'},

{type:'post', title:'Восстановите пост', who:'Alex sums it up', head:'What this year taught me',
 text:'This year didn\'t go to plan. In March I lost my job, and for weeks I felt {0}. Now I see that it was {1}: I finally had time to start my own project. I won\'t lie, at first I didn\'t know how to {2} the stress. But little by little, things started to {3}. I haven\'t hit the big time yet, and that\'s OK. I don\'t want to overthink the future. I want to live {4}.',
 tags:'#yearinreview #slowprogress', likes:'5 306',
 gaps:[{o:['transparent','anxious','rejuvenating'],a:1},{o:['a tough sell','a vicious circle','a blessing in disguise'],a:2},{o:['cope with','stock up on','flip through'],a:0},{o:['wear out','go from strength to strength','give up the ghost'],a:1},{o:['vice versa','in advance','here and now'],a:2}],
 words:[['anxious','тревожный'],['cope with','справляться с'],['go from strength to strength','становиться всё успешнее'],['hit the big time','добиться большого успеха'],['overthink','слишком много думать, накручивать себя'],['live here and now','жить здесь и сейчас']],
 ask:'What did this year teach you? Prepare a one-minute answer.'},

{type:'listen', title:'Новогодний выпуск',
 items:[
 {b:'May all your hard work',w:'pay off',a:'next year.'},
 {b:'I hope you don\'t just survive, but',w:'thrive',a:'.'},
 {b:'You',w:'deserve',a:'a proper rest, so take it.'},
 {b:'May every problem turn out to be a blessing in',w:'disguise',a:'.'},
 {b:'Don\'t compare yourself to others: you already',w:'stand out',a:'.'},
 {b:'I\'m sure you\'ll',w:'go places',a:'. Happy New Year!'}],
 words:[['pay off','окупаться, приносить плоды'],['thrive','процветать'],['deserve','заслуживать'],['a blessing in disguise','нет худа без добра'],['stand out','выделяться'],['go places','далеко пойти']],
 ask:'Write three New Year wishes for someone you love. Use at least three expressions from the calendar.'}
];
