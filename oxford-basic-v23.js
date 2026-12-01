/* Original English Lab notes. Unit numbers follow Oxford Practice Grammar Basic (2019). */
const OXFORD_BASIC_GROUPS = [
  [1,8,2,"Настоящее время"],
  [9,20,20,"Прошлое и перфектные формы"],
  [21,26,46,"Будущее"],
  [27,38,60,"Предложения и вопросы"],
  [39,48,86,"Модальные глаголы"],
  [49,64,108,"Артикли, существительные и местоимения"],
  [65,77,142,"Прилагательные, наречия и числительные"],
  [78,84,170,"Предлоги"],
  [85,96,186,"Глаголы, пассив, инфинитив и -ing"],
  [97,102,212,"Условные предложения и косвенная речь"],
  [103,109,226,"Союзы и относительные предложения"]
];
const OXFORD_BASIC_UNITS = [
  {
    id: 1,
    title: "Глагол be в настоящем: am, is, are",
    rule: "Выбирай форму по подлежащему: I am, he/she/it is, you/we/they are. Be нужен, когда ты говоришь, кто ты, где находишься или сколько тебе лет. Для отрицания подойдут am not, is not / isn't, are not / aren't.",
    examples: [
      ["I [am] a new student.","Я новый ученик."],
      ["My cousins [aren't] at home.","Моих двоюродных братьев и сестёр нет дома."],
      ["Maya [is] nineteen.","Майе девятнадцать лет."]
    ],
  },
  {
    id: 2,
    title: "Вопросы с be и конструкция there is / there are",
    rule: "В вопросе ставь am/is/are перед подлежащим. В кратком ответе оставляй be: Yes, I am. / No, I'm not. Чтобы сказать, что где-то что-то есть, используй there is с одним предметом и there are с несколькими.",
    examples: [
      ["[Are] you ready? — Yes, I [am].","Ты готов? — Да."],
      ["[Is there] a lift in this building?","В этом здании есть лифт?"],
      ["[There are] two cafés near the station.","Рядом со станцией есть два кафе."]
    ],
  },
  {
    id: 3,
    title: "Present Simple: утверждения и отрицания",
    rule: "Для привычек и фактов используй начальную форму глагола с I/you/we/they. С he/she/it добавляй -s/-es: plays, fixes, studies. После don't и doesn't ставь начальную форму.",
    examples: [
      ["My sister [fixes] bikes on Saturdays.","Моя сестра чинит велосипеды по субботам."],
      ["Leo [doesn't drink] coffee.","Лео не пьёт кофе."]
    ],
  },
  {
    id: 4,
    title: "Present Simple: вопросы с do и does",
    rule: "Порядок слов в вопросе — Do/Does + подлежащее + начальная форма. Выбирай does для he/she/it. В кратком ответе используй do/does или don't/doesn't.",
    examples: [
      ["[Do] your neighbours [have] a dog? — Yes, they do.","У твоих соседей есть собака? — Да."],
      ["Where [does] Nika [work]?","Где работает Ника?"]
    ],
  },
  {
    id: 5,
    title: "Present Continuous: am/is/are + -ing",
    rule: "Чтобы описать действие прямо сейчас или временную ситуацию, поставь am/is/are перед формой на -ing. У make исчезает e: making. В коротких словах типа sit согласная удваивается: sitting.",
    examples: [
      ["I'm [waiting] for the bus right now.","Я сейчас жду автобус."],
      ["This week we [are staying] with friends.","На этой неделе мы гостим у друзей."]
    ],
  },
  {
    id: 6,
    title: "Present Continuous: вопросы и отрицания",
    rule: "В вопросе ставь am/is/are перед подлежащим. В отрицании добавляй not после am/is/are. Глаголы состояния вроде know, need и want обычно употребляются в простой форме.",
    examples: [
      ["[Is] your brother [studying] now?","Твой брат сейчас учится?"],
      ["They [aren't using] the kitchen at the moment.","Они сейчас не пользуются кухней."],
      ["I [need] a minute.","Мне нужна минутка."]
    ],
  },
  {
    id: 7,
    title: "Present Simple или Present Continuous",
    rule: "Present Simple описывает привычку или обычное положение дел. Present Continuous показывает действие сейчас или временную ситуацию. Сравни, как одно и то же действие меняется в зависимости от контекста.",
    examples: [
      ["I [walk] to work every day.","Я каждый день хожу на работу пешком."],
      ["Today I['m taking] the tram.","Сегодня я еду на трамвае."]
    ],
  },
  {
    id: 8,
    title: "Повелительные предложения",
    rule: "Для инструкции или просьбы начни с начальной формы глагола. Для запрета поставь don't перед ней. Please смягчает просьбу. Let's + глагол предлагает сделать что-то вместе.",
    examples: [
      ["[Turn] left after the bridge.","Поверни налево после моста."],
      ["[Don't open] the window, please.","Пожалуйста, не открывай окно."],
      ["[Let's sit] outside.","Давай сядем на улице."]
    ],
  },
  {
    id: 9,
    title: "Глагол be в прошлом: was и were",
    rule: "С I/he/she/it используй was, с you/we/they — were. Для отрицания добавь not. В вопросе переставь was/were перед подлежащим, как в настоящем времени с am/is/are.",
    examples: [
      ["I [wasn't] at the meeting yesterday.","Я вчера не был на встрече."],
      ["[Were] the shops open on Sunday?","Магазины были открыты в воскресенье?"]
    ],
  },
  {
    id: 10,
    title: "Past Simple: завершённые действия",
    rule: "Для события в законченном прошлом используй форму на -ed или вторую форму неправильного глагола. В вопросе и отрицании после did/didn't глагол возвращается в начальную форму.",
    examples: [
      ["We [caught] the last bus yesterday.","Вчера мы успели на последний автобус."],
      ["[Did] you [call] the doctor? — No, I [didn't].","Ты позвонил врачу? — Нет."]
    ],
  },
  {
    id: 11,
    title: "Past Continuous: was/were + -ing",
    rule: "Эта форма показывает, что действие уже шло в определённый момент прошлого. Перед глаголом на -ing ставь was или were. Для вопроса вынеси was/were вперёд.",
    examples: [
      ["At eight I [was cooking] dinner.","В восемь я готовил ужин."],
      ["What [were] you [doing] at midnight?","Что ты делал в полночь?"]
    ],
  },
  {
    id: 12,
    title: "Past Simple и Past Continuous в одном рассказе",
    rule: "Past Continuous задаёт фон или длительное действие. Past Simple сообщает о событии, которое случилось на этом фоне. Два параллельных процесса можно соединить через while.",
    examples: [
      ["The lights [went out] while I [was washing] the dishes.","Свет погас, когда я мыл посуду."],
      ["While we [were walking], it [started] to snow.","Пока мы шли, пошёл снег."]
    ],
  },
  {
    id: 13,
    title: "Present Perfect: форма и опыт",
    rule: "Используй have/has + третья форма глагола. Используй её для опыта без точной даты. В вопросе have/has ставится первым. Ever значит «когда-нибудь», never — «никогда».",
    examples: [
      ["[Have] you ever [slept] in a tent?","Ты когда-нибудь спал в палатке?"],
      ["I've [never ridden] a horse.","Я никогда не ездил верхом."]
    ],
  },
  {
    id: 14,
    title: "Present Perfect: for, since, been и gone",
    rule: "For показывает длительность, а since — с какого момента продолжается ситуация. Has been to означает, что поездка уже закончилась. Has gone to означает, что человек уехал и ещё не вернулся.",
    examples: [
      ["I've lived here [for] two years.","Я живу здесь два года."],
      ["We've known each other [since] May.","Мы знакомы с мая."],
      ["Rafi has [gone to] the bakery. He's still out.","Рафи ушёл в пекарню. Он ещё не вернулся."]
    ],
  },
  {
    id: 15,
    title: "Present Perfect с just, already и yet",
    rule: "Just означает «только что», already — «уже». Обычно оба стоят между have/has и третьей формой. Yet обычно стоит в конце вопроса или отрицания и значит «уже?» либо «ещё не».",
    examples: [
      ["The parcel has [just] arrived.","Посылка только что пришла."],
      ["I've [already] sent the photo.","Я уже отправил фото."],
      ["Has Lina called [yet]?","Лина уже позвонила?"]
    ],
  },
  {
    id: 16,
    title: "Past Simple или Present Perfect",
    rule: "Когда указано законченное время, например yesterday или in 2024, выбирай Past Simple. Present Perfect подходит, если важен результат сейчас или опыт, а точное время события не названо.",
    examples: [
      ["I [lost] my card last Friday.","Я потерял карту в прошлую пятницу."],
      ["I['ve lost] my card. I can't pay.","Я потерял карту. Теперь не могу заплатить."]
    ],
  },
  {
    id: 17,
    title: "Present Perfect Continuous: процесс до настоящего",
    rule: "Используй have/has been + глагол на -ing. Форма показывает длительность действия до текущего момента или недавний процесс, следы которого видны сейчас.",
    examples: [
      ["I['ve been waiting] for twenty minutes.","Я жду уже двадцать минут."],
      ["Your hands are dirty. [Have] you [been gardening]?","У тебя грязные руки. Ты работал в саду?"]
    ],
  },
  {
    id: 18,
    title: "Present Perfect: результат или процесс",
    rule: "Простая форма выделяет результат или число завершённых действий. Длительная форма выделяет сам процесс или длительность. С глаголами состояния, например know, обычно нужна простая форма.",
    examples: [
      ["I've [read] three chapters today.","Я прочитал сегодня три главы."],
      ["I've [been reading] all afternoon.","Я читал всю вторую половину дня."],
      ["I've [known] Oleg for years.","Я знаю Олега много лет."]
    ],
  },
  {
    id: 19,
    title: "Past Perfect: что случилось раньше",
    rule: "Had + третья форма показывает событие, которое произошло до другого момента в прошлом. Когда порядок и так понятен из before или after, обе части иногда можно выразить через Past Simple.",
    examples: [
      ["When I reached the platform, the train [had left].","Когда я добрался до платформы, поезд уже ушёл."],
      ["She [had packed] before the taxi arrived.","Она собрала вещи до приезда такси."]
    ],
  },
  {
    id: 20,
    title: "Used to: прежние привычки и состояния",
    rule: "Used to + начальная форма описывает то, что было привычным или верным раньше, а сейчас изменилось. После did/didn't в стандартном написании используй use to.",
    examples: [
      ["I [used to live] near the river.","Раньше я жил рядом с рекой."],
      ["We [didn't use to eat] out much.","Раньше мы редко ели вне дома."]
    ],
  },
  {
    id: 21,
    title: "Be going to: намерение и прогноз по признакам",
    rule: "Используй am/is/are going to + начальная форма. Она подходит для заранее принятого решения или прогноза по тому, что ты видишь сейчас.",
    examples: [
      ["We're [going to paint] the kitchen this weekend.","Мы собираемся покрасить кухню на выходных."],
      ["Watch out! That box is [going to fall].","Осторожно! Эта коробка сейчас упадёт."]
    ],
  },
  {
    id: 22,
    title: "Будущее с will и вопросы с shall",
    rule: "Will + начальная форма подходит для обещаний, прогнозов и решений в момент разговора. В британском английском Shall I …? помогает предложить помощь, Shall we …? — предложить совместное действие.",
    examples: [
      ["I['ll send] you the address tonight.","Я пришлю тебе адрес сегодня вечером."],
      ["[Shall we] start without them?","Начнём без них?"]
    ],
  },
  {
    id: 23,
    title: "Will или be going to",
    rule: "Для решения прямо сейчас часто подходит will. Для уже намеченного намерения — be going to. Оба варианта возможны в прогнозах, но going to особенно подходит, когда есть заметный признак.",
    examples: [
      ["The phone's ringing. I['ll answer] it.","Телефон звонит. Я отвечу."],
      ["I've bought the tickets. We['re going to see] a show.","Я уже купил билеты. Мы собираемся на представление."]
    ],
  },
  {
    id: 24,
    title: "Present Continuous для договорённостей",
    rule: "Для организованных будущих встреч и поездок употребляй Present Continuous. Добавь указание на будущее, чтобы было понятно, когда это произойдёт.",
    examples: [
      ["I['m meeting] Hana at six tomorrow.","Я встречаюсь с Ханой завтра в шесть."],
      ["We['re flying] to Rome on Friday.","В пятницу мы летим в Рим."]
    ],
  },
  {
    id: 25,
    title: "Будущее после when, before, after и until",
    rule: "В части предложения с when, before, after, until и as soon as для будущего обычно используй настоящее время. Will может стоять в главной части.",
    examples: [
      ["I'll text you as soon as I [arrive].","Я напишу тебе, как только приеду."],
      ["We'll wait here until the rain [stops].","Мы подождём здесь, пока дождь не закончится."]
    ],
  },
  {
    id: 26,
    title: "Как выбрать форму будущего",
    rule: "Для расписания подходит Present Simple. Личную договорённость передаёт Present Continuous, намерение — going to, обещание или спонтанное решение — will. Выбирай форму по ситуации и добавляй время, если оно важно.",
    examples: [
      ["The clinic [opens] at eight tomorrow.","Клиника завтра открывается в восемь."],
      ["I['m seeing] the dentist at nine.","В девять у меня приём у стоматолога."],
      ["I['ll call] you after the appointment.","Я позвоню тебе после приёма."]
    ],
  },
  {
    id: 27,
    title: "Части речи в английском предложении",
    rule: "Существительное называет человека, предмет или идею. Глагол сообщает о действии или состоянии. Прилагательное описывает существительное, а наречие может описывать действие. Вспомогательные глаголы be, do и have помогают образовать разные формы.",
    examples: [
      ["The [young] [chef] [works] [quickly].","Молодой повар работает быстро. young — прилагательное, chef — существительное, works — глагол, quickly — наречие."],
      ["[Does] she cook here?","Она готовит здесь? Does помогает задать вопрос."]
    ],
  },
  {
    id: 28,
    title: "Порядок слов: подлежащее, глагол, дополнение",
    rule: "Обычный порядок в утверждении — кто или что, затем действие, затем объект действия. Время и место часто добавляют в конце. Когда важна рамка разговора, время может стоять в начале.",
    examples: [
      ["[Maya] [reads] [comics] on the train.","Майя читает комиксы в поезде."],
      ["On Sundays, [I] [make] [pancakes].","По воскресеньям я готовлю блинчики."]
    ],
  },
  {
    id: 29,
    title: "Общие вопросы с ответом «да» или «нет»",
    rule: "Если уже есть be или вспомогательный либо модальный глагол, поставь его перед подлежащим. Для обычного глагола в Present Simple и Past Simple добавляй do/does или did. После них используй начальную форму.",
    examples: [
      ["[Can] I sit here?","Можно здесь сесть?"],
      ["[Did] your flatmate [buy] milk?","Твой сосед по квартире купил молоко?"],
      ["[Are] the windows open?","Окна открыты?"]
    ],
  },
  {
    id: 30,
    title: "Вопросы с where, when, why и how",
    rule: "Where спрашивает о месте, when — о времени, why — о причине, how — о способе или состоянии. В начале ставь вопросительное слово, а дальше используй порядок общего вопроса.",
    examples: [
      ["[When does] the film start?","Когда начинается фильм?"],
      ["[How did] you get here?","Как ты сюда добрался?"],
      ["[Why are] you upset?","Почему ты расстроен?"]
    ],
  },
  {
    id: 31,
    title: "Вопросительные слова who, what и which",
    rule: "Who спрашивает о человеке, what — о предмете или информации. Which подходит, когда выбор ограничен известными вариантами. Which можно поставить перед существительным.",
    examples: [
      ["[Who] is that woman?","Кто эта женщина?"],
      ["[What] do you need?","Что тебе нужно?"],
      ["[Which jacket] do you want, the blue one or the green one?","Какую куртку ты хочешь, синюю или зелёную?"]
    ],
  },
  {
    id: 32,
    title: "Как спросить о длительности, расстоянии и частоте",
    rule: "How long спрашивает, сколько времени что-то занимает или продолжается. How far — как далеко, how often — как часто. В ответе можно назвать время, расстояние или частоту.",
    examples: [
      ["[How long] did the tour take? — About an hour.","Сколько длилась экскурсия? — Около часа."],
      ["[How far] is the beach? — Two kilometres.","Далеко до пляжа? — Два километра."],
      ["[How often] do you bake bread? — Twice a month.","Как часто ты печёшь хлеб? — Дважды в месяц."]
    ],
  },
  {
    id: 33,
    title: "What … like? — просьба описать",
    rule: "Вопрос What is someone or something like? просит описать человека, место или предмет. Например, ответ может рассказать о характере или внешнем виде. What does someone like? спрашивает, что этому человеку нравится.",
    examples: [
      ["[What's] your new flat [like]? — It's small and bright.","Какая у тебя новая квартира? — Маленькая и светлая."],
      ["[What's] your manager [like]? — She's friendly.","Какая у тебя начальница? — Она дружелюбная."]
    ],
  },
  {
    id: 34,
    title: "Who и what в роли подлежащего или дополнения",
    rule: "Если who или what само выполняет действие, дальше обычно идёт глагол без do/does/did. Если действие выполняет другое подлежащее, используй обычный порядок вопроса со вспомогательным глаголом.",
    examples: [
      ["[Who left] the note? — Mina did.","Кто оставил записку? — Мина."],
      ["[Who did] Mina [call]? — Her brother.","Кому позвонила Мина? — Брату."]
    ],
  },
  {
    id: 35,
    title: "Принадлежность: whose и притяжательное 's",
    rule: "Whose спрашивает «чей?». После одного владельца обычно ставь 's, после правильного множественного числа на -s — только апостроф. У неправильного множественного числа добавляй 's: children's.",
    examples: [
      ["[Whose] scarf is this? — It's [Yuri's].","Чей это шарф? — Юры."],
      ["The [teachers'] room is upstairs.","Учительская наверху."]
    ],
  },
  {
    id: 36,
    title: "Короткие вопросы в конце фразы",
    rule: "В вопросительном хвостике используй вспомогательный или модальный глагол и местоимение. После утверждения обычно идёт отрицательный хвостик, после отрицания — утвердительный.",
    examples: [
      ["You're in my class, [aren't you]?","Ты учишься в моём классе, да?"],
      ["The guests haven't left, [have they]?","Гости ведь ещё не ушли?"]
    ],
  },
  {
    id: 37,
    title: "Краткие ответы yes и no",
    rule: "В кратком ответе оставь местоимение и нужный вспомогательный глагол или be. Положительные краткие ответы с be не сокращаются: Yes, she is. Для обычных глаголов используй do/does/did, если они были в вопросе.",
    examples: [
      ["Are the lights on? — [Yes, they are].","Свет включён? — Да."],
      ["Did you find your keys? — [No, I didn't].","Ты нашёл ключи? — Нет."]
    ],
  },
  {
    id: 38,
    title: "Как сказать «я тоже» и «я тоже нет»",
    rule: "После утверждения можно ответить So + вспомогательный глагол + подлежащее или I … too. После отрицания — Neither + вспомогательный глагол + подлежащее или отрицательный ответ с either. Глагол бери из исходной фразы.",
    examples: [
      ["I can skate. — [So can I].","Я умею кататься на коньках. — Я тоже."],
      ["I don't eat fish. — [Neither do I].","Я не ем рыбу. — Я тоже."]
    ],
  },
  {
    id: 39,
    title: "Способности с can и could",
    rule: "Can/can't описывают способности сейчас, could/couldn't — общую способность в прошлом. После них нужна начальная форма без to. Для способности в будущем пригодится will be able to.",
    examples: [
      ["My niece [can ride] a bike.","Моя племянница умеет ездить на велосипеде."],
      ["At five, I [couldn't read] yet.","В пять лет я ещё не умел читать."],
      ["You'll [be able to join] us next month.","В следующем месяце ты сможешь к нам присоединиться."]
    ],
  },
  {
    id: 40,
    title: "Разрешение и просьбы с can, could, may и would",
    rule: "Can I …?, Could I …? и более формальное May I …? помогают попросить разрешение. Can you …?, Could you …? и Would you …? — попросить другого сделать что-то. Could you обычно звучит мягче, чем Can you.",
    examples: [
      ["[May I] use this chair?","Можно воспользоваться этим стулом?"],
      ["[Could you] pass me the menu?","Не мог бы ты передать мне меню?"]
    ],
  },
  {
    id: 41,
    title: "Обязанность и запрет с must и mustn't",
    rule: "Must + начальная форма выражает сильную необходимость, правило или настойчивый совет. Mustn't означает, что действие запрещено. Во всех лицах остаётся must.",
    examples: [
      ["You [must show] your ticket at the gate.","У входа нужно показать билет."],
      ["You [mustn't feed] the animals.","Животных кормить нельзя."]
    ],
  },
  {
    id: 42,
    title: "Необходимость с have to",
    rule: "Have to часто показывает, что действие требуется по правилам или обстоятельствам. С he/she/it используй has to. Для прошедшего и будущего подходят had to и will have to. В вопросе настоящего добавь do/does.",
    examples: [
      ["Omar [has to wear] a uniform at work.","На работе Омару нужно носить форму."],
      ["[Do] we [have to book] a table?","Нужно ли нам бронировать столик?"],
      ["I'll [have to leave] early tomorrow.","Завтра мне придётся уйти рано."]
    ],
  },
  {
    id: 43,
    title: "Must, have to и отсутствие обязанности",
    rule: "Must и have to могут передавать необходимость. Mustn't означает запрет, don't have to — действие необязательно, его можно сделать по желанию. Значение этих отрицаний важно различать.",
    examples: [
      ["You [mustn't park] in front of this door.","Перед этой дверью нельзя парковаться."],
      ["You [don't have to pay] today.","Сегодня платить необязательно."]
    ],
  },
  {
    id: 44,
    title: "Догадки с must, can't, may, might и could",
    rule: "По имеющимся признакам must выражает уверенный вывод, а can't — уверенность, что предположение невозможно. May, might и could показывают возможность. Дальше идёт начальная форма.",
    examples: [
      ["The lights are on. Someone [must be] home.","Свет горит. Дома наверняка кто-то есть."],
      ["This [can't be] our bus. It's going the wrong way.","Это вряд ли наш автобус. Он едет в другую сторону."],
      ["Tara [might be] at the library.","Тара, возможно, в библиотеке."]
    ],
  },
  {
    id: 45,
    title: "Советы и мнение с should",
    rule: "Should + начальная форма даёт совет или выражает мнение о том, что стоит сделать. Shouldn't — совет чего-то избегать. Чтобы попросить совета, можно начать с Should I …? или Do you think I should …?",
    examples: [
      ["You [should bring] a warm coat.","Тебе стоит взять тёплое пальто."],
      ["[Should I call] the hotel first?","Стоит ли сначала позвонить в гостиницу?"]
    ],
  },
  {
    id: 46,
    title: "Советы с should, ought to и had better",
    rule: "Should и ought to дают совет, причём у ought есть to. Had better + начальная форма подходит для конкретной ситуации, когда возможны неприятные последствия. Для отрицания подойдут had better not.",
    examples: [
      ["You [ought to rest] your ankle.","Тебе стоит дать лодыжке отдохнуть."],
      ["We['d better catch] the next bus or we'll be late.","Нам лучше сесть на следующий автобус, иначе опоздаем."]
    ],
  },
  {
    id: 47,
    title: "Need to, needn't и needn't have",
    rule: "Need to показывает необходимость. Needn't + начальная форма означает, что действие необязательно. Needn't have + третья форма показывает, что действие уже сделали, хотя в нём не было необходимости.",
    examples: [
      ["You [need to bring] your passport.","Тебе нужно взять паспорт."],
      ["You [needn't print] the ticket.","Билет можно не печатать."],
      ["You [needn't have bought] bread. We had plenty.","Зря ты купил хлеб. Его и так было много."]
    ],
  },
  {
    id: 48,
    title: "Обязанность и совет о прошлом: had to и should have",
    rule: "Had to описывает необходимость в прошлом. Should have + третья форма часто говорит о том, что следовало сделать, но не сделали. Shouldn't have — о действии, которое было ошибкой.",
    examples: [
      ["We [had to take] a taxi because the trains stopped.","Нам пришлось взять такси, потому что поезда перестали ходить."],
      ["I [should have saved] the file before closing it.","Мне стоило сохранить файл перед закрытием."]
    ],
  },
  {
    id: 49,
    title: "Артикли a, an и the",
    rule: "A/an ставь перед одним исчисляемым предметом, когда собеседнику ещё не ясно, о каком именно предмете речь. An выбирают перед гласным звуком, a — перед согласным. The указывает на предмет, который можно определить из разговора или ситуации.",
    examples: [
      ["We took [a taxi]. [The taxi] was warm.","Мы сели в такси. В такси было тепло."],
      ["I waited for [an hour] outside [the main entrance].","Я ждал час у главного входа."]
    ],
  },
  {
    id: 50,
    title: "Когда артикль не нужен",
    rule: "Во множественном числе и с неисчисляемыми словами без артикля можно говорить о вещах вообще. The нужен, когда ты уточняешь, о какой группе или порции речь. Перед Tom's, my и другими словами принадлежности артикль обычно не ставится.",
    examples: [
      ["I like [tea], but [the tea] in this cup is cold.","Я люблю чай, но чай в этой чашке холодный."],
      ["[Buses] are cheaper than taxis. [The buses] on this route are electric.","Автобусы дешевле такси. Автобусы на этом маршруте электрические."],
      ["We met at [Maya's house].","Мы встретились у Майи дома."]
    ],
  },
  {
    id: 51,
    title: "Множественное число и замена слов через one / ones",
    rule: "У большинства существительных добавляется -s или -es. После согласной + y часто получается -ies. Формы вроде children и feet нужно запомнить. One заменяет исчисляемое слово в единственном числе, ones — во множественном.",
    examples: [
      ["Two [families] live in these [houses].","В этих домах живут две семьи."],
      ["The red bag is heavy. I'll take the green [one].","Красная сумка тяжёлая. Я возьму зелёную."],
      ["The blue bowls are too small. Bring me the white [ones], please.","Синие миски слишком маленькие. Принеси, пожалуйста, белые."]
    ],
  },
  {
    id: 52,
    title: "Указательные слова this, that, these и those",
    rule: "This и these показывают на то, что рядом. That и those — на то, что дальше. This/that сочетаются с единственным числом, these/those — с множественным. Когда предмет понятен, можно употребить их самостоятельно.",
    examples: [
      ["[This] seat is free, but [that] one is taken.","Это место свободно, а то занято."],
      ["[These] are my keys. Are [those] yours?","Это мои ключи. А те твои?"]
    ],
  },
  {
    id: 53,
    title: "Исчисляемые и неисчисляемые существительные",
    rule: "Исчисляемые предметы можно посчитать и употребить во множественном числе. В английском information, advice и furniture обычно неисчисляемые. Для отдельной порции или единицы добавляй меру, например a piece of advice.",
    examples: [
      ["We need [two chairs] and [some furniture].","Нам нужны два стула и ещё немного мебели."],
      ["Can I give you [a piece of advice]?","Можно дать тебе один совет?"]
    ],
  },
  {
    id: 54,
    title: "Количество с a, some, any и no",
    rule: "A/an относится к одному исчисляемому предмету. Some обычно ставят в утверждениях, any — в вопросах и отрицаниях. Some также естественно в предложениях и просьбах. No перед существительным уже выражает отрицание.",
    examples: [
      ["There are [some] grapes, but there isn't [any] cheese.","Есть виноград, но сыра нет."],
      ["Would you like [some] soup?","Хочешь супа?"],
      ["There are [no] clean plates.","Чистых тарелок нет."]
    ],
  },
  {
    id: 55,
    title: "Личные местоимения: I и me",
    rule: "I, he, she, we и they обычно выполняют действие и стоят в позиции подлежащего. Me, him, her, us и them стоят после глагола или предлога, когда действие направлено на них.",
    examples: [
      ["[She] called [me] before lunch.","Она позвонила мне до обеда."],
      ["[They] sat next to [us].","Они сели рядом с нами."]
    ],
  },
  {
    id: 56,
    title: "Когда нужны there, it и they",
    rule: "There is/are вводит предмет в разговор. Когда предмет уже назван, используй it для одного и they для нескольких. It также служит подлежащим в выражениях о погоде, времени и расстоянии.",
    examples: [
      ["[There are] two lamps on the shelf. [They] are both broken.","На полке стоят две лампы. Обе сломаны."],
      ["[It's] nearly six, and [it's] getting dark.","Почти шесть, и уже темнеет."]
    ],
  },
  {
    id: 57,
    title: "Принадлежность: my, your, mine и yours",
    rule: "Перед существительным ставь my, your, his, her, its, our или their. Чтобы заменить всю фразу без существительного, используй mine, yours, his, hers, ours или theirs. Its означает принадлежность, it's сокращает it is или it has.",
    examples: [
      ["This is [my] coat. Where is [yours]?","Это моё пальто. Где твоё?"],
      ["The dog is in [its] bed.","Собака в своей лежанке."]
    ],
  },
  {
    id: 58,
    title: "Myself, yourself и each other",
    rule: "Формы на -self/-selves показывают, что действие направлено на самого исполнителя, или подчёркивают, что человек что-то сделал сам. Each other значит «друг друга».",
    examples: [
      ["I cut [myself] while cooking.","Я порезался, когда готовил."],
      ["The twins often help [each other].","Близнецы часто помогают друг другу."],
      ["We built the shelf [ourselves].","Мы сами сделали полку."]
    ],
  },
  {
    id: 59,
    title: "Прямое и косвенное дополнение",
    rule: "С give, send и show получателя можно поставить перед предметом или добавить после предмета с to. Для действия в чью-то пользу с buy или make часто используют for. Когда предмет — it, естественно сказать give it to her.",
    examples: [
      ["Nika gave [her sister] [a scarf].","Ника подарила сестре шарф."],
      ["Nika gave [a scarf] [to her sister].","Ника подарила шарф своей сестре."],
      ["I made [a sandwich] [for you].","Я сделал для тебя бутерброд."]
    ],
  },
  {
    id: 60,
    title: "Much, many и more",
    rule: "Many употребляй с тем, что можно посчитать во множественном числе, much — с неисчисляемым. В вопросе выбирай How many …? или How much …? More подходит и к предметам, и к количеству вещества.",
    examples: [
      ["[How many] bags are we taking?","Сколько сумок мы берём?"],
      ["We don't have [much] time.","У нас мало времени."],
      ["Do you need [more] paper?","Тебе нужно ещё бумаги?"]
    ],
  },
  {
    id: 61,
    title: "Большое и малое количество: a lot of, a few и a little",
    rule: "A lot of и lots of подходят к обоим типам существительных. A few означает «несколько» и стоит перед множественным числом. A little означает «немного» и сочетается с неисчисляемым.",
    examples: [
      ["There are [a few] seats left.","Осталось несколько мест."],
      ["Add [a little] water to the pan.","Добавь в кастрюлю немного воды."],
      ["We have [lots of] ideas for the party.","У нас много идей для вечеринки."]
    ],
  },
  {
    id: 62,
    title: "Something, anybody, nothing и другие неопределённые слова",
    rule: "Части -body/-one относятся к людям, -thing — к вещам, -where — к месту. Формы с some часты в утверждениях, с any — в вопросах и отрицаниях. Nothing и nobody уже имеют отрицательное значение. Определение ставится после такого слова.",
    examples: [
      ["[Someone] is waiting outside.","Кто-то ждёт снаружи."],
      ["Did you find [anything] useful?","Ты нашёл что-нибудь полезное?"],
      ["[Nothing] happened.","Ничего не произошло."]
    ],
  },
  {
    id: 63,
    title: "Each, every, one, another и other",
    rule: "Each подчёркивает каждого по отдельности, every — всех членов группы. После обоих обычно идёт существительное в единственном числе. Another значит «ещё один» или «другой». Other ставится перед существительным, others заменяет множественное число. The other может обозначать второго из двух.",
    examples: [
      ["[Each] guest has a name card.","У каждого гостя есть карточка с именем."],
      ["This pen doesn't work. Can I have [another one]?","Эта ручка не пишет. Можно другую?"],
      ["I took one cup and left [the others] on the table.","Я взял одну чашку, а остальные оставил на столе."]
    ],
  },
  {
    id: 64,
    title: "Часть группы: all, most, some и none",
    rule: "All охватывает всех, most — большинство, some — часть, none — никого или ничего. Перед my, the или местоимением можно использовать of, как в most of my friends, none of them. All допускает оба варианта перед the, например all the books / all of the books.",
    examples: [
      ["[Most] students came on time.","Большинство учеников пришло вовремя."],
      ["[Some of] these chairs are broken.","Некоторые из этих стульев сломаны."],
      ["I tried three keys, but [none of] them worked.","Я попробовал три ключа, но ни один не подошёл."]
    ],
  },
  {
    id: 65,
    title: "Порядок прилагательных",
    rule: "Перед существительным оценка обычно идёт перед размером, возрастом, цветом и материалом. Порядок особенно заметен, когда описаний несколько. После be прилагательное может стоять отдельно от существительного.",
    examples: [
      ["They bought a [small round wooden] table.","Они купили маленький круглый деревянный стол."],
      ["We stayed in a [lovely old] hotel.","Мы остановились в прекрасной старой гостинице."]
    ],
  },
  {
    id: 66,
    title: "Прилагательные на -ed и -ing",
    rule: "Форма на -ed часто описывает, что чувствует человек. Форма на -ing описывает, что вызывает это чувство. В одной ситуации можно использовать обе формы.",
    examples: [
      ["I'm [excited] about the trip.","Я с радостью жду поездки."],
      ["The trip sounds [exciting].","Поездка, похоже, будет увлекательной."]
    ],
  },
  {
    id: 67,
    title: "Числа, порядковые номера и даты",
    rule: "Числа one, two, three отвечают на вопрос «сколько». First, second, third и формы на -th отвечают «который по счёту». В британском английском дату 6 May можно прочитать the sixth of May.",
    examples: [
      ["Our room is on the [third] floor.","Наш номер на третьем этаже."],
      ["The shop opens on [the sixth of May].","Магазин открывается шестого мая."]
    ],
  },
  {
    id: 68,
    title: "Сравнение через as … as",
    rule: "As + прилагательное или наречие + as показывает одинаковую степень. Not as … as означает, что у первого предмета качество выражено слабее.",
    examples: [
      ["Your bag is [as heavy as] mine.","Твоя сумка такая же тяжёлая, как моя."],
      ["The train isn't [as slow as] the bus.","Поезд едет быстрее автобуса."]
    ],
  },
  {
    id: 69,
    title: "Когда чего-то слишком много или достаточно: too и enough",
    rule: "Too ставится перед прилагательным и означает, что качества больше, чем нужно. Enough идёт после прилагательного, но перед существительным. Для действия можно добавить to + глагол.",
    examples: [
      ["The soup is [too hot] to eat.","Суп слишком горячий, чтобы его есть."],
      ["Is the box [big enough] for these boots?","Коробка достаточно большая для этих ботинок?"],
      ["We have [enough chairs] for everyone.","У нас хватит стульев на всех."]
    ],
  },
  {
    id: 70,
    title: "Усиление через so и such",
    rule: "So усиливает прилагательное или наречие. Such ставится перед группой с существительным, например such a nice day, such good news. С количеством используй so many, so much, so few или so little.",
    examples: [
      ["The road was [so quiet].","На дороге было так тихо."],
      ["It was [such a quiet] road.","Это была такая тихая дорога."],
      ["Why are there [so many] people here?","Почему здесь так много людей?"]
    ],
  },
  {
    id: 71,
    title: "Сравнительная степень прилагательных",
    rule: "У коротких прилагательных обычно добавляется -er, а у длинных ставится more. После сравнения с другим предметом используй than. Запомни good → better и bad → worse. У прилагательных вроде happy -y превращается в -ier.",
    examples: [
      ["This room is [brighter than] the other one.","Эта комната светлее другой."],
      ["The new chair is [more comfortable than] the old one.","Новый стул удобнее старого."]
    ],
  },
  {
    id: 72,
    title: "Превосходная степень прилагательных",
    rule: "Чтобы выделить предмет среди группы, используй the + форму на -est или the most + прилагательное. Запомни the best и the worst. The biggest in the city говорит о группе, в которой предмет сравнивают с другими.",
    examples: [
      ["This is [the busiest] café in town.","Это самое оживлённое кафе в городе."],
      ["Which route is [the most convenient] for you?","Какой маршрут для тебя самый удобный?"]
    ],
  },
  {
    id: 73,
    title: "Наречия образа действия и их сравнение",
    rule: "Наречие отвечает на вопрос «как?», например carefully. Многие формы получают -ly. Good обычно описывает существительное, well — действие. Fast и hard могут быть наречиями без -ly. В сравнении встречаются more carefully, faster, better и best.",
    examples: [
      ["She drives [carefully].","Она водит аккуратно."],
      ["Pavel cooks [better] than I do.","Павел готовит лучше меня."],
      ["Mina runs [fast].","Мина быстро бегает."]
    ],
  },
  {
    id: 74,
    title: "Наречия частоты",
    rule: "Usually, often, sometimes и never обычно стоят перед смысловым глаголом, после be и после первого вспомогательного глагола. Выражения twice a week или every day часто ставят в конце.",
    examples: [
      ["We [usually] cook at home.","Мы обычно готовим дома."],
      ["The bus is [often] late.","Автобус часто опаздывает."],
      ["I go swimming [twice a week].","Я хожу плавать два раза в неделю."]
    ],
  },
  {
    id: 75,
    title: "Наречия места, направления и последовательности",
    rule: "Here, there, inside и upstairs обозначают место. Back, away и straight on показывают направление. First, then и finally помогают рассказать, в каком порядке происходят действия.",
    examples: [
      ["Go [straight on], then turn right.","Иди прямо, потом поверни направо."],
      ["[First], wash the rice. [Then] put it in the pan.","Сначала промой рис. Потом положи его в кастрюлю."]
    ],
  },
  {
    id: 76,
    title: "Как сочетать наречия, прилагательные и существительные",
    rule: "Наречия very, really, quite и extremely уточняют степень прилагательного. Когда два существительных стоят рядом, первое часто указывает назначение или тип второго. Оно обычно стоит в единственном числе, как bus в bus stop.",
    examples: [
      ["The classroom is [really quiet].","В классе очень тихо."],
      ["The [bus stop] is near the [coffee shop].","Автобусная остановка рядом с кофейней."]
    ],
  },
  {
    id: 77,
    title: "Место наречий в предложении",
    rule: "Наречие способа действия часто идёт после дополнения. Probably и definitely обычно стоят перед смысловым глаголом или после be и первого вспомогательного глагола. Only ставь рядом с тем, что хочешь ограничить.",
    examples: [
      ["She opened the door [quietly].","Она тихо открыла дверь."],
      ["I'll [probably] be home at seven.","Наверное, я буду дома в семь."],
      ["I need [only one] ticket.","Мне нужен всего один билет."]
    ],
  },
  {
    id: 78,
    title: "Предлоги места и движения",
    rule: "In показывает, что предмет внутри. On указывает на поверхность, at — на точку или место встречи. Into и out of показывают движение внутрь и наружу, across — с одной стороны на другую.",
    examples: [
      ["The key is [in] my bag, and the bag is [on] the chair.","Ключ в сумке, а сумка на стуле."],
      ["We walked [across] the square and went [into] the museum.","Мы пересекли площадь и вошли в музей."]
    ],
  },
  {
    id: 79,
    title: "In, on и at со временем",
    rule: "At ставь перед точным временем, on — перед днями и датами, in — перед месяцами, годами и частями дня. Запомни at night. Перед last, next, this и every предлог времени обычно не нужен.",
    examples: [
      ["Let's meet [at] noon [on] Thursday.","Давай встретимся в полдень в четверг."],
      ["We moved here [in] September.","Мы переехали сюда в сентябре."],
      ["I'll see you [next] week.","Увидимся на следующей неделе."]
    ],
  },
  {
    id: 80,
    title: "As, like, as if и as though",
    rule: "As может обозначать роль, которую человек действительно выполняет. Like часто означает «как» или «похоже на» и ставится перед существительным. As if и as though вводят целую часть предложения со значением «как будто».",
    examples: [
      ["She works [as] a guide.","Она работает гидом."],
      ["This pillow feels [like] a cloud.","Эта подушка на ощупь как облако."],
      ["He looks [as if] he needs a rest.","Он выглядит так, будто ему нужно отдохнуть."]
    ],
  },
  {
    id: 81,
    title: "Предлоги in, with, without и форма на -ing",
    rule: "In часто показывает, во что человек одет, с помощью какого языка или в каком виде что-то выражено. With может обозначать инструмент или сопровождение. Если после предлога стоит глагол, используй форму на -ing.",
    examples: [
      ["The man [in] the grey coat is my uncle.","Мужчина в сером пальто — мой дядя."],
      ["Cut the paper [with] scissors.","Разрежь бумагу ножницами."],
      ["She left [without saying] goodbye.","Она ушла, не попрощавшись."]
    ],
  },
  {
    id: 82,
    title: "Устойчивые сочетания с предлогами",
    rule: "Запоминай предлог вместе с целой фразой. By bus обозначает способ поездки, on the bus — нахождение в автобусе. By Friday означает «не позднее пятницы», until Friday — продолжение до пятницы.",
    examples: [
      ["We travelled [by train].","Мы поехали на поезде."],
      ["Send the form [by Friday], please.","Пожалуйста, пришли форму не позднее пятницы."],
      ["The pool is closed [until Friday].","Бассейн закрыт до пятницы."]
    ],
  },
  {
    id: 83,
    title: "Глаголы с предлогами",
    rule: "Предлог часто зависит от глагола и его смысла. Учи сочетания целиком, например wait for, listen to, depend on. С talk можно использовать to для собеседника и about для темы.",
    examples: [
      ["I'm [waiting for] a reply.","Я жду ответа."],
      ["We [talked to] Mia [about] the trip.","Мы поговорили с Мией о поездке."],
      ["It [depends on] the weather.","Это зависит от погоды."]
    ],
  },
  {
    id: 84,
    title: "Прилагательные с предлогами",
    rule: "Учи связку целиком. Good at описывает умение, interested in — интерес, afraid of — страх, worried about — беспокойство. После предлога подойдёт существительное или глагол на -ing.",
    examples: [
      ["I'm [interested in] learning Italian.","Мне интересно учить итальянский."],
      ["Rafi is [good at] drawing maps.","Рафи хорошо рисует карты."]
    ],
  },
  {
    id: 85,
    title: "Have и have got",
    rule: "Для владения или связи с человеком в настоящем подходят have и have got. С have можно спросить Do you have …?, с have got — Have you got …? Когда have означает действие, например обедать, используй have lunch.",
    examples: [
      ["We['ve got] a small balcony.","У нас есть маленький балкон."],
      ["[Do] you [have] a spare key?","У тебя есть запасной ключ?"],
      ["I [have lunch] at one.","Я обедаю в час."]
    ],
  },
  {
    id: 86,
    title: "Типичные сочетания с make, do, have и get",
    rule: "Выбор глагола часто зависит от устойчивого сочетания. Make используют в make a plan, do — в do the washing-up, have — в have a break. Get может значить «получить» или «стать», например get a message или get tired.",
    examples: [
      ["Let's [make a plan] before we start.","Давай составим план до начала."],
      ["I'll [do the dishes] after dinner.","Я помою посуду после ужина."],
      ["We [had a break] when we [got tired].","Мы сделали перерыв, когда устали."]
    ],
  },
  {
    id: 87,
    title: "Что означают фразовые глаголы",
    rule: "Фразовый глагол состоит из глагола и частицы вроде up, off или back. Значение часто нужно учить целиком. Некоторые употребляются без объекта, другие требуют объект.",
    examples: [
      ["The plane [took off] at six.","Самолёт взлетел в шесть."],
      ["Can you [look up] this address?","Можешь поискать этот адрес?"]
    ],
  },
  {
    id: 88,
    title: "Куда поставить дополнение во фразовом глаголе",
    rule: "У разделяемых глаголов вроде turn off существительное может стоять до или после частицы, а местоимение ставится между глаголом и частицей. В сочетании look after объект всегда идёт после after.",
    examples: [
      ["Please [turn off the light]. You can also say [turn the light off].","Пожалуйста, выключи свет. Оба порядка возможны."],
      ["The radio is loud. Can you [turn it off]?","Радио громко играет. Можешь его выключить?"],
      ["I [look after my neighbour's cat] on Fridays.","По пятницам я присматриваю за соседским котом."]
    ],
  },
  {
    id: 89,
    title: "Как устроен пассив: be + третья форма",
    rule: "В пассиве подлежащее получает действие. Используй be в нужном времени и третью форму смыслового глагола. Исполнителя при необходимости можно назвать с by. Пассив удобен, когда важнее предмет или результат.",
    examples: [
      ["The bread [is baked] every morning.","Хлеб пекут каждое утро."],
      ["That mural [was painted] by local artists.","Эту настенную роспись создали местные художники."]
    ],
  },
  {
    id: 90,
    title: "Пассив в разных временах",
    rule: "Время задаёт форма be. Для процесса сейчас используй is/are being, для результата к текущему моменту — has/have been, для будущего — will be. Смысловой глагол остаётся в третьей форме.",
    examples: [
      ["The lift [is being repaired].","Лифт сейчас ремонтируют."],
      ["The invitations [have been sent].","Приглашения уже разосланы."],
      ["The results [will be posted] tomorrow.","Результаты опубликуют завтра."]
    ],
  },
  {
    id: 91,
    title: "Как сказать, что кто-то сделал работу для тебя",
    rule: "Have или get + предмет + третья форма показывает, что работу выполняет кто-то другой, часто по твоей просьбе или за плату. Время выражает только have или get.",
    examples: [
      ["I [had my phone repaired] yesterday.","Вчера мне починили телефон."],
      ["We're going to [get the locks changed].","Мы собираемся вызвать мастера, чтобы поменять замки."]
    ],
  },
  {
    id: 92,
    title: "Инфинитив с to и без to",
    rule: "После want, decide и hope обычно идёт to + начальная форма. После модальных глаголов, а также после let + человек и make + человек в активной конструкции используй начальную форму без to.",
    examples: [
      ["Mina [decided to stay] another night.","Мина решила остаться ещё на ночь."],
      ["You [can leave] now.","Теперь можешь уйти."],
      ["They [let us sit] by the window.","Они разрешили нам сесть у окна."]
    ],
  },
  {
    id: 93,
    title: "Глаголы с -ing и разница между like и would like",
    rule: "После enjoy, finish и avoid используй форму на -ing. Like + -ing часто описывает то, что человеку нравится делать. Would like + to + глагол — вежливое желание сделать что-то сейчас или в конкретной ситуации.",
    examples: [
      ["I [enjoy reading] on the train.","Мне нравится читать в поезде."],
      ["We [like cooking] together.","Нам нравится готовить вместе."],
      ["I['d like to order] dessert.","Я хотел бы заказать десерт."]
    ],
  },
  {
    id: 94,
    title: "Когда выбор между to и -ing меняет смысл",
    rule: "Некоторые глаголы меняют значение в зависимости от формы после них. Stop doing — прекратить действие, stop to do — остановиться с целью что-то сделать. Remember to do — вспомнить о том, что надо сделать. Remember doing — помнить само действие.",
    examples: [
      ["I [stopped talking] when the film began.","Я перестал разговаривать, когда начался фильм."],
      ["We [stopped to take] a photo.","Мы остановились, чтобы сделать фото."],
      ["[Remember to lock] the door.","Не забудь запереть дверь."]
    ],
  },
  {
    id: 95,
    title: "Цель действия и назначение предмета",
    rule: "To + глагол объясняет, зачем кто-то выполняет действие. For + форма на -ing часто объясняет, для чего предназначен предмет. For + существительное показывает, что человек хочет получить или кому что-то предназначено.",
    examples: [
      ["I went to the shop [to buy] batteries.","Я пошёл в магазин, чтобы купить батарейки."],
      ["This tray is [for baking] bread.","Этот противень предназначен для выпечки хлеба."]
    ],
  },
  {
    id: 96,
    title: "Глагол, человек и инфинитив",
    rule: "После ask, tell, want и expect можно назвать человека и добавить to + глагол. Отрицательную просьбу или указание передаёт not to. После let и make в активной конструкции частица to опускается.",
    examples: [
      ["I [asked Leo to close] the window.","Я попросил Лео закрыть окно."],
      ["She [told me not to wait].","Она сказала мне не ждать."],
      ["They [let us use] their printer.","Они разрешили нам воспользоваться их принтером."]
    ],
  },
  {
    id: 97,
    title: "Нулевое и первое условные предложения",
    rule: "Нулевое условное говорит об общем результате. Формула — if + Present Simple, затем Present Simple. Первое описывает реальную возможность в будущем. Формула — if + Present Simple, затем will + глагол, can или повелительная форма.",
    examples: [
      ["If the screen [gets] too hot, it [turns off].","Если экран перегревается, он выключается."],
      ["If it [rains] tomorrow, we['ll stay] at home.","Если завтра будет дождь, мы останемся дома."]
    ],
  },
  {
    id: 98,
    title: "Второе условное предложение",
    rule: "Говоря о воображаемой или маловероятной ситуации сейчас или в будущем, ставь Past Simple после if и would + начальную форму в результате. Для совета часто говорят If I were you, I'd …",
    examples: [
      ["If I [had] a garden, I [would grow] herbs.","Если бы у меня был сад, я бы выращивал травы."],
      ["[If I were you], I['d take] the earlier train.","На твоём месте я бы сел на более ранний поезд."]
    ],
  },
  {
    id: 99,
    title: "Третье условное предложение",
    rule: "Эта форма описывает воображаемый вариант уже прошедших событий. В условии используй if + had + третья форма, а в результате — would have + третья форма.",
    examples: [
      ["If we [had left] earlier, we [would have caught] the ferry.","Если бы мы вышли раньше, то успели бы на паром."],
      ["She [wouldn't have lost] the file if she [had saved] it.","Она бы не потеряла файл, если бы сохранила его."]
    ],
  },
  {
    id: 100,
    title: "Косвенная речь: как передать утверждение",
    rule: "Для пересказа используй said (that) или told + человек + (that). При пересказе в прошлом часто сдвигают время на шаг назад, например am → was. Если ситуация всё ещё верна, сдвиг иногда необязателен. Местоимения выбирай по смыслу.",
    examples: [
      ["“I'm busy.” → Rafi [said] he [was] busy.","«Я занят». → Рафи сказал, что занят."],
      ["“I'll call later.” → Lina [told me] she [would] call later.","«Я позвоню позже». → Лина сказала мне, что позвонит позже."]
    ],
  },
  {
    id: 101,
    title: "Косвенная речь: просьбы, указания и советы",
    rule: "Просьбу можно пересказать через asked + человек + to. Для указания подходит told, для совета — advised. После человека ставь to + начальную форму. Для отрицательного указания используй not to.",
    examples: [
      ["“Please wait outside.” → She [asked us to wait] outside.","«Пожалуйста, подождите снаружи». → Она попросила нас подождать снаружи."],
      ["“Don't share the code.” → He [told me not to share] the code.","«Не делись кодом». → Он сказал мне не делиться кодом."]
    ],
  },
  {
    id: 102,
    title: "Как пересказать вопрос",
    rule: "Для вопроса с ответом «да» или «нет» используй if или whether. В остальных вопросах оставь исходное вопросительное слово. Дальше идёт обычный порядок слов — подлежащее, затем глагол. Do/does/did, которые только образовывали вопрос, исчезают.",
    examples: [
      ["“Are you free?” → She asked [if I was] free.","«Ты свободен?» → Она спросила, свободен ли я."],
      ["“Where does Hana live?” → He asked [where Hana lived].","«Где живёт Хана?» → Он спросил, где живёт Хана."]
    ],
  },
  {
    id: 103,
    title: "Как связать идеи через and, but, so, either и neither",
    rule: "And добавляет, but соединяет разные по смыслу мысли, so вводит результат. Both … and охватывает оба варианта, either … or предлагает выбор, neither … nor исключает оба.",
    examples: [
      ["The shop was closed, [so] we went home.","Магазин был закрыт, поэтому мы пошли домой."],
      ["We can go [either] by bus [or] by tram.","Мы можем поехать либо автобусом, либо трамваем."],
      ["[Neither] the red key [nor] the blue one fits.","Ни красный, ни синий ключ не подходит."]
    ],
  },
  {
    id: 104,
    title: "Причина, предосторожность, результат и цель",
    rule: "Because вводит причину, so — результат. So that показывает цель и часто сочетается с can или could. In case указывает, к чему готовятся заранее, если это случится.",
    examples: [
      ["I took a jacket [because] it was cold.","Я взял куртку, потому что было холодно."],
      ["Take a charger [in case] your phone runs out of power.","Возьми зарядку на случай, если телефон разрядится."],
      ["I wrote it down [so that] I wouldn't forget.","Я записал это, чтобы не забыть."]
    ],
  },
  {
    id: 105,
    title: "Причина с since, as и for",
    rule: "Since и as могут вводить причину, особенно когда она уже понятна из ситуации. For тоже может вводить объяснение после главной мысли, но в этой роли звучит книжно. Because of и due to обычно ставятся перед существительным.",
    examples: [
      ["[Since] the café is closed, let's eat at home.","Раз кафе закрыто, давай поедим дома."],
      ["The flight was delayed [due to] thick fog.","Рейс задержали из-за густого тумана."]
    ],
  },
  {
    id: 106,
    title: "Уступка и противопоставление",
    rule: "После although и while в значении «хотя» или «тогда как» идёт часть с подлежащим и глаголом. Despite ставят перед существительным или формой на -ing. However удобно начать отдельное предложение с противоположной мыслью.",
    examples: [
      ["[Although] it was late, we kept working.","Хотя было поздно, мы продолжили работать."],
      ["[Despite] the rain, the concert went ahead.","Несмотря на дождь, концерт состоялся."],
      ["The room was small. [However], it had everything we needed.","Комната была маленькой. Однако в ней было всё необходимое."]
    ],
  },
  {
    id: 107,
    title: "Относительные предложения с who, which, that и whose",
    rule: "Уточнение помогает понять, о каком человеке или предмете речь. Who подходит для людей, which — для вещей, that часто подходит для обоих в уточняющей части без запятых. Whose показывает принадлежность. Если относительное слово выполняет действие, оно остаётся в предложении.",
    examples: [
      ["I thanked the neighbour [who found] my keys.","Я поблагодарил соседа, который нашёл мои ключи."],
      ["That's the student [whose bag] is missing.","Это ученик, у которого пропала сумка."]
    ],
  },
  {
    id: 108,
    title: "Когда можно опустить who, which или that",
    rule: "В уточняющей части без запятых относительное слово можно убрать, когда оно обозначает объект действия. В разговорной речи предлог часто оставляют в конце. Where и when уточняют место и время, и в некоторых сочетаниях их тоже можно опустить.",
    examples: [
      ["The book [I borrowed] is on the desk.","Книга, которую я взял почитать, лежит на столе."],
      ["That's the person [I spoke to].","Это человек, с которым я разговаривал."],
      ["I remember the day [we met].","Я помню день, когда мы познакомились."]
    ],
  },
  {
    id: 109,
    title: "Дополнительная информация в относительном предложении",
    rule: "Если уточнение только добавляет подробность об уже понятном человеке или предмете, выделяй его запятыми. Используй who, which или whose. В такой части не употребляют that и не опускают относительное слово. Which может относиться ко всему предыдущему событию.",
    examples: [
      ["My uncle, [who lives by the sea], is visiting this week.","Мой дядя, который живёт у моря, приезжает на этой неделе."],
      ["We missed the last train, [which meant we had to walk].","Мы опоздали на последний поезд, и нам пришлось идти пешком."]
    ],
  }
];

