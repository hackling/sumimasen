// Phrase data. 't' = they (staff) say, 'y' = you say. Consecutive 'y' lines are alternative replies.
const SCENES = [
  { id: 'basics', name: 'Basics', jp: '基本', ex: [
    { title: 'Getting attention', lines: [
      ['y', 'すみません', 'sumimasen', 'Excuse me / Sorry'],
    ], note: 'The most useful word in Japan. Use it to call staff, squeeze past people, or apologise.' },
    { title: 'Thanks', lines: [
      ['y', 'ありがとうございます', 'arigatō gozaimasu', 'Thank you very much'],
      ['y', 'どうも', 'dōmo', 'Thanks (casual, with a little bow)'],
    ] },
    { title: 'Yes, no, no thanks', lines: [
      ['y', 'はい', 'hai', 'Yes'],
      ['y', 'いいえ', 'iie', 'No'],
      ['y', '大丈夫です', 'daijōbu desu', 'I\'m fine / No thanks'],
    ], note: '大丈夫です with a small hand wave is the polite way to decline a bag, chopsticks, a receipt…' },
    { title: 'Please (asking for something)', lines: [
      ['y', 'お願いします', 'onegai shimasu', 'Please / Yes please'],
      ['y', 'これをください', 'kore o kudasai', 'This one, please (point)'],
    ] },
    { title: 'When you don\'t understand', lines: [
      ['y', '日本語が分かりません', 'nihongo ga wakarimasen', 'I don\'t understand Japanese'],
      ['y', 'もう一度お願いします', 'mō ichido onegai shimasu', 'Once more, please'],
      ['y', 'ゆっくりお願いします', 'yukkuri onegai shimasu', 'Slowly, please'],
    ] },
    { title: 'Do you speak English?', lines: [
      ['y', '英語は話せますか？', 'eigo wa hanasemasu ka?', 'Can you speak English?'],
      ['t', '少しだけ', 'sukoshi dake', 'Just a little'],
    ] },
    { title: 'Toilet', lines: [
      ['y', 'トイレはどこですか？', 'toire wa doko desu ka?', 'Where is the toilet?'],
      ['t', 'あちらです', 'achira desu', 'It\'s over there'],
      ['t', 'まっすぐ行って右です', 'massugu itte migi desu', 'Go straight, then right'],
    ], note: '右 migi = right, 左 hidari = left, まっすぐ massugu = straight.' },
    { title: 'One moment', lines: [
      ['t', '少々お待ちください', 'shōshō omachi kudasai', 'Please wait a moment'],
      ['y', 'はい', 'hai', 'OK'],
    ] },
  ]},
  { id: 'restaurant', name: 'Restaurant', jp: 'レストラン', ex: [
    { title: 'Walking in', lines: [
      ['t', 'いらっしゃいませ！', 'irasshaimase!', 'Welcome!'],
      ['y', '（nod and smile）', '', 'No reply needed'],
    ], note: 'You\'ll hear this everywhere, often shouted by the whole kitchen. Just nod.' },
    { title: 'How many?', lines: [
      ['t', '何名様ですか？', 'nanmei-sama desu ka?', 'How many people?'],
      ['y', '一人です', 'hitori desu', 'Just one'],
      ['y', '二人です', 'futari desu', 'Two'],
      ['y', '三人です', 'sannin desu', 'Three'],
    ], note: 'Holding up fingers works fine too.' },
    { title: 'Reservation?', lines: [
      ['t', 'ご予約はされていますか？', 'go-yoyaku wa sarete imasu ka?', 'Do you have a reservation?'],
      ['y', '予約していません', 'yoyaku shite imasen', 'No reservation'],
      ['y', '予約しています', 'yoyaku shite imasu', 'Yes, I have a booking (then say your name)'],
    ] },
    { title: 'Counter seat OK?', lines: [
      ['t', 'カウンター席でもよろしいですか？', 'kauntā-seki demo yoroshii desu ka?', 'Is the counter OK?'],
      ['y', 'はい、大丈夫です', 'hai, daijōbu desu', 'Yes, that\'s fine'],
    ] },
    { title: 'English menu', lines: [
      ['y', '英語のメニューはありますか？', 'eigo no menyū wa arimasu ka?', 'Is there an English menu?'],
      ['t', 'はい、どうぞ', 'hai, dōzo', 'Yes, here you go'],
      ['t', 'すみません、ないです', 'sumimasen, nai desu', 'Sorry, we don\'t'],
    ] },
    { title: 'Drinks first', lines: [
      ['t', 'お飲み物はいかがですか？', 'onomimono wa ikaga desu ka?', 'Anything to drink?'],
      ['y', '生ビールをください', 'nama bīru o kudasai', 'A draft beer, please'],
      ['y', 'お水をください', 'omizu o kudasai', 'Water, please'],
      ['y', 'お茶をください', 'ocha o kudasai', 'Tea, please'],
    ] },
    { title: 'Ready to order?', lines: [
      ['t', 'ご注文はお決まりですか？', 'go-chūmon wa okimari desu ka?', 'Are you ready to order?'],
      ['y', 'これをお願いします', 'kore o onegai shimasu', 'This, please (point at menu)'],
      ['y', 'まだです', 'mada desu', 'Not yet'],
    ] },
    { title: 'Recommendation', lines: [
      ['y', 'おすすめは何ですか？', 'osusume wa nan desu ka?', 'What do you recommend?'],
      ['t', 'こちらです', 'kochira desu', 'This one'],
    ] },
    { title: 'Anything else?', lines: [
      ['t', '以上でよろしいですか？', 'ijō de yoroshii desu ka?', 'Will that be all?'],
      ['y', 'はい', 'hai', 'Yes'],
    ] },
    { title: 'Calling staff over', lines: [
      ['y', 'すみません！', 'sumimasen!', 'Excuse me!'],
      ['t', 'はい、ただいま！', 'hai, tadaima!', 'Coming right away!'],
    ], note: 'Totally normal to call out. Many tables have a call button instead.' },
    { title: 'Refill', lines: [
      ['y', 'おかわりお願いします', 'okawari onegai shimasu', 'Another one / A refill, please'],
    ] },
    { title: 'Dietary', lines: [
      ['y', '肉が食べられません', 'niku ga taberaremasen', 'I can\'t eat meat'],
      ['y', '卵アレルギーがあります', 'tamago arerugī ga arimasu', 'I\'m allergic to eggs'],
      ['y', 'ナッツアレルギーがあります', 'nattsu arerugī ga arimasu', 'I\'m allergic to nuts'],
    ], note: 'Use the Show button so staff can read it.' },
    { title: 'Eating', lines: [
      ['y', 'いただきます', 'itadakimasu', 'Said before eating'],
      ['y', 'おいしいです！', 'oishii desu!', 'It\'s delicious!'],
    ] },
    { title: 'The bill', lines: [
      ['y', 'お会計お願いします', 'okaikei onegai shimasu', 'The bill, please'],
      ['t', 'レジでお願いします', 'reji de onegai shimasu', 'Please pay at the register'],
    ], note: 'Making an X with your index fingers also means "bill please". Usually you pay at the front, not at the table. No tipping.' },
    { title: 'Together or separate?', lines: [
      ['t', 'お会計はご一緒ですか？', 'okaikei wa go-issho desu ka?', 'Paying together?'],
      ['y', '一緒で', 'issho de', 'Together'],
      ['y', '別々で', 'betsubetsu de', 'Separately'],
    ] },
    { title: 'Leaving', lines: [
      ['y', 'ごちそうさまでした', 'gochisōsama deshita', 'Thank you for the meal'],
      ['t', 'ありがとうございました！', 'arigatō gozaimashita!', 'Thank you!'],
    ] },
    { title: 'Asking for a table', lines: [
      ['y', '二人です、空いていますか？', 'futari desu, aite imasu ka?', 'Two of us. Any free seats?'],
      ['t', '少々お待ちください', 'shōshō omachi kudasai', 'One moment please'],
      ['t', '満席です', 'manseki desu', 'Sorry, we\'re full'],
    ] },
    { title: 'Ordering first', lines: [
      ['y', 'すみません、注文お願いします', 'sumimasen, chūmon onegai shimasu', 'Excuse me, we\'d like to order'],
      ['t', 'はい、どうぞ', 'hai, dōzo', 'Yes, go ahead'],
    ] },
    { title: 'Without something', lines: [
      ['y', '玉ねぎ抜きでお願いします', 'tamanegi nuki de onegai shimasu', 'Without onion, please'],
      ['t', 'かしこまりました', 'kashikomarimashita', 'Certainly'],
    ], note: 'Swap 玉ねぎ for anything: わさび抜き (no wasabi), 氷抜き (no ice). Try it in the Build tab.' },
    { title: 'Not spicy', lines: [
      ['y', '辛くしないでください', 'karaku shinaide kudasai', 'Please don\'t make it spicy'],
      ['t', 'かしこまりました', 'kashikomarimashita', 'Certainly'],
    ] },
    { title: 'Takeaway', lines: [
      ['y', '持ち帰りでお願いします', 'mochikaeri de onegai shimasu', 'To take away, please'],
      ['t', 'かしこまりました', 'kashikomarimashita', 'Certainly'],
    ] },
    { title: 'Paying by card', lines: [
      ['y', 'カードで払えますか？', 'kādo de haraemasu ka?', 'Can I pay by card?'],
      ['t', 'はい、大丈夫です', 'hai, daijōbu desu', 'Yes, that\'s fine'],
      ['t', '現金のみです', 'genkin nomi desu', 'Cash only'],
    ] },
  ]},
  { id: 'konbini', name: 'Konbini', jp: 'コンビニ', ex: [
    { title: 'Bag?', lines: [
      ['t', 'レジ袋はご利用ですか？', 'reji-bukuro wa go-riyō desu ka?', 'Do you need a bag?'],
      ['y', 'お願いします', 'onegai shimasu', 'Yes please'],
      ['y', '大丈夫です', 'daijōbu desu', 'No thanks'],
    ], note: 'Bags cost a few yen. You\'ll also hear 袋はお付けしますか？ (fukuro wa otsuke shimasu ka).' },
    { title: 'Heat it up?', lines: [
      ['t', '温めますか？', 'atatamemasu ka?', 'Shall I heat it up?'],
      ['y', 'はい、お願いします', 'hai, onegai shimasu', 'Yes please'],
      ['y', '大丈夫です', 'daijōbu desu', 'No thanks'],
    ], note: 'Asked for bento, onigiri and noodles.' },
    { title: 'Chopsticks?', lines: [
      ['t', 'お箸はお付けしますか？', 'ohashi wa otsuke shimasu ka?', 'Would you like chopsticks?'],
      ['y', 'お願いします', 'onegai shimasu', 'Yes please'],
      ['y', '大丈夫です', 'daijōbu desu', 'No thanks'],
    ], note: 'Swap in スプーン supūn (spoon) or フォーク fōku (fork).' },
    { title: 'Point card?', lines: [
      ['t', 'ポイントカードはお持ちですか？', 'pointo kādo wa omochi desu ka?', 'Do you have a point card?'],
      ['y', 'ないです', 'nai desu', 'No, I don\'t'],
    ], note: 'Asked at almost every till. A head shake works too.' },
    { title: 'How are you paying?', lines: [
      ['t', 'お支払い方法は？', 'oshiharai hōhō wa?', 'How will you pay?'],
      ['y', 'カードで', 'kādo de', 'By card'],
      ['y', '現金で', 'genkin de', 'Cash'],
      ['y', 'Suicaで', 'suika de', 'With Suica (IC card)'],
    ] },
    { title: 'The total', lines: [
      ['t', '六百八十円になります', 'roppyaku hachijū-en ni narimasu', 'That will be ¥680'],
      ['y', '（pay）', '', 'Practise hearing totals in the Prices tab'],
    ] },
    { title: 'Handing over cash', lines: [
      ['t', '千円お預かりします', 'sen-en oazukari shimasu', 'Taking ¥1,000 from you'],
      ['t', '三百二十円のお返しです', 'sanbyaku nijū-en no okaeshi desu', 'Here\'s ¥320 change'],
    ], note: 'Put cash on the little tray rather than in their hand.' },
    { title: 'Buying alcohol', lines: [
      ['t', '年齢確認ボタンを押してください', 'nenrei kakunin botan o oshite kudasai', 'Please press the age-confirmation button'],
      ['y', '（tap the screen）', '', 'Tap はい on the till screen'],
    ] },
    { title: 'Receipt?', lines: [
      ['t', 'レシートはご利用ですか？', 'reshīto wa go-riyō desu ka?', 'Do you want the receipt?'],
      ['y', '大丈夫です', 'daijōbu desu', 'No thanks'],
    ] },
    { title: 'Ask them to heat it', lines: [
      ['y', '温めてください', 'atatamete kudasai', 'Please heat it up'],
      ['t', 'かしこまりました', 'kashikomarimashita', 'Certainly'],
    ], note: 'Handy when they forget to ask. 温めて = heat (it), ください = please.' },
    { title: 'Ask for chopsticks', lines: [
      ['y', 'お箸をください', 'ohashi o kudasai', 'Chopsticks, please'],
      ['y', 'お箸を二つください', 'ohashi o futatsu kudasai', 'Two pairs of chopsticks, please'],
      ['t', 'はい、どうぞ', 'hai, dōzo', 'Here you go'],
    ] },
    { title: 'Ask for a bag', lines: [
      ['y', '袋をください', 'fukuro o kudasai', 'A bag, please'],
      ['t', '三円です', 'san-en desu', 'That\'s ¥3'],
    ] },
    { title: 'Ask for the receipt', lines: [
      ['y', 'レシートをください', 'reshīto o kudasai', 'The receipt, please'],
    ] },
    { title: 'Say how you\'ll pay', lines: [
      ['y', 'カードでお願いします', 'kādo de onegai shimasu', 'By card, please'],
      ['t', 'こちらに差し込んでください', 'kochira ni sashikonde kudasai', 'Please insert it here'],
      ['t', 'タッチしてください', 'tatchi shite kudasai', 'Please tap it'],
    ] },
  ]},
  { id: 'shopping', name: 'Shopping', jp: '買い物', ex: [
    { title: 'Browsing', lines: [
      ['t', '何かお探しですか？', 'nanika osagashi desu ka?', 'Looking for something?'],
      ['y', '見ているだけです', 'mite iru dake desu', 'Just looking'],
    ] },
    { title: 'How much?', lines: [
      ['y', 'これはいくらですか？', 'kore wa ikura desu ka?', 'How much is this?'],
      ['t', '三千円です', 'sanzen-en desu', 'It\'s ¥3,000'],
    ] },
    { title: 'Do you have…?', lines: [
      ['y', 'これはありますか？', 'kore wa arimasu ka?', 'Do you have this? (show a photo)'],
      ['t', '少々お待ちください', 'shōshō omachi kudasai', 'One moment please'],
      ['t', '売り切れです', 'urikire desu', 'It\'s sold out'],
    ] },
    { title: 'Other sizes', lines: [
      ['y', '他のサイズはありますか？', 'hoka no saizu wa arimasu ka?', 'Do you have other sizes?'],
      ['y', '大きいのはありますか？', 'ōkii no wa arimasu ka?', 'A bigger one?'],
      ['y', '小さいのはありますか？', 'chiisai no wa arimasu ka?', 'A smaller one?'],
    ] },
    { title: 'Trying on', lines: [
      ['y', '試着してもいいですか？', 'shichaku shite mo ii desu ka?', 'May I try it on?'],
      ['t', 'どうぞ', 'dōzo', 'Go ahead'],
    ] },
    { title: 'Deciding', lines: [
      ['y', 'これにします', 'kore ni shimasu', 'I\'ll take this'],
      ['y', 'ちょっと考えます', 'chotto kangaemasu', 'I\'ll think about it'],
    ] },
    { title: 'Card OK?', lines: [
      ['y', 'カードは使えますか？', 'kādo wa tsukaemasu ka?', 'Can I use a card?'],
      ['t', 'はい、使えます', 'hai, tsukaemasu', 'Yes, you can'],
      ['t', '現金のみです', 'genkin nomi desu', 'Cash only'],
    ] },
    { title: 'Tax free', lines: [
      ['y', '免税できますか？', 'menzei dekimasu ka?', 'Can I buy this tax-free?'],
      ['t', 'パスポートをお願いします', 'pasupōto o onegai shimasu', 'Your passport, please'],
    ], note: 'Look for the 免税 / Tax-Free sign. Usually needs ¥5,000+ in one shop on one day.' },
    { title: 'Gift wrap', lines: [
      ['t', 'プレゼント用ですか？', 'purezento-yō desu ka?', 'Is it a gift?'],
      ['y', 'はい、お願いします', 'hai, onegai shimasu', 'Yes, please wrap it'],
      ['y', 'いいえ、自分用です', 'iie, jibun-yō desu', 'No, it\'s for me'],
    ] },
  ]},
  { id: 'cards', name: 'Card shop', jp: 'カード', ex: [
    { title: 'What are you after?', lines: [
      ['t', '何のカードをお探しですか？', 'nan no kādo o osagashi desu ka?', 'What cards are you looking for?'],
      ['y', 'マジックです', 'majikku desu', 'Magic: The Gathering'],
      ['y', 'ポケモンカードです', 'pokemon kādo desu', 'Pokémon cards'],
      ['y', '遊戯王です', 'yūgiō desu', 'Yu-Gi-Oh!'],
      ['y', 'ワンピースカードです', 'wanpīsu kādo desu', 'One Piece cards'],
    ], note: 'Pokémon cards are often called ポケカ (pokeka), trading cards in general トレカ (toreka).' },
    { title: 'Do you have this card?', lines: [
      ['y', 'このカードはありますか？', 'kono kādo wa arimasu ka?', 'Do you have this card? (show a photo)'],
      ['t', '在庫を確認します', 'zaiko o kakunin shimasu', 'I\'ll check our stock'],
      ['t', '在庫切れです', 'zaiko-gire desu', 'It\'s out of stock'],
    ] },
    { title: 'From the showcase', lines: [
      ['y', 'これを見せてください', 'kore o misete kudasai', 'Can I see this one, please?'],
      ['t', 'はい、どうぞ', 'hai, dōzo', 'Here you go'],
    ], note: 'Singles are usually in locked cases. Point at the card and staff will take it out.' },
    { title: 'Which language?', lines: [
      ['y', '英語版はありますか？', 'eigo-ban wa arimasu ka?', 'Do you have the English version?'],
      ['y', 'これは日本語版ですか？', 'kore wa nihongo-ban desu ka?', 'Is this the Japanese version?'],
      ['t', '日本語版のみです', 'nihongo-ban nomi desu', 'Japanese version only'],
    ] },
    { title: 'Condition', lines: [
      ['y', '状態はどうですか？', 'jōtai wa dō desu ka?', 'What condition is it in?'],
      ['t', '美品です', 'bihin desu', 'It\'s near mint'],
      ['t', '少し傷があります', 'sukoshi kizu ga arimasu', 'It has some slight damage'],
    ], note: 'Price tags often say 美品 (near mint), 傷あり (damaged) or プレイ用 (played).' },
    { title: 'Foils', lines: [
      ['y', 'フォイルはありますか？', 'foiru wa arimasu ka?', 'Do you have it in foil?'],
    ] },
    { title: 'Sealed product', lines: [
      ['y', 'ボックスはありますか？', 'bokkusu wa arimasu ka?', 'Do you have booster boxes?'],
      ['t', 'お一人様一点までです', 'ohitori-sama itten made desu', 'Limit one per person'],
      ['t', '売り切れです', 'urikire desu', 'Sold out'],
    ] },
    { title: 'Is it sealed?', lines: [
      ['y', '未開封ですか？', 'mikaifū desu ka?', 'Is it sealed?'],
      ['t', 'はい、未開封です', 'hai, mikaifū desu', 'Yes, it\'s sealed'],
    ] },
    { title: 'Selling your cards', lines: [
      ['y', '買取をお願いします', 'kaitori o onegai shimasu', 'I\'d like to sell some cards'],
      ['t', '身分証明書はありますか？', 'mibun shōmeisho wa arimasu ka?', 'Do you have ID?'],
      ['y', 'パスポートでいいですか？', 'pasupōto de ii desu ka?', 'Is my passport OK?'],
    ], note: 'Shops must check ID to buy from you. Some won\'t buy from tourists at all, so ask before queueing.' },
    { title: 'Sleeves and supplies', lines: [
      ['y', 'スリーブはどこですか？', 'surību wa doko desu ka?', 'Where are the sleeves?'],
      ['t', '二階です', 'nikai desu', 'Second floor'],
    ] },
    { title: 'Playing a match', lines: [
      ['y', 'よろしくお願いします', 'yoroshiku onegai shimasu', 'Before a game: nice to play you'],
      ['t', 'よろしくお願いします', 'yoroshiku onegai shimasu', 'Same back'],
      ['y', 'ありがとうございました', 'arigatō gozaimashita', 'After the game: thanks for the game'],
    ], note: 'Players bow slightly and say these before and after every match, win or lose.' },
    { title: 'Playing in store', lines: [
      ['y', '対戦スペースはありますか？', 'taisen supēsu wa arimasu ka?', 'Is there a play area?'],
      ['t', '一時間三百円です', 'ichi-jikan sanbyaku-en desu', '¥300 per hour'],
    ] },
  ]},
  { id: 'slang', name: 'Casual & slang', jp: 'スラング', ex: [
    { title: 'Cheers!', lines: [
      ['y', '乾杯！', 'kanpai!', 'Cheers!'],
      ['t', '乾杯！', 'kanpai!', 'Cheers!'],
    ], note: 'Wait until everyone has a drink before the first sip.' },
    { title: 'This is good', lines: [
      ['y', 'うまい！', 'umai!', 'So good! (casual)'],
      ['y', 'おいしそう！', 'oishisō!', 'That looks delicious!'],
      ['y', 'めっちゃおいしい！', 'meccha oishii!', 'Super tasty!'],
    ], note: 'うまい is casual and a bit blokey. おいしい works for everyone, anywhere.' },
    { title: 'Yabai', lines: [
      ['y', 'やばい！', 'yabai!', 'Crazy! (good or bad)'],
    ], note: 'Covers everything from "amazing" to "uh oh". Tone and face tell you which.' },
    { title: 'Seriously?', lines: [
      ['t', 'マジで？', 'maji de?', 'Seriously?'],
      ['y', 'マジで！', 'maji de!', 'Seriously!'],
    ], note: 'マジ means "for real". Very common between friends.' },
    { title: 'No way!', lines: [
      ['y', 'うそ！', 'uso!', 'No way! (lit. "a lie!")'],
      ['y', 'すごい！', 'sugoi!', 'Amazing!'],
    ] },
    { title: 'Cute', lines: [
      ['y', 'かわいい！', 'kawaii!', 'Cute!'],
      ['y', '超かわいい！', 'chō kawaii!', 'Super cute!'],
    ], note: '超 (chō) and めっちゃ (meccha) both mean "super" in front of any adjective.' },
    { title: 'Nice', lines: [
      ['t', 'いいね！', 'ii ne!', 'Nice!'],
      ['y', 'でしょ？', 'desho?', 'Right?'],
    ], note: 'ね at the end asks for agreement, like "…isn\'t it?"' },
    { title: 'Casual thanks and sorry', lines: [
      ['y', 'ありがとう', 'arigatō', 'Thanks'],
      ['y', 'ごめん', 'gomen', 'Sorry (casual)'],
    ], note: 'Use these with friends. With staff, stick to ありがとうございます and すみません.' },
    { title: 'Got it', lines: [
      ['t', '了解！', 'ryōkai!', 'Got it! / Roger!'],
      ['y', 'なるほど', 'naruhodo', 'I see / That makes sense'],
    ] },
    { title: 'How you feel', lines: [
      ['y', 'お腹すいた', 'onaka suita', 'I\'m hungry'],
      ['y', '疲れた', 'tsukareta', 'I\'m tired'],
    ] },
    { title: 'Good work', lines: [
      ['t', 'お疲れ様です', 'otsukaresama desu', 'Good work / Thanks for your effort'],
      ['y', 'お疲れ様です', 'otsukaresama desu', 'Same back'],
    ], note: 'Said after work, after a long day, or after a tournament round. Always a safe thing to say.' },
    { title: 'Opening packs', lines: [
      ['y', '神引き！', 'kami-biki!', 'God pull! (amazing pack)'],
      ['y', '当たり！', 'atari!', 'A hit!'],
      ['y', 'ハズレ…', 'hazure…', 'A dud…'],
    ], note: 'Card players also say 環境 (kankyō) for the meta and ガチ (gachi) for serious or competitive: ガチデッキ = a tryhard deck.' },
  ]},
];

