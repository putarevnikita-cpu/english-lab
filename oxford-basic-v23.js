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
    details: "Сокращения am, is и are в разговоре обычны — I’m, she’s, we’re. В отрицании возможны She isn’t и She’s not. Для погоды и времени ставь it — It’s windy today. It’s half past nine.",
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
    details: "С be говори о самочувствии, здоровайся, извиняйся или описывай предмет — Are you OK? I’m sorry. These chairs are light. There + be показывает также, когда что-то есть по расписанию — There’s a lesson at six. В вопросе переставляй be перед there, в отрицании ставь not после be — Are there any seats? There aren’t any seats.",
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
    details: "В 3-м лице единственного числа после -ch, -o, -sh, -ss и -x добавляй -es, а после согласной + y меняй y на -ies — teaches, goes, washes, misses, mixes, carries. После гласной + y добавляй только -s — enjoys. В отрицании полные формы — do not и does not.",
    examples: [
      ["My sister [fixes] bikes on Saturdays.","Моя сестра чинит велосипеды по субботам."],
      ["Leo [doesn't drink] coffee.","Лео не пьёт кофе."]
    ],
  },
  {
    id: 4,
    title: "Present Simple: вопросы с do и does",
    rule: "Порядок слов в вопросе — Do/Does + подлежащее + начальная форма. Выбирай does для he/she/it. В кратком ответе используй do/does или don't/doesn't.",
    details: "Present Simple употребляется и для чувств, мнений и мыслей — I don’t understand the joke. Does she prefer tea? После do/does глагол остаётся в начальной форме даже с he/she/it.",
    examples: [
      ["[Do] your neighbours [have] a dog? — Yes, they do.","У твоих соседей есть собака? — Да."],
      ["Where [does] Nika [work]?","Где работает Ника?"]
    ],
  },
  {
    id: 5,
    title: "Present Continuous: am/is/are + -ing",
    rule: "Чтобы описать действие прямо сейчас или временную ситуацию, поставь am/is/are перед формой на -ing. У make исчезает e: making. В коротких словах типа sit согласная удваивается: sitting.",
    details: "В отрицании добавляй not после am/is/are — I’m not working, she isn’t working, they aren’t working. В британском написании travel → travelling. Процесс может идти в этот период, даже если ты ничего не делаешь в момент разговора — I’m reading a long novel this month.",
    examples: [
      ["I'm [waiting] for the bus right now.","Я сейчас жду автобус."],
      ["This week we [are staying] with friends.","На этой неделе мы гостим у друзей."]
    ],
  },
  {
    id: 6,
    title: "Present Continuous: вопросы и отрицания",
    rule: "В вопросе ставь am/is/are перед подлежащим. В отрицании добавляй not после am/is/are. Глаголы состояния вроде know, need и want обычно употребляются в простой форме.",
    details: "Think со значением «считать» и have со значением «иметь» обычно стоят в Present Simple — I think it’s late. I have a key. Для процесса подходят I’m thinking about my trip и I’m having lunch. Разговорные How’s it going?, How are you doing? и How are you getting on? спрашивают, как идут дела.",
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
    details: "Для фактов и повторяющихся действий характерны usually, often и every + период, в том числе в описании расписания — The ferry leaves every hour. Сравни длительную ситуацию и временную — She teaches in Leeds. This term she’s teaching online. Состояния вроде recognise, remember и prefer обычно передаются через Present Simple.",
    examples: [
      ["I [walk] to work every day.","Я каждый день хожу на работу пешком."],
      ["Today I['m taking] the tram.","Сегодня я еду на трамвае."]
    ],
  },
  {
    id: 8,
    title: "Повелительные предложения",
    rule: "Для инструкции или просьбы начни с начальной формы глагола. Для запрета поставь don't перед ней. Please смягчает просьбу. Let's + глагол предлагает сделать что-то вместе.",
    details: "Императивом также предупреждают, советуют, предлагают угощение и желают приятного — Watch your step! Take an umbrella. Have some cake. Have a lovely weekend! После глагола можно добавить объект или уточнение — Wait for me outside, please.",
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
    details: "У was и were те же основные применения, что у am, is и are — факт в прошлом, место, самочувствие или описание. В разговоре отрицания обычно сокращают до wasn’t и weren’t — We weren’t tired after the walk.",
    examples: [
      ["I [wasn't] at the meeting yesterday.","Я вчера не был на встрече."],
      ["[Were] the shops open on Sunday?","Магазины были открыты в воскресенье?"]
    ],
  },
  {
    id: 10,
    title: "Past Simple: завершённые действия",
    rule: "Для события в законченном прошлом используй форму на -ed или вторую форму неправильного глагола. В вопросе и отрицании после did/didn't глагол возвращается в начальную форму.",
    details: "После -e добавляй -d, после согласной + y меняй y на -ied, а в stop и plan удваивай последнюю согласную — closed, carried, stopped, planned. For + период возможен и в Past Simple, когда период закончился — I lived there for two years, then I moved away.",
    examples: [
      ["We [caught] the last bus yesterday.","Вчера мы успели на последний автобус."],
      ["[Did] you [call] the doctor? — No, I [didn't].","Ты позвонил врачу? — Нет."]
    ],
  },
  {
    id: 11,
    title: "Past Continuous: was/were + -ing",
    rule: "Эта форма показывает, что действие уже шло в определённый момент прошлого. Перед глаголом на -ing ставь was или were. Для вопроса вынеси was/were вперёд.",
    details: "Для отрицания используй wasn’t/weren’t + -ing. When или while могут вводить фоновое действие — I found it when/while I was packing. Для отдельного короткого события, которое прерывает фон, употреби when + Past Simple — I was packing when the bell rang.",
    examples: [
      ["At eight I [was cooking] dinner.","В восемь я готовил ужин."],
      ["What [were] you [doing] at midnight?","Что ты делал в полночь?"]
    ],
  },
  {
    id: 12,
    title: "Past Simple и Past Continuous в одном рассказе",
    rule: "Past Continuous задаёт фон или длительное действие. Past Simple сообщает о событии, которое случилось на этом фоне. Два параллельных процесса можно соединить через while.",
    details: "Если события следуют одно за другим и ты рассказываешь о завершённых шагах, используй Past Simple — I locked the door and took the lift. В начале рассказа Past Continuous часто рисует обстановку, а Past Simple вводит событие — Rain was falling when the lights went out.",
    examples: [
      ["The lights [went out] while I [was washing] the dishes.","Свет погас, когда я мыл посуду."],
      ["While we [were walking], it [started] to snow.","Пока мы шли, пошёл снег."]
    ],
  },
  {
    id: 13,
    title: "Present Perfect: форма и опыт",
    rule: "Используй have/has + третья форма глагола. Используй её для опыта без точной даты. В вопросе have/has ставится первым. Ever значит «когда-нибудь», never — «никогда».",
    details: "Present Perfect употребляется и для недавнего действия, когда важно сообщить о его результате — She’s lost her bus pass. В отрицании используй haven’t/hasn’t + третью форму. У правильных глаголов она совпадает с формой на -ed, у неправильных её нужно запоминать. Ever и never обычно стоят перед третьей формой — Have you ever skied? I’ve never tried it.",
    examples: [
      ["[Have] you ever [slept] in a tent?","Ты когда-нибудь спал в палатке?"],
      ["I've [never ridden] a horse.","Я никогда не ездил верхом."]
    ],
  },
  {
    id: 14,
    title: "Present Perfect: for, since, been и gone",
    rule: "For показывает длительность, а since — с какого момента продолжается ситуация. Has been to означает, что поездка уже закончилась. Has gone to означает, что человек уехал и ещё не вернулся.",
    details: "Present Perfect передаёт прошлое действие с результатом сейчас, когда точное время не названо — I’ve read the instructions, so I know what to do. For сочетается с периодом, а since — с начальной точкой или придаточным — for a year, since last May, since we moved here.",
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
    details: "Already может подчёркивать, что действие произошло раньше ожидаемого — The café has already closed. В вопросе с yet обычно спрашивают о том, чего ждали, а в отрицании предполагают, что это ещё может случиться — Has your parcel arrived yet? It hasn’t arrived yet.",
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
    details: "Сравни закрытый и продолжающийся периоды — I worked there for three years, then I left. I’ve worked here for three years и продолжаю работать. В разговоре о жизненном опыте можно сначала спросить Have you ever ridden a horse?, а затем перейти на Past Simple, чтобы уточнить When did you ride one?",
    examples: [
      ["I [lost] my card last Friday.","Я потерял карту в прошлую пятницу."],
      ["I['ve lost] my card. I can't pay.","Я потерял карту. Теперь не могу заплатить."]
    ],
  },
  {
    id: 17,
    title: "Present Perfect Continuous: процесс до настоящего",
    rule: "Используй have/has been + глагол на -ing. Форма показывает длительность действия до текущего момента или недавний процесс, следы которого видны сейчас.",
    details: "Длительная форма подходит и для повторяющихся действий за продолжающийся период — We’ve been having meetings every Friday since April. Вопрос о длительности — How long have you been working here? Отрицание образуется с haven’t/hasn’t been + -ing.",
    examples: [
      ["I['ve been waiting] for twenty minutes.","Я жду уже двадцать минут."],
      ["Your hands are dirty. [Have] you [been gardening]?","У тебя грязные руки. Ты работал в саду?"]
    ],
  },
  {
    id: 18,
    title: "Present Perfect: результат или процесс",
    rule: "Простая форма выделяет результат или число завершённых действий. Длительная форма выделяет сам процесс или длительность. С глаголами состояния, например know, обычно нужна простая форма.",
    details: "С результатом и количеством естественны How many? и How much? — How many pages have you read? С процессом естественно How long have you been reading? Простая форма также передаёт короткое завершённое событие и отсутствие действия с прошлого момента — She’s broken her glasses. I haven’t called him for weeks. С live, work и teach часто возможны обе формы.",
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
    details: "Never и already могут стоять между had и третьей формой — They had already packed when the taxi arrived. Для последовательности по порядку подходит Past Simple — When I opened the door, the cat ran out. В косвенной речи Past Perfect может передавать исходный Present Perfect — “I’ve lost it” → She said she had lost it.",
    examples: [
      ["When I reached the platform, the train [had left].","Когда я добрался до платформы, поезд уже ушёл."],
      ["She [had packed] before the taxi arrived.","Она собрала вещи до приезда такси."]
    ],
  },
  {
    id: 20,
    title: "Used to: прежние привычки и состояния",
    rule: "Used to + начальная форма описывает то, что было привычным или верным раньше, а сейчас изменилось. После did/didn't в стандартном написании используй use to.",
    details: "Past Simple с every day описывает прошлую привычку без уточнения, сохранилась ли она. Used to подразумевает изменение — We used to walk to school. О нынешней привычке скажи We walk to school every day.",
    examples: [
      ["I [used to live] near the river.","Раньше я жил рядом с рекой."],
      ["We [didn't use to eat] out much.","Раньше мы редко ели вне дома."]
    ],
  },
  {
    id: 21,
    title: "Be going to: намерение и прогноз по признакам",
    rule: "Используй am/is/are going to + начальная форма. Она подходит для заранее принятого решения или прогноза по тому, что ты видишь сейчас.",
    details: "В разговоре обычно сокращай be — I’m going to leave. Для she возможны She isn’t going to leave и She’s not going to leave. В вопросе переноси be перед подлежащим — Are they going to leave?",
    examples: [
      ["We're [going to paint] the kitchen this weekend.","Мы собираемся покрасить кухню на выходных."],
      ["Watch out! That box is [going to fall].","Осторожно! Эта коробка сейчас упадёт."]
    ],
  },
  {
    id: 22,
    title: "Будущее с will и вопросы с shall",
    rule: "Will + начальная форма подходит для обещаний, прогнозов и решений в момент разговора. В британском английском Shall I …? помогает предложить помощь, Shall we …? — предложить совместное действие.",
    details: "У will одна форма для всех лиц. Сокращения — ’ll и won’t, в вопросе will идёт перед подлежащим — Will you be home tonight? Для предложения помощи доступны Shall I carry that? и I’ll carry that for you.",
    examples: [
      ["I['ll send] you the address tonight.","Я пришлю тебе адрес сегодня вечером."],
      ["[Shall we] start without them?","Начнём без них?"]
    ],
  },
  {
    id: 23,
    title: "Will или be going to",
    rule: "Для решения прямо сейчас часто подходит will. Для уже намеченного намерения — be going to. Оба варианта возможны в прогнозах, но going to особенно подходит, когда есть заметный признак.",
    details: "Will выражает прогноз на основе мнения — I think they’ll enjoy the play. Going to подходит, когда есть основание в текущей ситуации — That stack is going to fall. Вопросом Are you going to book a room? уточняют уже обдуманный план.",
    examples: [
      ["The phone's ringing. I['ll answer] it.","Телефон звонит. Я отвечу."],
      ["I've bought the tickets. We['re going to see] a show.","Я уже купил билеты. Мы собираемся на представление."]
    ],
  },
  {
    id: 24,
    title: "Present Continuous для договорённостей",
    rule: "Для организованных будущих встреч и поездок употребляй Present Continuous. Добавь указание на будущее, чтобы было понятно, когда это произойдёт.",
    details: "Договорённость обычно поддерживает конкретная деталь — We’re meeting Jo at the station at eight. Для прогноза о погоде или результате игры используй форму прогноза, например It’ll snow tomorrow.",
    examples: [
      ["I['m meeting] Hana at six tomorrow.","Я встречаюсь с Ханой завтра в шесть."],
      ["We['re flying] to Rome on Friday.","В пятницу мы летим в Рим."]
    ],
  },
  {
    id: 25,
    title: "Будущее после when, before, after и until",
    rule: "В части предложения с when, before, after, until и as soon as для будущего обычно используй настоящее время. Will может стоять в главной части.",
    details: "Until означает продолжение до указанного момента, as soon as — действие сразу после него — Stay here until the bus arrives. Call me as soon as you get home. Когда важно сначала завершить действие, подходит when + Present Perfect — When I’ve signed the form, I’ll send it. После after возможны Present Simple и Present Perfect — After she finishes/has finished, we’ll leave.",
    examples: [
      ["I'll text you as soon as I [arrive].","Я напишу тебе, как только приеду."],
      ["We'll wait here until the rain [stops].","Мы подождём здесь, пока дождь не закончится."]
    ],
  },
  {
    id: 26,
    title: "Как выбрать форму будущего",
    rule: "Для расписания подходит Present Simple. Личную договорённость передаёт Present Continuous, намерение — going to, обещание или спонтанное решение — will. Выбирай форму по ситуации и добавляй время, если оно важно.",
    details: "Для события вне нашего контроля иногда подходят обе формы — Ana will be / is going to be ten in June. После if или союза времени ставь Present Simple, а во второй части можно выбрать will или be going to — If it gets cold, we’ll close / we’re going to close the windows.",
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
    details: "Имена людей и названия мест пишутся с заглавной буквы — Sam, Cardiff. Местоимения заменяют существительные — Lina bought a lamp. She uses it every evening. Предлоги in, on и at связывают слова и часто указывают место или время — in the hall, on Tuesday. Прилагательное бывает перед существительным и после be, look, seem, feel — a quiet room, the room seems quiet. Многие наречия имеют -ly, но есть формы вроде well и fast.",
    examples: [
      ["The [young] [chef] [works] [quickly].","Молодой повар работает быстро. young — прилагательное, chef — существительное, works — глагол, quickly — наречие."],
      ["[Does] she cook here?","Она готовит здесь? Does помогает задать вопрос."]
    ],
  },
  {
    id: 28,
    title: "Порядок слов: подлежащее, глагол, дополнение",
    rule: "Обычный порядок в утверждении — кто или что, затем действие, затем объект действия. Время и место часто добавляют в конце. Когда важна рамка разговора, время может стоять в начале.",
    details: "Некоторым глаголам объект не нужен — The train arrived. С be после глагола может стоять существительное или прилагательное — She is an engineer. She seems tired. После give, send и bring часто можно назвать сначала получателя, затем предмет — I sent him a photo.",
    examples: [
      ["[Maya] [reads] [comics] on the train.","Майя читает комиксы в поезде."],
      ["On Sundays, [I] [make] [pancakes].","По воскресеньям я готовлю блинчики."]
    ],
  },
  {
    id: 29,
    title: "Общие вопросы с ответом «да» или «нет»",
    rule: "Если уже есть be или вспомогательный либо модальный глагол, поставь его перед подлежащим. Для обычного глагола в Present Simple и Past Simple добавляй do/does или did. После них используй начальную форму.",
    details: "Если вспомогательных глаголов несколько, перед подлежащим переносится первый — They have been waiting → Have they been waiting? После специального вопроса ожидается подробность, а на общий вопрос обычно отвечают yes или no.",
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
    details: "После вопросительного слова выбери нужную схему — Where is Leo?, When will Leo arrive?, Why does Leo work here? How are you? спрашивает о самочувствии, а How did you get there? — о способе или транспорте.",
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
    details: "What естественно при открытом выборе — What course are you taking? Which можно употребить и самостоятельно, когда варианты ясны — Which do you prefer, tea or coffee? В вопросах с who, what и which могут стоять be, can, will или do — Who can help? What did you bring?",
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
    details: "How much спрашивает о цене или количестве неисчисляемого — How much is this bag? How much rice do we need? How many ставится перед множественным числом — How many bags? Возраст спрашивают с How old? — I’m twenty / I’m twenty years old. Период можно обозначить from … to/until …, а частоту — once a week, twice a month, every day.",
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
    details: "О внешности отдельно спрашивают What does she look like? С taste, smell, sound и feel конструкция спрашивает, на что похоже ощущение — What does it smell like? Who is he like? спрашивает, на кого он похож. Для самочувствия или состояния сегодня подходит How is he today?",
    examples: [
      ["[What's] your new flat [like]? — It's small and bright.","Какая у тебя новая квартира? — Маленькая и светлая."],
      ["[What's] your manager [like]? — She's friendly.","Какая у тебя начальница? — Она дружелюбная."]
    ],
  },
  {
    id: 34,
    title: "Who и what в роли подлежащего или дополнения",
    rule: "Если who или what само выполняет действие, дальше обычно идёт глагол без do/does/did. Если действие выполняет другое подлежащее, используй обычный порядок вопроса со вспомогательным глаголом.",
    details: "В вопросе к подлежащему сохраняется порядок утверждения — Someone has called → Who has called? В вопросе к дополнению есть другое подлежащее — You have called someone → Who have you called? Это работает и с what — What fell? / What did you drop?",
    examples: [
      ["[Who left] the note? — Mina did.","Кто оставил записку? — Мина."],
      ["[Who did] Mina [call]? — Her brother.","Кому позвонила Мина? — Брату."]
    ],
  },
  {
    id: 35,
    title: "Принадлежность: whose и притяжательное 's",
    rule: "Whose спрашивает «чей?». После одного владельца обычно ставь 's, после правильного множественного числа на -s — только апостроф. У неправильного множественного числа добавляй 's: children's.",
    details: "После whose форма одинакова для одного и нескольких предметов — Whose jacket is this? Whose shoes are these? Whose обозначает принадлежность, а who’s сокращает who is или who has. С неодушевлёнными предметами часто подходит of — the top of the box. В the baker’s и the chemist’s слово shop подразумевается.",
    examples: [
      ["[Whose] scarf is this? — It's [Yuri's].","Чей это шарф? — Юры."],
      ["The [teachers'] room is upstairs.","Учительская наверху."]
    ],
  },
  {
    id: 36,
    title: "Короткие вопросы в конце фразы",
    rule: "В вопросительном хвостике используй вспомогательный или модальный глагол и местоимение. После утверждения обычно идёт отрицательный хвостик, после отрицания — утвердительный.",
    details: "В обычном Present/Past Simple хвостик строится с do, does или did — They left, didn’t they? Never даёт отрицательный смысл, поэтому хвостик положительный — He never calls, does he? Восходящая интонация обычно показывает, что ты задаёшь вопрос, нисходящая — что ждёшь согласия.",
    examples: [
      ["You're in my class, [aren't you]?","Ты учишься в моём классе, да?"],
      ["The guests haven't left, [have they]?","Гости ведь ещё не ушли?"]
    ],
  },
  {
    id: 37,
    title: "Краткие ответы yes и no",
    rule: "В кратком ответе оставь местоимение и нужный вспомогательный глагол или be. Положительные краткие ответы с be не сокращаются: Yes, she is. Для обычных глаголов используй do/does/did, если они были в вопросе.",
    details: "В письме после Yes и No ставь запятую. В положительном кратком ответе оставляй полную форму вспомогательного глагола — Yes, I have. Отрицание обычно сокращают — No, I haven’t. Краткий ответ может подтверждать или поправлять утверждение — She doesn’t live here. — Yes, she does.",
    examples: [
      ["Are the lights on? — [Yes, they are].","Свет включён? — Да."],
      ["Did you find your keys? — [No, I didn't].","Ты нашёл ключи? — Нет."]
    ],
  },
  {
    id: 38,
    title: "Как сказать «я тоже» и «я тоже нет»",
    rule: "После утверждения можно ответить So + вспомогательный глагол + подлежащее или I … too. После отрицания — Neither + вспомогательный глагол + подлежащее или отрицательный ответ с either. Глагол бери из исходной фразы.",
    details: "Обычный глагол требует do/does/did — I called Mia. — So did I. При be, have в перфекте или модальном глаголе используй ту же форму с нужным подлежащим — I can’t stay. — Neither can we. В форме с too/either порядок обычный — We can’t either.",
    examples: [
      ["I can skate. — [So can I].","Я умею кататься на коньках. — Я тоже."],
      ["I don't eat fish. — [Neither do I].","Я не ем рыбу. — Я тоже."]
    ],
  },
  {
    id: 39,
    title: "Способности с can и could",
    rule: "Can/can't описывают способности сейчас, could/couldn't — общую способность в прошлом. После них нужна начальная форма без to. Для способности в будущем пригодится will be able to.",
    details: "Can и can’t применимы и к тому, что возможно прямо сейчас — I can hear music upstairs. Для конкретного удачного действия в прошлом обычно выбирай managed to или was able to — We managed to catch the last train. Для конкретного случая, когда что-то не получилось, подходит couldn’t — I couldn’t open the door.",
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
    details: "Чтобы попросить что-то, используй Can/Could/May I have …? — Could I have a receipt, please? Разрешение дают через can или may — You can sit here. Для общих правил обычно подходит can, а в официальных объявлениях встречается may. В просьбе к собеседнику употребляй Could you close the door? или Would you close the door?",
    examples: [
      ["[May I] use this chair?","Можно воспользоваться этим стулом?"],
      ["[Could you] pass me the menu?","Не мог бы ты передать мне меню?"]
    ],
  },
  {
    id: 41,
    title: "Обязанность и запрет с must и mustn't",
    rule: "Must + начальная форма выражает сильную необходимость, правило или настойчивый совет. Mustn't означает, что действие запрещено. Во всех лицах остаётся must.",
    details: "Must может выражать свою необходимость или настойчиво рекомендовать что-то — I must call Sam. You must try this bread! С указанием на будущее must сохраняется — We must leave early tomorrow. В прошлом используй had to. Об обязанности обычно спрашивают Do I have to …?, хотя Must I …? тоже возможно.",
    examples: [
      ["You [must show] your ticket at the gate.","У входа нужно показать билет."],
      ["You [mustn't feed] the animals.","Животных кормить нельзя."]
    ],
  },
  {
    id: 42,
    title: "Необходимость с have to",
    rule: "Have to часто показывает, что действие требуется по правилам или обстоятельствам. С he/she/it используй has to. Для прошедшего и будущего подходят had to и will have to. В вопросе настоящего добавь do/does.",
    details: "Для разовой необходимости сейчас или в ближайшем будущем в разговорном английском подходит have got to — I’ve got to send this today. Прошлое и будущее образуй через had to и will have to. С указанным будущим временем возможна и форма настоящего — I have to work on Saturday. Отрицания — don’t/doesn’t have to, didn’t have to и won’t have to.",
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
    details: "Must часто передаёт требование говорящего, have to — правило или обстоятельства. В утверждениях формы нередко пересекаются — You must / have to show your ticket. Чтобы спросить об обязанности, обычно используй Do/Does … have to …? — Does Max have to register? — No, he doesn’t.",
    examples: [
      ["You [mustn't park] in front of this door.","Перед этой дверью нельзя парковаться."],
      ["You [don't have to pay] today.","Сегодня платить необязательно."]
    ],
  },
  {
    id: 44,
    title: "Догадки с must, can't, may, might и could",
    rule: "По имеющимся признакам must выражает уверенный вывод, а can't — уверенность, что предположение невозможно. May, might и could показывают возможность. Дальше идёт начальная форма.",
    details: "Для «возможно, не» употребляй may not или might not — She might not be at the office. Couldn’t в таком контексте обычно передаёт невозможность. Предположения с may, might и could относятся к настоящему или будущему — It may snow tonight.",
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
    details: "Should слабее must и have to — это совет, а не обязанность. Отрицательное мнение обычно выражают через I don’t think … should — I don’t think you should wait. В вопросе можно начать с What do you think I should …? — What do you think I should say?",
    examples: [
      ["You [should bring] a warm coat.","Тебе стоит взять тёплое пальто."],
      ["[Should I call] the hotel first?","Стоит ли сначала позвонить в гостиницу?"]
    ],
  },
  {
    id: 46,
    title: "Советы с should, ought to и had better",
    rule: "Should и ought to дают совет, причём у ought есть to. Had better + начальная форма подходит для конкретной ситуации, когда возможны неприятные последствия. Для отрицания подойдут had better not.",
    details: "Ought to часто уместно, когда речь о долге — We ought to tell her the truth. В отрицаниях и вопросах гораздо обычнее shouldn’t и Should …?, хотя существуют ought not to и Ought … to …? Had better относится к настоящему или будущему и сокращается до ’d better — We’d better leave now.",
    examples: [
      ["You [ought to rest] your ankle.","Тебе стоит дать лодыжке отдохнуть."],
      ["We['d better catch] the next bus or we'll be late.","Нам лучше сесть на следующий автобус, иначе опоздаем."]
    ],
  },
  {
    id: 47,
    title: "Need to, needn't и needn't have",
    rule: "Need to показывает необходимость. Needn't + начальная форма означает, что действие необязательно. Needn't have + третья форма показывает, что действие уже сделали, хотя в нём не было необходимости.",
    details: "После need может стоять существительное — Do you need a pen? — No, I don’t need one. Needn’t требует глагола без to. В прошлом didn’t need to сообщает об отсутствии необходимости — I didn’t need to print it, so I didn’t. Needn’t have printed показывает, что я всё-таки распечатал.",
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
    details: "Для вопроса о прошлой обязанности используй Did … have to …?, для отсутствия обязанности — didn’t have to — We didn’t have to queue that day. Should have может выражать сожаление или критику — I should have saved a copy. После should(n’t) have нужна третья форма — should have gone, shouldn’t have written.",
    examples: [
      ["We [had to take] a taxi because the trains stopped.","Нам пришлось взять такси, потому что поезда перестали ходить."],
      ["I [should have saved] the file before closing it.","Мне стоило сохранить файл перед закрытием."]
    ],
  },
  {
    id: 49,
    title: "Артикли a, an и the",
    rule: "A/an ставь перед одним исчисляемым предметом, когда собеседнику ещё не ясно, о каком именно предмете речь. An выбирают перед гласным звуком, a — перед согласным. The указывает на предмет, который можно определить из разговора или ситуации.",
    details: "Ориентируйся на звук — a university, a European city, an hour. A/an нужен с профессией и в выражениях a hundred, twice a week, £3 a kilo, 80 kilometres an hour. The используют, когда предмет один в данной ситуации — Close the door, please. С названиями инструментов часто говорят play the piano, play the violin.",
    examples: [
      ["We took [a taxi]. [The taxi] was warm.","Мы сели в такси. В такси было тепло."],
      ["I waited for [an hour] outside [the main entrance].","Я ждал час у главного входа."]
    ],
  },
  {
    id: 50,
    title: "Когда артикль не нужен",
    rule: "Во множественном числе и с неисчисляемыми словами без артикля можно говорить о вещах вообще. The нужен, когда ты уточняешь, о какой группе или порции речь. Перед Tom's, my и другими словами принадлежности артикль обычно не ставится.",
    details: "Без артикля обычно идут названия языков, приёмов пищи, городов, большинства стран и улиц, названия аэропортов, станций, отдельных гор и озёр — speak Polish, have lunch, Lake Superior. Есть устойчивые исключения — the United Kingdom, the United States, the River Severn. Сравни I love jazz и I love the jazz they play here.",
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
    details: "В вопросах используй Which one …? и Which ones …? — Which ones fit you? У sheep и fish обычная форма множественного совпадает с единственным, а у person, mouse, tooth — people, mice, teeth. Отдельно запоминай potatoes, tomatoes, knives и wives. Полные схемы написания есть в приложении о существительных.",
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
    details: "Близость бывает во времени — на концерте можно сказать These songs are great, а вспоминая концерт — Those songs were great. This и that употребляются также с неисчисляемым в единственном числе — this milk, that noise.",
    examples: [
      ["[This] seat is free, but [that] one is taken.","Это место свободно, а то занято."],
      ["[These] are my keys. Are [those] yours?","Это мои ключи. А те твои?"]
    ],
  },
  {
    id: 53,
    title: "Исчисляемые и неисчисляемые существительные",
    rule: "Исчисляемые предметы можно посчитать и употребить во множественном числе. В английском information, advice и furniture обычно неисчисляемые. Для отдельной порции или единицы добавляй меру, например a piece of advice.",
    details: "Для неисчисляемого подходят some milk и the milk in the fridge. В магазине количество обозначают, например, a litre of milk и two kilos of rice. Значение может менять исчисляемость — I drink tea — напиток вообще, Two teas, please — две порции, There’s a hair on your sleeve — один волос.",
    examples: [
      ["We need [two chairs] and [some furniture].","Нам нужны два стула и ещё немного мебели."],
      ["Can I give you [a piece of advice]?","Можно дать тебе один совет?"]
    ],
  },
  {
    id: 54,
    title: "Количество с a, some, any и no",
    rule: "A/an относится к одному исчисляемому предмету. Some обычно ставят в утверждениях, any — в вопросах и отрицаниях. Some также естественно в предложениях и просьбах. No перед существительным уже выражает отрицание.",
    details: "Some и any могут сопровождать множественное число и неисчисляемое — some berries, any milk. В утверждении any может означать «любой» — Choose any seat. No даёт тот же смысл, что not … any — There’s no sugar / There isn’t any sugar.",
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
    details: "You и it имеют одинаковый вид в роли подлежащего и дополнения. После предлога — with us, for them. В обычном утверждении подлежащее явно названо — It’s Monday. It’s ten kilometres to the coast. It можно использовать и для животного, если пол неизвестен или не важен.",
    examples: [
      ["[She] called [me] before lunch.","Она позвонила мне до обеда."],
      ["[They] sat next to [us].","Они сели рядом с нами."]
    ],
  },
  {
    id: 56,
    title: "Когда нужны there, it и they",
    rule: "There is/are вводит предмет в разговор. Когда предмет уже назван, используй it для одного и they для нескольких. It также служит подлежащим в выражениях о погоде, времени и расстоянии.",
    details: "There сочетается с разными формами — there were, there have been, there used to be, there may be. При подсчёте — There were six of us. Для погоды сравни It snowed и There was heavy snow. Время, нужное на действие, выражают через it takes — It takes twenty minutes to get there.",
    examples: [
      ["[There are] two lamps on the shelf. [They] are both broken.","На полке стоят две лампы. Обе сломаны."],
      ["[It's] nearly six, and [it's] getting dark.","Почти шесть, и уже темнеет."]
    ],
  },
  {
    id: 57,
    title: "Принадлежность: my, your, mine и yours",
    rule: "Перед существительным ставь my, your, his, her, its, our или their. Чтобы заменить всю фразу без существительного, используй mine, yours, his, hers, ours или theirs. Its означает принадлежность, it's сокращает it is или it has.",
    details: "Притяжательное слово зависит от владельца — Maya and her brother, Sam and his sister. Оно обычно употребляется с частями тела — My hands are cold. Притяжательное местоимение подходит для сравнения и конструкции a friend of mine — Their room is larger than ours. Перед my и mine артикль не ставится.",
    examples: [
      ["This is [my] coat. Where is [yours]?","Это моё пальто. Где твоё?"],
      ["The dog is in [its] bed.","Собака в своей лежанке."]
    ],
  },
  {
    id: 58,
    title: "Myself, yourself и each other",
    rule: "Формы на -self/-selves показывают, что действие направлено на самого исполнителя, или подчёркивают, что человек что-то сделал сам. Each other значит «друг друга».",
    details: "Формы — myself, yourself, himself, herself, itself, ourselves, yourselves, themselves. Сравни They took the pictures themselves — сделали снимки сами, и They took pictures of each other — сфотографировали друг друга. В устойчивом enjoy yourself смысл — «хорошо провести время».",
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
    details: "Прямое дополнение называет то, что передали, косвенное — получателя. С lend и offer при порядке предмет + получатель подходит to — I lent the book to Rita. С cook, fetch, buy и get в значении «достать» употребляй for — I got a ticket for Rita.",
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
    details: "Much и many особенно обычны в вопросах и отрицаниях. Если существительное понятно, его можно опустить — How much did it cost? I don’t want any more. Some more часто звучит в предложении, any more — в отрицании — Would you like some more soup?",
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
    details: "В разговорных утверждениях естественно a lot of / lots of, в письменной речи обычны и many, и формальное much. Согласуй глагол с существительным — There is a lot of work. There are a lot of customers. Можно сказать a few more minutes, a little more time или опустить понятное существительное — Just a little, please.",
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
    details: "Everything, everybody/everyone и everywhere относятся ко всему, всем и всем местам. С подлежащим everyone, nobody, nothing и подобными формами ставь глагол в единственном числе — Everyone is ready. После этих слов можно добавить else или прилагательное — someone else, something warm. No one пишется раздельно.",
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
    details: "После every/each + существительное ставь глагол в единственном числе — Every seat costs £10. Each может стоять само, перед of или после подлежащего — Each of the seats costs £10. The seats each cost £10. One of требует множественного после of — one of my cousins. The others — остальные члены известной группы, others — другие люди или предметы вообще.",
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
    details: "Для общей группы формы идут прямо перед существительным — most people, some shops. Для конкретной группы нужны most of the, some of my, none of them, с местоимением также all of us. None уже отрицательно по смыслу — None of the shops were open. All morning/week означает «всё утро / всю неделю».",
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
    details: "Прилагательное не меняется по числу — a narrow street, two narrow streets. После look, seem, feel, smell, sound и taste тоже возможны прилагательные — The soup tastes salty. Без существительного два качества часто соединяют через and — It’s small and bright. Перед существительным однородные оценки можно разделить запятой — a quiet, friendly town. Происхождение обычно стоит после цвета и перед материалом — a small Italian leather bag.",
    examples: [
      ["They bought a [small round wooden] table.","Они купили маленький круглый деревянный стол."],
      ["We stayed in a [lovely old] hotel.","Мы остановились в прекрасной старой гостинице."]
    ],
  },
  {
    id: 66,
    title: "Прилагательные на -ed и -ing",
    rule: "Форма на -ed часто описывает, что чувствует человек. Форма на -ing описывает, что вызывает это чувство. В одной ситуации можно использовать обе формы.",
    details: "Форма на -ing подходит и для человека, если он вызывает чувство — Our guide was entertaining. Прилагательные стоят после be или перед существительным — The lesson was tiring. It was a tiring lesson. Полезные пары — surprised/surprising, excited/exciting, disappointed/disappointing, convinced/convincing.",
    examples: [
      ["I'm [excited] about the trip.","Я с радостью жду поездки."],
      ["The trip sounds [exciting].","Поездка, похоже, будет увлекательной."]
    ],
  },
  {
    id: 67,
    title: "Числа, порядковые номера и даты",
    rule: "Числа one, two, three отвечают на вопрос «сколько». First, second, third и формы на -th отвечают «который по счёту». В британском английском дату 6 May можно прочитать the sixth of May.",
    details: "Запомни написание forty, fifth, eighth, ninth и twelfth. У 11, 12 и 13 окончания всегда -th (11th, 12th, 13th). У составного порядкового числа меняется последнее слово — twenty-second (22nd), thirty-first (31st). После точного числа hundred, thousand и million остаются без -s — six hundred, two thousand pounds. В британском английском 215 читается two hundred and fifteen, 1994 — nineteen ninety-four. Дату можно прочитать the sixth of May или May the sixth.",
    examples: [
      ["Our room is on the [third] floor.","Наш номер на третьем этаже."],
      ["The shop opens on [the sixth of May].","Магазин открывается шестого мая."]
    ],
  },
  {
    id: 68,
    title: "Сравнение через as … as",
    rule: "As + прилагательное или наречие + as показывает одинаковую степень. Not as … as означает, что у первого предмета качество выражено слабее.",
    details: "С количеством употребляй as many + множественное число и as much + неисчисляемое — as many tickets as us, as much time as her. То же с отрицанием — We don’t have as much time as they do. В разговоре после второго as естественно me/him/her/us/them, если добавляешь глагол, используй I/he/she/we/they.",
    examples: [
      ["Your bag is [as heavy as] mine.","Твоя сумка такая же тяжёлая, как моя."],
      ["The train isn't [as slow as] the bus.","Поезд едет быстрее автобуса."]
    ],
  },
  {
    id: 69,
    title: "Когда чего-то слишком много или достаточно: too и enough",
    rule: "Too ставится перед прилагательным и означает, что качества больше, чем нужно. Enough идёт после прилагательного, но перед существительным. Для действия можно добавить to + глагол.",
    details: "С количеством — too many + множественное число, too much + неисчисляемое — too many boxes, too much luggage. Enough значит «столько, сколько нужно». Сравни The ladder is too short to reach the roof и The ladder isn’t long enough to reach the roof.",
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
    details: "Обрати внимание на порядок such + a/an + прилагательное + одно исчисляемое существительное — such an awkward question. С a lot of тоже можно использовать such — such a lot of noise. Чтобы показать результат, добавь that — It was so cold that the lake froze. It was such a cold night that the lake froze.",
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
    details: "Если короткое прилагательное уже заканчивается на -e, добавь -r — wide → wider. В big и hot удваивай согласную — bigger, hotter. У far возможны further и farther, особенно когда речь о расстоянии. Less выражает меньшую степень — This route is less crowded than the other one.",
    examples: [
      ["This room is [brighter than] the other one.","Эта комната светлее другой."],
      ["The new chair is [more comfortable than] the old one.","Новый стул удобнее старого."]
    ],
  },
  {
    id: 72,
    title: "Превосходная степень прилагательных",
    rule: "Чтобы выделить предмет среди группы, используй the + форму на -est или the most + прилагательное. Запомни the best и the worst. The biggest in the city говорит о группе, в которой предмет сравнивают с другими.",
    details: "Для наименьшей степени подходит the least — the least expensive room. Если существительное понятно, его можно опустить — Which room did you book? — The cheapest. Для места обычно используй in — the highest hill in the area. Для личного опыта удобно the best … I’ve ever … — It’s the best soup I’ve ever tasted.",
    examples: [
      ["This is [the busiest] café in town.","Это самое оживлённое кафе в городе."],
      ["Which route is [the most convenient] for you?","Какой маршрут для тебя самый удобный?"]
    ],
  },
  {
    id: 73,
    title: "Наречия образа действия и их сравнение",
    rule: "Наречие отвечает на вопрос «как?», например carefully. Многие формы получают -ly. Good обычно описывает существительное, well — действие. Fast и hard могут быть наречиями без -ly. В сравнении встречаются more carefully, faster, better и best.",
    details: "При образовании наречий happy → happily, easy → easily, possible → possibly. Сравнение регулярных наречий — less carefully, the most carefully, the least carefully. Запомни badly → worse → worst, well → better → best, fast → faster → fastest, hard → harder → hardest.",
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
    details: "Hardly ever значит «почти никогда», usually — «обычно», always — «всегда». Точное число раз выражают once, twice, three times + период — three times a month. В слове often распространены оба произношения, с /t/ и без него.",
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
    details: "There может ссылаться на место, которое уже назвали. В разговоре употребляют over here и over there. Out обычно обозначает краткое отсутствие, away подходит, например, для поездки на несколько дней. Указывая дорогу, различай on the right — «справа», turn right — «поверни направо». Для последовательности также подходят first of all, next, afterwards и after that.",
    examples: [
      ["Go [straight on], then turn right.","Иди прямо, потом поверни направо."],
      ["[First], wash the rice. [Then] put it in the pan.","Сначала промой рис. Потом положи его в кастрюлю."]
    ],
  },
  {
    id: 76,
    title: "Как сочетать наречия, прилагательные и существительные",
    rule: "Наречия very, really, quite и extremely уточняют степень прилагательного. Когда два существительных стоят рядом, первое часто указывает назначение или тип второго. Оно обычно стоит в единственном числе, как bus в bus stop.",
    details: "Very, really и extremely усиливают качество. Fairly и quite перед обычным прилагательным часто означают «довольно», rather может подчёркивать неожиданность — a fairly quiet street, a rather late train. Когда прилагательных несколько, оценка и размер обычно идут раньше возраста, цвета и формы — a lovely small round table.",
    examples: [
      ["The classroom is [really quiet].","В классе очень тихо."],
      ["The [bus stop] is near the [coffee shop].","Автобусная остановка рядом с кофейней."]
    ],
  },
  {
    id: 77,
    title: "Место наречий в предложении",
    rule: "Наречие способа действия часто идёт после дополнения. Probably и definitely обычно стоят перед смысловым глаголом или после be и первого вспомогательного глагола. Only ставь рядом с тем, что хочешь ограничить.",
    details: "Probably, certainly, definitely обычно идут после утвердительного вспомогательного, но перед отрицательным — She’ll probably call. She probably won’t call. Almost и nearly — I nearly fell. I’ve nearly finished. Even, just, only, also часто идут перед смысловым глаголом или после вспомогательного и be — She’s only joking. I just don’t understand. Too и either стоят в конце. Если в конце несколько обстоятельств, обычный порядок — способ, место, время — We worked quietly upstairs last night.",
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
    details: "In также ставят перед городами, странами и другими областями, on — перед линиями и этажами. Положение — outside, above, under, next to/beside, opposite, between, behind, in front of. Движение — into/out of — внутрь/наружу, onto/off — на поверхность/с неё, to/from — к/от, along — вдоль, up/down — вверх/вниз, past — мимо, through — сквозь.",
    examples: [
      ["The key is [in] my bag, and the bag is [on] the chair.","Ключ в сумке, а сумка на стуле."],
      ["We walked [across] the square and went [into] the museum.","Мы пересекли площадь и вошли в музей."]
    ],
  },
  {
    id: 79,
    title: "In, on и at со временем",
    rule: "At ставь перед точным временем, on — перед днями и датами, in — перед месяцами, годами и частями дня. Запомни at night. Перед last, next, this и every предлог времени обычно не нужен.",
    details: "In также употребляется с сезонами, on — с конкретной частью дня — on Friday evening. At подходит с приёмами пищи, британским at the weekend и праздником как периодом — at Christmas, но on Christmas Day. From … to … задаёт начало и конец — from noon to four. From без to может обозначать дату начала — from Wednesday.",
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
    details: "As обозначает также назначение — use a scarf as a belt. Запоминай связки describe/regard … as, such as, the same as и as usual. As I said и as you know отсылают к уже сказанному. Like + имя или местоимение выражает сходство, способ или пример — cooks like you, do it like this, fruits like pears. После look/sound/taste/feel like тоже можно поставить существительное — It tastes like mint.",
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
    details: "In описывает одежду, например a nurse in uniform. With описывает деталь человека, животного или предмета — a girl with dark hair, a pan with a lid. By + -ing объясняет способ — She learnt by listening. Without + -ing означает отсутствие действия — He left without saying goodbye.",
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
    details: "Запомни at first, at last, at once, at the beginning/end и at 60 km an hour. Транспорт — on foot, in my car, on my bike, on the train. Способ связи и оплаты — by email, by phone, by card, in cash. Другие сочетания — by hand/chance/accident/mistake, for example/sale/ever, in advance/danger/a hurry/charge/love/fashion/general/my opinion/the past/writing и on business/holiday/a trip/TV/the radio/the internet/the phone/strike/fire. Except (for) вводит исключение, instead of — замену — I called instead of writing.",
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
    details: "Ещё полезны belong to, ask for и apply for. Arrive at подходит для здания или точки, arrive in — для города или страны. Look at значит «посмотреть на», look for — «искать». В обычном вопросе предлог часто в конце — Who are you waiting for? Answer и reach принимают прямое дополнение — answer the question, reach the station. Сравни pay a person, pay a bill и pay for a meal.",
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
    details: "Обрати внимание на angry/annoyed with, kind/cruel to, famous/grateful for, fond/proud/full of, keen on, pleased with, surprised by и sure about. Be used to + -ing значит «быть привыкшим» — I’m used to working early. Busy, no good и not worth допускают -ing напрямую — It’s not worth waiting.",
    examples: [
      ["I'm [interested in] learning Italian.","Мне интересно учить итальянский."],
      ["Rafi is [good at] drawing maps.","Рафи хорошо рисует карты."]
    ],
  },
  {
    id: 85,
    title: "Have и have got",
    rule: "Для владения или связи с человеком в настоящем подходят have и have got. С have можно спросить Do you have …?, с have got — Have you got …? Когда have означает действие, например обедать, используй have lunch.",
    details: "Have/have got также описывают внешность и самочувствие — She has green eyes. I’ve got a sore throat. В отрицании выбирай doesn’t have или hasn’t got. Для действий употребляй have — have breakfast, have a shower, have a holiday. Действие может идти сейчас — She’s having a shower.",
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
    details: "Устойчивые сочетания — make a phone call, make a mistake, make noise, do homework, do the shopping, have a swim, have dinner. Get + прилагательное часто передаёт перемену — get cold, get better, get lost, get married. Make + человек + прилагательное показывает причину — The delay made us nervous.",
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
    details: "Три распространённых типа — разделяемый с объектом (put on a jacket / put it on), без объекта (get up), с двумя частицами и объектом после них (look forward to the holiday). У одного глагола с разными частицами разные значения — put away означает «убрать», put on — «надеть».",
    examples: [
      ["The plane [took off] at six.","Самолёт взлетел в шесть."],
      ["Can you [look up] this address?","Можешь поискать этот адрес?"]
    ],
  },
  {
    id: 88,
    title: "Куда поставить дополнение во фразовом глаголе",
    rule: "У разделяемых глаголов вроде turn off существительное может стоять до или после частицы, а местоимение ставится между глаголом и частицей. В сочетании look after объект всегда идёт после after.",
    details: "У глаголов без дополнения нечего переставлять — Where did you grow up? В глаголах с двумя частицами объект идёт после обеих — I can’t put up with it. Один глагол может иметь несколько схем — We cleared up the mess означает уборку, а The sky cleared up — что небо прояснилось.",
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
    details: "Прямое дополнение активной фразы становится подлежащим пассивной — They repair bikes here → Bikes are repaired here. Present Simple — am/is/are + третья форма. Past Simple — was/were + третья форма. Если исполнитель неизвестен или не важен, фраза с by не нужна — The window was broken yesterday.",
    examples: [
      ["The bread [is baked] every morning.","Хлеб пекут каждое утро."],
      ["That mural [was painted] by local artists.","Эту настенную роспись создали местные художники."]
    ],
  },
  {
    id: 90,
    title: "Пассив в разных временах",
    rule: "Время задаёт форма be. Для процесса сейчас используй is/are being, для результата к текущему моменту — has/have been, для будущего — will be. Смысловой глагол остаётся в третьей форме.",
    details: "Сопоставь формы — is checked, was checked, has been checked, had been checked, is being checked, was being checked, will/can/must be checked. Согласуй первый вспомогательный с подлежащим там, где он меняется. Он же образует вопрос и отрицание — Have the parcels been sent? The parcel hasn’t been sent.",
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
    details: "Конструкция описывает и неприятность, которую никто не заказывал — They had their bags stolen. Можно употреблять её после модального глагола или going to — I must have the lock changed. We’re going to have the roof fixed.",
    examples: [
      ["I [had my phone repaired] yesterday.","Вчера мне починили телефон."],
      ["We're going to [get the locks changed].","Мы собираемся вызвать мастера, чтобы поменять замки."]
    ],
  },
  {
    id: 92,
    title: "Инфинитив с to и без to",
    rule: "После want, decide и hope обычно идёт to + начальная форма. После модальных глаголов, а также после let + человек и make + человек в активной конструкции используй начальную форму без to.",
    details: "После agree, arrange, forget, offer, plan, promise и try тоже встречается to + инфинитив — She offered to help. После want можно назвать исполнителя — I want him to wait. Make + объект + глагол означает «заставить» или «вызвать», let + объект + глагол — «разрешить» — The joke made me laugh. She let us stay.",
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
    details: "Keep, stop, mind и hate также могут сочетаться с -ing — He kept asking. Do you mind waiting? Would like to подходит для вежливой просьбы и приглашения. Go + -ing называют занятия вне дома — go swimming, go shopping. Форма на -ing может быть подлежащим — Walking to work saves money.",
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
    details: "Like, love, hate и prefer часто допускают обе формы, после would like/love/hate/prefer употребляй to + инфинитив. Try to lift значит «попытаться поднять», try moving it — «попробовать этот способ». Forget to lock — забыть запереть, never forget seeing — сохранить воспоминание о том, что видел.",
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
    details: "Вопрос What’s this for? спрашивает о назначении вещи — It’s for slicing cheese. What did you go out for? спрашивает о цели человека. Ответ возможен с for + существительное или to + инфинитив — I went out for bread. I went out to buy bread.",
    examples: [
      ["I went to the shop [to buy] batteries.","Я пошёл в магазин, чтобы купить батарейки."],
      ["This tray is [for baking] bread.","Этот противень предназначен для выпечки хлеба."]
    ],
  },
  {
    id: 96,
    title: "Глагол, человек и инфинитив",
    rule: "После ask, tell, want и expect можно назвать человека и добавить to + глагол. Отрицательную просьбу или указание передаёт not to. После let и make в активной конструкции частица to опускается.",
    details: "В этой конструкции первый глагол меняет время, второй сохраняет форму — She asked him to wait. She’ll ask him to wait. Для исполнителя используй объектные me, him, her, us, them. После feel, hear, see, watch + объект инфинитив без to может передавать действие целиком — I heard the door slam.",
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
    details: "Порядок частей можно менять. Когда условие идёт первым, отдели его запятой — If it rains, we’ll stay home. Когда if в середине, запятая обычно не нужна — We’ll stay home if it rains. В условии первого типа для будущего результата после if употребляй настоящее, а will/won’t оставляй для результата.",
    examples: [
      ["If the screen [gets] too hot, it [turns off].","Если экран перегревается, он выключается."],
      ["If it [rains] tomorrow, we['ll stay] at home.","Если завтра будет дождь, мы останемся дома."]
    ],
  },
  {
    id: 98,
    title: "Второе условное предложение",
    rule: "Говоря о воображаемой или маловероятной ситуации сейчас или в будущем, ставь Past Simple после if и would + начальную форму в результате. Для совета часто говорят If I were you, I'd …",
    details: "Wish + прошедшая форма выражает желание, чтобы сейчас всё было иначе — I wish I had more time. С be после if и wish допустимо were для всех лиц — I wish she were here. В разговоре встречается was.",
    examples: [
      ["If I [had] a garden, I [would grow] herbs.","Если бы у меня был сад, я бы выращивал травы."],
      ["[If I were you], I['d take] the earlier train.","На твоём месте я бы сел на более ранний поезд."]
    ],
  },
  {
    id: 99,
    title: "Третье условное предложение",
    rule: "Эта форма описывает воображаемый вариант уже прошедших событий. В условии используй if + had + третья форма, а в результате — would have + третья форма.",
    details: "Отрицательные формы — hadn’t и wouldn’t have — We wouldn’t have missed the bus if we hadn’t stopped. О сожалении о прошлом говорят wish + had/hadn’t + третья форма — I wish I’d brought a coat. I wish I hadn’t left so early.",
    examples: [
      ["If we [had left] earlier, we [would have caught] the ferry.","Если бы мы вышли раньше, то успели бы на паром."],
      ["She [wouldn't have lost] the file if she [had saved] it.","Она бы не потеряла файл, если бы сохранила его."]
    ],
  },
  {
    id: 100,
    title: "Косвенная речь: как передать утверждение",
    rule: "Для пересказа используй said (that) или told + человек + (that). При пересказе в прошлом часто сдвигают время на шаг назад, например am → was. Если ситуация всё ещё верна, сдвиг иногда необязателен. Местоимения выбирай по смыслу.",
    details: "Частые сдвиги — Present Simple → Past Simple, Present Continuous → Past Continuous, Present Perfect и Past Simple → Past Perfect, will → would, can → could, is going to → was going to. У say адресата можно добавить через to — She said to me that she was tired. У tell адресат идёт сразу после глагола — She told me she was tired.",
    examples: [
      ["“I'm busy.” → Rafi [said] he [was] busy.","«Я занят». → Рафи сказал, что занят."],
      ["“I'll call later.” → Lina [told me] she [would] call later.","«Я позвоню позже». → Лина сказала мне, что позвонит позже."]
    ],
  },
  {
    id: 101,
    title: "Косвенная речь: просьбы, указания и советы",
    rule: "Просьбу можно пересказать через asked + человек + to. Для указания подходит told, для совета — advised. После человека ставь to + начальную форму. Для отрицательного указания используй not to.",
    details: "Прямая просьба с please, Could you …? или Will you …? может перейти в asked + человек + to без please — “Could you wait?” → She asked me to wait. Тот же порядок у remind и warn — He reminded us to lock the door. После said употребляй целую часть предложения — She said we should wait.",
    examples: [
      ["“Please wait outside.” → She [asked us to wait] outside.","«Пожалуйста, подождите снаружи». → Она попросила нас подождать снаружи."],
      ["“Don't share the code.” → He [told me not to share] the code.","«Не делись кодом». → Он сказал мне не делиться кодом."]
    ],
  },
  {
    id: 102,
    title: "Как пересказать вопрос",
    rule: "Для вопроса с ответом «да» или «нет» используй if или whether. В остальных вопросах оставь исходное вопросительное слово. Дальше идёт обычный порядок слов — подлежащее, затем глагол. Do/does/did, которые только образовывали вопрос, исчезают.",
    details: "При пересказе в прошлом обычно меняются времена и местоимения — “Have you finished?” → She asked me whether I had finished. “Where did Leo go?” → He asked where Leo had gone. Asked можно заменить на wanted to know или wondered — I wondered where the key was.",
    examples: [
      ["“Are you free?” → She asked [if I was] free.","«Ты свободен?» → Она спросила, свободен ли я."],
      ["“Where does Hana live?” → He asked [where Hana lived].","«Где живёт Хана?» → Он спросил, где живёт Хана."]
    ],
  },
  {
    id: 103,
    title: "Как связать идеи через and, but, so, either и neither",
    rule: "And добавляет, but соединяет разные по смыслу мысли, so вводит результат. Both … and охватывает оба варианта, either … or предлагает выбор, neither … nor исключает оба.",
    details: "Both, either и neither можно сочетать с of + конкретная группа из двух — both of these chairs, either of the routes, neither of them. Neither … nor уже выражает отрицание и обычно сочетается с утвердительной формой глагола — Neither Ana nor Tom called. Для ясности соединяй одинаковые по функции части — either on Monday or on Tuesday.",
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
    details: "Because требует подлежащего с глаголом, because of — существительного или именной группы — We left because it was noisy / because of the noise. So that может сочетаться с will, would, can или could — I wrote it down so that I wouldn’t forget. In case обозначает предосторожность — Take a map in case your phone dies.",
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
    details: "После for возможны цель с существительным, отдельный исполнитель с to и причина реакции с -ing — We stopped for lunch. I waited for him to finish. She was praised for helping. Owing to тоже вводит причину. Перед полноценным предложением подходит due to/owing to the fact that. Удобная схема для причины явления — The delay was due to fog.",
    examples: [
      ["[Since] the café is closed, let's eat at home.","Раз кафе закрыто, давай поедим дома."],
      ["The flight was delayed [due to] thick fog.","Рейс задержали из-за густого тумана."]
    ],
  },
  {
    id: 106,
    title: "Уступка и противопоставление",
    rule: "После although и while в значении «хотя» или «тогда как» идёт часть с подлежащим и глаголом. Despite ставят перед существительным или формой на -ing. However удобно начать отдельное предложение с противоположной мыслью.",
    details: "Though может заменять although и добавлять оговорку в конце — The room was small. It was comfortable, though. While сопоставляет два факта или аспекта — While I like the colour, I prefer a smaller size. However обычно отделяется запятой — The room was small. However, it was comfortable. In spite of работает как despite. Для целой части предложения используй despite/in spite of the fact that.",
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
    details: "С животными в уточнении обычно употребляют which или that. Внутри придаточного не дублируй относительное слово местоимением — the dog that scared me, the person I called. Whose стоит перед существительным и заменяет his/her/their — the woman whose bike was stolen. Whose также употребляется с названиями стран, организаций и с некоторыми неодушевлёнными существительными.",
    examples: [
      ["I thanked the neighbour [who found] my keys.","Я поблагодарил соседа, который нашёл мои ключи."],
      ["That's the student [whose bag] is missing.","Это ученик, у которого пропала сумка."]
    ],
  },
  {
    id: 108,
    title: "Когда можно опустить who, which или that",
    rule: "В уточняющей части без запятых относительное слово можно убрать, когда оно обозначает объект действия. В разговорной речи предлог часто оставляют в конце. Where и when уточняют место и время, и в некоторых сочетаниях их тоже можно опустить.",
    details: "В формальной речи предлог может стоять перед whom или which — the person to whom I spoke, the job for which she applied. В обычной речи естественны the person I spoke to и the job she applied for. Встречаются the day we met, the place we stayed, the reason she left и the way he said it.",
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
    details: "Для человека в роли дополнения возможен формальный whom — My neighbour, whom you met yesterday, is a nurse. Whose показывает принадлежность — Maya, whose sister lives nearby, came over. Which может комментировать весь факт — The lift broke again, which annoyed everyone.",
    examples: [
      ["My uncle, [who lives by the sea], is visiting this week.","Мой дядя, который живёт у моря, приезжает на этой неделе."],
      ["We missed the last train, [which meant we had to walk].","Мы опоздали на последний поезд, и нам пришлось идти пешком."]
    ],
  }
];