let oxfordBasicQuery = '';
const OXFORD_BASIC_KEYWORDS = {
  1: 'to be present simple знакомство кто возраст',
  2: 'to be there is there are вопросы с глаголом быть',
  28: 'word order порядок слов svo',
  36: 'question tags разделительные вопросы',
  37: 'short answers ответы yes no',
  49: 'articles definite indefinite неопределённый определённый артикль',
  50: 'articles zero article нулевой артикль',
  57: 'possessive принадлежность',
  87: 'phrasal verbs',
  88: 'phrasal verbs',
  89: 'passive voice страдательный залог',
  90: 'passive voice страдательный залог',
  97: 'zero first conditional',
  98: 'second conditional',
  99: 'third conditional',
  100: 'reported speech',
  101: 'reported speech',
  102: 'reported questions',
  107: 'relative clauses',
  108: 'relative clauses',
  109: 'relative clauses',
};

function oxfordBasicUnit(id) {
  return Number.isInteger(id) ? OXFORD_BASIC_UNITS[id - 1] : undefined;
}

function oxfordBasicState() {
  const validObject = value => value && typeof value === 'object' && !Array.isArray(value);
  if (!validObject(state.oxfordBasic)) state.oxfordBasic = { last: 1, read: {} };
  const course = state.oxfordBasic;
  if (!oxfordBasicUnit(course.last)) course.last = 1;
  if (!validObject(course.read)) course.read = {};
  return course;
}