const SIGNS = [
  { group: 'Doors & places', items: [
    ['入口', 'iriguchi', 'Entrance'], ['出口', 'deguchi', 'Exit'], ['押', 'osu', 'Push'], ['引', 'hiku', 'Pull'],
    ['お手洗い', 'otearai', 'Toilet'], ['男', 'otoko', 'Men'], ['女', 'onna', 'Women'], ['非常口', 'hijōguchi', 'Emergency exit'],
    ['駅', 'eki', 'Station'], ['禁煙', 'kin\'en', 'No smoking'],
  ]},
  { group: 'Open or closed', items: [
    ['営業中', 'eigyō-chū', 'Open'], ['準備中', 'junbi-chū', 'Closed (preparing)'], ['定休日', 'teikyūbi', 'Regular day off'],
    ['満席', 'manseki', 'Full, no seats'],
  ]},
  { group: 'Money', items: [
    ['円', 'en', 'Yen'], ['税込', 'zeikomi', 'Tax included'], ['税抜', 'zeinuki', 'Before tax'], ['現金のみ', 'genkin nomi', 'Cash only'],
    ['会計', 'kaikei', 'Checkout / bill'], ['割引', 'waribiki', 'Discount'], ['半額', 'hangaku', 'Half price'], ['無料', 'muryō', 'Free'],
    ['免税', 'menzei', 'Tax-free'], ['食券', 'shokken', 'Meal ticket (buy at machine)'],
  ]},
  { group: 'On the menu', items: [
    ['水', 'mizu', 'Water'], ['肉', 'niku', 'Meat'], ['魚', 'sakana', 'Fish'], ['牛', 'gyū', 'Beef'], ['豚', 'buta', 'Pork'],
    ['鶏', 'tori', 'Chicken'], ['卵', 'tamago', 'Egg'], ['辛', 'karai', 'Spicy'], ['温', 'atatakai', 'Hot / warm'], ['冷', 'tsumetai', 'Cold'],
    ['大盛', 'ōmori', 'Large serving'], ['並', 'nami', 'Regular size'], ['店内', 'tennai', 'Eat in'], ['持ち帰り', 'mochikaeri', 'Takeaway'],
    ['お茶', 'ocha', 'Tea'], ['酒', 'sake', 'Alcohol / sake'],
  ]},
  { group: 'Card shop', deck: 'cards', items: [
    ['買取', 'kaitori', 'We buy (cards from you)'], ['販売', 'hanbai', 'For sale'], ['新品', 'shinpin', 'New'], ['中古', 'chūko', 'Used'],
    ['未開封', 'mikaifū', 'Sealed'], ['在庫', 'zaiko', 'Stock'], ['美品', 'bihin', 'Near mint'], ['傷あり', 'kizu ari', 'Damaged'],
    ['状態', 'jōtai', 'Condition'], ['日本語版', 'nihongo-ban', 'Japanese version'], ['英語版', 'eigo-ban', 'English version'],
    ['神話レア', 'shinwa rea', 'Mythic rare'], ['予約', 'yoyaku', 'Pre-order'], ['発売日', 'hatsubaibi', 'Release date'],
    ['抽選', 'chūsen', 'Lottery (for hot products)'], ['お一人様一点まで', 'ohitori-sama itten made', 'Limit one per person'],
  ]},
];

