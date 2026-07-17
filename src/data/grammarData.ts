export interface GrammarExample {
  japanese: string;
  romaji: string;
  english: string;
}

export interface GrammarItem {
  id: number;
  pattern: string;
  romaji: string;
  meaning: string;
  level: string;
  category: string;
  explanation: string;
  examples: GrammarExample[];
  studyTip: string;
}

export const grammarData: GrammarItem[] = [
  {
    id: 1,
    pattern: "~は~です",
    romaji: "wa ~ desu",
    meaning: "X is Y (Copula)",
    level: "N5",
    category: "Basic",
    explanation: "Used to state that X is Y. は is the topic marker, です is the copula (to be).",
    examples: [
      {
        japanese: "わたしは学生です。",
        romaji: "Watashi wa gakusei desu.",
        english: "I am a student."
      },
      {
        japanese: "これは本です。",
        romaji: "Kore wa hon desu.",
        english: "This is a book."
      }
    ],
    studyTip: "は marks the TOPIC of the sentence, not always the grammatical subject."
  },
  {
    id: 2,
    pattern: "~じゃないです",
    romaji: "~ janai desu",
    meaning: "X is not Y (Negative copula)",
    level: "N5",
    category: "Basic",
    explanation: "Used to state that X is not Y. The more formal spoken version is じゃありません, and formal written is ではありません.",
    examples: [
      {
        japanese: "これはペンじゃないです。",
        romaji: "Kore wa pen janai desu.",
        english: "This is not a pen."
      }
    ],
    studyTip: "じゃ is a colloquial contraction of では, commonly used in everyday speech."
  },
  {
    id: 3,
    pattern: "~があります / ~がいます",
    romaji: "~ ga arimasu / ~ ga imasu",
    meaning: "There is / exists (Existence)",
    level: "N5",
    category: "Basic",
    explanation: "があります is used for inanimate objects, plants, and concepts. ~がいます is used for animate beings (people, animals).",
    examples: [
      {
        japanese: "つくえの上に本があります。",
        romaji: "Tsukue no ue ni hon ga arimasu.",
        english: "There is a book on the desk."
      },
      {
        japanese: "庭に犬がいます。",
        romaji: "Niwa ni inu ga imasu.",
        english: "There is a dog in the garden."
      }
    ],
    studyTip: "Always verify if the subject is animate (いる) or inanimate (ある) before choosing the verb."
  },
  {
    id: 4,
    pattern: "~てください",
    romaji: "~ te kudasai",
    meaning: "Please do (Request)",
    level: "N5",
    category: "Te-form",
    explanation: "Used to make a polite request. Formed by taking the verb in Te-form and adding ください.",
    examples: [
      {
        japanese: "日本語で話してください。",
        romaji: "Nihongo de hanashite kudasai.",
        english: "Please speak in Japanese."
      }
    ],
    studyTip: "To make the request sound even softer or more polite, you can replace ください with くださいませんか."
  },
  {
    id: 5,
    pattern: "~てくださいませんか",
    romaji: "~ te kudasaimasen ka",
    meaning: "Would you please do? (Polite Request)",
    level: "N4",
    category: "Te-form",
    explanation: "A softer, more polite request than ~てください. Formed by verb Te-form + くださいませんか.",
    examples: [
      {
        japanese: "塩を取ってくださいませんか。",
        romaji: "Shio wo totte kudasaimasen ka.",
        english: "Would you please pass the salt?"
      }
    ],
    studyTip: "This form is excellent for making polite requests of strangers or superiors."
  },
  {
    id: 6,
    pattern: "~ています",
    romaji: "~ te imasu",
    meaning: "Ongoing action or state (Present Continuous)",
    level: "N5",
    category: "Te-form",
    explanation: "Indicates an action in progress (similar to -ing in English) or a current state resulting from a past action.",
    examples: [
      {
        japanese: "今、日本語を勉強しています。",
        romaji: "Ima, nihongo wo benkyou shite imasu.",
        english: "I am studying Japanese now."
      }
    ],
    studyTip: "For verbs of motion like 行く (to go) and 来る (to come), ~ています indicates the resulting state (has gone and is there now)."
  },
  {
    id: 7,
    pattern: "~ましょう",
    romaji: "~ mashou",
    meaning: "Let's do (Suggestion)",
    level: "N5",
    category: "Verb Forms",
    explanation: "Used to suggest an action to someone, or to express a willingness to do something together. Attached to the verb Masu-stem.",
    examples: [
      {
        japanese: "一緒に帰りましょう。",
        romaji: "Issho ni kaerimashou.",
        english: "Let's go home together."
      }
    ],
    studyTip: "Adding 'ka' turns it into 'Shall we do X?' (e.g. 行きましょうか - Shall we go?)."
  },
  {
    id: 8,
    pattern: "~たいです",
    romaji: "~ tai desu",
    meaning: "Want to do (Desire)",
    level: "N5",
    category: "Verb Forms",
    explanation: "Expresses the speaker's desire to perform an action. Formed by replacing the verb's -masu ending with -tai.",
    examples: [
      {
        japanese: "日本に行きたいです。",
        romaji: "Nihon ni ikitai desu.",
        english: "I want to go to Japan."
      }
    ],
    studyTip: "The grammatical object of a -tai verb can be marked by either 'wo' or 'ga' (e.g., 水を飲いたい / 水が飲みたい)."
  },
  {
    id: 9,
    pattern: "~ないでください",
    romaji: "~ naide kudasai",
    meaning: "Please don't do (Negative Request)",
    level: "N5",
    category: "Verb Forms",
    explanation: "Used to request that someone refrain from doing an action. Formed by taking the verb in Nai-form and adding でください.",
    examples: [
      {
        japanese: "ここに写真を撮らないでください。",
        romaji: "Koko ni shashin wo toranaide kudasai.",
        english: "Please do not take pictures here."
      }
    ],
    studyTip: "Pay close attention to irregular verb conjugations in the Nai-form (e.g. する becomes しない, くる becomes こない)."
  },
  {
    id: 10,
    pattern: "~たことがある",
    romaji: "~ ta koto ga aru",
    meaning: "Have done before (Experience)",
    level: "N4",
    category: "Verb Forms",
    explanation: "Indicates that the speaker has the experience of doing something in the past. Uses the verb in Ta-form + ことがある.",
    examples: [
      {
        japanese: "富士山に登ったことがあります。",
        romaji: "Fujisan ni nobotta koto ga arimasu.",
        english: "I have climbed Mt. Fuji before."
      }
    ],
    studyTip: "Do not use this structure for recent events; it is strictly for long-term, memorable life experiences."
  },
  {
    id: 11,
    pattern: "~ことができる",
    romaji: "~ koto ga dekiru",
    meaning: "Can do (Ability)",
    level: "N4",
    category: "Verb Forms",
    explanation: "Expresses ability or possibility. Uses verb dictionary form + ことができる.",
    examples: [
      {
        japanese: "漢字を読むことができます。",
        romaji: "Kanji wo yomu koto ga dekimasu.",
        english: "I can read Kanji."
      }
    ],
    studyTip: "This is functionally equivalent to potential verb conjugations (e.g. 読める is 'can read')."
  },
  {
    id: 12,
    pattern: "~すぎる",
    romaji: "~ sugiru",
    meaning: "Too much (Excessive)",
    level: "N4",
    category: "Expressions",
    explanation: "Indicates that something is excessive or beyond a normal limit. Attached to verb stems and adjective bases.",
    examples: [
      {
        japanese: "夕べはお酒を飲みすぎました。",
        romaji: "Yuube wa osake wo nomisugimashita.",
        english: "I drank too much alcohol last night."
      }
    ],
    studyTip: "Conjugates exactly like a group 2 (ru-verb) verb (e.g. すぎる, すぎます, すぎた)."
  },
  {
    id: 13,
    pattern: "~やすい / ~にくい",
    romaji: "~ yasui / ~ nikui",
    meaning: "Easy / Hard to do",
    level: "N4",
    category: "Expressions",
    explanation: "やすい indicates an action is easy to carry out; にくい indicates it is difficult to do. Attached to verb Masu-stems.",
    examples: [
      {
        japanese: "このペンは書きやすいです。",
        romaji: "Kono pen wa kakiyasui desu.",
        english: "This pen is easy to write with."
      }
    ],
    studyTip: "Both forms behave grammatically like i-adjectives and follow standard adjective conjugations."
  },
  {
    id: 14,
    pattern: "~なければならない",
    romaji: "~ nakereba naranai",
    meaning: "Must do (Obligation)",
    level: "N4",
    category: "Verb Forms",
    explanation: "Indicates necessity or obligation. Formed by removing the 'i' from the verb's Nai-form and adding ければならない.",
    examples: [
      {
        japanese: "毎日、宿題をしなければなりません。",
        romaji: "Mainichi, shukudai wo shinakereba narimasen.",
        english: "I must do homework every day."
      }
    ],
    studyTip: "In casual conversations, this expression is frequently shortened to なきゃ or なくちゃ."
  },
  {
    id: 15,
    pattern: "~てもいいです",
    romaji: "~ te mo ii desu",
    meaning: "May do (Permission)",
    level: "N5",
    category: "Te-form",
    explanation: "Used to give or ask for permission. Formed by taking the verb in Te-form and adding もいいです.",
    examples: [
      {
        japanese: "ここで写真を撮ってもいいですか。",
        romaji: "Koko de shashin wo totte mo ii desu ka.",
        english: "May I take a picture here?"
      }
    ],
    studyTip: "To give permission politely, answer with はい、いいですよ (Yes, that's fine)."
  },
  {
    id: 16,
    pattern: "~てはいけない",
    romaji: "~ te wa ikenai",
    meaning: "Must not do (Prohibition)",
    level: "N5",
    category: "Te-form",
    explanation: "Used to state prohibition or rules. Formed by taking verb in Te-form + はいけません.",
    examples: [
      {
        japanese: "ここに車を止めてはいけません。",
        romaji: "Koko ni kuruma wo tomete wa ikemasen.",
        english: "You must not park your car here."
      }
    ],
    studyTip: "In spoken Japanese, ては is commonly contracted to ちゃ (e.g. とめちゃいけません)."
  },
  {
    id: 17,
    pattern: "~たり~たりする",
    romaji: "~ tari ~ tari suru",
    meaning: "Do things like (Representative list)",
    level: "N5",
    category: "Verb Forms",
    explanation: "Lists representative actions among others. Uses verb Ta-form + り. The final tense is set by する.",
    examples: [
      {
        japanese: "日曜日は買い物をしたり、映画を見たりします。",
        romaji: "Nichiyoubi wa kaimono wo shitari, eiga wo mitari shimasu.",
        english: "On Sundays, I do things like shopping and watching movies."
      }
    ],
    studyTip: "Ensure that the helper verb 'suru' at the end conjugates to match the desired sentence tense."
  },
  {
    id: 18,
    pattern: "~ながら",
    romaji: "~ nagara",
    meaning: "While doing (Simultaneous action)",
    level: "N4",
    category: "Conjunctions",
    explanation: "Indicates that two actions are performed simultaneously by the same subject. Attached to verb stems.",
    examples: [
      {
        japanese: "音楽を聞きながら勉強します。",
        romaji: "音楽を聞きながら勉強します (Ongaku wo kikinasara benkyou shimasu).",
        english: "I study while listening to music."
      }
    ],
    studyTip: "The primary or main action is always placed after the ~nagara particle."
  },
  {
    id: 19,
    pattern: "~ば",
    romaji: "~ ba",
    meaning: "If (Conditional)",
    level: "N4",
    category: "Conditionals",
    explanation: "The conditional form for verbs and adjectives. Indicates that action B follows if condition A is fulfilled.",
    examples: [
      {
        japanese: "安ければ、買います。",
        romaji: "Yasukereba, kaimasu.",
        english: "If it is cheap, I will buy it."
      }
    ],
    studyTip: "For verbs, replace the final -u vowel with -eba (e.g. 書く becomes 書けば)."
  },
  {
    id: 20,
    pattern: "~ようになる",
    romaji: "~ you ni naru",
    meaning: "Come to be / start to do (Change)",
    level: "N4",
    category: "Change",
    explanation: "Indicates a transition or gradual change in state or habits. Typically used with dictionary form or potential verbs.",
    examples: [
      {
        japanese: "日本語が話せるようになりました。",
        romaji: "Nihongo ga hanaseru you ni narimashita.",
        english: "I have come to be able to speak Japanese."
      }
    ],
    studyTip: "This is a key grammar point for describing newly acquired skills or lifestyle changes."
  }
];