function oxfordBasicGroup(id) {
  return OXFORD_BASIC_GROUPS.findIndex(([first, last]) => id >= first && id <= last);
}

function oxfordBasicPage(id) {
  const [first, , page] = OXFORD_BASIC_GROUPS[oxfordBasicGroup(id)];
  return page + 2 * (id - first);
}

function oxfordBasicNormalize(text) {
  return String(text).toLowerCase().replace(/ё/g, 'е').trim();
}

function oxfordBasicFind(query) {
  const normalized = oxfordBasicNormalize(query);
  if (!normalized) return [];
  const number = normalized.match(/^(?:(?:unit|урок|тема|юнит|№)\s*)?(\d+)$/);
  if (number) {
    const unit = oxfordBasicUnit(Number(number[1]));
    return unit ? [unit] : [];
  }
  const words = normalized.split(/\s+/);
  return OXFORD_BASIC_UNITS.filter(unit => {
    const title = oxfordBasicNormalize(unit.title + ' ' + (OXFORD_BASIC_KEYWORDS[unit.id] || ''));
    return words.every(word => title.includes(word));
  });
}

function oxfordBasicProgress(course) {
  const count = OXFORD_BASIC_UNITS.filter(unit => course.read[unit.id] === true).length;
  return 'Прочитано ' + count + ' из ' + OXFORD_BASIC_UNITS.length;
}