// Katakana you'll see in card shops
const CARD_WORDS = [
  ['トレカ', 'toreka', 'Trading cards'], ['ポケカ', 'pokeka', 'Pokémon cards'], ['シングル', 'shinguru', 'Singles'], ['パック', 'pakku', 'Booster pack'],
  ['ボックス', 'bokkusu', 'Booster box'], ['スリーブ', 'surību', 'Sleeves'], ['デッキ', 'dekki', 'Deck'], ['フォイル', 'foiru', 'Foil'],
  ['プロモ', 'puromo', 'Promo'], ['レア', 'rea', 'Rare'], ['ショーケース', 'shōkēsu', 'Showcase'], ['ストレージ', 'sutorēji', 'Bulk bin'],
  ['プレイ用', 'purei-yō', 'Played condition'], ['マジック', 'majikku', 'Magic: The Gathering'],
];

// Katakana words you'll see on menus and in shops
const KATA_WORDS = [
  ['コーヒー', 'kōhī', 'Coffee'], ['ビール', 'bīru', 'Beer'], ['ワイン', 'wain', 'Wine'], ['ハイボール', 'haibōru', 'Whisky highball'],
  ['ジュース', 'jūsu', 'Juice'], ['ミルク', 'miruku', 'Milk'], ['ウーロン茶', 'ūroncha', 'Oolong tea'], ['ソフトドリンク', 'sofuto dorinku', 'Soft drink'],
  ['ホット', 'hotto', 'Hot (drink)'], ['アイス', 'aisu', 'Iced / ice cream'], ['ラーメン', 'rāmen', 'Ramen'], ['カレー', 'karē', 'Curry'],
  ['サラダ', 'sarada', 'Salad'], ['スープ', 'sūpu', 'Soup'], ['パン', 'pan', 'Bread'], ['チーズ', 'chīzu', 'Cheese'],
  ['チキン', 'chikin', 'Chicken'], ['ポテト', 'poteto', 'Fries / potato'], ['ステーキ', 'sutēki', 'Steak'], ['ケーキ', 'kēki', 'Cake'],
  ['デザート', 'dezāto', 'Dessert'], ['セット', 'setto', 'Set meal'], ['ランチ', 'ranchi', 'Lunch'], ['トッピング', 'toppingu', 'Topping'],
  ['メニュー', 'menyū', 'Menu'], ['サイズ', 'saizu', 'Size'], ['レジ', 'reji', 'Register / till'], ['トイレ', 'toire', 'Toilet'],
  ['カード', 'kādo', 'Card'], ['レシート', 'reshīto', 'Receipt'], ['コンビニ', 'konbini', 'Convenience store'], ['タクシー', 'takushī', 'Taxi'],
  ['ホテル', 'hoteru', 'Hotel'], ['セール', 'sēru', 'Sale'],
];

// The 46 basic kana, row by row
const KANA_ROMAJI = 'a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa wo n'.split(' ');
const HIRAGANA = [...'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん'];
const KATAKANA = [...'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン'];
