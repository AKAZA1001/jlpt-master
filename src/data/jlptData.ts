export interface VocabularyItem {
  japanese: string;
  hiragana: string;
  romaji: string;
  english: string;
  example: string;
  exampleRomaji: string;
  translation: string;
}

export interface KanjiItem {
  kanji: string;
  onyomi: string;
  kunyomi: string;
  meaning: string;
  example: string;
  romaji: string;
}

/* ==========================

   JLPT N4 MASTER DATA

========================== */

export const vocabulary: VocabularyItem[] = [

  // === Godan Verbs (う-verbs) ===
  {
    japanese: "会う",
    hiragana: "あう",
    romaji: "Au",
    english: "To Meet",
    example: "友達に会いました。",
    exampleRomaji: "Tomodachi ni aimashita.",
    translation: "I met my friend."
  },
  {
    japanese: "行く",
    hiragana: "いく",
    romaji: "Iku",
    english: "To Go",
    example: "学校へ行きます。",
    exampleRomaji: "Gakkou e ikimasu.",
    translation: "I go to school."
  },
  {
    japanese: "来る",
    hiragana: "くる",
    romaji: "Kuru",
    english: "To Come",
    example: "明日来ます。",
    exampleRomaji: "Ashita kimasu.",
    translation: "I will come tomorrow."
  },
  {
    japanese: "飲む",
    hiragana: "のむ",
    romaji: "Nomu",
    english: "To Drink",
    example: "水を飲みます。",
    exampleRomaji: "Mizu o nomimasu.",
    translation: "I drink water."
  },
  {
    japanese: "聞く",
    hiragana: "きく",
    romaji: "Kiku",
    english: "To Listen / To Ask",
    example: "音楽を聞きます。",
    exampleRomaji: "Ongaku o kikimasu.",
    translation: "I listen to music."
  },
  {
    japanese: "話す",
    hiragana: "はなす",
    romaji: "Hanasu",
    english: "To Speak",
    example: "日本語を話します。",
    exampleRomaji: "Nihongo o hanashimasu.",
    translation: "I speak Japanese."
  },
  {
    japanese: "読む",
    hiragana: "よむ",
    romaji: "Yomu",
    english: "To Read",
    example: "本を読みます。",
    exampleRomaji: "Hon o yomimasu.",
    translation: "I read a book."
  },
  {
    japanese: "書く",
    hiragana: "かく",
    romaji: "Kaku",
    english: "To Write",
    example: "手紙を書きます。",
    exampleRomaji: "Tegami o kakimasu.",
    translation: "I write a letter."
  },
  {
    japanese: "待つ",
    hiragana: "まつ",
    romaji: "Matsu",
    english: "To Wait",
    example: "友達を待っています。",
    exampleRomaji: "Tomodachi o matteimasu.",
    translation: "I am waiting for my friend."
  },
  {
    japanese: "買う",
    hiragana: "かう",
    romaji: "Kau",
    english: "To Buy",
    example: "本を買いました。",
    exampleRomaji: "Hon o kaimashita.",
    translation: "I bought a book."
  },
  {
    japanese: "売る",
    hiragana: "うる",
    romaji: "Uru",
    english: "To Sell",
    example: "車を売ります。",
    exampleRomaji: "Kuruma o urimasu.",
    translation: "I sell a car."
  },
  {
    japanese: "住む",
    hiragana: "すむ",
    romaji: "Sumu",
    english: "To Live (in a place)",
    example: "東京に住んでいます。",
    exampleRomaji: "Tokyo ni sundeimasu.",
    translation: "I live in Tokyo."
  },
  {
    japanese: "死ぬ",
    hiragana: "しぬ",
    romaji: "Shinu",
    english: "To Die",
    example: "猫が死にました。",
    exampleRomaji: "Neko ga shinimashita.",
    translation: "The cat died."
  },
  {
    japanese: "歩く",
    hiragana: "あるく",
    romaji: "Aruku",
    english: "To Walk",
    example: "駅まで歩きます。",
    exampleRomaji: "Eki made arukimasu.",
    translation: "I walk to the station."
  },
  {
    japanese: "走る",
    hiragana: "はしる",
    romaji: "Hashiru",
    english: "To Run",
    example: "毎朝走ります。",
    exampleRomaji: "Maiasa hashirimasu.",
    translation: "I run every morning."
  },
  {
    japanese: "泳ぐ",
    hiragana: "およぐ",
    romaji: "Oyogu",
    english: "To Swim",
    example: "夏に海で泳ぎます。",
    exampleRomaji: "Natsu ni umi de oyogimasu.",
    translation: "I swim in the sea in summer."
  },
  {
    japanese: "遊ぶ",
    hiragana: "あそぶ",
    romaji: "Asobu",
    english: "To Play / To Hang Out",
    example: "友達と遊びます。",
    exampleRomaji: "Tomodachi to asobimasu.",
    translation: "I play with my friend."
  },
  {
    japanese: "働く",
    hiragana: "はたらく",
    romaji: "Hataraku",
    english: "To Work",
    example: "会社で働きます。",
    exampleRomaji: "Kaisha de hatarakimasu.",
    translation: "I work at a company."
  },
  {
    japanese: "休む",
    hiragana: "やすむ",
    romaji: "Yasumu",
    english: "To Rest / To Take a Day Off",
    example: "明日は休みます。",
    exampleRomaji: "Ashita wa yasumimasu.",
    translation: "I will take tomorrow off."
  },
  {
    japanese: "立つ",
    hiragana: "たつ",
    romaji: "Tatsu",
    english: "To Stand",
    example: "電車が停まったので立ちます。",
    exampleRomaji: "Densha ga tomatta node tachimasu.",
    translation: "I stand because the train stopped."
  },
  {
    japanese: "座る",
    hiragana: "すわる",
    romaji: "Suwaru",
    english: "To Sit",
    example: "ここに座ってください。",
    exampleRomaji: "Koko ni suwatte kudasai.",
    translation: "Please sit here."
  },
  {
    japanese: "着く",
    hiragana: "つく",
    romaji: "Tsuku",
    english: "To Arrive",
    example: "駅に着きました。",
    exampleRomaji: "Eki ni tsukimashita.",
    translation: "I arrived at the station."
  },
  {
    japanese: "乗る",
    hiragana: "のる",
    romaji: "Noru",
    english: "To Get On / To Ride",
    example: "バスに乗ります。",
    exampleRomaji: "Basu ni norimasu.",
    translation: "I get on the bus."
  },
  {
    japanese: "降りる",
    hiragana: "おりる",
    romaji: "Oriru",
    english: "To Get Off",
    example: "次の駅で降ります。",
    exampleRomaji: "Tsugi no eki de orimasu.",
    translation: "I get off at the next station."
  },
  {
    japanese: "入る",
    hiragana: "はいる",
    romaji: "Hairu",
    english: "To Enter",
    example: "教室に入ります。",
    exampleRomaji: "Kyoushitsu ni hairimasu.",
    translation: "I enter the classroom."
  },
  {
    japanese: "出る",
    hiragana: "でる",
    romaji: "Deru",
    english: "To Exit / To Leave",
    example: "家を出ます。",
    exampleRomaji: "Ie o demasu.",
    translation: "I leave the house."
  },
  {
    japanese: "開ける",
    hiragana: "あける",
    romaji: "Akeru",
    english: "To Open",
    example: "ドアを開けます。",
    exampleRomaji: "Doa o akemasu.",
    translation: "I open the door."
  },
  {
    japanese: "閉める",
    hiragana: "しめる",
    romaji: "Shimeru",
    english: "To Close",
    example: "窓を閉めます。",
    exampleRomaji: "Mado o shimemasu.",
    translation: "I close the window."
  },
  {
    japanese: "始まる",
    hiragana: "はじまる",
    romaji: "Hajimaru",
    english: "To Begin (intransitive)",
    example: "会議が始まります。",
    exampleRomaji: "Kaigi ga hajimarimasu.",
    translation: "The meeting begins."
  },
  {
    japanese: "終わる",
    hiragana: "おわる",
    romaji: "Owaru",
    english: "To End",
    example: "授業が終わりました。",
    exampleRomaji: "Jugyou ga owarimashita.",
    translation: "Class has ended."
  },
  {
    japanese: "帰る",
    hiragana: "かえる",
    romaji: "Kaeru",
    english: "To Return Home",
    example: "家に帰ります。",
    exampleRomaji: "Ie ni kaerimasu.",
    translation: "I return home."
  },
  {
    japanese: "教える",
    hiragana: "おしえる",
    romaji: "Oshieru",
    english: "To Teach",
    example: "先生が日本語を教えます。",
    exampleRomaji: "Sensei ga nihongo o oshiemasu.",
    translation: "The teacher teaches Japanese."
  },
  {
    japanese: "覚える",
    hiragana: "おぼえる",
    romaji: "Oboeru",
    english: "To Remember",
    example: "単語を覚えます。",
    exampleRomaji: "Tango o oboemasu.",
    translation: "I memorize vocabulary."
  },
  {
    japanese: "思う",
    hiragana: "おもう",
    romaji: "Omou",
    english: "To Think",
    example: "そう思います。",
    exampleRomaji: "Sou omoimasu.",
    translation: "I think so."
  },
  {
    japanese: "知る",
    hiragana: "しる",
    romaji: "Shiru",
    english: "To Know",
    example: "彼を知っています。",
    exampleRomaji: "Kare o shitteimasu.",
    translation: "I know him."
  },
  {
    japanese: "分かる",
    hiragana: "わかる",
    romaji: "Wakaru",
    english: "To Understand",
    example: "日本語が分かります。",
    exampleRomaji: "Nihongo ga wakarimasu.",
    translation: "I understand Japanese."
  },
  {
    japanese: "使う",
    hiragana: "つかう",
    romaji: "Tsukau",
    english: "To Use",
    example: "辞書を使います。",
    exampleRomaji: "Jisho o tsukaimasu.",
    translation: "I use a dictionary."
  },
  {
    japanese: "作る",
    hiragana: "つくる",
    romaji: "Tsukuru",
    english: "To Make",
    example: "料理を作ります。",
    exampleRomaji: "Ryouri o tsukurimasu.",
    translation: "I cook food."
  },
  {
    japanese: "消える",
    hiragana: "きえる",
    romaji: "Kieru",
    english: "To Disappear",
    example: "電気が消えました。",
    exampleRomaji: "Denki ga kiemashita.",
    translation: "The lights went out."
  },
  {
    japanese: "消す",
    hiragana: "けす",
    romaji: "Kesu",
    english: "To Turn Off / Erase",
    example: "テレビを消します。",
    exampleRomaji: "Terebi o keshimasu.",
    translation: "I turn off the TV."
  },
  {
    japanese: "着る",
    hiragana: "きる",
    romaji: "Kiru",
    english: "To Wear (clothes above waist)",
    example: "コートを着ます。",
    exampleRomaji: "Kooto o kimasu.",
    translation: "I wear a coat."
  },
  {
    japanese: "脱ぐ",
    hiragana: "ぬぐ",
    romaji: "Nugu",
    english: "To Take Off (clothes)",
    example: "靴を脱いでください。",
    exampleRomaji: "Kutsu o nuide kudasai.",
    translation: "Please take off your shoes."
  },
  {
    japanese: "洗う",
    hiragana: "あらう",
    romaji: "Arau",
    english: "To Wash",
    example: "手を洗います。",
    exampleRomaji: "Te o araimasu.",
    translation: "I wash my hands."
  },
  {
    japanese: "引く",
    hiragana: "ひく",
    romaji: "Hiku",
    english: "To Pull",
    example: "ドアを引いてください。",
    exampleRomaji: "Doa o hiite kudasai.",
    translation: "Please pull the door."
  },
  {
    japanese: "押す",
    hiragana: "おす",
    romaji: "Osu",
    english: "To Push",
    example: "ボタンを押してください。",
    exampleRomaji: "Botan o oshite kudasai.",
    translation: "Please push the button."
  },
  {
    japanese: "投げる",
    hiragana: "なげる",
    romaji: "Nageru",
    english: "To Throw",
    example: "ボールを投げます。",
    exampleRomaji: "Booru o nagemasu.",
    translation: "I throw the ball."
  },
  {
    japanese: "持つ",
    hiragana: "もつ",
    romaji: "Motsu",
    english: "To Hold / To Have",
    example: "かばんを持っています。",
    exampleRomaji: "Kaban o motteimasu.",
    translation: "I have a bag."
  },
  {
    japanese: "取る",
    hiragana: "とる",
    romaji: "Toru",
    english: "To Take",
    example: "写真を取ります。",
    exampleRomaji: "Shashin o torimasu.",
    translation: "I take a photo."
  },
  {
    japanese: "忘れる",
    hiragana: "わすれる",
    romaji: "Wasureru",
    english: "To Forget",
    example: "傘を忘れました。",
    exampleRomaji: "Kasa o wasuremashita.",
    translation: "I forgot my umbrella."
  },
  {
    japanese: "探す",
    hiragana: "さがす",
    romaji: "Sagasu",
    english: "To Look For",
    example: "鍵を探しています。",
    exampleRomaji: "Kagi o sagashiteimasu.",
    translation: "I am looking for my key."
  },
  {
    japanese: "貸す",
    hiragana: "かす",
    romaji: "Kasu",
    english: "To Lend",
    example: "本を貸してあげます。",
    exampleRomaji: "Hon o kashite agemasu.",
    translation: "I will lend you the book."
  },
  {
    japanese: "借りる",
    hiragana: "かりる",
    romaji: "Kariru",
    english: "To Borrow",
    example: "図書館で本を借ります。",
    exampleRomaji: "Toshokan de hon o karimasu.",
    translation: "I borrow books at the library."
  },
  {
    japanese: "送る",
    hiragana: "おくる",
    romaji: "Okuru",
    english: "To Send",
    example: "メールを送ります。",
    exampleRomaji: "Meeru o okurimasu.",
    translation: "I send an email."
  },
  {
    japanese: "受け取る",
    hiragana: "うけとる",
    romaji: "Uketoru",
    english: "To Receive",
    example: "荷物を受け取りました。",
    exampleRomaji: "Nimotsu o uketorimashita.",
    translation: "I received the package."
  },
  {
    japanese: "落とす",
    hiragana: "おとす",
    romaji: "Otosu",
    english: "To Drop",
    example: "財布を落としました。",
    exampleRomaji: "Saifu o otoshimashita.",
    translation: "I dropped my wallet."
  },
  {
    japanese: "切る",
    hiragana: "きる",
    romaji: "Kiru2",
    english: "To Cut",
    example: "紙を切ります。",
    exampleRomaji: "Kami o kirimasu.",
    translation: "I cut paper."
  },
  {
    japanese: "折る",
    hiragana: "おる",
    romaji: "Oru",
    english: "To Break / Fold",
    example: "鉛筆を折りました。",
    exampleRomaji: "Enpitsu o orimashita.",
    translation: "I broke the pencil."
  },
  {
    japanese: "建てる",
    hiragana: "たてる",
    romaji: "Tateru",
    english: "To Build",
    example: "家を建てます。",
    exampleRomaji: "Ie o tatemasu.",
    translation: "I build a house."
  },
  {
    japanese: "直す",
    hiragana: "なおす",
    romaji: "Naosu",
    english: "To Fix / Repair",
    example: "時計を直します。",
    exampleRomaji: "Tokei o naoshimasu.",
    translation: "I fix the clock."
  },
  {
    japanese: "落ちる",
    hiragana: "おちる",
    romaji: "Ochiru",
    english: "To Fall",
    example: "雨が落ちています。",
    exampleRomaji: "Ame ga ochiteimasu.",
    translation: "Rain is falling."
  },
  {
    japanese: "調べる",
    hiragana: "しらべる",
    romaji: "Shiraberu",
    english: "To Check / Investigate",
    example: "インターネットで調べます。",
    exampleRomaji: "Intaanetto de shirabemasu.",
    translation: "I look it up on the internet."
  },
  {
    japanese: "答える",
    hiragana: "こたえる",
    romaji: "Kotaeru",
    english: "To Answer",
    example: "質問に答えます。",
    exampleRomaji: "Shitsumon ni kotaemasu.",
    translation: "I answer the question."
  },
  {
    japanese: "卒業する",
    hiragana: "そつぎょうする",
    romaji: "Sotsugyousuru",
    english: "To Graduate",
    example: "大学を卒業しました。",
    exampleRomaji: "Daigaku o sotsugyoushimashita.",
    translation: "I graduated from university."
  },
  {
    japanese: "結婚する",
    hiragana: "けっこんする",
    romaji: "Kekkonsuru",
    english: "To Marry",
    example: "来月結婚します。",
    exampleRomaji: "Raigetsu kekkonshimasu.",
    translation: "I will get married next month."
  },
  {
    japanese: "電話する",
    hiragana: "でんわする",
    romaji: "Denwasuru",
    english: "To Call (phone)",
    example: "母に電話します。",
    exampleRomaji: "Haha ni denwashimasu.",
    translation: "I call my mother."
  },
  {
    japanese: "勉強する",
    hiragana: "べんきょうする",
    romaji: "Benkyousuru",
    english: "To Study",
    example: "日本語を勉強します。",
    exampleRomaji: "Nihongo o benkyoushimasu.",
    translation: "I study Japanese."
  },
  {
    japanese: "練習する",
    hiragana: "れんしゅうする",
    romaji: "Renshuusuru",
    english: "To Practice",
    example: "ピアノを練習します。",
    exampleRomaji: "Piano o renshuushimasu.",
    translation: "I practice piano."
  },
  {
    japanese: "運動する",
    hiragana: "うんどうする",
    romaji: "Undousuru",
    english: "To Exercise",
    example: "毎日運動します。",
    exampleRomaji: "Mainichi undoushimasu.",
    translation: "I exercise every day."
  },
  {
    japanese: "旅行する",
    hiragana: "りょこうする",
    romaji: "Ryokousuru",
    english: "To Travel",
    example: "京都に旅行します。",
    exampleRomaji: "Kyoto ni ryokoushimasu.",
    translation: "I travel to Kyoto."
  },
  {
    japanese: "予約する",
    hiragana: "よやくする",
    romaji: "Yoyakusuru",
    english: "To Reserve",
    example: "ホテルを予約しました。",
    exampleRomaji: "Hoteru o yoyakushimashita.",
    translation: "I reserved a hotel."
  },
  {
    japanese: "運転する",
    hiragana: "うんてんする",
    romaji: "Untensuru",
    english: "To Drive",
    example: "車を運転します。",
    exampleRomaji: "Kuruma o untenshimasu.",
    translation: "I drive a car."
  },
  {
    japanese: "見る",
    hiragana: "みる",
    romaji: "Miru",
    english: "To See / To Watch",
    example: "映画を見ます。",
    exampleRomaji: "Eiga o mimasu.",
    translation: "I watch a movie."
  },
  {
    japanese: "食べる",
    hiragana: "たべる",
    romaji: "Taberu",
    english: "To Eat",
    example: "寿司を食べます。",
    exampleRomaji: "Sushi o tabemasu.",
    translation: "I eat sushi."
  },
  {
    japanese: "寝る",
    hiragana: "ねる",
    romaji: "Neru",
    english: "To Sleep",
    example: "十一時に寝ます。",
    exampleRomaji: "Juichi-ji ni nemasu.",
    translation: "I sleep at 11 o'clock."
  },
  {
    japanese: "起きる",
    hiragana: "おきる",
    romaji: "Okiru",
    english: "To Wake Up",
    example: "六時に起きます。",
    exampleRomaji: "Roku-ji ni okimasu.",
    translation: "I wake up at 6 o'clock."
  },
  {
    japanese: "出かける",
    hiragana: "でかける",
    romaji: "Dekakeru",
    english: "To Go Out",
    example: "買い物に出かけます。",
    exampleRomaji: "Kaimono ni dekakemasu.",
    translation: "I go out for shopping."
  },

  // === I-Adjectives ===
  {
    japanese: "大きい",
    hiragana: "おおきい",
    romaji: "Ookii",
    english: "Big",
    example: "大きい家です。",
    exampleRomaji: "Ookii ie desu.",
    translation: "It is a big house."
  },
  {
    japanese: "小さい",
    hiragana: "ちいさい",
    romaji: "Chiisai",
    english: "Small",
    example: "小さい猫です。",
    exampleRomaji: "Chiisai neko desu.",
    translation: "It is a small cat."
  },
  {
    japanese: "高い",
    hiragana: "たかい",
    romaji: "Takai",
    english: "High / Expensive",
    example: "この本は高いです。",
    exampleRomaji: "Kono hon wa takai desu.",
    translation: "This book is expensive."
  },
  {
    japanese: "安い",
    hiragana: "やすい",
    romaji: "Yasui",
    english: "Cheap",
    example: "安い時計です。",
    exampleRomaji: "Yasui tokei desu.",
    translation: "It is a cheap watch."
  },
  {
    japanese: "新しい",
    hiragana: "あたらしい",
    romaji: "Atarashii",
    english: "New",
    example: "新しい車を買いました。",
    exampleRomaji: "Atarashii kuruma o kaimashita.",
    translation: "I bought a new car."
  },
  {
    japanese: "古い",
    hiragana: "ふるい",
    romaji: "Furui",
    english: "Old",
    example: "古い建物です。",
    exampleRomaji: "Furui tatemono desu.",
    translation: "It is an old building."
  },
  {
    japanese: "長い",
    hiragana: "ながい",
    romaji: "Nagai",
    english: "Long",
    example: "長い髪です。",
    exampleRomaji: "Nagai kami desu.",
    translation: "It is long hair."
  },
  {
    japanese: "短い",
    hiragana: "みじかい",
    romaji: "Mijikai",
    english: "Short",
    example: "短い文です。",
    exampleRomaji: "Mijikai bun desu.",
    translation: "It is a short sentence."
  },
  {
    japanese: "広い",
    hiragana: "ひろい",
    romaji: "Hiroi",
    english: "Wide / Spacious",
    example: "広い部屋です。",
    exampleRomaji: "Hiroi heya desu.",
    translation: "It is a spacious room."
  },
  {
    japanese: "狭い",
    hiragana: "せまい",
    romaji: "Semai",
    english: "Narrow",
    example: "狭い道です。",
    exampleRomaji: "Semai michi desu.",
    translation: "It is a narrow road."
  },
  {
    japanese: "多い",
    hiragana: "おおい",
    romaji: "Ooi",
    english: "Many",
    example: "人が多いです。",
    exampleRomaji: "Hito ga ooi desu.",
    translation: "There are many people."
  },
  {
    japanese: "少ない",
    hiragana: "すくない",
    romaji: "Sukunai",
    english: "Few",
    example: "お金が少ないです。",
    exampleRomaji: "Okane ga sukunai desu.",
    translation: "I have little money."
  },
  {
    japanese: "良い",
    hiragana: "よい",
    romaji: "Yoi",
    english: "Good",
    example: "良い天気です。",
    exampleRomaji: "Yoi tenki desu.",
    translation: "The weather is good."
  },
  {
    japanese: "悪い",
    hiragana: "わるい",
    romaji: "Warui",
    english: "Bad",
    example: "悪い知らせです。",
    exampleRomaji: "Warui shirase desu.",
    translation: "It is bad news."
  },
  {
    japanese: "暑い",
    hiragana: "あつい",
    romaji: "Atsui",
    english: "Hot (weather)",
    example: "夏は暑いです。",
    exampleRomaji: "Natsu wa atsui desu.",
    translation: "Summer is hot."
  },
  {
    japanese: "寒い",
    hiragana: "さむい",
    romaji: "Samui",
    english: "Cold (weather)",
    example: "冬は寒いです。",
    exampleRomaji: "Fuyu wa samui desu.",
    translation: "Winter is cold."
  },
  {
    japanese: "熱い",
    hiragana: "あつい",
    romaji: "Atsui2",
    english: "Hot (to touch)",
    example: "コーヒーが熱いです。",
    exampleRomaji: "Koohii ga atsui desu.",
    translation: "The coffee is hot."
  },
  {
    japanese: "冷たい",
    hiragana: "つめたい",
    romaji: "Tsumetai",
    english: "Cold (to touch)",
    example: "水が冷たいです。",
    exampleRomaji: "Mizu ga tsumetai desu.",
    translation: "The water is cold."
  },
  {
    japanese: "難しい",
    hiragana: "むずかしい",
    romaji: "Muzukashii",
    english: "Difficult",
    example: "漢字は難しいです。",
    exampleRomaji: "Kanji wa muzukashii desu.",
    translation: "Kanji is difficult."
  },
  {
    japanese: "易しい",
    hiragana: "やさしい",
    romaji: "Yasashii",
    english: "Easy / Kind",
    example: "この問題は易しいです。",
    exampleRomaji: "Kono mondai wa yasashii desu.",
    translation: "This problem is easy."
  },
  {
    japanese: "楽しい",
    hiragana: "たのしい",
    romaji: "Tanoshi",
    english: "Fun",
    example: "楽しい旅行でした。",
    exampleRomaji: "Tanoshii ryokou deshita.",
    translation: "It was a fun trip."
  },
  {
    japanese: "面白い",
    hiragana: "おもしろい",
    romaji: "Omoshiroi",
    english: "Interesting",
    example: "面白い本です。",
    exampleRomaji: "Omoshiroi hon desu.",
    translation: "It is an interesting book."
  },
  {
    japanese: "つまらない",
    hiragana: "つまらない",
    romaji: "Tsumaranai",
    english: "Boring",
    example: "つまらない映画でした。",
    exampleRomaji: "Tsumaranai eiga deshita.",
    translation: "It was a boring movie."
  },
  {
    japanese: "忙しい",
    hiragana: "いそがしい",
    romaji: "Isogashii",
    english: "Busy",
    example: "今日は忙しいです。",
    exampleRomaji: "Kyou wa isogashii desu.",
    translation: "Today is busy."
  },
  {
    japanese: "嬉しい",
    hiragana: "うれしい",
    romaji: "Ureshii",
    english: "Happy",
    example: "嬉しい知らせです。",
    exampleRomaji: "Ureshii shirase desu.",
    translation: "It is happy news."
  },
  {
    japanese: "悲しい",
    hiragana: "かなしい",
    romaji: "Kanashii",
    english: "Sad",
    example: "悲しい映画でした。",
    exampleRomaji: "Kanashii eiga deshita.",
    translation: "It was a sad movie."
  },
  {
    japanese: "怖い",
    hiragana: "こわい",
    romaji: "Kowai",
    english: "Scary",
    example: "犬が怖いです。",
    exampleRomaji: "Inu ga kowai desu.",
    translation: "I am scared of dogs."
  },
  {
    japanese: "痛い",
    hiragana: "いたい",
    romaji: "Itai",
    english: "Painful",
    example: "頭が痛いです。",
    exampleRomaji: "Atama ga itai desu.",
    translation: "I have a headache."
  },
  {
    japanese: "甘い",
    hiragana: "あまい",
    romaji: "Amai",
    english: "Sweet",
    example: "このケーキは甘いです。",
    exampleRomaji: "Kono keeki wa amai desu.",
    translation: "This cake is sweet."
  },
  {
    japanese: "辛い",
    hiragana: "からい",
    romaji: "Karai",
    english: "Spicy",
    example: "カレーは辛いです。",
    exampleRomaji: "Karee wa karai desu.",
    translation: "Curry is spicy."
  },
  {
    japanese: "塩辛い",
    hiragana: "しおからい",
    romaji: "Shiokarai",
    english: "Salty",
    example: "味噌汁が塩辛いです。",
    exampleRomaji: "Misoshiru ga shiokarai desu.",
    translation: "The miso soup is salty."
  },
  {
    japanese: "酸っぱい",
    hiragana: "すっぱい",
    romaji: "Suppai",
    english: "Sour",
    example: "レモンは酸っぱいです。",
    exampleRomaji: "Remon wa suppai desu.",
    translation: "Lemon is sour."
  },
  {
    japanese: "苦い",
    hiragana: "にがい",
    romaji: "Nigai",
    english: "Bitter",
    example: "コーヒーは苦いです。",
    exampleRomaji: "Koohii wa nigai desu.",
    translation: "Coffee is bitter."
  },
  {
    japanese: "暗い",
    hiragana: "くらい",
    romaji: "Kurai",
    english: "Dark",
    example: "部屋が暗いです。",
    exampleRomaji: "Heya ga kurai desu.",
    translation: "The room is dark."
  },
  {
    japanese: "明るい",
    hiragana: "あかるい",
    romaji: "Akarui",
    english: "Bright / Cheerful",
    example: "明るい部屋です。",
    exampleRomaji: "Akarui heya desu.",
    translation: "It is a bright room."
  },
  {
    japanese: "速い",
    hiragana: "はやい",
    romaji: "Hayai",
    english: "Fast",
    example: "新幹線は速いです。",
    exampleRomaji: "Shinkansen wa hayai desu.",
    translation: "The Shinkansen is fast."
  },
  {
    japanese: "遅い",
    hiragana: "おそい",
    romaji: "Osoi",
    english: "Late / Slow",
    example: "電車が遅いです。",
    exampleRomaji: "Densha ga osoi desu.",
    translation: "The train is slow."
  },
  {
    japanese: "近い",
    hiragana: "ちかい",
    romaji: "Chikai",
    english: "Near",
    example: "駅が近いです。",
    exampleRomaji: "Eki ga chikai desu.",
    translation: "The station is near."
  },
  {
    japanese: "遠い",
    hiragana: "とおい",
    romaji: "Tooi",
    english: "Far",
    example: "海が遠いです。",
    exampleRomaji: "Umi ga tooi desu.",
    translation: "The sea is far."
  },
  {
    japanese: "強い",
    hiragana: "つよい",
    romaji: "Tsuyoi",
    english: "Strong",
    example: "彼は強いです。",
    exampleRomaji: "Kare wa tsuyoi desu.",
    translation: "He is strong."
  },
  {
    japanese: "弱い",
    hiragana: "よわい",
    romaji: "Yowai",
    english: "Weak",
    example: "私は弱いです。",
    exampleRomaji: "Watashi wa yowai desu.",
    translation: "I am weak."
  },
  {
    japanese: "重い",
    hiragana: "おもい",
    romaji: "Omoi",
    english: "Heavy",
    example: "かばんが重いです。",
    exampleRomaji: "Kaban ga omoi desu.",
    translation: "The bag is heavy."
  },
  {
    japanese: "軽い",
    hiragana: "かるい",
    romaji: "Karui",
    english: "Light",
    example: "かばんが軽いです。",
    exampleRomaji: "Kaban ga karui desu.",
    translation: "The bag is light."
  },
  {
    japanese: "汚い",
    hiragana: "きたない",
    romaji: "Kitanai",
    english: "Dirty",
    example: "部屋が汚いです。",
    exampleRomaji: "Heya ga kitanai desu.",
    translation: "The room is dirty."
  },
  {
    japanese: "绮麗な",
    hiragana: "きれいな",
    romaji: "Kirei na",
    english: "Beautiful / Clean",
    example: "绮麗な花です。",
    exampleRomaji: "Kirei na hana desu.",
    translation: "It is a beautiful flower."
  },
  {
    japanese: "静かな",
    hiragana: "しずかな",
    romaji: "Shizuka na",
    english: "Quiet",
    example: "静かな公園です。",
    exampleRomaji: "Shizuka na kouen desu.",
    translation: "It is a quiet park."
  },
  {
    japanese: "賑やかな",
    hiragana: "にぎやかな",
    romaji: "Nigiyaka na",
    english: "Lively",
    example: "賑やかな街です。",
    exampleRomaji: "Nigiyaka na machi desu.",
    translation: "It is a lively town."
  },
  {
    japanese: "有名な",
    hiragana: "ゆうめいな",
    romaji: "Yuumei na",
    english: "Famous",
    example: "有名な建物です。",
    exampleRomaji: "Yuumei na tatemono desu.",
    translation: "It is a famous building."
  },
  {
    japanese: "便利な",
    hiragana: "べんりな",
    romaji: "Benri na",
    english: "Convenient",
    example: "便利な道具です。",
    exampleRomaji: "Benri na dougu desu.",
    translation: "It is a convenient tool."
  },
  {
    japanese: "不便な",
    hiragana: "ふべんな",
    romaji: "Fuben na",
    english: "Inconvenient",
    example: "不便な場所です。",
    exampleRomaji: "Fuben na basho desu.",
    translation: "It is an inconvenient place."
  },
  {
    japanese: "好きな",
    hiragana: "すきな",
    romaji: "Suki na",
    english: "To Like",
    example: "猫が好きです。",
    exampleRomaji: "Neko ga suki desu.",
    translation: "I like cats."
  },
  {
    japanese: "嫌いな",
    hiragana: "きらいな",
    romaji: "Kirai na",
    english: "To Dislike",
    example: "犬が嫌いです。",
    exampleRomaji: "Inu ga kirai desu.",
    translation: "I dislike dogs."
  },
  {
    japanese: "上手な",
    hiragana: "じょうずな",
    romaji: "Jouzu na",
    english: "Good at",
    example: "日本語が上手です。",
    exampleRomaji: "Nihongo ga jouzu desu.",
    translation: "I am good at Japanese."
  },
  {
    japanese: "下手な",
    hiragana: "へたな",
    romaji: "Heta na",
    english: "Bad at",
    example: "料理が下手です。",
    exampleRomaji: "Ryouri ga heta desu.",
    translation: "I am bad at cooking."
  },
  {
    japanese: "元気な",
    hiragana: "げんきな",
    romaji: "Genki na",
    english: "Healthy / Energetic",
    example: "元気な子供です。",
    exampleRomaji: "Genki na kodomo desu.",
    translation: "He is an energetic child."
  },
  {
    japanese: "簡単な",
    hiragana: "かんたんな",
    romaji: "Kantan na",
    english: "Easy / Simple",
    example: "簡単な問題です。",
    exampleRomaji: "Kantan na mondai desu.",
    translation: "It is an easy problem."
  },
  {
    japanese: "複雑な",
    hiragana: "ふくざつな",
    romaji: "Fukuzatsu na",
    english: "Complicated",
    example: "複雑な話です。",
    exampleRomaji: "Fukuzatsu na hanashi desu.",
    translation: "It is a complicated story."
  },
  {
    japanese: "危険な",
    hiragana: "きけんな",
    romaji: "Kiken na",
    english: "Dangerous",
    example: "危険な道です。",
    exampleRomaji: "Kiken na michi desu.",
    translation: "It is a dangerous road."
  },
  {
    japanese: "安全な",
    hiragana: "あんぜんな",
    romaji: "Anzen na",
    english: "Safe",
    example: "安全な場所です。",
    exampleRomaji: "Anzen na basho desu.",
    translation: "It is a safe place."
  },

  // === Nouns ===
  {
    japanese: "家族",
    hiragana: "かぞく",
    romaji: "Kazoku",
    english: "Family",
    example: "家族が五人家族です。",
    exampleRomaji: "Kazoku go-nin kazoku desu.",
    translation: "My family has five people."
  },
  {
    japanese: "兄弟",
    hiragana: "きょうだい",
    romaji: "Kyoudai",
    english: "Siblings",
    example: "兄弟が二人います。",
    exampleRomaji: "Kyoudai ga futari imasu.",
    translation: "I have two siblings."
  },
  {
    japanese: "姉",
    hiragana: "あね",
    romaji: "Ane",
    english: "Older Sister (my)",
    example: "姉は大学生です。",
    exampleRomaji: "Ane wa daigakusei desu.",
    translation: "My older sister is a university student."
  },
  {
    japanese: "兄",
    hiragana: "あに",
    romaji: "Ani",
    english: "Older Brother (my)",
    example: "兄は会社員です。",
    exampleRomaji: "Ani wa kaishain desu.",
    translation: "My older brother is a company employee."
  },
  {
    japanese: "妹",
    hiragana: "いもうと",
    romaji: "Imouto",
    english: "Younger Sister",
    example: "妹は中学生です。",
    exampleRomaji: "Imouto wa chuugakusei desu.",
    translation: "My younger sister is a junior high student."
  },
  {
    japanese: "弟",
    hiragana: "おとうと",
    romaji: "Otouto",
    english: "Younger Brother",
    example: "弟は小学生です。",
    exampleRomaji: "Otouto wa shougakusei desu.",
    translation: "My younger brother is an elementary student."
  },
  {
    japanese: "両親",
    hiragana: "りょうしん",
    romaji: "Ryoushin",
    english: "Parents",
    example: "両親は元気です。",
    exampleRomaji: "Ryoushin wa genki desu.",
    translation: "My parents are healthy."
  },
  {
    japanese: "父",
    hiragana: "ちち",
    romaji: "Chichi",
    english: "Father (my)",
    example: "父は会社員です。",
    exampleRomaji: "Chichi wa kaishain desu.",
    translation: "My father is a company employee."
  },
  {
    japanese: "母",
    hiragana: "はは",
    romaji: "Haha",
    english: "Mother (my)",
    example: "母は料理が上手です。",
    exampleRomaji: "Haha wa ryouri ga jouzu desu.",
    translation: "My mother is good at cooking."
  },
  {
    japanese: "お父さん",
    hiragana: "おとうさん",
    romaji: "Otousan",
    english: "Father (someone else's)",
    example: "お父さんは何歳ですか。",
    exampleRomaji: "Otousan wa nan-sai desu ka.",
    translation: "How old is your father?"
  },
  {
    japanese: "お母さん",
    hiragana: "おかあさん",
    romaji: "Okaasan",
    english: "Mother (someone else's)",
    example: "お母さんは綺麗です。",
    exampleRomaji: "Okaasan wa kirei desu.",
    translation: "Your mother is beautiful."
  },
  {
    japanese: "子供",
    hiragana: "こども",
    romaji: "Kodomo",
    english: "Child",
    example: "子供が二人います。",
    exampleRomaji: "Kodomo ga futari imasu.",
    translation: "I have two children."
  },
  {
    japanese: "大人",
    hiragana: "おとな",
    romaji: "Otona",
    english: "Adult",
    example: "私は大人です。",
    exampleRomaji: "Watashi wa otona desu.",
    translation: "I am an adult."
  },
  {
    japanese: "男の人",
    hiragana: "おとこのひと",
    romaji: "Otoko no hito",
    english: "Man",
    example: "あの男の人は誰ですか。",
    exampleRomaji: "Ano otoko no hito wa dare desu ka.",
    translation: "Who is that man?"
  },
  {
    japanese: "女の人",
    hiragana: "おんなのひと",
    romaji: "Onna no hito",
    english: "Woman",
    example: "あの女の人は先生です。",
    exampleRomaji: "Ano onna no hito wa sensei desu.",
    translation: "That woman is a teacher."
  },
  {
    japanese: "学生",
    hiragana: "がくせい",
    romaji: "Gakusei",
    english: "Student",
    example: "私は学生です。",
    exampleRomaji: "Watashi wa gakusei desu.",
    translation: "I am a student."
  },
  {
    japanese: "先生",
    hiragana: "せんせい",
    romaji: "Sensei",
    english: "Teacher",
    example: "先生は日本語を教えます。",
    exampleRomaji: "Sensei wa nihongo o oshiemasu.",
    translation: "The teacher teaches Japanese."
  },
  {
    japanese: "会社員",
    hiragana: "かいしゃいん",
    romaji: "Kaishain",
    english: "Company Employee",
    example: "兄は会社員です。",
    exampleRomaji: "Ani wa kaishain desu.",
    translation: "My older brother is a company employee."
  },
  {
    japanese: "医者",
    hiragana: "いしゃ",
    romaji: "Isha",
    english: "Doctor",
    example: "父は医者です。",
    exampleRomaji: "Chichi wa isha desu.",
    translation: "My father is a doctor."
  },
  {
    japanese: "看護師",
    hiragana: "かんごし",
    romaji: "Kangoshi",
    english: "Nurse",
    example: "母は看護師です。",
    exampleRomaji: "Haha wa kangoshi desu.",
    translation: "My mother is a nurse."
  },
  {
    japanese: "警察官",
    hiragana: "けいさつかん",
    romaji: "Keisatsukan",
    english: "Police Officer",
    example: "警察官に聞きました。",
    exampleRomaji: "Keisatsukan ni kikimashita.",
    translation: "I asked a police officer."
  },
  {
    japanese: "店員",
    hiragana: "てんいん",
    romaji: "Tenin",
    english: "Shop Assistant",
    example: "店員に聞きました。",
    exampleRomaji: "Tenin ni kikimashita.",
    translation: "I asked the shop assistant."
  },
  {
    japanese: "社長",
    hiragana: "しゃちょう",
    romaji: "Shachou",
    english: "Company President",
    example: "社長は忙しいです。",
    exampleRomaji: "Shachou wa isogashii desu.",
    translation: "The president is busy."
  },
  {
    japanese: "大学",
    hiragana: "だいがく",
    romaji: "Daigaku",
    english: "University",
    example: "大学に行きます。",
    exampleRomaji: "Daigaku ni ikimasu.",
    translation: "I go to university."
  },
  {
    japanese: "高校",
    hiragana: "こうこう",
    romaji: "Koukou",
    english: "High School",
    example: "高校を卒業しました。",
    exampleRomaji: "Koukou o sotsugyoushimashita.",
    translation: "I graduated from high school."
  },
  {
    japanese: "学校",
    hiragana: "がっこう",
    romaji: "Gakkou",
    english: "School",
    example: "学校へ行きます。",
    exampleRomaji: "Gakkou e ikimasu.",
    translation: "I go to school."
  },
  {
    japanese: "教室",
    hiragana: "きょうしつ",
    romaji: "Kyoushitsu",
    english: "Classroom",
    example: "教室に入ります。",
    exampleRomaji: "Kyoushitsu ni hairimasu.",
    translation: "I enter the classroom."
  },
  {
    japanese: "図書館",
    hiragana: "としょかん",
    romaji: "Toshokan",
    english: "Library",
    example: "図書館で本を借ります。",
    exampleRomaji: "Toshokan de hon o karimasu.",
    translation: "I borrow books at the library."
  },
  {
    japanese: "病院",
    hiragana: "びょういん",
    romaji: "Byouin",
    english: "Hospital",
    example: "病院に行きます。",
    exampleRomaji: "Byouin ni ikimasu.",
    translation: "I go to the hospital."
  },
  {
    japanese: "銀行",
    hiragana: "ぎんこう",
    romaji: "Ginkou",
    english: "Bank",
    example: "銀行でお金を下ろします。",
    exampleRomaji: "Ginkou de okane o oroshimasu.",
    translation: "I withdraw money at the bank."
  },
  {
    japanese: "郵便局",
    hiragana: "ゆうびんきょく",
    romaji: "Yuubinkyoku",
    english: "Post Office",
    example: "郵便局で手紙を出します。",
    exampleRomaji: "Yuubinkyoku de tegami o dashimasu.",
    translation: "I send a letter at the post office."
  },
  {
    japanese: "駅",
    hiragana: "えき",
    romaji: "Eki",
    english: "Station",
    example: "駅に着きました。",
    exampleRomaji: "Eki ni tsukimashita.",
    translation: "I arrived at the station."
  },
  {
    japanese: "空港",
    hiragana: "くうこう",
    romaji: "Kuukou",
    english: "Airport",
    example: "空港に行きます。",
    exampleRomaji: "Kuukou ni ikimasu.",
    translation: "I go to the airport."
  },
  {
    japanese: "ホテル",
    hiragana: "ほてる",
    romaji: "Hoteru",
    english: "Hotel",
    example: "ホテルを予約しました。",
    exampleRomaji: "Hoteru o yoyakushimashita.",
    translation: "I reserved a hotel."
  },
  {
    japanese: "レストラン",
    hiragana: "れすとらん",
    romaji: "Resutoran",
    english: "Restaurant",
    example: "レストランで食べます。",
    exampleRomaji: "Resutoran de tabemasu.",
    translation: "I eat at a restaurant."
  },
  {
    japanese: "喫茶店",
    hiragana: "きっさてん",
    romaji: "Kissaten",
    english: "Cafe",
    example: "喫茶店でコーヒーを飲みます。",
    exampleRomaji: "Kissaten de koohii o nomimasu.",
    translation: "I drink coffee at a cafe."
  },
  {
    japanese: "店",
    hiragana: "みせ",
    romaji: "Mise",
    english: "Shop",
    example: "この店で買います。",
    exampleRomaji: "Kono mise de kaimasu.",
    translation: "I buy at this shop."
  },
  {
    japanese: "スーパー",
    hiragana: "すーぱー",
    romaji: "Suupaa",
    english: "Supermarket",
    example: "スーパーで買い物します。",
    exampleRomaji: "Suupaa de kaimono shimasu.",
    translation: "I shop at the supermarket."
  },
  {
    japanese: "デパート",
    hiragana: "でぱーと",
    romaji: "Depaato",
    english: "Department Store",
    example: "デパートで服を買います。",
    exampleRomaji: "Depaato de fuku o kaimasu.",
    translation: "I buy clothes at the department store."
  },
  {
    japanese: "公園",
    hiragana: "こうえん",
    romaji: "Kouen",
    english: "Park",
    example: "公園で遊びます。",
    exampleRomaji: "Kouen de asobimasu.",
    translation: "I play at the park."
  },
  {
    japanese: "銭湯",
    hiragana: "せんとう",
    romaji: "Sentou",
    english: "Public Bath",
    example: "銭湯に行きます。",
    exampleRomaji: "Sentou ni ikimasu.",
    translation: "I go to the public bath."
  },
  {
    japanese: "映画館",
    hiragana: "えいがかん",
    romaji: "Eigakan",
    english: "Movie Theater",
    example: "映画館で映画を見ます。",
    exampleRomaji: "Eigakan de eiga o mimasu.",
    translation: "I watch a movie at the cinema."
  },
  {
    japanese: "美術館",
    hiragana: "びじゅつかん",
    romaji: "Bijutsukan",
    english: "Art Museum",
    example: "美術館に行きます。",
    exampleRomaji: "Bijutsukan ni ikimasu.",
    translation: "I go to the art museum."
  },
  {
    japanese: "博物館",
    hiragana: "はくぶつかん",
    romaji: "Hakubutsukan",
    english: "Museum",
    example: "博物館で勉強します。",
    exampleRomaji: "Hakubutsukan de benkyoushimasu.",
    translation: "I study at the museum."
  },
  {
    japanese: "動物園",
    hiragana: "どうぶつえん",
    romaji: "Doubutsuen",
    english: "Zoo",
    example: "動物園に行きます。",
    exampleRomaji: "Doubutsuen ni ikimasu.",
    translation: "I go to the zoo."
  },
  {
    japanese: "山",
    hiragana: "やま",
    romaji: "Yama",
    english: "Mountain",
    example: "山に登ります。",
    exampleRomaji: "Yama ni noborimasu.",
    translation: "I climb the mountain."
  },
  {
    japanese: "川",
    hiragana: "かわ",
    romaji: "Kawa",
    english: "River",
    example: "川で泳ぎます。",
    exampleRomaji: "Kawa de oyogimasu.",
    translation: "I swim in the river."
  },
  {
    japanese: "海",
    hiragana: "うみ",
    romaji: "Umi",
    english: "Sea",
    example: "海が遠いです。",
    exampleRomaji: "Umi ga tooi desu.",
    translation: "The sea is far."
  },
  {
    japanese: "天気",
    hiragana: "てんき",
    romaji: "Tenki",
    english: "Weather",
    example: "今日はいい天気です。",
    exampleRomaji: "Kyou wa ii tenki desu.",
    translation: "Today is good weather."
  },
  {
    japanese: "雨",
    hiragana: "あめ",
    romaji: "Ame",
    english: "Rain",
    example: "雨が降っています。",
    exampleRomaji: "Ame ga futteimasu.",
    translation: "It is raining."
  },
  {
    japanese: "雪",
    hiragana: "ゆき",
    romaji: "Yuki",
    english: "Snow",
    example: "雪が降っています。",
    exampleRomaji: "Yuki ga futteimasu.",
    translation: "It is snowing."
  },
  {
    japanese: "風",
    hiragana: "かぜ",
    romaji: "Kaze",
    english: "Wind",
    example: "風が強いです。",
    exampleRomaji: "Kaze ga tsuyoi desu.",
    translation: "The wind is strong."
  },
  {
    japanese: "空",
    hiragana: "そら",
    romaji: "Sora",
    english: "Sky",
    example: "空が青いです。",
    exampleRomaji: "Sora ga aoi desu.",
    translation: "The sky is blue."
  },
  {
    japanese: "星",
    hiragana: "ほし",
    romaji: "Hoshi",
    english: "Star",
    example: "星が綺麗です。",
    exampleRomaji: "Hoshi ga kirei desu.",
    translation: "The stars are beautiful."
  },
  {
    japanese: "太陽",
    hiragana: "たいよう",
    romaji: "Taiyou",
    english: "Sun",
    example: "太陽が出ています。",
    exampleRomaji: "Taiyou ga deteimasu.",
    translation: "The sun is out."
  },
  {
    japanese: "月",
    hiragana: "つき",
    romaji: "Tsuki",
    english: "Moon",
    example: "月が綺麗です。",
    exampleRomaji: "Tsuki ga kirei desu.",
    translation: "The moon is beautiful."
  },
  {
    japanese: "朝",
    hiragana: "あさ",
    romaji: "Asa",
    english: "Morning",
    example: "朝ごはんを食べます。",
    exampleRomaji: "Asagohan o tabemasu.",
    translation: "I eat breakfast."
  },
  {
    japanese: "昼",
    hiragana: "ひる",
    romaji: "Hiru",
    english: "Noon / Daytime",
    example: "昼ごはんを食べます。",
    exampleRomaji: "Hirugohan o tabemasu.",
    translation: "I eat lunch."
  },
  {
    japanese: "夜",
    hiragana: "よる",
    romaji: "Yoru",
    english: "Night",
    example: "夜は静かです。",
    exampleRomaji: "Yoru wa shizuka desu.",
    translation: "Night is quiet."
  },
  {
    japanese: "今晩",
    hiragana: "こんばん",
    romaji: "Konban",
    english: "This Evening / Tonight",
    example: "今晩映画を見ます。",
    exampleRomaji: "Konban eiga o mimasu.",
    translation: "I will watch a movie tonight."
  },
  {
    japanese: "毎朝",
    hiragana: "まいあさ",
    romaji: "Maiasa",
    english: "Every Morning",
    example: "毎朝走ります。",
    exampleRomaji: "Maiasa hashirimasu.",
    translation: "I run every morning."
  },
  {
    japanese: "毎晩",
    hiragana: "まいばん",
    romaji: "Maiban",
    english: "Every Night",
    example: "毎晩テレビを見ます。",
    exampleRomaji: "Maiban terebi o mimasu.",
    translation: "I watch TV every night."
  },
  {
    japanese: "今日",
    hiragana: "きょう",
    romaji: "Kyou",
    english: "Today",
    example: "今日は忙しいです。",
    exampleRomaji: "Kyou wa isogashii desu.",
    translation: "Today is busy."
  },
  {
    japanese: "明日",
    hiragana: "あした",
    romaji: "Ashita",
    english: "Tomorrow",
    example: "明日来ます。",
    exampleRomaji: "Ashita kimasu.",
    translation: "I will come tomorrow."
  },
  {
    japanese: "昨日",
    hiragana: "きのう",
    romaji: "Kinou",
    english: "Yesterday",
    example: "昨日雨でした。",
    exampleRomaji: "Kinou ame deshita.",
    translation: "It was rainy yesterday."
  },
  {
    japanese: "先月",
    hiragana: "せんげつ",
    romaji: "Sengetsu",
    english: "Last Month",
    example: "先月日本に行きました。",
    exampleRomaji: "Sengetsu nihon ni ikimashita.",
    translation: "I went to Japan last month."
  },
  {
    japanese: "今月",
    hiragana: "こんげつ",
    romaji: "Kongetsu",
    english: "This Month",
    example: "今月は忙しいです。",
    exampleRomaji: "Kongetsu wa isogashii desu.",
    translation: "This month is busy."
  },
  {
    japanese: "来月",
    hiragana: "らいげつ",
    romaji: "Raigetsu",
    english: "Next Month",
    example: "来月結婚します。",
    exampleRomaji: "Raigetsu kekkonshimasu.",
    translation: "I will get married next month."
  },
  {
    japanese: "去年",
    hiragana: "きょねん",
    romaji: "Kyonen",
    english: "Last Year",
    example: "去年大学を卒業しました。",
    exampleRomaji: "Kyonen daigaku o sotsugyoushimashita.",
    translation: "I graduated from university last year."
  },
  {
    japanese: "今年",
    hiragana: "ことし",
    romaji: "Kotoshi",
    english: "This Year",
    example: "今年日本に来ました。",
    exampleRomaji: "Kotoshi nihon ni kimashita.",
    translation: "I came to Japan this year."
  },
  {
    japanese: "来年",
    hiragana: "らいねん",
    romaji: "Rainen",
    english: "Next Year",
    example: "来年日本に行きます。",
    exampleRomaji: "Rainen nihon ni ikimasu.",
    translation: "I will go to Japan next year."
  },
  {
    japanese: "時間",
    hiragana: "じかん",
    romaji: "Jikan",
    english: "Time",
    example: "時間がありますか。",
    exampleRomaji: "Jikan ga arimasu ka.",
    translation: "Do you have time?"
  },
  {
    japanese: "時",
    hiragana: "とき",
    romaji: "Toki",
    english: "Time / When",
    example: "子供の時、東京に住んでいました。",
    exampleRomaji: "Kodomo no toki, Tokyo ni sundeimashita.",
    translation: "When I was a child, I lived in Tokyo."
  },
  {
    japanese: "分",
    hiragana: "ふん",
    romaji: "Fun",
    english: "Minute",
    example: "五分待ってください。",
    exampleRomaji: "Go-fun matte kudasai.",
    translation: "Please wait five minutes."
  },
  {
    japanese: "週間",
    hiragana: "しゅうかん",
    romaji: "Shuukan",
    english: "Week",
    example: "一週間前に来ました。",
    exampleRomaji: "Isshukan mae ni kimashita.",
    translation: "I came one week ago."
  },
  {
    japanese: "月曜日",
    hiragana: "げつようび",
    romaji: "Getsuyoubi",
    english: "Monday",
    example: "月曜日は忙しいです。",
    exampleRomaji: "Getsuyoubi wa isogashii desu.",
    translation: "Monday is busy."
  },
  {
    japanese: "火曜日",
    hiragana: "かようび",
    romaji: "Kayoubi",
    english: "Tuesday",
    example: "火曜日に会いましょう。",
    exampleRomaji: "Kayoubi ni aimashou.",
    translation: "Let's meet on Tuesday."
  },
  {
    japanese: "水曜日",
    hiragana: "すいようび",
    romaji: "Suiyoubi",
    english: "Wednesday",
    example: "水曜日は休みです。",
    exampleRomaji: "Suiyoubi wa yasumi desu.",
    translation: "Wednesday is my day off."
  },
  {
    japanese: "木曜日",
    hiragana: "もくようび",
    romaji: "Mokuyoubi",
    english: "Thursday",
    example: "木曜日にテストがあります。",
    exampleRomaji: "Mokuyoubi ni tesuto ga arimasu.",
    translation: "I have a test on Thursday."
  },
  {
    japanese: "金曜日",
    hiragana: "きんようび",
    romaji: "Kinyoubi",
    english: "Friday",
    example: "金曜日に映画を見ます。",
    exampleRomaji: "Kinyoubi ni eiga o mimasu.",
    translation: "I will watch a movie on Friday."
  },
  {
    japanese: "土曜日",
    hiragana: "どようび",
    romaji: "Doyoubi",
    english: "Saturday",
    example: "土曜日は友達と遊びます。",
    exampleRomaji: "Doyoubi wa tomodachi to asobimasu.",
    translation: "I play with friends on Saturday."
  },
  {
    japanese: "日曜日",
    hiragana: "にちようび",
    romaji: "Nichiyoubi",
    english: "Sunday",
    example: "日曜日は家で休みます。",
    exampleRomaji: "Nichiyoubi wa ie de yasumimasu.",
    translation: "I rest at home on Sunday."
  },
  {
    japanese: "誕生日",
    hiragana: "たんじょうび",
    romaji: "Tanjobi",
    english: "Birthday",
    example: "来週誕生日です。",
    exampleRomaji: "Raishuu tanjobi desu.",
    translation: "My birthday is next week."
  },
  {
    japanese: "休み",
    hiragana: "やすみ",
    romaji: "Yasumi",
    english: "Holiday / Day Off",
    example: "明日は休みです。",
    exampleRomaji: "Ashita wa yasumi desu.",
    translation: "Tomorrow is a day off."
  },
  {
    japanese: "夏休み",
    hiragana: "なつやすみ",
    romaji: "Natsuyasumi",
    english: "Summer Vacation",
    example: "夏休みに海に行きます。",
    exampleRomaji: "Natsuyasumi ni umi ni ikimasu.",
    translation: "I will go to the sea during summer vacation."
  },
  {
    japanese: "冬休み",
    hiragana: "ふゆやすみ",
    romaji: "Fuyuyasumi",
    english: "Winter Vacation",
    example: "冬休みは国に帰ります。",
    exampleRomaji: "Fuyuyasumi wa kuni ni kaerimasu.",
    translation: "I return to my country during winter vacation."
  },
  {
    japanese: "名前",
    hiragana: "なまえ",
    romaji: "Namae",
    english: "Name",
    example: "名前は何ですか。",
    exampleRomaji: "Namae wa nan desu ka.",
    translation: "What is your name?"
  },
  {
    japanese: "住所",
    hiragana: "じゅうしょ",
    romaji: "Juusho",
    english: "Address",
    example: "住所を教えてください。",
    exampleRomaji: "Juusho o oshiete kudasai.",
    translation: "Please tell me your address."
  },
  {
    japanese: "電話番号",
    hiragana: "でんわばんごう",
    romaji: "Denwabangou",
    english: "Phone Number",
    example: "電話番号を教えてください。",
    exampleRomaji: "Denwabangou o oshiete kudasai.",
    translation: "Please tell me your phone number."
  },
  {
    japanese: "地図",
    hiragana: "ちず",
    romaji: "Chizu",
    english: "Map",
    example: "地図を見てください。",
    exampleRomaji: "Chizu o mite kudasai.",
    translation: "Please look at the map."
  },
  {
    japanese: "国",
    hiragana: "くに",
    romaji: "Kuni",
    english: "Country",
    example: "私の国はインドです。",
    exampleRomaji: "Watashi no kuni wa indo desu.",
    translation: "My country is India."
  },
  {
    japanese: "日本",
    hiragana: "にほん",
    romaji: "Nihon",
    english: "Japan",
    example: "日本に来ました。",
    exampleRomaji: "Nihon ni kimashita.",
    translation: "I came to Japan."
  },
  {
    japanese: "世界",
    hiragana: "せかい",
    romaji: "Sekai",
    english: "World",
    example: "世界中を旅行したいです。",
    exampleRomaji: "Sekaijuu o ryokoushitai desu.",
    translation: "I want to travel around the world."
  },
  {
    japanese: "町",
    hiragana: "まち",
    romaji: "Machi",
    english: "Town / City",
    example: "この町に住んでいます。",
    exampleRomaji: "Kono machi ni sundeimasu.",
    translation: "I live in this town."
  },
  {
    japanese: "道",
    hiragana: "みち",
    romaji: "Michi",
    english: "Road / Street",
    example: "この道をまっすぐ行ってください。",
    exampleRomaji: "Kono michi o massugu itte kudasai.",
    translation: "Please go straight along this road."
  },
  {
    japanese: "橋",
    hiragana: "はし",
    romaji: "Hashi2",
    english: "Bridge",
    example: "橋を渡ります。",
    exampleRomaji: "Hashi o watarimasu.",
    translation: "I cross the bridge."
  },
  {
    japanese: "玄関",
    hiragana: "げんかん",
    romaji: "Genkan",
    english: "Entrance",
    example: "玄関で靴を脱ぎます。",
    exampleRomaji: "Genkan de kutsu o nugimasu.",
    translation: "I take off my shoes at the entrance."
  },
  {
    japanese: "部屋",
    hiragana: "へや",
    romaji: "Heya",
    english: "Room",
    example: "部屋が広いです。",
    exampleRomaji: "Heya ga hiroi desu.",
    translation: "The room is spacious."
  },
  {
    japanese: "台所",
    hiragana: "だいどころ",
    romaji: "Daidokoro",
    english: "Kitchen",
    example: "台所で料理を作ります。",
    exampleRomaji: "Daidokoro de ryouri o tsukurimasu.",
    translation: "I cook in the kitchen."
  },
  {
    japanese: "風呂",
    hiragana: "ふろ",
    romaji: "Furo",
    english: "Bath",
    example: "風呂に入ります。",
    exampleRomaji: "Furo ni hairimasu.",
    translation: "I take a bath."
  },
  {
    japanese: "庭",
    hiragana: "にわ",
    romaji: "Niwa",
    english: "Garden",
    example: "庭に花があります。",
    exampleRomaji: "Niwa ni hana ga arimasu.",
    translation: "There are flowers in the garden."
  },
  {
    japanese: "階段",
    hiragana: "かいだん",
    romaji: "Kaidan",
    english: "Stairs",
    example: "階段を上がります。",
    exampleRomaji: "Kaidan o agarimasu.",
    translation: "I go up the stairs."
  },
  {
    japanese: "窓",
    hiragana: "まど",
    romaji: "Mado",
    english: "Window",
    example: "窓を開けます。",
    exampleRomaji: "Mado o akemasu.",
    translation: "I open the window."
  },
  {
    japanese: "ドア",
    hiragana: "どあ",
    romaji: "Doa",
    english: "Door",
    example: "ドアを閉めます。",
    exampleRomaji: "Doa o shimemasu.",
    translation: "I close the door."
  },
  {
    japanese: "鍵",
    hiragana: "かぎ",
    romaji: "Kagi",
    english: "Key",
    example: "鍵を探しています。",
    exampleRomaji: "Kagi o sagashiteimasu.",
    translation: "I am looking for my key."
  },
  {
    japanese: "電気",
    hiragana: "でんき",
    romaji: "Denki",
    english: "Electricity / Light",
    example: "電気をつけます。",
    exampleRomaji: "Denki o tsukemasu.",
    translation: "I turn on the light."
  },
  {
    japanese: "冷蔵庫",
    hiragana: "れいぞうこ",
    romaji: "Reizouko",
    english: "Refrigerator",
    example: "冷蔵庫に牛乳があります。",
    exampleRomaji: "Reizouko ni gyuunyuu ga arimasu.",
    translation: "There is milk in the refrigerator."
  },
  {
    japanese: "洗濯機",
    hiragana: "せんたくき",
    romaji: "Sentakuki",
    english: "Washing Machine",
    example: "洗濯機で服を洗います。",
    exampleRomaji: "Sentakuki de fuku o araimasu.",
    translation: "I wash clothes with the washing machine."
  },
  {
    japanese: "エアコン",
    hiragana: "えあこん",
    romaji: "Eakon",
    english: "Air Conditioner",
    example: "エアコンをつけます。",
    exampleRomaji: "Eakon o tsukemasu.",
    translation: "I turn on the air conditioner."
  },
  {
    japanese: "テレビ",
    hiragana: "てれび",
    romaji: "Terebi",
    english: "Television",
    example: "テレビを見ます。",
    exampleRomaji: "Terebi o mimasu.",
    translation: "I watch TV."
  },
  {
    japanese: "コンピューター",
    hiragana: "こんぴゅーたー",
    romaji: "Konpyuutaa",
    english: "Computer",
    example: "コンピューターで仕事をします。",
    exampleRomaji: "Konpyuutaa de shigoto o shimasu.",
    translation: "I work on the computer."
  },
  {
    japanese: "携帯電話",
    hiragana: "けいたいでんわ",
    romaji: "Keitaidenwa",
    english: "Mobile Phone",
    example: "携帯電話を使います。",
    exampleRomaji: "Keitaidenwa o tsukaimasu.",
    translation: "I use a mobile phone."
  },
  {
    japanese: "電池",
    hiragana: "でんち",
    romaji: "Denchi",
    english: "Battery",
    example: "電池を買います。",
    exampleRomaji: "Denchi o kaimasu.",
    translation: "I buy batteries."
  },
  {
    japanese: "本",
    hiragana: "ほん",
    romaji: "Hon",
    english: "Book",
    example: "本を読みます。",
    exampleRomaji: "Hon o yomimasu.",
    translation: "I read a book."
  },
  {
    japanese: "雑誌",
    hiragana: "ざっし",
    romaji: "Zasshi",
    english: "Magazine",
    example: "雑誌を読んでいます。",
    exampleRomaji: "Zasshi o yondeimasu.",
    translation: "I am reading a magazine."
  },
  {
    japanese: "新聞",
    hiragana: "しんぶん",
    romaji: "Shinbun",
    english: "Newspaper",
    example: "毎朝新聞を読みます。",
    exampleRomaji: "Maiasa shinbun o yomimasu.",
    translation: "I read the newspaper every morning."
  },
  {
    japanese: "手紙",
    hiragana: "てがみ",
    romaji: "Tegami",
    english: "Letter",
    example: "手紙を書きます。",
    exampleRomaji: "Tegami o kakimasu.",
    translation: "I write a letter."
  },
  {
    japanese: "メール",
    hiragana: "めーる",
    romaji: "Meeru",
    english: "Email",
    example: "メールを送ります。",
    exampleRomaji: "Meeru o okurimasu.",
    translation: "I send an email."
  },
  {
    japanese: "写真",
    hiragana: "しゃしん",
    romaji: "Shashin",
    english: "Photo",
    example: "写真を取ります。",
    exampleRomaji: "Shashin o torimasu.",
    translation: "I take a photo."
  },
  {
    japanese: "絵",
    hiragana: "え",
    romaji: "E",
    english: "Picture / Painting",
    example: "絵が上手です。",
    exampleRomaji: "E ga jouzu desu.",
    translation: "I am good at drawing."
  },
  {
    japanese: "音楽",
    hiragana: "おんがく",
    romaji: "Ongaku",
    english: "Music",
    example: "音楽を聞きます。",
    exampleRomaji: "Ongaku o kikimasu.",
    translation: "I listen to music."
  },
  {
    japanese: "映画",
    hiragana: "えいが",
    romaji: "Eiga",
    english: "Movie",
    example: "映画を見ます。",
    exampleRomaji: "Eiga o mimasu.",
    translation: "I watch a movie."
  },
  {
    japanese: "スポーツ",
    hiragana: "すぽーつ",
    romaji: "Supootsu",
    english: "Sports",
    example: "スポーツが好きです。",
    exampleRomaji: "Supootsu ga suki desu.",
    translation: "I like sports."
  },
  {
    japanese: "サッカー",
    hiragana: "さっかー",
    romaji: "Sakkaa",
    english: "Soccer / Football",
    example: "サッカーをします。",
    exampleRomaji: "Sakkaa o shimasu.",
    translation: "I play soccer."
  },
  {
    japanese: "テニス",
    hiragana: "てにす",
    romaji: "Tenisu",
    english: "Tennis",
    example: "テニスをします。",
    exampleRomaji: "Tenisu o shimasu.",
    translation: "I play tennis."
  },
  {
    japanese: "料理",
    hiragana: "りょうり",
    romaji: "Ryouri",
    english: "Cooking / Dish",
    example: "料理を作ります。",
    exampleRomaji: "Ryouri o tsukurimasu.",
    translation: "I cook food."
  },
  {
    japanese: "食事",
    hiragana: "しょくじ",
    romaji: "Shokuji",
    english: "Meal",
    example: "食事をしましょう。",
    exampleRomaji: "Shokuji o shimashou.",
    translation: "Let's have a meal."
  },
  {
    japanese: "朝ごはん",
    hiragana: "あさごはん",
    romaji: "Asagohan",
    english: "Breakfast",
    example: "朝ごはんを食べます。",
    exampleRomaji: "Asagohan o tabemasu.",
    translation: "I eat breakfast."
  },
  {
    japanese: "昼ごはん",
    hiragana: "ひるごはん",
    romaji: "Hirugohan",
    english: "Lunch",
    example: "昼ごはんを食べました。",
    exampleRomaji: "Hirugohan o tabemashita.",
    translation: "I ate lunch."
  },
  {
    japanese: "晩ごはん",
    hiragana: "ばんごはん",
    romaji: "Bangohan",
    english: "Dinner",
    example: "晩ごはんを作ります。",
    exampleRomaji: "Bangohan o tsukurimasu.",
    translation: "I make dinner."
  },
  {
    japanese: "飲み物",
    hiragana: "のみもの",
    romaji: "Nomimono",
    english: "Drink",
    example: "飲み物をください。",
    exampleRomaji: "Nomimono o kudasai.",
    translation: "Please give me a drink."
  },
  {
    japanese: "食べ物",
    hiragana: "たべもの",
    romaji: "Tabemono",
    english: "Food",
    example: "食べ物を買います。",
    exampleRomaji: "Tabemono o kaimasu.",
    translation: "I buy food."
  },
  {
    japanese: "果物",
    hiragana: "くだもの",
    romaji: "Kudamono",
    english: "Fruit",
    example: "果物が好きです。",
    exampleRomaji: "Kudamono ga suki desu.",
    translation: "I like fruit."
  },
  {
    japanese: "野菜",
    hiragana: "やさい",
    romaji: "Yasai",
    english: "Vegetable",
    example: "野菜を食べます。",
    exampleRomaji: "Yasai o tabemasu.",
    translation: "I eat vegetables."
  },
  {
    japanese: "肉",
    hiragana: "にく",
    romaji: "Niku",
    english: "Meat",
    example: "肉が好きです。",
    exampleRomaji: "Niku ga suki desu.",
    translation: "I like meat."
  },
  {
    japanese: "魚",
    hiragana: "さかな",
    romaji: "Sakana",
    english: "Fish",
    example: "魚を食べます。",
    exampleRomaji: "Sakana o tabemasu.",
    translation: "I eat fish."
  },
  {
    japanese: "米",
    hiragana: "こめ",
    romaji: "Kome",
    english: "Rice (uncooked)",
    example: "米を買います。",
    exampleRomaji: "Kome o kaimasu.",
    translation: "I buy rice."
  },
  {
    japanese: "ご飯",
    hiragana: "ごはん",
    romaji: "Gohan",
    english: "Rice / Meal",
    example: "ご飯を食べます。",
    exampleRomaji: "Gohan o tabemasu.",
    translation: "I eat rice."
  },
  {
    japanese: "パン",
    hiragana: "ぱん",
    romaji: "Pan",
    english: "Bread",
    example: "パンを食べます。",
    exampleRomaji: "Pan o tabemasu.",
    translation: "I eat bread."
  },
  {
    japanese: "卵",
    hiragana: "たまご",
    romaji: "Tamago",
    english: "Egg",
    example: "卵を買います。",
    exampleRomaji: "Tamago o kaimasu.",
    translation: "I buy eggs."
  },
  {
    japanese: "牛乳",
    hiragana: "ぎゅうにゅう",
    romaji: "Gyuunyuu",
    english: "Milk",
    example: "牛乳を飲みます。",
    exampleRomaji: "Gyuunyuu o nomimasu.",
    translation: "I drink milk."
  },
  {
    japanese: "ジュース",
    hiragana: "じゅーす",
    romaji: "Juusu",
    english: "Juice",
    example: "ジュースを飲みます。",
    exampleRomaji: "Juusu o nomimasu.",
    translation: "I drink juice."
  },
  {
    japanese: "お茶",
    hiragana: "おちゃ",
    romaji: "Ocha",
    english: "Tea",
    example: "お茶を飲みます。",
    exampleRomaji: "Ocha o nomimasu.",
    translation: "I drink tea."
  },
  {
    japanese: "コーヒー",
    hiragana: "こーひー",
    romaji: "Koohii",
    english: "Coffee",
    example: "コーヒーを飲みます。",
    exampleRomaji: "Koohii o nomimasu.",
    translation: "I drink coffee."
  },
  {
    japanese: "お酒",
    hiragana: "おさけ",
    romaji: "Osake",
    english: "Alcohol / Sake",
    example: "お酒を飲みません。",
    exampleRomaji: "Osake o nomimasen.",
    translation: "I don't drink alcohol."
  },
  {
    japanese: "ビール",
    hiragana: "びーる",
    romaji: "Biiru",
    english: "Beer",
    example: "ビールを飲みます。",
    exampleRomaji: "Biiru o nomimasu.",
    translation: "I drink beer."
  },
  {
    japanese: "ワイン",
    hiragana: "わいん",
    romaji: "Wain",
    english: "Wine",
    example: "ワインを買います。",
    exampleRomaji: "Wain o kaimasu.",
    translation: "I buy wine."
  },
  {
    japanese: "水",
    hiragana: "みず",
    romaji: "Mizu",
    english: "Water",
    example: "水を飲みます。",
    exampleRomaji: "Mizu o nomimasu.",
    translation: "I drink water."
  },
  {
    japanese: "お金",
    hiragana: "おかね",
    romaji: "Okane",
    english: "Money",
    example: "お金がないです。",
    exampleRomaji: "Okane ga nai desu.",
    translation: "I have no money."
  },
  {
    japanese: "財布",
    hiragana: "さいふ",
    romaji: "Saifu",
    english: "Wallet",
    example: "財布を落としました。",
    exampleRomaji: "Saifu o otoshimashita.",
    translation: "I dropped my wallet."
  },
  {
    japanese: "傘",
    hiragana: "かさ",
    romaji: "Kasa",
    english: "Umbrella",
    example: "傘を持っています。",
    exampleRomaji: "Kasa o motteimasu.",
    translation: "I have an umbrella."
  },
  {
    japanese: "かばん",
    hiragana: "かばん",
    romaji: "Kaban",
    english: "Bag",
    example: "かばんが重いです。",
    exampleRomaji: "Kaban ga omoi desu.",
    translation: "The bag is heavy."
  },
  {
    japanese: "時計",
    hiragana: "とけい",
    romaji: "Tokei",
    english: "Clock / Watch",
    example: "時計を直します。",
    exampleRomaji: "Tokei o naoshimasu.",
    translation: "I fix the clock."
  },
  {
    japanese: "眼鏡",
    hiragana: "めがね",
    romaji: "Megane",
    english: "Glasses",
    example: "眼鏡をかけています。",
    exampleRomaji: "Megane o kaketeimasu.",
    translation: "I wear glasses."
  },
  {
    japanese: "服",
    hiragana: "ふく",
    romaji: "Fuku",
    english: "Clothes",
    example: "服を買います。",
    exampleRomaji: "Fuku o kaimasu.",
    translation: "I buy clothes."
  },
  {
    japanese: "コート",
    hiragana: "こーと",
    romaji: "Kooto",
    english: "Coat",
    example: "コートを着ます。",
    exampleRomaji: "Kooto o kimasu.",
    translation: "I wear a coat."
  },
  {
    japanese: "靴",
    hiragana: "くつ",
    romaji: "Kutsu",
    english: "Shoes",
    example: "靴を脱いでください。",
    exampleRomaji: "Kutsu o nuide kudasai.",
    translation: "Please take off your shoes."
  },
  {
    japanese: "シャツ",
    hiragana: "しゃつ",
    romaji: "Shatsu",
    english: "Shirt",
    example: "新しいシャツを買いました。",
    exampleRomaji: "Atarashii shatsu o kaimashita.",
    translation: "I bought a new shirt."
  },
  {
    japanese: "ズボン",
    hiragana: "ずぼん",
    romaji: "Zubon",
    english: "Pants / Trousers",
    example: "黒いズボンを買います。",
    exampleRomaji: "Kuroi zubon o kaimasu.",
    translation: "I buy black pants."
  },
  {
    japanese: "帽子",
    hiragana: "ぼうし",
    romaji: "Boushi",
    english: "Hat",
    example: "帽子を買います。",
    exampleRomaji: "Boushi o kaimasu.",
    translation: "I buy a hat."
  },
  {
    japanese: "車",
    hiragana: "くるま",
    romaji: "Kuruma",
    english: "Car",
    example: "車を運転します。",
    exampleRomaji: "Kuruma o untenshimasu.",
    translation: "I drive a car."
  },
  {
    japanese: "自転車",
    hiragana: "じてんしゃ",
    romaji: "Jitensha",
    english: "Bicycle",
    example: "自転車で学校に行きます。",
    exampleRomaji: "Jitensha de gakkou ni ikimasu.",
    translation: "I go to school by bicycle."
  },
  {
    japanese: "電車",
    hiragana: "でんしゃ",
    romaji: "Densha",
    english: "Train",
    example: "電車で行きます。",
    exampleRomaji: "Densha de ikimasu.",
    translation: "I go by train."
  },
  {
    japanese: "バス",
    hiragana: "ばす",
    romaji: "Basu",
    english: "Bus",
    example: "バスに乗ります。",
    exampleRomaji: "Basu ni norimasu.",
    translation: "I get on the bus."
  },
  {
    japanese: "タクシー",
    hiragana: "たくしー",
    romaji: "Takushii",
    english: "Taxi",
    example: "タクシーで帰ります。",
    exampleRomaji: "Takushii de kaerimasu.",
    translation: "I return by taxi."
  },
  {
    japanese: "飛行機",
    hiragana: "ひこうき",
    romaji: "Hikouki",
    english: "Airplane",
    example: "飛行機で日本に来ました。",
    exampleRomaji: "Hikouki de nihon ni kimashita.",
    translation: "I came to Japan by airplane."
  },
  {
    japanese: "船",
    hiragana: "ふね",
    romaji: "Fune",
    english: "Ship / Boat",
    example: "船で旅行します。",
    exampleRomaji: "Fune de ryokoushimasu.",
    translation: "I travel by ship."
  },
  {
    japanese: "新幹線",
    hiragana: "しんかんせん",
    romaji: "Shinkansen",
    english: "Bullet Train",
    example: "新幹線で東京に行きます。",
    exampleRomaji: "Shinkansen de Tokyo ni ikimasu.",
    translation: "I go to Tokyo by Shinkansen."
  },
  {
    japanese: "切符",
    hiragana: "きっぷ",
    romaji: "Kippu",
    english: "Ticket",
    example: "切符を買います。",
    exampleRomaji: "Kippu o kaimasu.",
    translation: "I buy a ticket."
  },
  {
    japanese: "運転免許",
    hiragana: "うんてんめんきょ",
    romaji: "Untenmenkyo",
    english: "Driver's License",
    example: "運転免許を持っています。",
    exampleRomaji: "Untenmenkyo o motteimasu.",
    translation: "I have a driver's license."
  },
  {
    japanese: "仕事",
    hiragana: "しごと",
    romaji: "Shigoto",
    english: "Work",
    example: "仕事が忙しいです。",
    exampleRomaji: "Shigoto ga isogashii desu.",
    translation: "Work is busy."
  },
  {
    japanese: "会議",
    hiragana: "かいぎ",
    romaji: "Kaigi",
    english: "Meeting",
    example: "会議が始まります。",
    exampleRomaji: "Kaigi ga hajimarimasu.",
    translation: "The meeting begins."
  },
  {
    japanese: "授業",
    hiragana: "じゅぎょう",
    romaji: "Jugyou",
    english: "Class / Lesson",
    example: "授業が終わりました。",
    exampleRomaji: "Jugyou ga owarimashita.",
    translation: "Class has ended."
  },
  {
    japanese: "試験",
    hiragana: "しけん",
    romaji: "Shiken",
    english: "Exam",
    example: "来週試験があります。",
    exampleRomaji: "Raishuu shiken ga arimasu.",
    translation: "I have an exam next week."
  },
  {
    japanese: "テスト",
    hiragana: "てすと",
    romaji: "Tesuto",
    english: "Test",
    example: "明日テストがあります。",
    exampleRomaji: "Ashita tesuto ga arimasu.",
    translation: "I have a test tomorrow."
  },
  {
    japanese: "問題",
    hiragana: "もんだい",
    romaji: "Mondai",
    english: "Problem / Question",
    example: "問題を解きます。",
    exampleRomaji: "Mondai o tokimasu.",
    translation: "I solve the problem."
  },
  {
    japanese: "答え",
    hiragana: "こたえ",
    romaji: "Kotae",
    english: "Answer",
    example: "答えを教えてください。",
    exampleRomaji: "Kotae o oshiete kudasai.",
    translation: "Please tell me the answer."
  },
  {
    japanese: "質問",
    hiragana: "しつもん",
    romaji: "Shitsumon",
    english: "Question",
    example: "質問があります。",
    exampleRomaji: "Shitsumon ga arimasu.",
    translation: "I have a question."
  },
  {
    japanese: "宿題",
    hiragana: "しゅくだい",
    romaji: "Shukudai",
    english: "Homework",
    example: "宿題をしました。",
    exampleRomaji: "Shukudai o shimashita.",
    translation: "I did my homework."
  },
  {
    japanese: "漢字",
    hiragana: "かんじ",
    romaji: "Kanji",
    english: "Kanji",
    example: "漢字は難しいです。",
    exampleRomaji: "Kanji wa muzukashii desu.",
    translation: "Kanji is difficult."
  },
  {
    japanese: "単語",
    hiragana: "たんご",
    romaji: "Tango",
    english: "Vocabulary / Word",
    example: "単語を覚えます。",
    exampleRomaji: "Tango o oboemasu.",
    translation: "I memorize vocabulary."
  },
  {
    japanese: "文法",
    hiragana: "ぶんぽう",
    romaji: "Bunpou",
    english: "Grammar",
    example: "文法を勉強します。",
    exampleRomaji: "Bunpou o benkyoushimasu.",
    translation: "I study grammar."
  },
  {
    japanese: "発音",
    hiragana: "はつおん",
    romaji: "Hatsuon",
    english: "Pronunciation",
    example: "発音が難しいです。",
    exampleRomaji: "Hatsuon ga muzukashii desu.",
    translation: "Pronunciation is difficult."
  },
  {
    japanese: "意味",
    hiragana: "いみ",
    romaji: "Imi",
    english: "Meaning",
    example: "この言葉の意味は何ですか。",
    exampleRomaji: "Kono kotoba no imi wa nan desu ka.",
    translation: "What is the meaning of this word?"
  },
  {
    japanese: "言葉",
    hiragana: "ことば",
    romaji: "Kotoba",
    english: "Word / Language",
    example: "新しい言葉を覚えます。",
    exampleRomaji: "Atarashii kotoba o oboemasu.",
    translation: "I learn new words."
  },
  {
    japanese: "語彙",
    hiragana: "ごい",
    romaji: "Goi",
    english: "Vocabulary",
    example: "語彙を増やしたいです。",
    exampleRomaji: "Goi o fuyashitai desu.",
    translation: "I want to increase my vocabulary."
  },
  {
    japanese: "会話",
    hiragana: "かいわ",
    romaji: "Kaiwa",
    english: "Conversation",
    example: "会話を練習します。",
    exampleRomaji: "Kaiwa o renshuushimasu.",
    translation: "I practice conversation."
  },
  {
    japanese: "作文",
    hiragana: "さくぶん",
    romaji: "Sakubun",
    english: "Essay / Composition",
    example: "作文を書きます。",
    exampleRomaji: "Sakubun o kakimasu.",
    translation: "I write a composition."
  },
  {
    japanese: "物語",
    hiragana: "ものがたり",
    romaji: "Monogatari",
    english: "Story",
    example: "面白い物語です。",
    exampleRomaji: "Omoshiroi monogatari desu.",
    translation: "It is an interesting story."
  },
  {
    japanese: "体",
    hiragana: "からだ",
    romaji: "Karada",
    english: "Body",
    example: "体が丈夫です。",
    exampleRomaji: "Karada ga joubu desu.",
    translation: "My body is healthy."
  },
  {
    japanese: "頭",
    hiragana: "あたま",
    romaji: "Atama",
    english: "Head",
    example: "頭が痛いです。",
    exampleRomaji: "Atama ga itai desu.",
    translation: "I have a headache."
  },
  {
    japanese: "顔",
    hiragana: "かお",
    romaji: "Kao",
    english: "Face",
    example: "顔を洗います。",
    exampleRomaji: "Kao o araimasu.",
    translation: "I wash my face."
  },
  {
    japanese: "目",
    hiragana: "め",
    romaji: "Me",
    english: "Eye",
    example: "目が悪いです。",
    exampleRomaji: "Me ga warui desu.",
    translation: "My eyesight is bad."
  },
  {
    japanese: "耳",
    hiragana: "みみ",
    romaji: "Mimi",
    english: "Ear",
    example: "耳が痛いです。",
    exampleRomaji: "Mimi ga itai desu.",
    translation: "My ear hurts."
  },
  {
    japanese: "口",
    hiragana: "くち",
    romaji: "Kuchi",
    english: "Mouth",
    example: "口を開けてください。",
    exampleRomaji: "Kuchi o akete kudasai.",
    translation: "Please open your mouth."
  },
  {
    japanese: "手",
    hiragana: "て",
    romaji: "Te",
    english: "Hand",
    example: "手を洗います。",
    exampleRomaji: "Te o araimasu.",
    translation: "I wash my hands."
  },
  {
    japanese: "足",
    hiragana: "あし",
    romaji: "Ashi",
    english: "Foot / Leg",
    example: "足が痛いです。",
    exampleRomaji: "Ashi ga itai desu.",
    translation: "My leg hurts."
  },
  {
    japanese: "背中",
    hiragana: "せなか",
    romaji: "Senaka",
    english: "Back",
    example: "背中が痛いです。",
    exampleRomaji: "Senaka ga itai desu.",
    translation: "My back hurts."
  },
  {
    japanese: "病気",
    hiragana: "びょうき",
    romaji: "Byouki",
    english: "Illness",
    example: "病気になりました。",
    exampleRomaji: "Byouki ni narimashita.",
    translation: "I got sick."
  },
  {
    japanese: "薬",
    hiragana: "くすり",
    romaji: "Kusuri",
    english: "Medicine",
    example: "薬を飲みます。",
    exampleRomaji: "Kusuri o nomimasu.",
    translation: "I take medicine."
  },
  {
    japanese: "病院",
    hiragana: "びょういん",
    romaji: "Byouin2",
    english: "Hospital",
    example: "病院に行きます。",
    exampleRomaji: "Byouin ni ikimasu.",
    translation: "I go to the hospital."
  },
  {
    japanese: "花粉症",
    hiragana: "かふんしょう",
    romaji: "Kafunshou",
    english: "Hay Fever",
    example: "花粉症です。",
    exampleRomaji: "Kafunshou desu.",
    translation: "I have hay fever."
  },
  {
    japanese: "生活",
    hiragana: "せいかつ",
    romaji: "Seikatsu",
    english: "Life / Living",
    example: "日本の生活に慣れました。",
    exampleRomaji: "Nihon no seikatsu ni naremashita.",
    translation: "I got used to life in Japan."
  },
  {
    japanese: "習慣",
    hiragana: "しゅうかん",
    romaji: "Shuukan2",
    english: "Custom / Habit",
    example: "日本の習慣です。",
    exampleRomaji: "Nihon no shuukan desu.",
    translation: "It is a Japanese custom."
  },
  {
    japanese: "経験",
    hiragana: "けいけん",
    romaji: "Keiken",
    english: "Experience",
    example: "経験があります。",
    exampleRomaji: "Keiken ga arimasu.",
    translation: "I have experience."
  },
  {
    japanese: "計画",
    hiragana: "けいかく",
    romaji: "Keikaku",
    english: "Plan",
    example: "計画を立てます。",
    exampleRomaji: "Keikaku o tatemasu.",
    translation: "I make a plan."
  },
  {
    japanese: "希望",
    hiragana: "きぼう",
    romaji: "Kibou",
    english: "Hope / Wish",
    example: "希望があります。",
    exampleRomaji: "Kibou ga arimasu.",
    translation: "I have a hope."
  },
  {
    japanese: "夢",
    hiragana: "ゆめ",
    romaji: "Yume",
    english: "Dream",
    example: "夢を見ました。",
    exampleRomaji: "Yume o mimashita.",
    translation: "I had a dream."
  },
  {
    japanese: "目標",
    hiragana: "もくひょう",
    romaji: "Mokuhyou",
    english: "Goal",
    example: "目標を達成します。",
    exampleRomaji: "Mokuhyou o tasseishimasu.",
    translation: "I achieve my goal."
  },
  {
    japanese: "約束",
    hiragana: "やくそく",
    romaji: "Yakusoku",
    english: "Promise / Appointment",
    example: "約束を守ります。",
    exampleRomaji: "Yakusoku o mamorimasu.",
    translation: "I keep my promise."
  },
  {
    japanese: "招待",
    hiragana: "しょうたい",
    romaji: "Shoutai",
    english: "Invitation",
    example: "パーティーの招待を受けました。",
    exampleRomaji: "Paatii no shoutai o ukemashita.",
    translation: "I received a party invitation."
  },
  {
    japanese: "事故",
    hiragana: "じこ",
    romaji: "Jiko",
    english: "Accident",
    example: "交通事故がありました。",
    exampleRomaji: "Koutsuu jiko ga arimashita.",
    translation: "There was a traffic accident."
  },
  {
    japanese: "地震",
    hiragana: "じしん",
    romaji: "Jishin",
    english: "Earthquake",
    example: "地震がありました。",
    exampleRomaji: "Jishin ga arimashita.",
    translation: "There was an earthquake."
  },
  {
    japanese: "火事",
    hiragana: "かじ",
    romaji: "Kaji",
    english: "Fire",
    example: "火事が起こりました。",
    exampleRomaji: "Kaji ga okorimashita.",
    translation: "A fire broke out."
  },
  {
    japanese: "危険",
    hiragana: "きけん",
    romaji: "Kiken",
    english: "Danger",
    example: "危険です。",
    exampleRomaji: "Kiken desu.",
    translation: "It is dangerous."
  },
  {
    japanese: "安全",
    hiragana: "あんぜん",
    romaji: "Anzen",
    english: "Safety",
    example: "安全です。",
    exampleRomaji: "Anzen desu.",
    translation: "It is safe."
  },
  {
    japanese: "注意",
    hiragana: "ちゅうい",
    romaji: "Chuui",
    english: "Caution / Attention",
    example: "注意してください。",
    exampleRomaji: "Chuui shite kudasai.",
    translation: "Please be careful."
  },
  {
    japanese: "足りる",
    hiragana: "たりる",
    romaji: "Tariru",
    english: "To Be Enough",
    example: "お金が足りません。",
    exampleRomaji: "Okane ga tarimasen.",
    translation: "I don't have enough money."
  },
  {
    japanese: "必要",
    hiragana: "ひつよう",
    romaji: "Hitsuyou",
    english: "Necessary",
    example: "パスポートが必要です。",
    exampleRomaji: "Pasupooto ga hitsuyou desu.",
    translation: "A passport is necessary."
  },
  {
    japanese: "大切な",
    hiragana: "たいせつな",
    romaji: "Taisetsu na",
    english: "Important",
    example: "大切な本です。",
    exampleRomaji: "Taisetsu na hon desu.",
    translation: "It is an important book."
  },
  {
    japanese: "大丈夫な",
    hiragana: "だいじょうぶな",
    romaji: "Daijoubu na",
    english: "Okay / Fine",
    example: "大丈夫ですか。",
    exampleRomaji: "Daijoubu desu ka.",
    translation: "Are you okay?"
  },
  {
    japanese: "駄目な",
    hiragana: "だめな",
    romaji: "Dame na",
    english: "No Good",
    example: "ここに駐車は駄目です。",
    exampleRomaji: "Koko ni chuusha wa dame desu.",
    translation: "Parking here is not allowed."
  },
  {
    japanese: "同じ",
    hiragana: "おなじ",
    romaji: "Onaji",
    english: "Same",
    example: "同じ本です。",
    exampleRomaji: "Onaji hon desu.",
    translation: "It is the same book."
  },
  {
    japanese: "違う",
    hiragana: "ちがう",
    romaji: "Chigau",
    english: "Different / Wrong",
    example: "それは違います。",
    exampleRomaji: "Sore wa chigaimasu.",
    translation: "That is different."
  },
  {
    japanese: "特別な",
    hiragana: "とくべつな",
    romaji: "Tokubetsu na",
    english: "Special",
    example: "特別な日です。",
    exampleRomaji: "Tokubetsu na hi desu.",
    translation: "It is a special day."
  },
  {
    japanese: "普通の",
    hiragana: "ふつうの",
    romaji: "Futsuu no",
    english: "Normal / Ordinary",
    example: "普通の日です。",
    exampleRomaji: "Futsuu no hi desu.",
    translation: "It is an ordinary day."
  },
  {
    japanese: "他の",
    hiragana: "ほかの",
    romaji: "Hoka no",
    english: "Other",
    example: "他の本をください。",
    exampleRomaji: "Hoka no hon o kudasai.",
    translation: "Please give me another book."
  },
  {
    japanese: "色々な",
    hiragana: "いろいろな",
    romaji: "Iroiro na",
    english: "Various",
    example: "色々な本があります。",
    exampleRomaji: "Iroiro na hon ga arimasu.",
    translation: "There are various books."
  },
  {
    japanese: "確かな",
    hiragana: "たしかな",
    romaji: "Tashika na",
    english: "Certain",
    example: "確かな情報です。",
    exampleRomaji: "Tashika na jouhou desu.",
    translation: "It is reliable information."
  },
  {
    japanese: "本当に",
    hiragana: "ほんとうに",
    romaji: "Hontou ni",
    english: "Really / Truly",
    example: "本当に嬉しいです。",
    exampleRomaji: "Hontou ni ureshii desu.",
    translation: "I am really happy."
  },
  {
    japanese: "特に",
    hiragana: "とくに",
    romaji: "Tokuni",
    english: "Especially",
    example: "特に好きな食べ物はありません。",
    exampleRomaji: "Tokuni suki na tabemono wa arimasen.",
    translation: "I don't have any particularly favorite food."
  },
  {
    japanese: "大体",
    hiragana: "だいたい",
    romaji: "Daitai",
    english: "Approximately / Mostly",
    example: "大体分かります。",
    exampleRomaji: "Daitai wakarimasu.",
    translation: "I mostly understand."
  },
  {
    japanese: "全部",
    hiragana: "ぜんぶ",
    romaji: "Zenbu",
    english: "All / Everything",
    example: "全部食べました。",
    exampleRomaji: "Zenbu tabemashita.",
    translation: "I ate everything."
  },
  {
    japanese: "全然",
    hiragana: "ぜんぜん",
    romaji: "Zenzen",
    english: "Not at all (with negative)",
    example: "全然分かりません。",
    exampleRomaji: "Zenzen wakarimasen.",
    translation: "I don't understand at all."
  },
  {
    japanese: "多分",
    hiragana: "たぶん",
    romaji: "Tabun",
    english: "Probably",
    example: "多分明日雨です。",
    exampleRomaji: "Tabun ashita ame desu.",
    translation: "It will probably rain tomorrow."
  },
  {
    japanese: "きっと",
    hiragana: "きっと",
    romaji: "Kitto",
    english: "Surely",
    example: "きっと大丈夫です。",
    exampleRomaji: "Kitto daijoubu desu.",
    translation: "It will surely be okay."
  },
  {
    japanese: "まだ",
    hiragana: "まだ",
    romaji: "Mada",
    english: "Still / Yet",
    example: "まだ終わっていません。",
    exampleRomaji: "Mada owatteimasen.",
    translation: "It is not finished yet."
  },
  {
    japanese: "もう",
    hiragana: "もう",
    romaji: "Mou",
    english: "Already / More",
    example: "もう食べました。",
    exampleRomaji: "Mou tabemashita.",
    translation: "I already ate."
  },
  {
    japanese: "まだまだ",
    hiragana: "まだまだ",
    romaji: "Madamada",
    english: "Still a Long Way",
    example: "まだまだ勉強が必要です。",
    exampleRomaji: "Madamada benkyou ga hitsuyou desu.",
    translation: "I still need to study a lot."
  },
  {
    japanese: "少し",
    hiragana: "すこし",
    romaji: "Sukoshi",
    english: "A Little",
    example: "少し日本語が話せます。",
    exampleRomaji: "Sukoshi nihongo ga hanasemasu.",
    translation: "I can speak a little Japanese."
  },
  {
    japanese: "ちょっと",
    hiragana: "ちょっと",
    romaji: "Chotto",
    english: "A Little / Just a moment",
    example: "ちょっと待ってください。",
    exampleRomaji: "Chotto matte kudasai.",
    translation: "Please wait a moment."
  },
  {
    japanese: "とても",
    hiragana: "とても",
    romaji: "Totemo",
    english: "Very",
    example: "とても美味しいです。",
    exampleRomaji: "Totemo oishii desu.",
    translation: "It is very delicious."
  },
  {
    japanese: "あまり",
    hiragana: "あまり",
    romaji: "Amari",
    english: "Not Very (with negative)",
    example: "あまり好きではありません。",
    exampleRomaji: "Amari suki dewa arimasen.",
    translation: "I don't like it very much."
  },
  {
    japanese: "一番",
    hiragana: "いちばん",
    romaji: "Ichiban",
    english: "Best / Number One",
    example: "寿司が一番好きです。",
    exampleRomaji: "Sushi ga ichiban suki desu.",
    translation: "I like sushi the most."
  },
  {
    japanese: "前",
    hiragana: "まえ",
    romaji: "Mae",
    english: "Front / Before",
    example: "前に車があります。",
    exampleRomaji: "Mae ni kuruma ga arimasu.",
    translation: "There is a car in front."
  },
  {
    japanese: "後ろ",
    hiragana: "うしろ",
    romaji: "Ushiro",
    english: "Back / Behind",
    example: "後ろに人がいます。",
    exampleRomaji: "Ushiro ni hito ga imasu.",
    translation: "There is a person behind."
  },
  {
    japanese: "上",
    hiragana: "うえ",
    romaji: "Ue",
    english: "Above / On",
    example: "テーブルの上に本があります。",
    exampleRomaji: "Teeburu no ue ni hon ga arimasu.",
    translation: "There is a book on the table."
  },
  {
    japanese: "下",
    hiragana: "した",
    romaji: "Shita",
    english: "Below / Under",
    example: "机の下に猫がいます。",
    exampleRomaji: "Tsukue no shita ni neko ga imasu.",
    translation: "There is a cat under the desk."
  },
  {
    japanese: "中",
    hiragana: "なか",
    romaji: "Naka",
    english: "Inside",
    example: "箱の中に何がありますか。",
    exampleRomaji: "Hako no naka ni nan ga arimasu ka.",
    translation: "What is inside the box?"
  },
  {
    japanese: "外",
    hiragana: "そと",
    romaji: "Soto",
    english: "Outside",
    example: "外で遊びます。",
    exampleRomaji: "Soto de asobimasu.",
    translation: "I play outside."
  },
  {
    japanese: "隣",
    hiragana: "となり",
    romaji: "Tonari",
    english: "Next To",
    example: "私の隣に座ってください。",
    exampleRomaji: "Watashi no tonari ni suwatte kudasai.",
    translation: "Please sit next to me."
  },
  {
    japanese: "近く",
    hiragana: "ちかく",
    romaji: "Chikaku",
    english: "Near / Nearby",
    example: "駅の近くに住んでいます。",
    exampleRomaji: "Eki no chikaku ni sundeimasu.",
    translation: "I live near the station."
  },
  {
    japanese: "間",
    hiragana: "あいだ",
    romaji: "Aida",
    english: "Between",
    example: "本棚と机の間にあります。",
    exampleRomaji: "Hondana to tsukue no aida ni arimasu.",
    translation: "It is between the bookshelf and the desk."
  },
  {
    japanese: "横",
    hiragana: "よこ",
    romaji: "Yoko",
    english: "Beside / Side",
    example: "私の横にいます。",
    exampleRomaji: "Watashi no yoko ni imasu.",
    translation: "He is beside me."
  },
  {
    japanese: "右",
    hiragana: "みぎ",
    romaji: "Migi",
    english: "Right",
    example: "右に曲がってください。",
    exampleRomaji: "Migi ni magatte kudasai.",
    translation: "Please turn right."
  },
  {
    japanese: "左",
    hiragana: "ひだり",
    romaji: "Hidari",
    english: "Left",
    example: "左に見えます。",
    exampleRomaji: "Hidari ni miemasu.",
    translation: "You can see it on the left."
  },
  {
    japanese: "東",
    hiragana: "ひがし",
    romaji: "Higashi",
    english: "East",
    example: "東に向かいます。",
    exampleRomaji: "Higashi ni mukaimasu.",
    translation: "I head east."
  },
  {
    japanese: "西",
    hiragana: "にし",
    romaji: "Nishi",
    english: "West",
    example: "西に海があります。",
    exampleRomaji: "Nishi ni umi ga arimasu.",
    translation: "There is sea to the west."
  },
  {
    japanese: "南",
    hiragana: "みなみ",
    romaji: "Minami",
    english: "South",
    example: "南に住んでいます。",
    exampleRomaji: "Minami ni sundeimasu.",
    translation: "I live in the south."
  },
  {
    japanese: "北",
    hiragana: "きた",
    romaji: "Kita",
    english: "North",
    example: "北に山があります。",
    exampleRomaji: "Kita ni yama ga arimasu.",
    translation: "There are mountains to the north."
  },
  {
    japanese: "理由",
    hiragana: "りゆう",
    romaji: "Riyuu",
    english: "Reason",
    example: "理由を教えてください。",
    exampleRomaji: "Riyuu o oshiete kudasai.",
    translation: "Please tell me the reason."
  },
  {
    japanese: "方法",
    hiragana: "ほうほう",
    romaji: "Houhou",
    english: "Method / Way",
    example: "方法を教えてください。",
    exampleRomaji: "Houhou o oshiete kudasai.",
    translation: "Please tell me the method."
  },
  {
    japanese: "目的",
    hiragana: "もくてき",
    romaji: "Mokuteki",
    english: "Purpose",
    example: "目的を聞きました。",
    exampleRomaji: "Mokuteki o kikimashita.",
    translation: "I heard the purpose."
  },
  {
    japanese: "原因",
    hiragana: "げんいん",
    romaji: "Genin",
    english: "Cause",
    example: "原因が分かりません。",
    exampleRomaji: "Genin ga wakarimasen.",
    translation: "I don't know the cause."
  },
  {
    japanese: "結果",
    hiragana: "けっか",
    romaji: "Kekka",
    english: "Result",
    example: "結果を待っています。",
    exampleRomaji: "Kekka o matteimasu.",
    translation: "I am waiting for the result."
  },
  {
    japanese: "成功",
    hiragana: "せいこう",
    romaji: "Seikou",
    english: "Success",
    example: "成功しました。",
    exampleRomaji: "Seikou shimashita.",
    translation: "I succeeded."
  },
  {
    japanese: "失敗",
    hiragana: "しっぱい",
    romaji: "Shippai",
    english: "Failure",
    example: "失敗しました。",
    exampleRomaji: "Shippai shimashita.",
    translation: "I failed."
  },
  {
    japanese: "準備",
    hiragana: "じゅんび",
    romaji: "Junbi",
    english: "Preparation",
    example: "準備をします。",
    exampleRomaji: "Junbi o shimasu.",
    translation: "I prepare."
  },
  {
    japanese: "整理",
    hiragana: "せいり",
    romaji: "Seiri",
    english: "Organization / Sorting",
    example: "部屋を整理します。",
    exampleRomaji: "Heya o seiri shimasu.",
    translation: "I organize the room."
  },
  {
    japanese: "掃除",
    hiragana: "そうじ",
    romaji: "Souji",
    english: "Cleaning",
    example: "部屋を掃除します。",
    exampleRomaji: "Heya o souji shimasu.",
    translation: "I clean the room."
  },
  {
    japanese: "洗濯",
    hiragana: "せんたく",
    romaji: "Sentaku",
    english: "Laundry",
    example: "洗濯をします。",
    exampleRomaji: "Sentaku o shimasu.",
    translation: "I do laundry."
  },
  {
    japanese: "買い物",
    hiragana: "かいもの",
    romaji: "Kaimono",
    english: "Shopping",
    example: "買い物に行きます。",
    exampleRomaji: "Kaimono ni ikimasu.",
    translation: "I go shopping."
  },
  {
    japanese: "運動",
    hiragana: "うんどう",
    romaji: "Undou",
    english: "Exercise",
    example: "毎日運動します。",
    exampleRomaji: "Mainichi undoushimasu.",
    translation: "I exercise every day."
  },
  {
    japanese: "旅行",
    hiragana: "りょこう",
    romaji: "Ryokou",
    english: "Travel",
    example: "旅行に行きます。",
    exampleRomaji: "Ryokou ni ikimasu.",
    translation: "I go on a trip."
  },
  {
    japanese: "出張",
    hiragana: "しゅっちょう",
    romaji: "Shutchou",
    english: "Business Trip",
    example: "出張に行きます。",
    exampleRomaji: "Shutchou ni ikimasu.",
    translation: "I go on a business trip."
  },
  {
    japanese: "歓迎会",
    hiragana: "かんげいかい",
    romaji: "Kangeikai",
    english: "Welcome Party",
    example: "歓迎会があります。",
    exampleRomaji: "Kangeikai ga arimasu.",
    translation: "There is a welcome party."
  },
  {
    japanese: "送別会",
    hiragana: "そうべつかい",
    romaji: "Soubetsukai",
    english: "Farewell Party",
    example: "送別会に行きます。",
    exampleRomaji: "Soubetsukai ni ikimasu.",
    translation: "I go to the farewell party."
  },
  {
    japanese: "会場",
    hiragana: "かいじょう",
    romaji: "Kaijou",
    english: "Venue",
    example: "会場はどこですか。",
    exampleRomaji: "Kaijou wa doko desu ka.",
    translation: "Where is the venue?"
  },
  {
    japanese: "席",
    hiragana: "せき",
    romaji: "Seki",
    english: "Seat",
    example: "この席に座ってもいいですか。",
    exampleRomaji: "Kono seki ni suwatte mo ii desu ka.",
    translation: "May I sit in this seat?"
  },
  {
    japanese: "自由",
    hiragana: "じゆう",
    romaji: "Jiyuu",
    english: "Freedom",
    example: "自由に使ってください。",
    exampleRomaji: "Jiyuu ni tsukatte kudasai.",
    translation: "Please use freely."
  },
  {
    japanese: "平等",
    hiragana: "びょうどう",
    romaji: "Byoudou",
    english: "Equality",
    example: "平等が大切です。",
    exampleRomaji: "Byoudou ga taisetsu desu.",
    translation: "Equality is important."
  },
  {
    japanese: "外国人",
    hiragana: "がいこくじん",
    romaji: "Gaikokujin",
    english: "Foreigner",
    example: "外国人です。",
    exampleRomaji: "Gaikokujin desu.",
    translation: "I am a foreigner."
  },
  {
    japanese: "留学生",
    hiragana: "りゅうがくせい",
    romaji: "Ryuugakusei",
    english: "International Student",
    example: "留学生です。",
    exampleRomaji: "Ryuugakusei desu.",
    translation: "I am an international student."
  },
  {
    japanese: "主婦",
    hiragana: "しゅふ",
    romaji: "Shufu",
    english: "Housewife",
    example: "母は主婦です。",
    exampleRomaji: "Haha wa shufu desu.",
    translation: "My mother is a housewife."
  },
  {
    japanese: "弁護士",
    hiragana: "べんごし",
    romaji: "Bengoshi",
    english: "Lawyer",
    example: "弁護士に相談しました。",
    exampleRomaji: "Bengoshi ni soudanshimashita.",
    translation: "I consulted a lawyer."
  },
  {
    japanese: "通訳",
    hiragana: "つうやく",
    romaji: "Tsuuyaku",
    english: "Interpreter",
    example: "通訳を頼みます。",
    exampleRomaji: "Tsuuyaku o tanomimasu.",
    translation: "I request an interpreter."
  },
  {
    japanese: "翻訳",
    hiragana: "ほんやく",
    romaji: "Honyaku",
    english: "Translation",
    example: "翻訳をします。",
    exampleRomaji: "Honyaku o shimasu.",
    translation: "I do translation."
  }

];