function oxfordBasicGroupOptions(id) {
  const current = oxfordBasicGroup(id);
  return OXFORD_BASIC_GROUPS.map(([first, last, , label], index) =>
    '<option value="' + index + '"' + (index === current ? ' selected' : '') + '>' +
    ce(label) + ' (' + first + '–' + last + ')</option>'
  ).join('');
}

function oxfordBasicTopicOptions(course) {
  const [first, last] = OXFORD_BASIC_GROUPS[oxfordBasicGroup(course.last)];
  return OXFORD_BASIC_UNITS.slice(first - 1, last).map(unit =>
    '<option value="' + unit.id + '"' + (course.last === unit.id ? ' selected' : '') + '>' +
    (course.read[unit.id] === true ? '✓ ' : '') + unit.id + '. ' + ce(unit.title) + '</option>'
  ).join('');
}

function oxfordBasicHighlight(example) {
  return example.split(/(\[[^\[\]]+\])/).map(part =>
    part.startsWith('[') && part.endsWith(']')
      ? '<strong class="oxford-example-target">' + ce(part.slice(1, -1)) + '</strong>'
      : ce(part)
  ).join('');
}

function oxfordBasicArticle(course) {
  const unit = oxfordBasicUnit(course.last);
  const completed = course.read[unit.id] === true;
  const samples = unit.examples.map(([english, russian], index) =>
    '<div class="grammar-example"><div><p class="oxford-example-en" lang="en">' + oxfordBasicHighlight(english) +
    '</p><p>' + ce(russian) + '</p></div><button type="button" aria-label="Послушать пример ' +
    (index + 1) + '" onclick="oxfordBasicSpeak(' + index + ')">🔊</button></div>'
  ).join('');
  return '<p class="oxford-unit-reference">Тема ' + unit.id + ' · стр. ' + oxfordBasicPage(unit.id) + '</p>' +
    '<h2 id="oxford-rule-title" tabindex="-1">' + ce(unit.title) + '</h2>' +
    '<div class="grammar-block grammar-form"><h3>Правило</h3><p>' + ce(unit.rule) + '</p></div>' +
    '<div class="grammar-block"><h3>Примеры с переводом</h3><div class="grammar-examples">' + samples + '</div></div>' +
    '<div class="course-row oxford-unit-actions">' +
    (unit.id > 1 ? '<button type="button" onclick="oxfordBasicOpen(' + (unit.id - 1) + ',true)">← Предыдущая</button>' : '') +
    '<button type="button" id="oxford-read" class="' + (completed ? 'active' : '') + '" aria-pressed="' +
    completed + '" onclick="oxfordBasicToggleRead()">' + (completed ? '✓ Прочитано' : 'Отметить прочитанным') + '</button>' +
    (unit.id < OXFORD_BASIC_UNITS.length ? '<button type="button" class="primary" onclick="oxfordBasicOpen(' +
      (unit.id + 1) + ',true)">Следующая →</button>' : '') + '</div>';
}

