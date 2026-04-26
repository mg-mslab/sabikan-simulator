export const GAME_EVENTS = [
  {
    id: 1,
    title: '「この人、無理です」',
    description: '重度障害のある利用者Aさんがパニックを起こし、他傷行為がありました。担当職員のBさんが泣きながら「もう担当を外してほしい」と訴えています。',
    choices: [
      {
        text: 'Bさんを外し、他のベテラン職員に任せる',
        effects: { hp: -5, userSatisfaction: 5, staffSatisfaction: -15, documentRate: 0 },
        resultText: 'Bさんの負担は減りましたが、押し付けられたベテラン職員の不満が溜まりました。'
      },
      {
        text: 'Bさんと一緒に原因分析と支援計画の立て直しをする',
        effects: { hp: -15, userSatisfaction: 10, staffSatisfaction: 5, documentRate: -10 },
        resultText: '支援は改善に向かい職員も安心しましたが、あなたの業務時間は大きく削られ書類が遅れました。'
      },
      {
        text: 'ご家族に連絡し、数日間の利用自粛を打診する',
        effects: { hp: 0, userSatisfaction: -20, staffSatisfaction: -5, documentRate: 0 },
        resultText: '現場の安全は確保されましたが、家族から「支援放棄だ」と強いクレームが入りました。'
      }
    ]
  },
  {
    id: 2,
    title: '「個別支援計画、期限切れです！」',
    description: '明日は実地指導（監査）。しかし、3名分の個別支援計画書の署名が漏れていることが発覚しました。今から家族の家を回れば間に合いますが…。',
    choices: [
      {
        text: '残業して全ご家族の家を回り、サインをもらう',
        effects: { hp: -25, userSatisfaction: 0, staffSatisfaction: 5, documentRate: 15 },
        resultText: '監査は乗り切りましたが、あなたは深夜帰宅となり著しく疲弊しました。'
      },
      {
        text: '職員に手分けして行ってもらう',
        effects: { hp: -5, userSatisfaction: 0, staffSatisfaction: -20, documentRate: 15 },
        resultText: '監査は乗り切りましたが、職員から「なぜ前もって言わないんだ」と不満が爆発しました。'
      },
      {
        text: '諦めて、監査で素直に指導を受ける',
        effects: { hp: -10, userSatisfaction: 0, staffSatisfaction: -5, documentRate: -25 },
        resultText: '減算にはなりませんでしたが、厳しい指導が入り、今後の書類チェックが厳格になりました。'
      }
    ]
  },
  {
    id: 3,
    title: '「あの加算、取れないんですか？」',
    description: '経営陣から「来月から〇〇加算を取ってほしい」と急な指示。要件を満たすには、現場の記録フォーマットを大幅に変更し、職員に負担を強いる必要があります。',
    choices: [
      {
        text: '経営の意向に従い、明日から新フォーマットを強制する',
        effects: { hp: -5, userSatisfaction: 0, staffSatisfaction: -20, documentRate: -10 },
        resultText: '加算は取れそうですが、現場の混乱により記録の漏れが多発しています。'
      },
      {
        text: '職員への説明会を開き、丁寧に合意形成を図る',
        effects: { hp: -15, userSatisfaction: 0, staffSatisfaction: -5, documentRate: 5 },
        resultText: 'あなたの調整により現場の反発は最小限に抑えられましたが、疲労が蓄積しました。'
      },
      {
        text: '「今は現場の余裕がない」と経営陣に反発し、見送る',
        effects: { hp: -10, userSatisfaction: 0, staffSatisfaction: 15, documentRate: 0 },
        resultText: '現場からは感謝されましたが、経営陣からのあなたの評価が下がりました。'
      }
    ]
  },
  {
    id: 4,
    title: '「他の利用者さんが怖がっています」',
    description: '利用者Cさんが、他の利用者に強い口調で注意する場面が頻発しています。他の利用者数名が「明日から休みたい」と言い出しました。',
    choices: [
      {
        text: 'Cさんを別室に隔離し、単独で支援する',
        effects: { hp: -5, userSatisfaction: -15, staffSatisfaction: -10, documentRate: 0 },
        resultText: '他の利用者は安心しましたが、Cさんの不満が爆発し、対応する職員の負担が増えました。'
      },
      {
        text: '休みたいと言っている利用者のご家族に謝罪・説明する',
        effects: { hp: -15, userSatisfaction: 5, staffSatisfaction: -5, documentRate: -5 },
        resultText: 'ご家族の理解は得られましたが、根本的な解決にはならず、あなたの時間が削られました。'
      },
      {
        text: '利用者全員で話し合うミーティングを開く',
        effects: { hp: -10, userSatisfaction: 15, staffSatisfaction: 5, documentRate: 0 },
        resultText: '時間がかかりましたが、お互いの理解が少し進み、トラブルが減りました。'
      }
    ]
  },
  {
    id: 5,
    title: '「もう辞めたいです」',
    description: '若手のエース職員Dさんが、「仕事量が多くて割に合わない」と退職をほのめかしています。有給も全く消化できていません。',
    choices: [
      {
        text: '即座に有給を取らせ、自分が代わりに現場に入る',
        effects: { hp: -20, userSatisfaction: 0, staffSatisfaction: 15, documentRate: -15 },
        resultText: 'Dさんはリフレッシュしましたが、あなたの事務作業が完全にストップしました。'
      },
      {
        text: '面談を行い、やりがいを訴えて引き留める',
        effects: { hp: -10, userSatisfaction: 0, staffSatisfaction: -5, documentRate: 0 },
        resultText: '一時的に引き留めましたが、Dさんの根本的な不満（仕事量）は解決していません。'
      },
      {
        text: '本人の意思を尊重し、退職を受け入れる',
        effects: { hp: 0, userSatisfaction: -10, staffSatisfaction: -30, documentRate: 0 },
        resultText: '残された職員の負担が激増し、職場全体の雰囲気が急激に悪化しました。'
      }
    ]
  },
  {
    id: 6,
    title: '「書類の山」',
    description: 'モニタリング記録、ケース記録、会議録など、作成すべき書類が山のように溜まっています。しかし現場もギリギリで手伝ってもらえません。',
    choices: [
      {
        text: '休日出勤して一人で全て終わらせる',
        effects: { hp: -30, userSatisfaction: 0, staffSatisfaction: 5, documentRate: 30 },
        resultText: '書類は完璧になり現場も助かりましたが、あなたは限界ギリギリです。'
      },
      {
        text: '最低限の項目だけ埋めた「手抜き書類」を量産する',
        effects: { hp: -5, userSatisfaction: 0, staffSatisfaction: 0, documentRate: 10 },
        resultText: '見た目は埋まりましたが、監査で見られると非常に危険な状態の書類です。'
      },
      {
        text: '書類は後回しにして、まずは現場のサポートに入る',
        effects: { hp: -10, userSatisfaction: 10, staffSatisfaction: 15, documentRate: -20 },
        resultText: '現場は落ち着きを取り戻しましたが、書類整備率は危険水域に突入しました。'
      }
    ]
  },
  {
    id: 7,
    title: '「家族からの過度な要求」',
    description: '利用者Eさんのご家族から、「毎日必ずLINEでその日の様子を写真付きで報告してほしい」と強い要望がありました。対応すると現場の負担が大きすぎます。',
    choices: [
      {
        text: 'ご家族の要望通り、職員にLINE報告を義務付ける',
        effects: { hp: 0, userSatisfaction: 15, staffSatisfaction: -25, documentRate: -5 },
        resultText: 'ご家族は満足しましたが、職員から「業務外の負担だ」と猛反発を受けました。'
      },
      {
        text: '「個別対応はできない」とキッパリ断る',
        effects: { hp: -5, userSatisfaction: -20, staffSatisfaction: 10, documentRate: 0 },
        resultText: 'ご家族から「冷たい施設だ」とクレームになり通報されましたが、職員は守られました。'
      },
      {
        text: '週1回の連絡帳のみとする代わりに、あなたが長文を書く',
        effects: { hp: -15, userSatisfaction: 5, staffSatisfaction: 5, documentRate: -10 },
        resultText: '妥協点は見つかりましたが、あなたの業務負担がさらに増えました。'
      }
    ]
  },
  {
    id: 8,
    title: '「急な体調不良」',
    description: '朝礼直前、職員2名が同時に感染症で休むという連絡がありました。人員配置基準を下回る可能性があります。',
    choices: [
      {
        text: '管理者のあなたと施設長が現場に入り、フル稼働で回す',
        effects: { hp: -25, userSatisfaction: -5, staffSatisfaction: 10, documentRate: -15 },
        resultText: 'なんとか1日を乗り切り職員も助かりましたが、事務作業は全て飛びました。'
      },
      {
        text: '利用者のご家族に連絡し、本日の通所を控えてもらうようお願いする',
        effects: { hp: -10, userSatisfaction: -20, staffSatisfaction: 0, documentRate: 0 },
        resultText: '職員の負担は減りましたが、急な予定変更にご家族から大クレームが起きました。'
      },
      {
        text: '近隣の系列事業所から応援を呼ぶ（貸しを作る）',
        effects: { hp: -10, userSatisfaction: 0, staffSatisfaction: 5, documentRate: -5 },
        resultText: 'その場は凌げましたが、後日あなたに応援の依頼が来ることは確実です。'
      }
    ]
  },
  {
    id: 9,
    title: '「市役所からの不意打ち」',
    description: '市役所の担当者から突然の電話。「先月の請求データに不備がある疑いがあります。至急、根拠となる記録を持って説明に来てください」',
    choices: [
      {
        text: 'すぐに記録をかき集め、市役所へ飛んでいく',
        effects: { hp: -15, userSatisfaction: 0, staffSatisfaction: 5, documentRate: -5 },
        resultText: '誤解は解けましたが、半日以上拘束されドッと疲れました。'
      },
      {
        text: '「後日郵送します」と引き延ばし、その間に記録を整える',
        effects: { hp: -5, userSatisfaction: 0, staffSatisfaction: -10, documentRate: -15 },
        resultText: '市役所の心証は悪化し、次回の監査のターゲットになるリスクが高まりました。'
      },
      {
        text: '担当職員に責任を追及し、書類を直させる',
        effects: { hp: -5, userSatisfaction: 0, staffSatisfaction: -30, documentRate: 5 },
        resultText: '書類は直りましたが、職員からのあなたへの信頼は完全に失われました。'
      }
    ]
  },
  {
    id: 10,
    title: '「サビ管の孤独」',
    description: 'トラブル続きで心身ともに限界が近づいています。誰かに相談したいですが、施設長は数字しか見ず、現場の職員に弱音は吐けません。',
    choices: [
      {
        text: '同期のサビ管を飲みに誘い、愚痴をこぼす',
        effects: { hp: 15, userSatisfaction: 0, staffSatisfaction: 0, documentRate: 0 },
        resultText: '少し心が軽くなりました。しかし、明日はまたやってきます。'
      },
      {
        text: '帰宅後、一人で泣きながら福祉の参考書を読む',
        effects: { hp: -10, userSatisfaction: 5, staffSatisfaction: 0, documentRate: 5 },
        resultText: '知識は増えましたが、孤独感とストレスで心が壊れそうです。'
      },
      {
        text: '感情を殺して、マシーンのように業務をこなす',
        effects: { hp: -5, userSatisfaction: -5, staffSatisfaction: -10, documentRate: 10 },
        resultText: '業務は進みましたが、利用者への笑顔がなくなり、周囲から怖がられています。'
      }
    ]
  }
];