export const kanji: KanjiItem[] = [

  {
    kanji: "食",
    onyomi: "ショク",
    kunyomi: "たべる",
    meaning: "Eat",
    example: "食べる",
    romaji: "Taberu"
  },
  {
    kanji: "飲",
    onyomi: "イン",
    kunyomi: "のむ",
    meaning: "Drink",
    example: "飲む",
    romaji: "Nomu"
  },
  {
    kanji: "見",
    onyomi: "ケン",
    kunyomi: "みる",
    meaning: "See",
    example: "見る",
    romaji: "Miru"
  },
  {
    kanji: "聞",
    onyomi: "ブン",
    kunyomi: "きく",
    meaning: "Listen",
    example: "聞く",
    romaji: "Kiku"
  },
  {
    kanji: "話",
    onyomi: "ワ",
    kunyomi: "はなす",
    meaning: "Speak",
    example: "話す",
    romaji: "Hanasu"
  },
  {
    kanji: "読",
    onyomi: "ドク",
    kunyomi: "よむ",
    meaning: "Read",
    example: "読む",
    romaji: "Yomu"
  },
  {
    kanji: "書",
    onyomi: "ショ",
    kunyomi: "かく",
    meaning: "Write",
    example: "書く",
    romaji: "Kaku"
  },
  {
    kanji: "行",
    onyomi: "コウ",
    kunyomi: "いく",
    meaning: "Go",
    example: "行く",
    romaji: "Iku"
  },
  {
    kanji: "来",
    onyomi: "ライ",
    kunyomi: "くる",
    meaning: "Come",
    example: "来る",
    romaji: "Kuru"
  },
  {
    kanji: "会",
    onyomi: "カイ",
    kunyomi: "あう",
    meaning: "Meet",
    example: "会う",
    romaji: "Au"
  },
  {
    kanji: "住",
    onyomi: "ジュウ",
    kunyomi: "すむ",
    meaning: "Live",
    example: "住む",
    romaji: "Sumu"
  },
  {
    kanji: "死",
    onyomi: "シ",
    kunyomi: "しぬ",
    meaning: "Die",
    example: "死ぬ",
    romaji: "Shinu"
  },
  {
    kanji: "歩",
    onyomi: "ホ",
    kunyomi: "あるく",
    meaning: "Walk",
    example: "歩く",
    romaji: "Aruku"
  },
  {
    kanji: "走",
    onyomi: "ソウ",
    kunyomi: "はしる",
    meaning: "Run",
    example: "走る",
    romaji: "Hashiru"
  },
  {
    kanji: "泳",
    onyomi: "エイ",
    kunyomi: "およぐ",
    meaning: "Swim",
    example: "泳ぐ",
    romaji: "Oyogu"
  },
  {
    kanji: "遊",
    onyomi: "ユウ",
    kunyomi: "あそぶ",
    meaning: "Play",
    example: "遊ぶ",
    romaji: "Asobu"
  },
  {
    kanji: "働",
    onyomi: "ドウ",
    kunyomi: "はたらく",
    meaning: "Work",
    example: "働く",
    romaji: "Hataraku"
  },
  {
    kanji: "休",
    onyomi: "キュウ",
    kunyomi: "やすむ",
    meaning: "Rest",
    example: "休む",
    romaji: "Yasumu"
  },
  {
    kanji: "立",
    onyomi: "リツ",
    kunyomi: "たつ",
    meaning: "Stand",
    example: "立つ",
    romaji: "Tatsu"
  },
  {
    kanji: "座",
    onyomi: "ザ",
    kunyomi: "すわる",
    meaning: "Sit",
    example: "座る",
    romaji: "Suwaru"
  },
  {
    kanji: "着",
    onyomi: "チャク",
    kunyomi: "つく",
    meaning: "Arrive / Wear",
    example: "着く",
    romaji: "Tsuku"
  },
  {
    kanji: "乗",
    onyomi: "ジョウ",
    kunyomi: "のる",
    meaning: "Ride",
    example: "乗る",
    romaji: "Noru"
  },
  {
    kanji: "降",
    onyomi: "コウ",
    kunyomi: "おりる",
    meaning: "Get Off / Descend",
    example: "降りる",
    romaji: "Oriru"
  },
  {
    kanji: "入",
    onyomi: "ニュウ",
    kunyomi: "はいる",
    meaning: "Enter",
    example: "入る",
    romaji: "Hairu"
  },
  {
    kanji: "出",
    onyomi: "シュツ",
    kunyomi: "でる",
    meaning: "Exit",
    example: "出る",
    romaji: "Deru"
  },
  {
    kanji: "開",
    onyomi: "カイ",
    kunyomi: "あける",
    meaning: "Open",
    example: "開ける",
    romaji: "Akeru"
  },
  {
    kanji: "閉",
    onyomi: "ヘイ",
    kunyomi: "しめる",
    meaning: "Close",
    example: "閉める",
    romaji: "Shimeru"
  },
  {
    kanji: "始",
    onyomi: "シ",
    kunyomi: "はじまる",
    meaning: "Begin",
    example: "始まる",
    romaji: "Hajimaru"
  },
  {
    kanji: "終",
    onyomi: "シュウ",
    kunyomi: "おわる",
    meaning: "End",
    example: "終わる",
    romaji: "Owaru"
  },
  {
    kanji: "帰",
    onyomi: "キ",
    kunyomi: "かえる",
    meaning: "Return",
    example: "帰る",
    romaji: "Kaeru"
  },
  {
    kanji: "教",
    onyomi: "キョウ",
    kunyomi: "おしえる",
    meaning: "Teach",
    example: "教える",
    romaji: "Oshieru"
  },
  {
    kanji: "覚",
    onyomi: "カク",
    kunyomi: "おぼえる",
    meaning: "Remember",
    example: "覚える",
    romaji: "Oboeru"
  },
  {
    kanji: "思",
    onyomi: "シ",
    kunyomi: "おもう",
    meaning: "Think",
    example: "思う",
    romaji: "Omou"
  },
  {
    kanji: "知",
    onyomi: "チ",
    kunyomi: "しる",
    meaning: "Know",
    example: "知る",
    romaji: "Shiru"
  },
  {
    kanji: "分",
    onyomi: "ブン",
    kunyomi: "わかる",
    meaning: "Understand / Part / Minute",
    example: "分かる",
    romaji: "Wakaru"
  },
  {
    kanji: "使",
    onyomi: "シ",
    kunyomi: "つかう",
    meaning: "Use",
    example: "使う",
    romaji: "Tsukau"
  },
  {
    kanji: "作",
    onyomi: "サク",
    kunyomi: "つくる",
    meaning: "Make",
    example: "作る",
    romaji: "Tsukuru"
  },
  {
    kanji: "消",
    onyomi: "ショウ",
    kunyomi: "きえる",
    meaning: "Disappear / Extinguish",
    example: "消える",
    romaji: "Kieru"
  },
  {
    kanji: "着",
    onyomi: "チャク",
    kunyomi: "きる",
    meaning: "Wear",
    example: "着る",
    romaji: "Kiru"
  },
  {
    kanji: "脱",
    onyomi: "ダツ",
    kunyomi: "ぬぐ",
    meaning: "Take Off",
    example: "脱ぐ",
    romaji: "Nugu"
  },
  {
    kanji: "洗",
    onyomi: "セン",
    kunyomi: "あらう",
    meaning: "Wash",
    example: "洗う",
    romaji: "Arau"
  },
  {
    kanji: "引",
    onyomi: "イン",
    kunyomi: "ひく",
    meaning: "Pull",
    example: "引く",
    romaji: "Hiku"
  },
  {
    kanji: "押",
    onyomi: "オウ",
    kunyomi: "おす",
    meaning: "Push",
    example: "押す",
    romaji: "Osu"
  },
  {
    kanji: "投",
    onyomi: "トウ",
    kunyomi: "なげる",
    meaning: "Throw",
    example: "投げる",
    romaji: "Nageru"
  },
  {
    kanji: "持",
    onyomi: "ジ",
    kunyomi: "もつ",
    meaning: "Hold",
    example: "持つ",
    romaji: "Motsu"
  },
  {
    kanji: "取",
    onyomi: "シュ",
    kunyomi: "とる",
    meaning: "Take",
    example: "取る",
    romaji: "Toru"
  },
  {
    kanji: "忘",
    onyomi: "ボウ",
    kunyomi: "わすれる",
    meaning: "Forget",
    example: "忘れる",
    romaji: "Wasureru"
  },
  {
    kanji: "探",
    onyomi: "タン",
    kunyomi: "さがす",
    meaning: "Search",
    example: "探す",
    romaji: "Sagasu"
  },
  {
    kanji: "貸",
    onyomi: "タイ",
    kunyomi: "かす",
    meaning: "Lend",
    example: "貸す",
    romaji: "Kasu"
  },
  {
    kanji: "借",
    onyomi: "シャク",
    kunyomi: "かりる",
    meaning: "Borrow",
    example: "借りる",
    romaji: "Kariru"
  },
  {
    kanji: "送",
    onyomi: "ソウ",
    kunyomi: "おくる",
    meaning: "Send",
    example: "送る",
    romaji: "Okuru"
  },
  {
    kanji: "受",
    onyomi: "ジュ",
    kunyomi: "うける",
    meaning: "Receive",
    example: "受ける",
    romaji: "Ukeru"
  },
  {
    kanji: "落",
    onyomi: "ラク",
    kunyomi: "おちる",
    meaning: "Fall",
    example: "落ちる",
    romaji: "Ochiru"
  },
  {
    kanji: "切",
    onyomi: "セツ",
    kunyomi: "きる",
    meaning: "Cut",
    example: "切る",
    romaji: "Kiru"
  },
  {
    kanji: "折",
    onyomi: "セツ",
    kunyomi: "おる",
    meaning: "Break / Fold",
    example: "折る",
    romaji: "Oru"
  },
  {
    kanji: "建",
    onyomi: "ケン",
    kunyomi: "たてる",
    meaning: "Build",
    example: "建てる",
    romaji: "Tateru"
  },
  {
    kanji: "直",
    onyomi: "チョク",
    kunyomi: "なおす",
    meaning: "Fix",
    example: "直す",
    romaji: "Naosu"
  },
  {
    kanji: "調",
    onyomi: "チョウ",
    kunyomi: "しらべる",
    meaning: "Investigate",
    example: "調べる",
    romaji: "Shiraberu"
  },
  {
    kanji: "答",
    onyomi: "トウ",
    kunyomi: "こたえる",
    meaning: "Answer",
    example: "答える",
    romaji: "Kotaeru"
  },
  {
    kanji: "卒",
    onyomi: "ソツ",
    kunyomi: "",
    meaning: "Graduate",
    example: "卒業",
    romaji: "Sotsugyou"
  },
  {
    kanji: "業",
    onyomi: "ギョウ",
    kunyomi: "",
    meaning: "Business / Industry",
    example: "卒業",
    romaji: "Sotsugyou"
  },
  {
    kanji: "結",
    onyomi: "ケツ",
    kunyomi: "むすぶ",
    meaning: "Tie / Marry",
    example: "結婚",
    romaji: "Kekkon"
  },
  {
    kanji: "婚",
    onyomi: "コン",
    kunyomi: "",
    meaning: "Marriage",
    example: "結婚",
    romaji: "Kekkon"
  },
  {
    kanji: "電",
    onyomi: "デン",
    kunyomi: "",
    meaning: "Electricity",
    example: "電話",
    romaji: "Denwa"
  },
  {
    kanji: "話",
    onyomi: "ワ",
    kunyomi: "はなし",
    meaning: "Talk",
    example: "電話",
    romaji: "Denwa"
  },
  {
    kanji: "勉",
    onyomi: "ベン",
    kunyomi: "",
    meaning: "Diligence",
    example: "勉強",
    romaji: "Benkyou"
  },
  {
    kanji: "強",
    onyomi: "キョウ",
    kunyomi: "つよい",
    meaning: "Strong",
    example: "勉強",
    romaji: "Benkyou"
  },
  {
    kanji: "練",
    onyomi: "レン",
    kunyomi: "ねる",
    meaning: "Practice",
    example: "練習",
    romaji: "Renshuu"
  },
  {
    kanji: "習",
    onyomi: "シュウ",
    kunyomi: "ならう",
    meaning: "Learn",
    example: "練習",
    romaji: "Renshuu"
  },
  {
    kanji: "運",
    onyomi: "ウン",
    kunyomi: "はこぶ",
    meaning: "Carry / Luck",
    example: "運動",
    romaji: "Undou"
  },
  {
    kanji: "動",
    onyomi: "ドウ",
    kunyomi: "うごく",
    meaning: "Move",
    example: "運動",
    romaji: "Undou"
  },
  {
    kanji: "旅",
    onyomi: "リョ",
    kunyomi: "たび",
    meaning: "Travel",
    example: "旅行",
    romaji: "Ryokou"
  },
  {
    kanji: "行",
    onyomi: "コウ",
    kunyomi: "いく",
    meaning: "Go",
    example: "旅行",
    romaji: "Ryokou"
  },
  {
    kanji: "予",
    onyomi: "ヨ",
    kunyomi: "あらかじめ",
    meaning: "Beforehand",
    example: "予約",
    romaji: "Yoyaku"
  },
  {
    kanji: "約",
    onyomi: "ヤク",
    kunyomi: "",
    meaning: "Promise",
    example: "予約",
    romaji: "Yoyaku"
  },
  {
    kanji: "転",
    onyomi: "テン",
    kunyomi: "ころぶ",
    meaning: "Turn / Roll",
    example: "運転",
    romaji: "Unten"
  },
  {
    kanji: "寝",
    onyomi: "シン",
    kunyomi: "ねる",
    meaning: "Sleep",
    example: "寝る",
    romaji: "Neru"
  },
  {
    kanji: "起",
    onyomi: "キ",
    kunyomi: "おきる",
    meaning: "Wake Up",
    example: "起きる",
    romaji: "Okiru"
  },
  {
    kanji: "出",
    onyomi: "シュツ",
    kunyomi: "でる",
    meaning: "Exit",
    example: "出かける",
    romaji: "Dekakeru"
  },
  {
    kanji: "掛",
    onyomi: "カ",
    kunyomi: "かける",
    meaning: "Hang / Spend",
    example: "出かける",
    romaji: "Dekakeru"
  },
  {
    kanji: "大",
    onyomi: "ダイ / タイ",
    kunyomi: "おおきい",
    meaning: "Big",
    example: "大きい",
    romaji: "Ookii"
  },
  {
    kanji: "小",
    onyomi: "ショウ",
    kunyomi: "ちいさい",
    meaning: "Small",
    example: "小さい",
    romaji: "Chiisai"
  },
  {
    kanji: "高",
    onyomi: "コウ",
    kunyomi: "たかい",
    meaning: "High / Expensive",
    example: "高い",
    romaji: "Takai"
  },
  {
    kanji: "安",
    onyomi: "アン",
    kunyomi: "やすい",
    meaning: "Cheap / Peaceful",
    example: "安い",
    romaji: "Yasui"
  },
  {
    kanji: "新",
    onyomi: "シン",
    kunyomi: "あたらしい",
    meaning: "New",
    example: "新しい",
    romaji: "Atarashii"
  },
  {
    kanji: "古",
    onyomi: "コ",
    kunyomi: "ふるい",
    meaning: "Old",
    example: "古い",
    romaji: "Furui"
  },
  {
    kanji: "長",
    onyomi: "チョウ",
    kunyomi: "ながい",
    meaning: "Long / Leader",
    example: "長い",
    romaji: "Nagai"
  },
  {
    kanji: "短",
    onyomi: "タン",
    kunyomi: "みじかい",
    meaning: "Short",
    example: "短い",
    romaji: "Mijikai"
  },
  {
    kanji: "広",
    onyomi: "コウ",
    kunyomi: "ひろい",
    meaning: "Wide",
    example: "広い",
    romaji: "Hiroi"
  },
  {
    kanji: "狭",
    onyomi: "キョウ",
    kunyomi: "せまい",
    meaning: "Narrow",
    example: "狭い",
    romaji: "Semai"
  },
  {
    kanji: "多",
    onyomi: "タ",
    kunyomi: "おおい",
    meaning: "Many",
    example: "多い",
    romaji: "Ooi"
  },
  {
    kanji: "少",
    onyomi: "ショウ",
    kunyomi: "すくない",
    meaning: "Few",
    example: "少ない",
    romaji: "Sukunai"
  },
  {
    kanji: "良",
    onyomi: "リョウ",
    kunyomi: "よい",
    meaning: "Good",
    example: "良い",
    romaji: "Yoi"
  },
  {
    kanji: "悪",
    onyomi: "アク",
    kunyomi: "わるい",
    meaning: "Bad",
    example: "悪い",
    romaji: "Warui"
  },
  {
    kanji: "暑",
    onyomi: "ショ",
    kunyomi: "あつい",
    meaning: "Hot (weather)",
    example: "暑い",
    romaji: "Atsui"
  },
  {
    kanji: "寒",
    onyomi: "カン",
    kunyomi: "さむい",
    meaning: "Cold (weather)",
    example: "寒い",
    romaji: "Samui"
  },
  {
    kanji: "熱",
    onyomi: "ネツ",
    kunyomi: "あつい",
    meaning: "Hot / Fever",
    example: "熱い",
    romaji: "Atsui2"
  },
  {
    kanji: "冷",
    onyomi: "レイ",
    kunyomi: "つめたい",
    meaning: "Cold",
    example: "冷たい",
    romaji: "Tsumetai"
  },
  {
    kanji: "難",
    onyomi: "ナン",
    kunyomi: "むずかしい",
    meaning: "Difficult",
    example: "難しい",
    romaji: "Muzukashii"
  },
  {
    kanji: "易",
    onyomi: "エキ",
    kunyomi: "やさしい",
    meaning: "Easy",
    example: "易しい",
    romaji: "Yasashii"
  },
  {
    kanji: "楽",
    onyomi: "ガク / ラク",
    kunyomi: "たのしい",
    meaning: "Fun / Comfortable",
    example: "楽しい",
    romaji: "Tanoshii"
  },
  {
    kanji: "面",
    onyomi: "メン",
    kunyomi: "おもて",
    meaning: "Face / Surface",
    example: "面白い",
    romaji: "Omoshiroi"
  },
  {
    kanji: "白",
    onyomi: "ハク",
    kunyomi: "しろい",
    meaning: "White",
    example: "面白い",
    romaji: "Omoshiroi"
  },
  {
    kanji: "忙",
    onyomi: "ボウ",
    kunyomi: "いそがしい",
    meaning: "Busy",
    example: "忙しい",
    romaji: "Isogashii"
  },
  {
    kanji: "嬉",
    onyomi: "キ",
    kunyomi: "うれしい",
    meaning: "Happy",
    example: "嬉しい",
    romaji: "Ureshii"
  },
  {
    kanji: "悲",
    onyomi: "ヒ",
    kunyomi: "かなしい",
    meaning: "Sad",
    example: "悲しい",
    romaji: "Kanashii"
  },
  {
    kanji: "怖",
    onyomi: "フ",
    kunyomi: "こわい",
    meaning: "Scary",
    example: "怖い",
    romaji: "Kowai"
  },
  {
    kanji: "痛",
    onyomi: "ツウ",
    kunyomi: "いたい",
    meaning: "Pain",
    example: "痛い",
    romaji: "Itai"
  },
  {
    kanji: "甘",
    onyomi: "カン",
    kunyomi: "あまい",
    meaning: "Sweet",
    example: "甘い",
    romaji: "Amai"
  },
  {
    kanji: "辛",
    onyomi: "シン",
    kunyomi: "からい",
    meaning: "Spicy / Hard",
    example: "辛い",
    romaji: "Karai"
  },
  {
    kanji: "暗",
    onyomi: "アン",
    kunyomi: "くらい",
    meaning: "Dark",
    example: "暗い",
    romaji: "Kurai"
  },
  {
    kanji: "明",
    onyomi: "メイ",
    kunyomi: "あかるい",
    meaning: "Bright",
    example: "明るい",
    romaji: "Akarui"
  },
  {
    kanji: "速",
    onyomi: "ソク",
    kunyomi: "はやい",
    meaning: "Fast",
    example: "速い",
    romaji: "Hayai"
  },
  {
    kanji: "遅",
    onyomi: "チ",
    kunyomi: "おそい",
    meaning: "Late / Slow",
    example: "遅い",
    romaji: "Osoi"
  },
  {
    kanji: "近",
    onyomi: "キン",
    kunyomi: "ちかい",
    meaning: "Near",
    example: "近い",
    romaji: "Chikai"
  },
  {
    kanji: "遠",
    onyomi: "エン",
    kunyomi: "とおい",
    meaning: "Far",
    example: "遠い",
    romaji: "Tooi"
  },
  {
    kanji: "強",
    onyomi: "キョウ",
    kunyomi: "つよい",
    meaning: "Strong",
    example: "強い",
    romaji: "Tsuyoi"
  },
  {
    kanji: "弱",
    onyomi: "ジャク",
    kunyomi: "よわい",
    meaning: "Weak",
    example: "弱い",
    romaji: "Yowai"
  },
  {
    kanji: "重",
    onyomi: "ジュウ",
    kunyomi: "おもい",
    meaning: "Heavy",
    example: "重い",
    romaji: "Omoi"
  },
  {
    kanji: "軽",
    onyomi: "ケイ",
    kunyomi: "かるい",
    meaning: "Light",
    example: "軽い",
    romaji: "Karui"
  },
  {
    kanji: "汚",
    onyomi: "オ",
    kunyomi: "きたない",
    meaning: "Dirty",
    example: "汚い",
    romaji: "Kitanai"
  },
  {
    kanji: "绮",
    onyomi: "",
    kunyomi: "きれい",
    meaning: "Beautiful",
    example: "绮麗",
    romaji: "Kirei"
  },
  {
    kanji: "麗",
    onyomi: "レイ",
    kunyomi: "",
    meaning: "Lovely",
    example: "绮麗",
    romaji: "Kirei"
  },
  {
    kanji: "静",
    onyomi: "セイ",
    kunyomi: "しずか",
    meaning: "Quiet",
    example: "静か",
    romaji: "Shizuka"
  },
  {
    kanji: "賑",
    onyomi: "チン / シン",
    kunyomi: "にぎやか",
    meaning: "Lively",
    example: "賑やか",
    romaji: "Nigiyaka"
  },
  {
    kanji: "有",
    onyomi: "ユウ",
    kunyomi: "ある",
    meaning: "Have / Exist",
    example: "有名",
    romaji: "Yuumei"
  },
  {
    kanji: "名",
    onyomi: "メイ",
    kunyomi: "な",
    meaning: "Name",
    example: "有名",
    romaji: "Yuumei"
  },
  {
    kanji: "便",
    onyomi: "ベン / ビン",
    kunyomi: "たより",
    meaning: "Convenient / Mail",
    example: "便利",
    romaji: "Benri"
  },
  {
    kanji: "利",
    onyomi: "リ",
    kunyomi: "きく",
    meaning: "Advantage / Benefit",
    example: "便利",
    romaji: "Benri"
  },
  {
    kanji: "不",
    onyomi: "フ / ブ",
    kunyomi: "",
    meaning: "Not",
    example: "不便",
    romaji: "Fuben"
  },
  {
    kanji: "好",
    onyomi: "コウ",
    kunyomi: "すき",
    meaning: "Like",
    example: "好き",
    romaji: "Suki"
  },
  {
    kanji: "嫌",
    onyomi: "ケン",
    kunyomi: "きらい",
    meaning: "Dislike",
    example: "嫌い",
    romaji: "Kirai"
  },
  {
    kanji: "上",
    onyomi: "ジョウ",
    kunyomi: "うえ",
    meaning: "Above / Up",
    example: "上手",
    romaji: "Jouzu"
  },
  {
    kanji: "手",
    onyomi: "シュ",
    kunyomi: "て",
    meaning: "Hand",
    example: "上手",
    romaji: "Jouzu"
  },
  {
    kanji: "下",
    onyomi: "カ / ゲ",
    kunyomi: "した",
    meaning: "Below / Down",
    example: "下手",
    romaji: "Heta"
  },
  {
    kanji: "元",
    onyomi: "ゲン / ガン",
    kunyomi: "もと",
    meaning: "Origin",
    example: "元気",
    romaji: "Genki"
  },
  {
    kanji: "気",
    onyomi: "キ",
    kunyomi: "き",
    meaning: "Spirit / Energy",
    example: "元気",
    romaji: "Genki"
  },
  {
    kanji: "簡",
    onyomi: "カン",
    kunyomi: "",
    meaning: "Simple",
    example: "簡単",
    romaji: "Kantan"
  },
  {
    kanji: "単",
    onyomi: "タン",
    kunyomi: "ひとえ",
    meaning: "Single / Simple",
    example: "簡単",
    romaji: "Kantan"
  },
  {
    kanji: "複",
    onyomi: "フク",
    kunyomi: "",
    meaning: "Compound",
    example: "複雑",
    romaji: "Fukuzatsu"
  },
  {
    kanji: "雑",
    onyomi: "ザツ / ゾウ",
    kunyomi: "",
    meaning: "Miscellaneous",
    example: "複雑",
    romaji: "Fukuzatsu"
  },
  {
    kanji: "危",
    onyomi: "キ",
    kunyomi: "あぶない",
    meaning: "Dangerous",
    example: "危険",
    romaji: "Kiken"
  },
  {
    kanji: "険",
    onyomi: "ケン",
    kunyomi: "",
    meaning: "Steep / Danger",
    example: "危険",
    romaji: "Kiken"
  },
  {
    kanji: "安",
    onyomi: "アン",
    kunyomi: "やすい",
    meaning: "Peace / Cheap",
    example: "安全",
    romaji: "Anzen"
  },
  {
    kanji: "全",
    onyomi: "ゼン",
    kunyomi: "まったく",
    meaning: "Whole / All",
    example: "安全",
    romaji: "Anzen"
  },
  {
    kanji: "家",
    onyomi: "カ / ケ",
    kunyomi: "いえ",
    meaning: "House",
    example: "家族",
    romaji: "Kazoku"
  },
  {
    kanji: "族",
    onyomi: "ゾク",
    kunyomi: "",
    meaning: "Family / Tribe",
    example: "家族",
    romaji: "Kazoku"
  },
  {
    kanji: "兄",
    onyomi: "ケイ / キョウ",
    kunyomi: "あに",
    meaning: "Older Brother",
    example: "兄弟",
    romaji: "Kyoudai"
  },
  {
    kanji: "弟",
    onyomi: "テイ / ダイ",
    kunyomi: "おとうと",
    meaning: "Younger Brother",
    example: "兄弟",
    romaji: "Kyoudai"
  },
  {
    kanji: "姉",
    onyomi: "シ",
    kunyomi: "あね",
    meaning: "Older Sister",
    example: "姉",
    romaji: "Ane"
  },
  {
    kanji: "妹",
    onyomi: "マイ",
    kunyomi: "いもうと",
    meaning: "Younger Sister",
    example: "妹",
    romaji: "Imouto"
  },
  {
    kanji: "両",
    onyomi: "リョウ",
    kunyomi: "ふたつ",
    meaning: "Both",
    example: "両親",
    romaji: "Ryoushin"
  },
  {
    kanji: "親",
    onyomi: "シン",
    kunyomi: "おや",
    meaning: "Parent",
    example: "両親",
    romaji: "Ryoushin"
  },
  {
    kanji: "父",
    onyomi: "フ",
    kunyomi: "ちち",
    meaning: "Father",
    example: "父",
    romaji: "Chichi"
  },
  {
    kanji: "母",
    onyomi: "ボ",
    kunyomi: "はは",
    meaning: "Mother",
    example: "母",
    romaji: "Haha"
  },
  {
    kanji: "子",
    onyomi: "シ",
    kunyomi: "こ",
    meaning: "Child",
    example: "子供",
    romaji: "Kodomo"
  },
  {
    kanji: "供",
    onyomi: "ク / キョウ",
    kunyomi: "とも",
    meaning: "Companion",
    example: "子供",
    romaji: "Kodomo"
  },
  {
    kanji: "男",
    onyomi: "ダン / ナン",
    kunyomi: "おとこ",
    meaning: "Man",
    example: "男の人",
    romaji: "Otoko no hito"
  },
  {
    kanji: "女",
    onyomi: "ジョ / ニョ / ニョウ",
    kunyomi: "おんな",
    meaning: "Woman",
    example: "女の人",
    romaji: "Onna no hito"
  },
  {
    kanji: "学",
    onyomi: "ガク",
    kunyomi: "まなぶ",
    meaning: "Study",
    example: "学生",
    romaji: "Gakusei"
  },
  {
    kanji: "生",
    onyomi: "セイ / ショウ",
    kunyomi: "いきる",
    meaning: "Life / Student",
    example: "学生",
    romaji: "Gakusei"
  },
  {
    kanji: "先",
    onyomi: "セン",
    kunyomi: "さき",
    meaning: "Before / Ahead",
    example: "先生",
    romaji: "Sensei"
  },
  {
    kanji: "会",
    onyomi: "カイ",
    kunyomi: "あう",
    meaning: "Meet",
    example: "会社",
    romaji: "Kaisha"
  },
  {
    kanji: "社",
    onyomi: "シャ",
    kunyomi: "やしろ",
    meaning: "Company",
    example: "会社",
    romaji: "Kaisha"
  },
  {
    kanji: "員",
    onyomi: "イン",
    kunyomi: "",
    meaning: "Member",
    example: "会社員",
    romaji: "Kaishain"
  },
  {
    kanji: "医",
    onyomi: "イ",
    kunyomi: "いやす",
    meaning: "Medicine",
    example: "医者",
    romaji: "Isha"
  },
  {
    kanji: "看",
    onyomi: "カン",
    kunyomi: "みる",
    meaning: "Watch",
    example: "看護師",
    romaji: "Kangoshi"
  },
  {
    kanji: "護",
    onyomi: "ゴ",
    kunyomi: "まもる",
    meaning: "Protect",
    example: "看護師",
    romaji: "Kangoshi"
  },
  {
    kanji: "師",
    onyomi: "シ",
    kunyomi: "",
    meaning: "Master / Teacher",
    example: "看護師",
    romaji: "Kangoshi"
  },
  {
    kanji: "警",
    onyomi: "ケイ",
    kunyomi: "いましめる",
    meaning: "Warn / Guard",
    example: "警察",
    romaji: "Keisatsu"
  },
  {
    kanji: "察",
    onyomi: "サツ",
    kunyomi: "",
    meaning: "Guess",
    example: "警察",
    romaji: "Keisatsu"
  },
  {
    kanji: "店",
    onyomi: "テン",
    kunyomi: "みせ",
    meaning: "Shop",
    example: "店員",
    romaji: "Tenin"
  },
  {
    kanji: "長",
    onyomi: "チョウ",
    kunyomi: "ながい",
    meaning: "Leader / Long",
    example: "社長",
    romaji: "Shachou"
  },
  {
    kanji: "大",
    onyomi: "ダイ / タイ",
    kunyomi: "おおきい",
    meaning: "Big",
    example: "大学",
    romaji: "Daigaku"
  },
  {
    kanji: "高",
    onyomi: "コウ",
    kunyomi: "たかい",
    meaning: "High",
    example: "高校",
    romaji: "Koukou"
  },
  {
    kanji: "校",
    onyomi: "コウ",
    kunyomi: "",
    meaning: "School",
    example: "高校",
    romaji: "Koukou"
  },
  {
    kanji: "室",
    onyomi: "シツ",
    kunyomi: "むろ",
    meaning: "Room",
    example: "教室",
    romaji: "Kyoushitsu"
  },
  {
    kanji: "図",
    onyomi: "ズ / ト",
    kunyomi: "はかる",
    meaning: "Diagram / Map",
    example: "図書館",
    romaji: "Toshokan"
  },
  {
    kanji: "書",
    onyomi: "ショ",
    kunyomi: "かく",
    meaning: "Write",
    example: "図書館",
    romaji: "Toshokan"
  },
  {
    kanji: "館",
    onyomi: "カン",
    kunyomi: "やかた",
    meaning: "Building / Hall",
    example: "図書館",
    romaji: "Toshokan"
  },
  {
    kanji: "病",
    onyomi: "ビョウ",
    kunyomi: "やむ",
    meaning: "Sick",
    example: "病院",
    romaji: "Byouin"
  },
  {
    kanji: "院",
    onyomi: "イン",
    kunyomi: "",
    meaning: "Institution",
    example: "病院",
    romaji: "Byouin"
  },
  {
    kanji: "銀",
    onyomi: "ギン",
    kunyomi: "",
    meaning: "Silver",
    example: "銀行",
    romaji: "Ginkou"
  },
  {
    kanji: "郵",
    onyomi: "ユウ",
    kunyomi: "",
    meaning: "Mail",
    example: "郵便局",
    romaji: "Yuubinkyoku"
  },
  {
    kanji: "便",
    onyomi: "ベン / ビン",
    kunyomi: "たより",
    meaning: "Mail / Convenience",
    example: "郵便局",
    romaji: "Yuubinkyoku"
  },
  {
    kanji: "局",
    onyomi: "キョク",
    kunyomi: "",
    meaning: "Office / Bureau",
    example: "郵便局",
    romaji: "Yuubinkyoku"
  },
  {
    kanji: "空",
    onyomi: "クウ",
    kunyomi: "そら",
    meaning: "Sky / Air",
    example: "空港",
    romaji: "Kuukou"
  },
  {
    kanji: "港",
    onyomi: "コウ",
    kunyomi: "みなと",
    meaning: "Port",
    example: "空港",
    romaji: "Kuukou"
  },
  {
    kanji: "公",
    onyomi: "コウ",
    kunyomi: "おおやけ",
    meaning: "Public",
    example: "公園",
    romaji: "Kouen"
  },
  {
    kanji: "園",
    onyomi: "エン",
    kunyomi: "その",
    meaning: "Garden",
    example: "公園",
    romaji: "Kouen"
  },
  {
    kanji: "映",
    onyomi: "エイ",
    kunyomi: "うつる",
    meaning: "Reflect / Project",
    example: "映画",
    romaji: "Eiga"
  },
  {
    kanji: "画",
    onyomi: "ガ / カク",
    kunyomi: "",
    meaning: "Picture / Stroke",
    example: "映画",
    romaji: "Eiga"
  },
  {
    kanji: "美",
    onyomi: "ビ",
    kunyomi: "うつくしい",
    meaning: "Beauty",
    example: "美術館",
    romaji: "Bijutsukan"
  },
  {
    kanji: "術",
    onyomi: "ジュツ",
    kunyomi: "",
    meaning: "Art / Technique",
    example: "美術館",
    romaji: "Bijutsukan"
  },
  {
    kanji: "博",
    onyomi: "ハク / バク",
    kunyomi: "",
    meaning: "Wide / Doctor",
    example: "博物館",
    romaji: "Hakubutsukan"
  },
  {
    kanji: "物",
    onyomi: "ブツ / モツ",
    kunyomi: "もの",
    meaning: "Thing",
    example: "博物館",
    romaji: "Hakubutsukan"
  },
  {
    kanji: "動",
    onyomi: "ドウ",
    kunyomi: "うごく",
    meaning: "Move",
    example: "動物園",
    romaji: "Doubutsuen"
  },
  {
    kanji: "物",
    onyomi: "ブツ / モツ",
    kunyomi: "もの",
    meaning: "Thing",
    example: "動物園",
    romaji: "Doubutsuen"
  },
  {
    kanji: "山",
    onyomi: "サン",
    kunyomi: "やま",
    meaning: "Mountain",
    example: "山",
    romaji: "Yama"
  },
  {
    kanji: "川",
    onyomi: "セン",
    kunyomi: "かわ",
    meaning: "River",
    example: "川",
    romaji: "Kawa"
  },
  {
    kanji: "海",
    onyomi: "カイ",
    kunyomi: "うみ",
    meaning: "Sea",
    example: "海",
    romaji: "Umi"
  },
  {
    kanji: "天",
    onyomi: "テン",
    kunyomi: "あめ / あま",
    meaning: "Heaven / Weather",
    example: "天気",
    romaji: "Tenki"
  },
  {
    kanji: "気",
    onyomi: "キ",
    kunyomi: "き",
    meaning: "Spirit",
    example: "天気",
    romaji: "Tenki"
  },
  {
    kanji: "雨",
    onyomi: "ウ",
    kunyomi: "あめ",
    meaning: "Rain",
    example: "雨",
    romaji: "Ame"
  },
  {
    kanji: "雪",
    onyomi: "セツ",
    kunyomi: "ゆき",
    meaning: "Snow",
    example: "雪",
    romaji: "Yuki"
  },
  {
    kanji: "風",
    onyomi: "フウ",
    kunyomi: "かぜ",
    meaning: "Wind",
    example: "風",
    romaji: "Kaze"
  },
  {
    kanji: "星",
    onyomi: "セイ / ショウ",
    kunyomi: "ほし",
    meaning: "Star",
    example: "星",
    romaji: "Hoshi"
  },
  {
    kanji: "太",
    onyomi: "タイ / タ",
    kunyomi: "ふとい",
    meaning: "Thick / Great",
    example: "太陽",
    romaji: "Taiyou"
  },
  {
    kanji: "陽",
    onyomi: "ヨウ",
    kunyomi: "ひ",
    meaning: "Sunshine",
    example: "太陽",
    romaji: "Taiyou"
  },
  {
    kanji: "月",
    onyomi: "ゲツ / ガツ",
    kunyomi: "つき",
    meaning: "Moon / Month",
    example: "月",
    romaji: "Tsuki"
  },
  {
    kanji: "朝",
    onyomi: "チョウ",
    kunyomi: "あさ",
    meaning: "Morning",
    example: "朝",
    romaji: "Asa"
  },
  {
    kanji: "昼",
    onyomi: "チュウ",
    kunyomi: "ひる",
    meaning: "Noon",
    example: "昼",
    romaji: "Hiru"
  },
  {
    kanji: "夜",
    onyomi: "ヤ",
    kunyomi: "よる",
    meaning: "Night",
    example: "夜",
    romaji: "Yoru"
  },
  {
    kanji: "晩",
    onyomi: "バン",
    kunyomi: "",
    meaning: "Evening",
    example: "今晩",
    romaji: "Konban"
  },
  {
    kanji: "今",
    onyomi: "コン / キン",
    kunyomi: "いま",
    meaning: "Now",
    example: "今日",
    romaji: "Kyou"
  },
  {
    kanji: "日",
    onyomi: "ニチ / ジツ",
    kunyomi: "ひ",
    meaning: "Day / Sun",
    example: "今日",
    romaji: "Kyou"
  },
  {
    kanji: "明",
    onyomi: "メイ",
    kunyomi: "あかるい",
    meaning: "Bright",
    example: "明日",
    romaji: "Ashita"
  },
  {
    kanji: "昨",
    onyomi: "サク",
    kunyomi: "",
    meaning: "Yesterday",
    example: "昨日",
    romaji: "Kinou"
  },
  {
    kanji: "先",
    onyomi: "セン",
    kunyomi: "さき",
    meaning: "Before / Ahead",
    example: "先月",
    romaji: "Sengetsu"
  },
  {
    kanji: "週",
    onyomi: "シュウ",
    kunyomi: "",
    meaning: "Week",
    example: "週間",
    romaji: "Shuukan"
  },
  {
    kanji: "曜",
    onyomi: "ヨウ",
    kunyomi: "",
    meaning: "Day of Week",
    example: "月曜日",
    romaji: "Getsuyoubi"
  },
  {
    kanji: "誕",
    onyomi: "タン",
    kunyomi: "",
    meaning: "Born",
    example: "誕生日",
    romaji: "Tanjobi"
  },
  {
    kanji: "住",
    onyomi: "ジュウ",
    kunyomi: "すむ",
    meaning: "Live",
    example: "住所",
    romaji: "Juusho"
  },
  {
    kanji: "所",
    onyomi: "ショ",
    kunyomi: "ところ",
    meaning: "Place",
    example: "住所",
    romaji: "Juusho"
  },
  {
    kanji: "番",
    onyomi: "バン",
    kunyomi: "",
    meaning: "Number / Turn",
    example: "電話番号",
    romaji: "Denwabangou"
  },
  {
    kanji: "号",
    onyomi: "ゴウ",
    kunyomi: "",
    meaning: "Number",
    example: "電話番号",
    romaji: "Denwabangou"
  },
  {
    kanji: "地",
    onyomi: "チ / ジ",
    kunyomi: "",
    meaning: "Earth / Ground",
    example: "地図",
    romaji: "Chizu"
  },
  {
    kanji: "図",
    onyomi: "ズ / ト",
    kunyomi: "はかる",
    meaning: "Map / Plan",
    example: "地図",
    romaji: "Chizu"
  },
  {
    kanji: "国",
    onyomi: "コク",
    kunyomi: "くに",
    meaning: "Country",
    example: "国",
    romaji: "Kuni"
  },
  {
    kanji: "世",
    onyomi: "セイ / セ",
    kunyomi: "よ",
    meaning: "World / Generation",
    example: "世界",
    romaji: "Sekai"
  },
  {
    kanji: "界",
    onyomi: "カイ",
    kunyomi: "",
    meaning: "World",
    example: "世界",
    romaji: "Sekai"
  },
  {
    kanji: "町",
    onyomi: "チョウ",
    kunyomi: "まち",
    meaning: "Town",
    example: "町",
    romaji: "Machi"
  },
  {
    kanji: "道",
    onyomi: "ドウ",
    kunyomi: "みち",
    meaning: "Road",
    example: "道",
    romaji: "Michi"
  },
  {
    kanji: "橋",
    onyomi: "キョウ",
    kunyomi: "はし",
    meaning: "Bridge",
    example: "橋",
    romaji: "Hashi"
  },
  {
    kanji: "玄",
    onyomi: "ゲン",
    kunyomi: "",
    meaning: "Deep",
    example: "玄関",
    romaji: "Genkan"
  },
  {
    kanji: "関",
    onyomi: "カン",
    kunyomi: "せき",
    meaning: "Barrier / Connection",
    example: "玄関",
    romaji: "Genkan"
  },
  {
    kanji: "室",
    onyomi: "シツ",
    kunyomi: "むろ",
    meaning: "Room",
    example: "部屋",
    romaji: "Heya"
  },
  {
    kanji: "屋",
    onyomi: "オク",
    kunyomi: "や",
    meaning: "House / Shop",
    example: "部屋",
    romaji: "Heya"
  },
  {
    kanji: "台",
    onyomi: "ダイ / タイ",
    kunyomi: "",
    meaning: "Stand / Table",
    example: "台所",
    romaji: "Daidokoro"
  },
  {
    kanji: "所",
    onyomi: "ショ",
    kunyomi: "ところ",
    meaning: "Place",
    example: "台所",
    romaji: "Daidokoro"
  },
  {
    kanji: "風",
    onyomi: "フウ",
    kunyomi: "かぜ",
    meaning: "Wind",
    example: "風呂",
    romaji: "Furo"
  },
  {
    kanji: "呂",
    onyomi: "ロ",
    kunyomi: "",
    meaning: "Spine / Music",
    example: "風呂",
    romaji: "Furo"
  },
  {
    kanji: "庭",
    onyomi: "テイ",
    kunyomi: "にわ",
    meaning: "Garden",
    example: "庭",
    romaji: "Niwa"
  },
  {
    kanji: "階",
    onyomi: "カイ",
    kunyomi: "",
    meaning: "Floor / Story",
    example: "階段",
    romaji: "Kaidan"
  },
  {
    kanji: "段",
    onyomi: "ダン",
    kunyomi: "",
    meaning: "Step / Grade",
    example: "階段",
    romaji: "Kaidan"
  },
  {
    kanji: "窓",
    onyomi: "ソウ",
    kunyomi: "まど",
    meaning: "Window",
    example: "窓",
    romaji: "Mado"
  },
  {
    kanji: "鍵",
    onyomi: "ケン",
    kunyomi: "かぎ",
    meaning: "Key",
    example: "鍵",
    romaji: "Kagi"
  },
  {
    kanji: "電",
    onyomi: "デン",
    kunyomi: "",
    meaning: "Electricity",
    example: "電気",
    romaji: "Denki"
  },
  {
    kanji: "気",
    onyomi: "キ",
    kunyomi: "き",
    meaning: "Energy",
    example: "電気",
    romaji: "Denki"
  },
  {
    kanji: "冷",
    onyomi: "レイ",
    kunyomi: "つめたい",
    meaning: "Cold",
    example: "冷蔵庫",
    romaji: "Reizouko"
  },
  {
    kanji: "蔵",
    onyomi: "ゾウ",
    kunyomi: "くら",
    meaning: "Storehouse",
    example: "冷蔵庫",
    romaji: "Reizouko"
  },
  {
    kanji: "庫",
    onyomi: "コ",
    kunyomi: "くら",
    meaning: "Warehouse",
    example: "冷蔵庫",
    romaji: "Reizouko"
  },
  {
    kanji: "洗",
    onyomi: "セン",
    kunyomi: "あらう",
    meaning: "Wash",
    example: "洗濯機",
    romaji: "Sentakuki"
  },
  {
    kanji: "濯",
    onyomi: "タク",
    kunyomi: "すすぐ",
    meaning: "Wash",
    example: "洗濯機",
    romaji: "Sentakuki"
  },
  {
    kanji: "機",
    onyomi: "キ",
    kunyomi: "はた",
    meaning: "Machine",
    example: "洗濯機",
    romaji: "Sentakuki"
  },
  {
    kanji: "計",
    onyomi: "ケイ",
    kunyomi: "はかる",
    meaning: "Measure",
    example: "時計",
    romaji: "Tokei"
  },
  {
    kanji: "時",
    onyomi: "ジ",
    kunyomi: "とき",
    meaning: "Time",
    example: "時計",
    romaji: "Tokei"
  },
  {
    kanji: "眼",
    onyomi: "ガン",
    kunyomi: "まなこ",
    meaning: "Eyeball",
    example: "眼鏡",
    romaji: "Megane"
  },
  {
    kanji: "鏡",
    onyomi: "キョウ",
    kunyomi: "かがみ",
    meaning: "Mirror",
    example: "眼鏡",
    romaji: "Megane"
  },
  {
    kanji: "服",
    onyomi: "フク",
    kunyomi: "",
    meaning: "Clothes",
    example: "服",
    romaji: "Fuku"
  },
  {
    kanji: "靴",
    onyomi: "カ",
    kunyomi: "くつ",
    meaning: "Shoes",
    example: "靴",
    romaji: "Kutsu"
  },
  {
    kanji: "車",
    onyomi: "シャ",
    kunyomi: "くるま",
    meaning: "Car",
    example: "車",
    romaji: "Kuruma"
  },
  {
    kanji: "自",
    onyomi: "ジ / シ",
    kunyomi: "みずから",
    meaning: "Self",
    example: "自転車",
    romaji: "Jitensha"
  },
  {
    kanji: "転",
    onyomi: "テン",
    kunyomi: "ころぶ",
    meaning: "Turn",
    example: "自転車",
    romaji: "Jitensha"
  },
  {
    kanji: "電",
    onyomi: "デン",
    kunyomi: "",
    meaning: "Electricity",
    example: "電車",
    romaji: "Densha"
  },
  {
    kanji: "飛",
    onyomi: "ヒ",
    kunyomi: "とぶ",
    meaning: "Fly",
    example: "飛行機",
    romaji: "Hikouki"
  },
  {
    kanji: "行",
    onyomi: "コウ",
    kunyomi: "いく",
    meaning: "Go",
    example: "飛行機",
    romaji: "Hikouki"
  },
  {
    kanji: "船",
    onyomi: "セン",
    kunyomi: "ふね",
    meaning: "Ship",
    example: "船",
    romaji: "Fune"
  },
  {
    kanji: "新",
    onyomi: "シン",
    kunyomi: "あたらしい",
    meaning: "New",
    example: "新幹線",
    romaji: "Shinkansen"
  },
  {
    kanji: "幹",
    onyomi: "カン",
    kunyomi: "みき",
    meaning: "Main / Tree Trunk",
    example: "新幹線",
    romaji: "Shinkansen"
  },
  {
    kanji: "線",
    onyomi: "セン",
    kunyomi: "すじ",
    meaning: "Line",
    example: "新幹線",
    romaji: "Shinkansen"
  },
  {
    kanji: "切",
    onyomi: "セツ",
    kunyomi: "きる",
    meaning: "Cut",
    example: "切符",
    romaji: "Kippu"
  },
  {
    kanji: "符",
    onyomi: "フ",
    kunyomi: "",
    meaning: "Token / Sign",
    example: "切符",
    romaji: "Kippu"
  },
  {
    kanji: "免",
    onyomi: "メン",
    kunyomi: "",
    meaning: "Exemption",
    example: "免許",
    romaji: "Menkyo"
  },
  {
    kanji: "許",
    onyomi: "キョ",
    kunyomi: "ゆるす",
    meaning: "Permit",
    example: "免許",
    romaji: "Menkyo"
  },
  {
    kanji: "仕",
    onyomi: "シ / ジ",
    kunyomi: "つかえる",
    meaning: "Serve",
    example: "仕事",
    romaji: "Shigoto"
  },
  {
    kanji: "事",
    onyomi: "ジ / ズ",
    kunyomi: "こと",
    meaning: "Thing / Matter",
    example: "仕事",
    romaji: "Shigoto"
  },
  {
    kanji: "議",
    onyomi: "ギ",
    kunyomi: "",
    meaning: "Deliberate",
    example: "会議",
    romaji: "Kaigi"
  },
  {
    kanji: "授",
    onyomi: "ジュ",
    kunyomi: "さずける",
    meaning: "Grant",
    example: "授業",
    romaji: "Jugyou"
  },
  {
    kanji: "業",
    onyomi: "ギョウ",
    kunyomi: "",
    meaning: "Business",
    example: "授業",
    romaji: "Jugyou"
  },
  {
    kanji: "試",
    onyomi: "シ",
    kunyomi: "こころみる / ためす",
    meaning: "Test",
    example: "試験",
    romaji: "Shiken"
  },
  {
    kanji: "験",
    onyomi: "ケン",
    kunyomi: "",
    meaning: "Test",
    example: "試験",
    romaji: "Shiken"
  },
  {
    kanji: "問",
    onyomi: "モン",
    kunyomi: "とう",
    meaning: "Question",
    example: "問題",
    romaji: "Mondai"
  },
  {
    kanji: "題",
    onyomi: "ダイ",
    kunyomi: "",
    meaning: "Topic",
    example: "問題",
    romaji: "Mondai"
  },
  {
    kanji: "答",
    onyomi: "トウ",
    kunyomi: "こたえる",
    meaning: "Answer",
    example: "答え",
    romaji: "Kotae"
  },
  {
    kanji: "質",
    onyomi: "シツ / シチ",
    kunyomi: "たち",
    meaning: "Quality",
    example: "質問",
    romaji: "Shitsumon"
  },
  {
    kanji: "宿",
    onyomi: "シュク",
    kunyomi: "やど",
    meaning: "Lodge",
    example: "宿題",
    romaji: "Shukudai"
  },
  {
    kanji: "題",
    onyomi: "ダイ",
    kunyomi: "",
    meaning: "Topic",
    example: "宿題",
    romaji: "Shukudai"
  },
  {
    kanji: "漢",
    onyomi: "カン",
    kunyomi: "",
    meaning: "Chinese",
    example: "漢字",
    romaji: "Kanji"
  },
  {
    kanji: "字",
    onyomi: "ジ",
    kunyomi: "あざ",
    meaning: "Character",
    example: "漢字",
    romaji: "Kanji"
  },
  {
    kanji: "単",
    onyomi: "タン",
    kunyomi: "ひとえ",
    meaning: "Single",
    example: "単語",
    romaji: "Tango"
  },
  {
    kanji: "語",
    onyomi: "ゴ",
    kunyomi: "かたる",
    meaning: "Language / Word",
    example: "単語",
    romaji: "Tango"
  },
  {
    kanji: "文",
    onyomi: "ブン / モン",
    kunyomi: "ふみ",
    meaning: "Writing / Sentence",
    example: "文法",
    romaji: "Bunpou"
  },
  {
    kanji: "法",
    onyomi: "ホウ / ハッ / ホッ",
    kunyomi: "",
    meaning: "Law / Method",
    example: "文法",
    romaji: "Bunpou"
  },
  {
    kanji: "発",
    onyomi: "ハツ",
    kunyomi: "",
    meaning: "Depart / Emit",
    example: "発音",
    romaji: "Hatsuon"
  },
  {
    kanji: "音",
    onyomi: "オン / イン",
    kunyomi: "おと / ね",
    meaning: "Sound",
    example: "発音",
    romaji: "Hatsuon"
  },
  {
    kanji: "意",
    onyomi: "イ",
    kunyomi: "",
    meaning: "Idea",
    example: "意味",
    romaji: "Imi"
  },
  {
    kanji: "味",
    onyomi: "ミ",
    kunyomi: "あじ",
    meaning: "Taste / Meaning",
    example: "意味",
    romaji: "Imi"
  },
  {
    kanji: "言",
    onyomi: "ゲン / ゴン",
    kunyomi: "いう / こと",
    meaning: "Say",
    example: "言葉",
    romaji: "Kotoba"
  },
  {
    kanji: "葉",
    onyomi: "ヨウ",
    kunyomi: "は",
    meaning: "Leaf / Word",
    example: "言葉",
    romaji: "Kotoba"
  },
  {
    kanji: "語",
    onyomi: "ゴ",
    kunyomi: "かたる",
    meaning: "Language",
    example: "語彙",
    romaji: "Goi"
  },
  {
    kanji: "彙",
    onyomi: "イ",
    kunyomi: "",
    meaning: "Glossary",
    example: "語彙",
    romaji: "Goi"
  },
  {
    kanji: "会",
    onyomi: "カイ",
    kunyomi: "あう",
    meaning: "Meet",
    example: "会話",
    romaji: "Kaiwa"
  },
  {
    kanji: "話",
    onyomi: "ワ",
    kunyomi: "はなす",
    meaning: "Speak",
    example: "会話",
    romaji: "Kaiwa"
  },
  {
    kanji: "作",
    onyomi: "サク",
    kunyomi: "つくる",
    meaning: "Make",
    example: "作文",
    romaji: "Sakubun"
  },
  {
    kanji: "文",
    onyomi: "ブン",
    kunyomi: "ふみ",
    meaning: "Writing",
    example: "作文",
    romaji: "Sakubun"
  },
  {
    kanji: "物",
    onyomi: "ブツ / モツ",
    kunyomi: "もの",
    meaning: "Thing",
    example: "物語",
    romaji: "Monogatari"
  },
  {
    kanji: "語",
    onyomi: "ゴ",
    kunyomi: "かたる",
    meaning: "Tell",
    example: "物語",
    romaji: "Monogatari"
  },
  {
    kanji: "体",
    onyomi: "タイ / テイ",
    kunyomi: "からだ",
    meaning: "Body",
    example: "体",
    romaji: "Karada"
  },
  {
    kanji: "頭",
    onyomi: "トウ / ズ",
    kunyomi: "あたま",
    meaning: "Head",
    example: "頭",
    romaji: "Atama"
  },
  {
    kanji: "顔",
    onyomi: "ガン",
    kunyomi: "かお",
    meaning: "Face",
    example: "顔",
    romaji: "Kao"
  },
  {
    kanji: "目",
    onyomi: "モク / ボク",
    kunyomi: "め",
    meaning: "Eye",
    example: "目",
    romaji: "Me"
  },
  {
    kanji: "耳",
    onyomi: "ジ",
    kunyomi: "みみ",
    meaning: "Ear",
    example: "耳",
    romaji: "Mimi"
  },
  {
    kanji: "口",
    onyomi: "コウ / ク",
    kunyomi: "くち",
    meaning: "Mouth",
    example: "口",
    romaji: "Kuchi"
  },
  {
    kanji: "手",
    onyomi: "シュ",
    kunyomi: "て",
    meaning: "Hand",
    example: "手",
    romaji: "Te"
  },
  {
    kanji: "足",
    onyomi: "ソク",
    kunyomi: "あし",
    meaning: "Foot",
    example: "足",
    romaji: "Ashi"
  },
  {
    kanji: "背",
    onyomi: "ハイ",
    kunyomi: "せ / そむく",
    meaning: "Back / Height",
    example: "背中",
    romaji: "Senaka"
  },
  {
    kanji: "中",
    onyomi: "チュウ",
    kunyomi: "なか",
    meaning: "Inside",
    example: "背中",
    romaji: "Senaka"
  },
  {
    kanji: "病",
    onyomi: "ビョウ",
    kunyomi: "やむ",
    meaning: "Sick",
    example: "病気",
    romaji: "Byouki"
  },
  {
    kanji: "気",
    onyomi: "キ",
    kunyomi: "き",
    meaning: "Spirit",
    example: "病気",
    romaji: "Byouki"
  },
  {
    kanji: "薬",
    onyomi: "ヤク",
    kunyomi: "くすり",
    meaning: "Medicine",
    example: "薬",
    romaji: "Kusuri"
  },
  {
    kanji: "活",
    onyomi: "カツ",
    kunyomi: "いきる",
    meaning: "Active / Living",
    example: "生活",
    romaji: "Seikatsu"
  },
  {
    kanji: "習",
    onyomi: "シュウ",
    kunyomi: "ならう",
    meaning: "Learn",
    example: "習慣",
    romaji: "Shuukan"
  },
  {
    kanji: "慣",
    onyomi: "カン",
    kunyomi: "なれる",
    meaning: "Get Used To",
    example: "習慣",
    romaji: "Shuukan"
  },
  {
    kanji: "経",
    onyomi: "ケイ / キョウ",
    kunyomi: "へる",
    meaning: "Pass / Manage",
    example: "経験",
    romaji: "Keiken"
  },
  {
    kanji: "験",
    onyomi: "ケン",
    kunyomi: "",
    meaning: "Test",
    example: "経験",
    romaji: "Keiken"
  },
  {
    kanji: "計",
    onyomi: "ケイ",
    kunyomi: "はかる",
    meaning: "Plan",
    example: "計画",
    romaji: "Keikaku"
  },
  {
    kanji: "画",
    onyomi: "ガ / カク",
    kunyomi: "",
    meaning: "Plan",
    example: "計画",
    romaji: "Keikaku"
  },
  {
    kanji: "希",
    onyomi: "キ",
    kunyomi: "まれ",
    meaning: "Hope",
    example: "希望",
    romaji: "Kibou"
  },
  {
    kanji: "望",
    onyomi: "ボウ / モウ",
    kunyomi: "のぞむ",
    meaning: "Hope",
    example: "希望",
    romaji: "Kibou"
  },
  {
    kanji: "夢",
    onyomi: "ム",
    kunyomi: "ゆめ",
    meaning: "Dream",
    example: "夢",
    romaji: "Yume"
  },
  {
    kanji: "目",
    onyomi: "モク",
    kunyomi: "め",
    meaning: "Eye / Goal",
    example: "目標",
    romaji: "Mokuhyou"
  },
  {
    kanji: "標",
    onyomi: "ヒョウ",
    kunyomi: "",
    meaning: "Signpost",
    example: "目標",
    romaji: "Mokuhyou"
  },
  {
    kanji: "約",
    onyomi: "ヤク",
    kunyomi: "",
    meaning: "Promise",
    example: "約束",
    romaji: "Yakusoku"
  },
  {
    kanji: "束",
    onyomi: "ソク",
    kunyomi: "たば",
    meaning: "Bundle",
    example: "約束",
    romaji: "Yakusoku"
  },
  {
    kanji: "招",
    onyomi: "ショウ",
    kunyomi: "まねく",
    meaning: "Invite",
    example: "招待",
    romaji: "Shoutai"
  },
  {
    kanji: "待",
    onyomi: "タイ",
    kunyomi: "まつ",
    meaning: "Wait",
    example: "招待",
    romaji: "Shoutai"
  },
  {
    kanji: "故",
    onyomi: "コ",
    kunyomi: "ゆえ",
    meaning: "Accident / Reason",
    example: "事故",
    romaji: "Jiko"
  },
  {
    kanji: "地",
    onyomi: "チ / ジ",
    kunyomi: "",
    meaning: "Earth",
    example: "地震",
    romaji: "Jishin"
  },
  {
    kanji: "震",
    onyomi: "シン",
    kunyomi: "ふるえる",
    meaning: "Quake",
    example: "地震",
    romaji: "Jishin"
  },
  {
    kanji: "火",
    onyomi: "カ",
    kunyomi: "ひ",
    meaning: "Fire",
    example: "火事",
    romaji: "Kaji"
  },
  {
    kanji: "事",
    onyomi: "ジ",
    kunyomi: "こと",
    meaning: "Matter",
    example: "火事",
    romaji: "Kaji"
  },
  {
    kanji: "注",
    onyomi: "チュウ",
    kunyomi: "そそぐ",
    meaning: "Pour / Attention",
    example: "注意",
    romaji: "Chuui"
  },
  {
    kanji: "足",
    onyomi: "ソク",
    kunyomi: "たりる",
    meaning: "Sufficient",
    example: "足りる",
    romaji: "Tariru"
  },
  {
    kanji: "必",
    onyomi: "ヒツ",
    kunyomi: "かならず",
    meaning: "Certain",
    example: "必要",
    romaji: "Hitsuyou"
  },
  {
    kanji: "要",
    onyomi: "ヨウ",
    kunyomi: "いる",
    meaning: "Need",
    example: "必要",
    romaji: "Hitsuyou"
  },
  {
    kanji: "切",
    onyomi: "セツ",
    kunyomi: "きる",
    meaning: "Important",
    example: "大切",
    romaji: "Taisetsu"
  },
  {
    kanji: "丈",
    onyomi: "ジョウ",
    kunyomi: "たけ",
    meaning: "Height",
    example: "丈夫",
    romaji: "Joubu"
  },
  {
    kanji: "夫",
    onyomi: "フ / フウ",
    kunyomi: "おっと",
    meaning: "Husband",
    example: "丈夫",
    romaji: "Joubu"
  },
  {
    kanji: "同",
    onyomi: "ドウ",
    kunyomi: "おなじ",
    meaning: "Same",
    example: "同じ",
    romaji: "Onaji"
  },
  {
    kanji: "違",
    onyomi: "イ",
    kunyomi: "ちがう",
    meaning: "Different",
    example: "違う",
    romaji: "Chigau"
  },
  {
    kanji: "特",
    onyomi: "トク",
    kunyomi: "",
    meaning: "Special",
    example: "特別",
    romaji: "Tokubetsu"
  },
  {
    kanji: "別",
    onyomi: "ベツ",
    kunyomi: "わかれる",
    meaning: "Separate",
    example: "特別",
    romaji: "Tokubetsu"
  },
  {
    kanji: "普",
    onyomi: "フ",
    kunyomi: "",
    meaning: "Universal",
    example: "普通",
    romaji: "Futsuu"
  },
  {
    kanji: "通",
    onyomi: "ツウ",
    kunyomi: "とおる",
    meaning: "Pass Through",
    example: "普通",
    romaji: "Futsuu"
  },
  {
    kanji: "他",
    onyomi: "タ",
    kunyomi: "ほか",
    meaning: "Other",
    example: "他",
    romaji: "Hoka"
  },
  {
    kanji: "色",
    onyomi: "ショク / シキ",
    kunyomi: "いろ",
    meaning: "Color",
    example: "色々",
    romaji: "Iroiro"
  },
  {
    kanji: "確",
    onyomi: "カク",
    kunyomi: "たしか",
    meaning: "Certain",
    example: "確か",
    romaji: "Tashika"
  },
  {
    kanji: "本",
    onyomi: "ホン",
    kunyomi: "もと",
    meaning: "Book / Origin",
    example: "本当",
    romaji: "Hontou"
  },
  {
    kanji: "当",
    onyomi: "トウ",
    kunyomi: "あたる",
    meaning: "Hit / Right",
    example: "本当",
    romaji: "Hontou"
  },
  {
    kanji: "一",
    onyomi: "イチ / イツ",
    kunyomi: "ひとつ",
    meaning: "One",
    example: "一番",
    romaji: "Ichiban"
  },
  {
    kanji: "番",
    onyomi: "バン",
    kunyomi: "",
    meaning: "Turn / Number",
    example: "一番",
    romaji: "Ichiban"
  },
  {
    kanji: "前",
    onyomi: "ゼン",
    kunyomi: "まえ",
    meaning: "Front",
    example: "前",
    romaji: "Mae"
  },
  {
    kanji: "後",
    onyomi: "ゴ / コウ",
    kunyomi: "うしろ / あと",
    meaning: "After / Back",
    example: "後ろ",
    romaji: "Ushiro"
  },
  {
    kanji: "上",
    onyomi: "ジョウ",
    kunyomi: "うえ",
    meaning: "Above",
    example: "上",
    romaji: "Ue"
  },
  {
    kanji: "下",
    onyomi: "カ / ゲ",
    kunyomi: "した",
    meaning: "Below",
    example: "下",
    romaji: "Shita"
  },
  {
    kanji: "中",
    onyomi: "チュウ",
    kunyomi: "なか",
    meaning: "Inside",
    example: "中",
    romaji: "Naka"
  },
  {
    kanji: "外",
    onyomi: "ガイ / ゲ",
    kunyomi: "そと / はずす",
    meaning: "Outside",
    example: "外",
    romaji: "Soto"
  },
  {
    kanji: "隣",
    onyomi: "リン",
    kunyomi: "となり",
    meaning: "Next To",
    example: "隣",
    romaji: "Tonari"
  },
  {
    kanji: "近",
    onyomi: "キン",
    kunyomi: "ちかい",
    meaning: "Near",
    example: "近く",
    romaji: "Chikaku"
  },
  {
    kanji: "間",
    onyomi: "カン / ケン",
    kunyomi: "あいだ / ま",
    meaning: "Between",
    example: "間",
    romaji: "Aida"
  },
  {
    kanji: "横",
    onyomi: "オウ",
    kunyomi: "よこ",
    meaning: "Side",
    example: "横",
    romaji: "Yoko"
  },
  {
    kanji: "右",
    onyomi: "ウ / ユウ",
    kunyomi: "みぎ",
    meaning: "Right",
    example: "右",
    romaji: "Migi"
  },
  {
    kanji: "左",
    onyomi: "サ",
    kunyomi: "ひだり",
    meaning: "Left",
    example: "左",
    romaji: "Hidari"
  },
  {
    kanji: "東",
    onyomi: "トウ",
    kunyomi: "ひがし",
    meaning: "East",
    example: "東",
    romaji: "Higashi"
  },
  {
    kanji: "西",
    onyomi: "セイ / サイ",
    kunyomi: "にし",
    meaning: "West",
    example: "西",
    romaji: "Nishi"
  },
  {
    kanji: "南",
    onyomi: "ナン",
    kunyomi: "みなみ",
    meaning: "South",
    example: "南",
    romaji: "Minami"
  },
  {
    kanji: "北",
    onyomi: "ホク",
    kunyomi: "きた",
    meaning: "North",
    example: "北",
    romaji: "Kita"
  },
  {
    kanji: "理",
    onyomi: "リ",
    kunyomi: "ことわり",
    meaning: "Reason",
    example: "理由",
    romaji: "Riyuu"
  },
  {
    kanji: "由",
    onyomi: "ユ / ユウ / ユイ",
    kunyomi: "よし",
    meaning: "Reason",
    example: "理由",
    romaji: "Riyuu"
  },
  {
    kanji: "方",
    onyomi: "ホウ",
    kunyomi: "かた",
    meaning: "Direction / Person",
    example: "方法",
    romaji: "Houhou"
  },
  {
    kanji: "目",
    onyomi: "モク",
    kunyomi: "め",
    meaning: "Goal",
    example: "目的",
    romaji: "Mokuteki"
  },
  {
    kanji: "的",
    onyomi: "テキ",
    kunyomi: "まと",
    meaning: "Target",
    example: "目的",
    romaji: "Mokuteki"
  },
  {
    kanji: "原",
    onyomi: "ゲン",
    kunyomi: "はら",
    meaning: "Origin",
    example: "原因",
    romaji: "Genin"
  },
  {
    kanji: "因",
    onyomi: "イン",
    kunyomi: "よる",
    meaning: "Cause",
    example: "原因",
    romaji: "Genin"
  },
  {
    kanji: "結",
    onyomi: "ケツ",
    kunyomi: "むすぶ",
    meaning: "Tie",
    example: "結果",
    romaji: "Kekka"
  },
  {
    kanji: "果",
    onyomi: "カ",
    kunyomi: "はたす",
    meaning: "Result / Fruit",
    example: "結果",
    romaji: "Kekka"
  },
  {
    kanji: "成",
    onyomi: "セイ",
    kunyomi: "なる",
    meaning: "Become",
    example: "成功",
    romaji: "Seikou"
  },
  {
    kanji: "功",
    onyomi: "コウ",
    kunyomi: "",
    meaning: "Achievement",
    example: "成功",
    romaji: "Seikou"
  },
  {
    kanji: "失",
    onyomi: "シツ",
    kunyomi: "うしなう",
    meaning: "Lose",
    example: "失敗",
    romaji: "Shippai"
  },
  {
    kanji: "敗",
    onyomi: "ハイ",
    kunyomi: "やぶれる",
    meaning: "Lose",
    example: "失敗",
    romaji: "Shippai"
  },
  {
    kanji: "準",
    onyomi: "ジュン",
    kunyomi: "",
    meaning: "Prepare",
    example: "準備",
    romaji: "Junbi"
  },
  {
    kanji: "備",
    onyomi: "ビ",
    kunyomi: "そなえる",
    meaning: "Equip",
    example: "準備",
    romaji: "Junbi"
  },
  {
    kanji: "整",
    onyomi: "セイ",
    kunyomi: "ととのえる",
    meaning: "Organize",
    example: "整理",
    romaji: "Seiri"
  },
  {
    kanji: "掃",
    onyomi: "ソウ",
    kunyomi: "はく",
    meaning: "Sweep",
    example: "掃除",
    romaji: "Souji"
  },
  {
    kanji: "除",
    onyomi: "ジョ / ジ",
    kunyomi: "のぞく",
    meaning: "Exclude",
    example: "掃除",
    romaji: "Souji"
  },
  {
    kanji: "買",
    onyomi: "バイ",
    kunyomi: "かう",
    meaning: "Buy",
    example: "買い物",
    romaji: "Kaimono"
  },
  {
    kanji: "物",
    onyomi: "ブツ / モツ",
    kunyomi: "もの",
    meaning: "Thing",
    example: "買い物",
    romaji: "Kaimono"
  },
  {
    kanji: "出",
    onyomi: "シュツ",
    kunyomi: "でる",
    meaning: "Go Out",
    example: "出張",
    romaji: "Shutchou"
  },
  {
    kanji: "張",
    onyomi: "チョウ",
    kunyomi: "はる",
    meaning: "Stretch",
    example: "出張",
    romaji: "Shutchou"
  },
  {
    kanji: "歓",
    onyomi: "カン",
    kunyomi: "よろこぶ",
    meaning: "Delight",
    example: "歓迎会",
    romaji: "Kangeikai"
  },
  {
    kanji: "迎",
    onyomi: "ゲイ",
    kunyomi: "むかえる",
    meaning: "Welcome",
    example: "歓迎会",
    romaji: "Kangeikai"
  },
  {
    kanji: "送",
    onyomi: "ソウ",
    kunyomi: "おくる",
    meaning: "Send Off",
    example: "送別会",
    romaji: "Soubetsukai"
  },
  {
    kanji: "別",
    onyomi: "ベツ",
    kunyomi: "わかれる",
    meaning: "Separate",
    example: "送別会",
    romaji: "Soubetsukai"
  },
  {
    kanji: "会",
    onyomi: "カイ",
    kunyomi: "あう",
    meaning: "Meet",
    example: "会場",
    romaji: "Kaijou"
  },
  {
    kanji: "場",
    onyomi: "ジョウ",
    kunyomi: "ば",
    meaning: "Place",
    example: "会場",
    romaji: "Kaijou"
  },
  {
    kanji: "席",
    onyomi: "セキ",
    kunyomi: "",
    meaning: "Seat",
    example: "席",
    romaji: "Seki"
  },
  {
    kanji: "由",
    onyomi: "ユ / ユウ / ユイ",
    kunyomi: "よし",
    meaning: "Reason",
    example: "自由",
    romaji: "Jiyuu"
  },
  {
    kanji: "平",
    onyomi: "ヘイ / ビョウ",
    kunyomi: "たいら",
    meaning: "Flat / Peace",
    example: "平等",
    romaji: "Byoudou"
  },
  {
    kanji: "等",
    onyomi: "トウ",
    kunyomi: "ひとしい",
    meaning: "Equal",
    example: "平等",
    romaji: "Byoudou"
  },
  {
    kanji: "外",
    onyomi: "ガイ",
    kunyomi: "そと",
    meaning: "Outside",
    example: "外国",
    romaji: "Gaikoku"
  },
  {
    kanji: "留",
    onyomi: "リュウ / ル",
    kunyomi: "とめる",
    meaning: "Stay",
    example: "留学",
    romaji: "Ryuugaku"
  },
  {
    kanji: "主",
    onyomi: "シュ",
    kunyomi: "ぬし / おも",
    meaning: "Master / Main",
    example: "主婦",
    romaji: "Shufu"
  },
  {
    kanji: "婦",
    onyomi: "フ",
    kunyomi: "",
    meaning: "Woman",
    example: "主婦",
    romaji: "Shufu"
  },
  {
    kanji: "弁",
    onyomi: "ベン",
    kunyomi: "",
    meaning: "Speech",
    example: "弁護士",
    romaji: "Bengoshi"
  },
  {
    kanji: "護",
    onyomi: "ゴ",
    kunyomi: "まもる",
    meaning: "Protect",
    example: "弁護士",
    romaji: "Bengoshi"
  },
  {
    kanji: "通",
    onyomi: "ツウ",
    kunyomi: "とおる",
    meaning: "Pass Through",
    example: "通訳",
    romaji: "Tsuuyaku"
  },
  {
    kanji: "訳",
    onyomi: "ヤク",
    kunyomi: "わけ",
    meaning: "Translate / Reason",
    example: "通訳",
    romaji: "Tsuuyaku"
  },
  {
    kanji: "翻",
    onyomi: "ホン",
    kunyomi: "ひるがえす",
    meaning: "Turn Over / Translate",
    example: "翻訳",
    romaji: "Honyaku"
  },
  {
    kanji: "訳",
    onyomi: "ヤク",
    kunyomi: "わけ",
    meaning: "Translate",
    example: "翻訳",
    romaji: "Honyaku"
  }

];

// Expose globals for browser (already defined as `const vocabulary` and `const kanji`).