function oxfordBasicHtml() {
  const course = oxfordBasicState();
  return '<section class="card oxford-header"><h2>Oxford Practice Grammar Basic</h2>' +
    '<p>Темы идут в порядке издания Oxford University Press 2019 года. Русские объяснения и английские примеры подготовлены для English Lab.</p>' +
    '<p><small>Номера страниц относятся к этому изданию.</small> <a href="https://www.oup.es/wp-content/uploads/2024/07/OxfPraticeGrammar-Basic-lesson.pdf" ' +
    'target="_blank" rel="noopener noreferrer">Официальный образец Oxford</a></p>' +
    '<p id="oxford-progress" role="status">' + oxfordBasicProgress(course) + '</p>' +
    '<div class="oxford-toolbar"><label for="oxford-group">Раздел' +
    '<select id="oxford-group" onchange="oxfordBasicOpenGroup(Number(this.value))">' + oxfordBasicGroupOptions(course.last) + '</select></label>' +
    '<label for="oxford-topic">Тема<select id="oxford-topic" onchange="oxfordBasicOpen(Number(this.value))">' +
    oxfordBasicTopicOptions(course) + '</select></label></div>' +
    '<form class="oxford-search" onsubmit="event.preventDefault();oxfordBasicSelectFirst()">' +
    '<label for="oxford-query">Поиск по всем темам</label><input id="oxford-query" type="search" maxlength="100" ' +
    'placeholder="Например, артикли или 49" value="' + ce(oxfordBasicQuery) + '" oninput="oxfordBasicSearch(this.value)">' +
    '</form><div id="oxford-search-results"' + (oxfordBasicQuery.trim() ? '' : ' hidden') + '>' +
    oxfordBasicSearchHtml(course) + '</div></section>' +
    '<article class="card oxford-rule" id="oxford-rule" aria-labelledby="oxford-rule-title">' +
    oxfordBasicArticle(course) + '</article>';
}

