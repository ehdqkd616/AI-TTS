/**
 * '랜덤 문장' 버튼용 예문. 고른 언어(자동 감지면 한국어)에 맞춰 하나를 넣는다.
 * 한국어는 목소리 확인에 좋게 숫자·날짜·질문·감탄·쇼츠 내레이션 말투를 골고루 섞었다.
 */
const SENTENCES = {
  ko: [
    '안녕하세요. 오늘도 좋은 하루 보내고 계신가요?',
    '오늘 날씨가 정말 맑네요. 산책하기 딱 좋은 날이에요.',
    '2026년 12월 15일 오후 3시 30분에 회의가 있습니다.',
    '사과 3개와 우유 2병을 샀더니 만 이천 원이 나왔어요.',
    '프린터가 갑자기 오프라인이라고요? 이것만 확인해 보세요.',
    '윈도우 키와 쉬프트, 에스 키를 같이 누르면 화면을 바로 캡처할 수 있어요.',
    '휴대폰 배터리가 빨리 닳는다면 백그라운드 앱부터 정리해 보세요.',
    '와, 이걸 이제야 알았다니! 진짜 편하네요.',
    '혹시 이 기능, 알고 계셨나요? 모르면 손해예요.',
    '지금부터 딱 30초만 투자하면 컴퓨터가 훨씬 빨라집니다.',
    '자세한 방법은 고정 댓글에서 확인해 주세요.',
    '어제 본 영화가 생각보다 훨씬 재미있었어요.',
    '커피 한 잔 마시면서 천천히 생각해 볼게요.',
    '이번 주말에는 가족들과 함께 바다에 다녀올 계획이에요.',
    '와이파이 비밀번호는 냉장고 옆 메모지에 적혀 있어요.',
    '주문하신 상품은 내일 오전 10시까지 도착할 예정입니다.',
    '잠깐만요, 이 버튼은 누르기 전에 꼭 저장부터 하세요.',
    '첫째, 전원을 끕니다. 둘째, 케이블을 뽑습니다. 셋째, 30초 기다립니다.',
    '정말 고마워요. 덕분에 일이 훨씬 쉬워졌어요.',
    '이 문장은 목소리가 자연스럽게 들리는지 확인하기 위한 테스트입니다.',
    '빨간 꽃 노란 꽃 꽃밭에 가득 피었습니다.',
    '간장 공장 공장장은 강 공장장이고, 된장 공장 공장장은 장 공장장이다.',
    '겨울이 오면 따뜻한 붕어빵이 제일 먼저 생각나요.',
    '비밀번호는 영문, 숫자, 특수문자를 섞어서 열두 자 이상으로 만드세요.',
    '오늘 소개할 꿀팁은 딱 세 가지입니다. 끝까지 봐 주세요!',
    '엑셀에서 컨트롤과 세미콜론을 누르면 오늘 날짜가 바로 입력돼요.',
    '이런 경험 한 번쯤 있으시죠? 저도 그랬어요.',
    '버스가 5분 늦게 와서 하마터면 기차를 놓칠 뻔했어요.',
    '책상 위를 정리하니까 마음까지 깔끔해지는 기분이에요.',
    '여러분은 아침형 인간인가요, 저녁형 인간인가요?',
  ],
  en: [
    'Hello there! How is your day going so far?',
    'The meeting starts at 3:30 PM on Monday, December 15th.',
    'Did you know you can take a screenshot with just three keys?',
    'I bought three apples and two bottles of milk for twelve dollars.',
    'Wow, I can’t believe I didn’t know this sooner!',
    'Check the pinned comment for the full step-by-step guide.',
    'The quick brown fox jumps over the lazy dog.',
    'Let’s take a short walk and grab a coffee on the way back.',
  ],
  ja: [
    'こんにちは。今日はとてもいい天気ですね。',
    '会議は月曜日の午後三時半から始まります。',
    'このボタンを押す前に、必ず保存してください。',
    'え、こんな便利な機能があったんですか？',
    '週末は家族と一緒に海へ行く予定です。',
    '詳しい方法は固定コメントをご覧ください。',
  ],
  zh: [
    '你好！今天过得怎么样？',
    '会议将在下午三点半开始。',
    '按住这三个键，就能马上截图。',
    '周末我打算和家人一起去海边。',
    '详细方法请看置顶评论。',
  ],
  de: [
    'Hallo! Wie geht es dir heute?',
    'Das Meeting beginnt um halb vier am Nachmittag.',
    'Wusstest du, dass es dafür eine Tastenkombination gibt?',
    'Am Wochenende fahren wir mit der Familie ans Meer.',
  ],
  es: [
    '¡Hola! ¿Qué tal tu día?',
    'La reunión empieza a las tres y media de la tarde.',
    '¿Sabías que puedes hacer una captura con solo tres teclas?',
    'Este fin de semana iremos a la playa con la familia.',
  ],
  fr: [
    'Bonjour ! Comment se passe ta journée ?',
    'La réunion commence à quinze heures trente.',
    'Tu savais qu’on peut faire une capture d’écran avec trois touches ?',
    'Ce week-end, nous allons à la mer en famille.',
  ],
  pt: [
    'Olá! Como está o seu dia?',
    'A reunião começa às três e meia da tarde.',
    'Você sabia que dá para tirar print com só três teclas?',
    'Neste fim de semana vamos à praia com a família.',
  ],
};

/** 'ko-KR' → 'ko', 'cmn-CN' → 'zh'. 예문이 없는 언어면 한국어 */
function langOf(locale) {
  const l = String(locale || 'ko').split('-')[0].toLowerCase();
  const lang = l === 'cmn' ? 'zh' : l;
  return SENTENCES[lang] ? lang : 'ko';
}

/** 지금 입력된 문장과 다른 예문 하나 */
export function randomSentence(locale, current = '', random = Math.random) {
  const list = SENTENCES[langOf(locale)];
  const others = list.filter((s) => s !== current.trim());
  const pool = others.length ? others : list;
  return pool[Math.floor(random() * pool.length)];
}