const OXFORD_BASIC_APPENDIX_GUIDE = [
  ["Существительные",242,[51,53]],
  ["Правильные глаголы",243,[3,5,10,13]],
  ["Неправильные глаголы",244,[]],
  ["Прилагательные и наречия",245,[65,71,72,73]]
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

function oxfordPlainRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function oxfordBasicState() {
  if (!oxfordPlainRecord(state.oxfordBasic)) state.oxfordBasic = { last: 1, read: {} };
  const course = state.oxfordBasic;
  if (!oxfordBasicUnit(course.last)) course.last = 1;
  if (!oxfordPlainRecord(course.read)) course.read = {};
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
  return String(text).toLowerCase().replace(/ё/g, 'е').replace(/’/g, "'").trim();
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
  const matches = text => {
    const content = oxfordBasicNormalize(text);
    return words.every(word => content.includes(word));
  };
  const titleHits = OXFORD_BASIC_UNITS.filter(unit =>
    matches(unit.title + ' ' + (OXFORD_BASIC_KEYWORDS[unit.id] || '')));
  if (titleHits.length) return titleHits;
  return OXFORD_BASIC_UNITS.filter(unit => matches(unit.title + ' ' + unit.rule + ' ' + unit.details));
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
    '<div class="grammar-block"><h3>Уточнения</h3><p>' + ce(unit.details) + '</p></div>' +
    '<div class="grammar-block"><h3>Примеры с переводом</h3><div class="grammar-examples">' + samples + '</div></div>' +
    '<section class="oxford-exercise-panel" id="oxford-exercise-panel">' +
    oxfordExercisesForUnit(unit.id) + '</section>' +
    '<div class="course-row oxford-unit-actions">' +
    (unit.id > 1 ? '<button type="button" onclick="oxfordBasicOpen(' + (unit.id - 1) + ',true)">← Предыдущая</button>' : '') +
    '<button type="button" id="oxford-read" class="' + (completed ? 'active' : '') + '" aria-pressed="' +
    completed + '" onclick="oxfordBasicToggleRead()">' + (completed ? '✓ Прочитано' : 'Отметить прочитанным') + '</button>' +
    (unit.id < OXFORD_BASIC_UNITS.length ? '<button type="button" class="primary" onclick="oxfordBasicOpen(' +
      (unit.id + 1) + ',true)">Следующая →</button>' : '') + '</div>';
}

function oxfordBasicAppendicesHtml() {
  const entries = OXFORD_BASIC_APPENDIX_GUIDE.map(([title, page, units]) => {
    const links = units.map(id => {
      const unit = oxfordBasicUnit(id);
      return '<button type="button" class="course-topic" onclick="oxfordBasicOpen(' + id + ',true)">' +
        '<span class="course-num">' + id + '</span><b>' + ce(unit.title) + '</b><span aria-hidden="true">→</span></button>';
    }).join('') || '<button type="button" onclick="tab=\'Глаголы\';render();window.scrollTo(0,0)">' +
      'Открыть таблицу неправильных глаголов</button>';
    return '<details class="grammar-block"><summary>' + ce(title) + ' · стр. ' + page +
      '</summary><div class="course-list">' + links + '</div></details>';
  }).join('');
  return '<section class="card oxford-appendices" id="oxford-appendices" aria-labelledby="oxford-appendices-title">' +
    '<h2 id="oxford-appendices-title">Приложения к учебнику</h2>' + entries + '</section>';
}

function oxfordBasicHtml() {
  const course = oxfordBasicState();
  return '<section class="card oxford-header"><h2>Oxford Practice Grammar Basic</h2>' +
    '<p>Темы идут в порядке издания Oxford University Press 2019 года. Русские объяснения и английские примеры подготовлены для English Lab.</p>' +
    oxfordImportHtml() +
    '<p id="oxford-progress" role="status">' + oxfordBasicProgress(course) + '</p>' +
    '<p><a href="#oxford-appendices">Приложения к учебнику</a></p>' +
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
    oxfordBasicArticle(course) + '</article>' + oxfordBasicAppendicesHtml();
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