function oxfordBasicSearchHtml(course) {
  if (!oxfordBasicQuery.trim()) return '';
  const matches = oxfordBasicFind(oxfordBasicQuery);
  if (!matches.length) return '<p role="status">Таких тем нет. Попробуй номер или ключевое слово.</p>';
  const buttons = matches.map(unit =>
    '<button type="button" aria-current="' + (unit.id === course.last) + '" onclick="oxfordBasicOpen(' +
    unit.id + ',true)">' + (course.read[unit.id] === true ? '✓ ' : '') + unit.id + '. ' + ce(unit.title) + '</button>'
  ).join('');
  return '<p role="status">Найдено тем: ' + matches.length + '</p><div class="oxford-search-list">' + buttons + '</div>';
}

function oxfordBasicSearch(value) {
  oxfordBasicQuery = String(value).slice(0, 100);
  const results = document.getElementById('oxford-search-results');
  if (!results) return;
  results.hidden = !oxfordBasicQuery.trim();
  results.innerHTML = oxfordBasicSearchHtml(oxfordBasicState());
}

function oxfordBasicSelectFirst() {
  const [unit] = oxfordBasicFind(oxfordBasicQuery);
  if (unit) oxfordBasicOpen(unit.id, true);
}

function oxfordBasicOpenGroup(index) {
  const group = OXFORD_BASIC_GROUPS[index];
  if (!group || !Number.isInteger(index)) return;
  oxfordBasicOpen(group[0]);
}

function oxfordBasicRefresh() {
  const course = oxfordBasicState();
  const group = document.getElementById('oxford-group');
  const topic = document.getElementById('oxford-topic');
  const progress = document.getElementById('oxford-progress');
  const article = document.getElementById('oxford-rule');
  if (!group || !topic || !progress || !article) return;
  group.value = String(oxfordBasicGroup(course.last));
  topic.innerHTML = oxfordBasicTopicOptions(course);
  progress.textContent = oxfordBasicProgress(course);
  article.innerHTML = oxfordBasicArticle(course);
  oxfordBasicSearch(oxfordBasicQuery);
}

function oxfordBasicOpen(id, focusRule = false) {
  if (!oxfordBasicUnit(id)) return;
  oxfordBasicState().last = id;
  save();
  oxfordBasicRefresh();
  if (focusRule) document.getElementById('oxford-rule-title')?.focus();
}

function oxfordBasicToggleRead() {
  const course = oxfordBasicState();
  if (course.read[course.last] === true) delete course.read[course.last];
  else course.read[course.last] = true;
  save();
  oxfordBasicRefresh();
  document.getElementById('oxford-read')?.focus({ preventScroll: true });
}

function oxfordBasicSpeak(index) {
  const example = oxfordBasicUnit(oxfordBasicState().last)?.examples[index];
  if (example) speak(example[0].replace(/[\[\]]/g, ''));
}
