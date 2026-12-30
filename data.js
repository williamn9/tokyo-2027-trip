// 2027 東京行程｜Japan Grand Prix & 家庭旅行
// 預設資料（可在瀏覽器內直接新增、編輯及勾選，資料自動儲存於 localStorage）

window.DEFAULT_TRIP_DATA = {
  meta: {
    title: "2027 東京行程規劃",
    subtitle: "Japan Grand Prix 2027 比賽 × 家庭東京之旅",
    dateRange: "2027 年 2 月 1 日 – 2 月 8 日（8 日 7 夜）",
    eventStartISO: "2027-02-01T15:30:00+09:00",
    hkTeamSiteUrl: "https://williamn9.github.io/hk-japan-grand-prix-2027/",
    officialEventUrl: "https://nigaoe-artist.com/2026/06/02/japan-grand-prix-2027-information/",
    exchangeRate: 0.052 // 1 JPY ≈ 0.052 HKD（可於預算頁即時調整）
  },

  alerts: [
    {
      id: "alert-feb1",
      level: "warn",
      title: "2 月 1 日抵步時間較緊湊",
      detail: "UO848 14:25 抵達成田，大會 15:30 開門、17:00 開幕禮，Aoi House 16:00 起自助入住。建議預先填好 Visit Japan Web 並乘 Keisei Access Express 直達淺草站（約 55 分鐘）。",
      actionTab: "itinerary",
      actionLabel: "查看 Day 1 安排"
    }
  ],

  flights: [
    {
      id: "fl-william-out",
      traveler: "William（獨自先出發）",
      badge: "比賽行程",
      badgeType: "solo",
      airline: "HK Express",
      flightNo: "UO848",
      date: "2027-02-01（一）",
      depAirport: "HKG 香港",
      depTime: "09:20",
      arrAirport: "NRT 東京成田",
      arrTime: "14:25",
      duration: "4h 05m",
      bookingRef: "永安旅遊（見確認電郵）",
      notes: "落機後（T2）落 B1F 拍 Suica 搭橙色「京成 Access 特快（往羽田／西馬込）」直達淺草站（約 55 分鐘，順便影相畀太太參考！）"
    },
    {
      id: "fl-family-out",
      traveler: "家人 3 位（Lok Yung · Yin Ming · Yu Ni）",
      badge: "家庭會合",
      badgeType: "family",
      airline: "Jetstar Japan",
      flightNo: "GK28",
      date: "2027-02-05（五）",
      depAirport: "HKG T1 香港",
      depTime: "01:10",
      arrAirport: "NRT T3 東京成田",
      arrTime: "06:20",
      duration: "4h 10m",
      bookingRef: "Jetstar（見確認電郵）",
      notes: "凌晨紅眼機（輕裝 7kg）；落 T3 → 步行/免費巴往 T2 落 B1F 搭橙色「Access 特快（往羽田／西馬込）」到淺草站與 William 會合"
    },
    {
      id: "fl-all-return",
      traveler: "全員 4 位（William ＋ 3 位家人同機）",
      badge: "全員返港",
      badgeType: "return",
      airline: "Jetstar Japan",
      flightNo: "GK27",
      date: "2027-02-08（一）",
      depAirport: "NRT T3 東京成田",
      depTime: "19:30",
      arrAirport: "HKG T1 香港",
      arrTime: "23:45",
      duration: "5h 15m",
      bookingRef: "永安／Jetstar（見確認電郵）",
      notes: "建議 15:30 從市區出發；成田 T3 步行／接駁需預留額外 15 分鐘"
    }
  ],

  confirmedStay: {
    name: "Aoi House（[3 Min Asakusa] 80sqm Modern Zen House）",
    area: "東京台東區淺草",
    status: "已確認付款",
    bookingRef: "Airbnb（見確認電郵）",
    host: "Aoi 碧",
    checkIn: "2 月 1 日（一）16:00 起（自助鎖盒）",
    checkOut: "2 月 4 日（四）11:00 前",
    nights: 3,
    guests: "7 位成人（香港似顏繪隊合租）",
    address: "4-chōme-4-9 Asakusa, Taito City, Tokyo 111-0032",
    lat: 35.71804,
    lng: 139.79825,
    totalHKD: 8355.61,
    cancellationNote: "1 月 2 日 16:00 前免費取消；1 月 25 日 16:00 前部分退款",
    listingUrl: "https://www.airbnb.com/rooms/888128493510965170"
  },

  hotelCandidates: [
    {
      id: "h-ici-room1",
      name: "ICI 上野新御徒町酒店 · Room 1：禁煙豪華大床房（父母）",
      area: "台東區・新御徒町（2/4 – 2/8 · 4 晚）",
      pricePerNightHKD: 552.88,
      nights: 4,
      transit: "地址：台東區台東 4-23-11｜步行 2 分鐘新御徒町站、8–9 分鐘 2k540、12–13 分鐘秋葉原、14 分鐘京成上野",
      pros: "已付款 HK$2,211.50（HSBC Red）· 17m² 禁煙有窗 · 15:00 入住 / 10:00 退房 · 24h 前台免費寄行李",
      cons: "不設退款；到場另付小量東京都住宿稅",
      status: "booked",
      spotId: "spot-ici",
      url: "https://maps.google.com/maps?q=35.7067,139.7809"
    },
    {
      id: "h-ici-room2",
      name: "ICI 上野新御徒町酒店 · Room 2：禁煙雙床房（13＆15 歲女兒）",
      area: "台東區・新御徒町（2/5 – 2/8 · 3 晚）",
      pricePerNightHKD: 583.25,
      nights: 3,
      transit: "同酒店相鄰房要求｜2/5 清晨 08:30 先於 Room 1 放行李補眠，傍晚領取 Room 2 房卡",
      pros: "已付款 HK$1,749.76（HSBC Red）· 18m² 2 張獨立單人床 · 獨立浴室連浴缸 · 兩張訂單合計 HK$3,961.26",
      cons: "不設退款；15:00 後入住 / 10:00 前退房",
      status: "booked",
      spotId: "spot-ici",
      url: "https://maps.google.com/maps?q=35.7067,139.7809"
    }
  ],

  days: [
    {
      date: "2027-02-01",
      shortDate: "02/01",
      weekday: "一",
      dayNum: 1,
      phase: "solo",
      phaseLabel: "比賽 Day 1",
      title: "抵達成田 · 淺草入住 · 大會開幕",
      summary: "UO848 14:25 抵達成田，直奔淺草 Aoi House 放行李，趕赴 17:00 開幕禮。",
      items: [
        { id: "d1-1", time: "09:20", title: "香港出發（HK Express UO848）", area: "HKG → NRT", tag: "flight", notes: "14:25 抵達成田機場。機上先準備好入境 QR Code。", spotId: "spot-nrt" },
        { id: "d1-2", time: "15:00", title: "京成 Access 特快直達淺草站", area: "成田 → 淺草", tag: "transit", notes: "免轉車約 55 分鐘（班次約 40 分鐘一班）；如剛好錯過可改搭 Skyliner 到上野轉的士 8 分鐘到 Aoi House。", spotId: "spot-aoi" },
        { id: "d1-3", time: "16:15", title: "Aoi House 自助入住・放低行李", area: "淺草 4 丁目", tag: "stay", notes: "Airbnb 已確認，與香港隊隊友會合。步行往會場約 7 分鐘。", spotId: "spot-aoi" },
        { id: "d1-4", time: "17:00", title: "JAPAN GRAND PRIX 2027 開幕禮", area: "台東區民會館 9F", tag: "event", notes: "15:30 起開門報到，17:00 開幕禮，21:30 閉館。參賽名：williamon9。", spotId: "spot-venue" }
      ]
    },
    {
      date: "2027-02-02",
      shortDate: "02/02",
      weekday: "二",
      dayNum: 2,
      phase: "solo",
      phaseLabel: "比賽 Day 2",
      title: "Japan Grand Prix 全日賽事",
      summary: "全天專注似顏繪比賽與各國畫家交流。",
      items: [
        { id: "d2-1", time: "09:00", title: "大會全日比賽（09:00 – 21:30）", area: "台東區民會館 9F", tag: "event", notes: "帶備畫具、名片及小量現金。", spotId: "spot-venue" },
        { id: "d2-2", time: "19:30", title: "淺草晚餐／與香港隊聚餐", area: "淺草", tag: "food", notes: "淺草寺周邊拉麵、天婦羅或居酒屋。", spotId: "spot-asakusa" }
      ]
    },
    {
      date: "2027-02-03",
      shortDate: "02/03",
      weekday: "三",
      dayNum: 3,
      phase: "solo",
      phaseLabel: "比賽 Day 3",
      title: "Japan Grand Prix 全日賽事",
      summary: "衝刺作品、參觀展牆及交流。",
      items: [
        { id: "d3-1", time: "09:00", title: "大會全日比賽（09:00 – 21:30）", area: "台東區民會館 9F", tag: "event", notes: "把握時間完成參賽作品及互相畫似顏繪！", spotId: "spot-venue" },
        { id: "d3-2", time: "21:30", title: "回 Aoi House 執拾行李準備明早退房", area: "淺草", tag: "stay", notes: "明早 11:00 前退房，預先整理好畫具及作品保護筒。", spotId: "spot-aoi" }
      ]
    },
    {
      date: "2027-02-04",
      shortDate: "02/04",
      weekday: "四",
      dayNum: 4,
      phase: "solo",
      phaseLabel: "比賽 Day 4 · 轉場",
      title: "退房搬酒店 · 頒獎禮及閉幕派對",
      summary: "早上由 Aoi House 退房並將行李移至 2/4–8 家庭酒店，下午參加頒獎禮及交流派對。",
      items: [
        { id: "d4-1", time: "09:30", title: "Aoi House 退房 → 寄存行李於 ICI 上野新御徒町酒店", area: "淺草 → 新御徒町", tag: "stay", notes: "11:00 前退房；乘筑波快線 1 站（2 分鐘）或的士 5–7 分鐘即達 ICI 酒店 24h 前台免費寄存行李。", spotId: "spot-ici" },
        { id: "d4-2", time: "10:30", title: "大會最後一天（作品展示與評選）", area: "台東區民會館 9F", tag: "event", notes: "09:00 開門。", spotId: "spot-venue" },
        { id: "d4-3", time: "16:00", title: "頒獎禮、閉幕禮及交流派對", area: "台東區民會館 9F", tag: "event", notes: "16:00 開始，21:30 正式閉幕。", spotId: "spot-venue" },
        { id: "d4-4", time: "21:30", title: "入住 ICI 上野新御徒町酒店（Room 1 豪華大床房）", area: "新御徒町", tag: "stay", notes: "Check-in 時提醒前台明早 08:30 家人 3 位抵步（並確認 Room 2 雙床房相鄰安排）。", spotId: "spot-ici" }
      ]
    },
    {
      date: "2027-02-05",
      shortDate: "02/05",
      weekday: "五",
      dayNum: 5,
      phase: "family",
      phaseLabel: "家庭 Day 1 · 風景＆貓街",
      title: "【少商業・避人潮】家人抵步補眠 · 湯島梅花 · 根津神社 · 谷中貓街夕陽",
      summary: "家人 06:20 抵達成田 T3，進市區補眠至中午；星期五谷中銀座全街營業，下午輕鬆漫步湯島梅花、根津神社與東京貓街，在夕陽階梯看日落！",
      items: [
        { id: "d5-1", time: "06:20", title: "家人抵達成田 T3（GK28）→ 乘橙色 Access 特快往都營淺草站", area: "NRT T3 → T2 → 淺草站", tag: "flight", notes: "過關出 T3 跟藍色跑道行 10 分鐘（或免費巴 5 分鐘）至 T2 落 B1F → 拍 Suica 上橙色「Access 特快（往羽田／西馬込）」→ 過咗「押上」下一站即「淺草」！", spotId: "spot-nrt" },
        { id: "d5-2", time: "08:30", title: "都營淺草站 A2b 出口會合接車 → 的士 5 分鐘返 ICI 酒店 Room 1 補眠", area: "淺草站 A2b → ICI 酒店", tag: "stay", notes: "William 於都營淺草站 A2b 出口（有電梯直上地面大馬路）接家人，4 人直接截 1 架的士 5–6 分鐘（~¥900–1,000）直達 ICI 門口！先於 Room 1 放行李沖涼補眠至 11:30，傍晚再領取 Room 2 雙床房房卡。", spotId: "spot-ici" },
        { id: "d5-3", time: "12:00", title: "上野輕鬆午餐", area: "上野", tag: "food", notes: "步調放慢，讓家人適應東京冬季氣溫。", spotId: "spot-ueno" },
        { id: "d5-4", time: "13:30", title: "湯島天滿宮（2 月早開梅花）", area: "湯島（上野步行 10 分鐘）", tag: "art", notes: "東京知名賞梅名所，2 月初白梅紅梅陸續初開、清靜舒服。", spotId: "spot-yushima" },
        { id: "d5-5", time: "14:30", title: "根津神社（清靜千本鳥居）", area: "根津", tag: "art", notes: "由湯島可搭 1 站千代田線（2 分鐘）到根津站慳腳力！江戶古社與朱紅千本鳥居，遊客稀少，之後沿舊街散步往谷中。", spotId: "spot-nezu" },
        { id: "d5-6", time: "15:30", title: "谷中銀座（「東京貓街」尋浪浪＋獨立手作服飾＋夕陽階梯日落）", area: "谷中・日暮里", tag: "food", notes: "星期五全街開店！尋溫馴社區貓、逛和服布料改製／獨立女裝小店、食現炸肉餅（肉のすずき）或搵間小 Café 飲熱茶歇腳，約 17:10 夕陽階梯睇黃昏！", spotId: "spot-yanaka" },
        { id: "d5-7", time: "18:30", title: "日暮里／上野家庭晚餐・早點休息", area: "上野", tag: "food", notes: "家人首日早點回住宿休息。", spotId: "spot-ueno" }
      ]
    },
    {
      date: "2027-02-06",
      shortDate: "02/06",
      weekday: "六",
      dayNum: 6,
      phase: "family",
      phaseLabel: "家庭 Day 2",
      title: "新宿世界堂 · 吉祥寺くぐつ草 · 澀谷 JUMP SHOP ＆ 空野晚餐",
      summary: "刪減擠迫的原宿商場！上午新宿世界堂掃畫材，中午去吉祥寺洞穴喫茶店與中道通獨立小店，傍晚直達澀谷 PARCO JUMP SHOP 接空野無限城風晚餐。",
      items: [
        { id: "d6-1", time: "10:30", title: "世界堂（Sekaido 新宿本店）朝聖掃畫材", area: "新宿三丁目", tag: "art", notes: "09:00 起床、10:00 出門！（營業 09:30–20:00 全年無休）全東京最齊全畫材與文具總店。", spotId: "spot-sekaido" },
        { id: "d6-2", time: "12:30", title: "COFFEE HALL くぐつ草（吉祥寺洞穴喫茶店）", area: "吉祥寺（新宿 JR 15 分鐘）", tag: "food", notes: "10:00–22:00 全年無休，週六午市可能微排隊 15–20 分鐘。招牌咖喱套餐 ¥1,630、生芝士蛋糕 ¥600。", spotId: "spot-kugutsuso" },
        { id: "d6-3", time: "13:45", title: "吉祥寺プティット村（KICHIJOUJI PETIT MURA 童話貓咪村）＋ 中道通獨立小店", area: "吉祥寺・中道通", tag: "shop", notes: "離くぐつ草步行僅 2 分鐘！逛足 2.5 小時：童話貓咪村打卡（免費入村、內有貓城堡 Café）、中道通獨立女裝小店與井之頭公園。約 16:15 乘京王井之頭線急行 16–18 分鐘直達澀谷！", spotId: "spot-petitmura" },
        { id: "d6-4", time: "16:40", title: "澀谷 PARCO（1–5F 設計師選物 ＋ 6F JUMP SHOP《咒術／鬼滅》）", area: "澀谷", tag: "anime", notes: "11:00–21:00 全年無休（有足足 2.5 小時逛至 19:15 步行 10–12 分鐘往空野）。太太逛 1–5F 設計師女裝，女兒逛 6F JUMP SHOP；週六先看 Nintendo 需否取整理券。", spotId: "spot-shibuya" },
        { id: "d6-5", time: "19:30", title: "晚餐：豆腐料理 空野 渋谷（《鬼滅》無限城風裝潢）", area: "澀谷櫻丘町（步行 6 分鐘）", tag: "food", notes: "猶如《鬼滅之刃》無限城般的夢幻和風空間！名物空野豆腐 ¥1,320、天婦羅 ¥150 起，人均約 ¥2,500–4,000（週六 16:30–22:45，務必提前訂座：03-5728-5191）。", spotId: "spot-sorano" }
      ]
    },
    {
      date: "2027-02-07",
      shortDate: "02/07",
      weekday: "日",
      dayNum: 7,
      phase: "family",
      phaseLabel: "家庭 Day 3",
      title: "豐洲 Tim Burton 展 · 銀座伊東屋＆月光莊 · 東京站 JUMP SHOP",
      summary: "避開銀座大型商場人潮！上午豐洲看 Tim Burton 亞洲首展與海灣風景，下午專逛伊東屋與月光莊（留意月光莊週日 17:00 關門），傍晚東京站 JUMP SHOP。",
      items: [
        { id: "d7-0", time: "11:00", title: "Tim Burton's Labyrinth（ティム・バートンのラビリンス）", area: "豐洲 CREVIA BASE", tag: "art", notes: "09:00 起床、10:00 出門！（週日 10:00–20:00）亞洲首展至 2/21，150+ 幅原稿＋互動迷宮（約 45 分鐘），請於 Fever 預約 11:00 場次。", spotId: "spot-timburton" },
        { id: "d7-1", time: "12:15", title: "豐洲千客萬來海鮮午餐 ＋ 豐洲海濱散步睇冬日海景", area: "豐洲", tag: "food", notes: "2 月空氣最清澈，海濱步道開揚少人；約 13:25 搭百合海鷗號至新橋（25 分鐘），由南向北順路逛銀座！", spotId: "spot-timburton" },
        { id: "d7-2", time: "14:00", title: "月光莊畫材店（Gekkoso・銀座 8 丁目）→ 銀座伊東屋（Ginza Itoya）", area: "銀座（由南向北直線順路）", tag: "art", notes: "新橋落車先逛月光莊（週日 17:00 提早關門！）買手工水彩與素描本，再向北步行 10 分鐘至 12 層伊東屋文具旗艦店（10:00–19:00），零走回頭路！", spotId: "spot-gekkoso" },
        { id: "d7-3", time: "16:00", title: "銀座奧野大廈（Okuno Building・復古獨立小店＆畫廊）", area: "銀座一丁目（伊東屋步行 5 分鐘）", tag: "shop", notes: "1932 年復古建築內藏獨立畫廊與小眾飾物服飾小店（註：星期日部分小店休息，當作 30–45 分鐘輕鬆尋寶）。", spotId: "spot-okuno" },
        { id: "d7-4", time: "17:15", title: "東京車站一番街（JUMP SHOP《咒術／鬼滅》＋ 動漫人物街）", area: "東京站", tag: "anime", notes: "東京站 JUMP SHOP（營業至 20:30）、橡子共和國、Chiikawa 及東京伴手禮一次買齊。", spotId: "spot-tokyo-station" },
        { id: "d7-5", time: "18:30", title: "東京車站晚餐（東京拉麵街／利久牛舌／壽司）", area: "東京站", tag: "food", notes: "食飽晚餐輕鬆搭車回住宿，預早整理行李準備明天退房。", spotId: "spot-tokyo-station" }
      ]
    },
    {
      date: "2027-02-08",
      shortDate: "02/08",
      weekday: "一",
      dayNum: 8,
      phase: "family",
      phaseLabel: "家庭 Day 4 · 遊戲動漫＆返港",
      title: "秋葉原 Game Boy 復古遊戲 · 咒術／鬼滅 · 2k540 職人手作街 · 返港",
      summary: "星期一秋葉原與 2k540 全部照常營業且平日人潮最少！臨飛前一家人各自尋寶，15:30 從上野／秋葉原從容前往成田 T3，19:30 全員返港。",
      items: [
        { id: "d8-1", time: "10:00", title: "ICI 酒店退房並免費寄存行李於 24h 前台", area: "ICI 上野新御徒町酒店", tag: "stay", notes: "09:00 起床（前一晚執好行李，10:00 退房！），輕裝步行 8–13 分鐘即達 2k540 及秋葉原。", spotId: "spot-ici" },
        { id: "d8-2", time: "11:00", title: "秋葉原復古遊戲店巡禮（Game Boy 尋寶）", area: "秋葉原", tag: "anime", notes: "Super Potato（11:00–20:00 全年無休）、Retro Game Camp、BEEP、駿河屋（Surugaya）專門店，星期一平日人少超好逛！", spotId: "spot-superpotato" },
        { id: "d8-3", time: "12:30", title: "秋葉原《咒術／鬼滅》動漫 ＋ 2k540 職人手作街（太太小店）＋ 午餐", area: "秋葉原 ↔ 御徒町", tag: "shop", notes: "女兒逛 Animate／Radio Kaikan／Mandarake；步行 5 分鐘即達「2k540 AKI-OKA ARTISAN」（11:00–19:00，週三休、週一全開！）50+ 間獨立手作服飾、染布＆皮具店。", spotId: "spot-2k540" },
        { id: "d8-4", time: "15:15", title: "回 ICI 前台領取行李 → 往成田機場 T3 ＋ T3 美食廣場晚餐", area: "ICI → 成田 T3", tag: "transit", notes: "由 2k540 步行 8 分鐘回 ICI 攞行李，再往都營淺草搭 Access 特快（或京成上野搭 Skyliner／京成本線特急），約 16:50 到 T3。建議 17:15–18:30 於 T3 美食廣場食飽晚餐再上機！", spotId: "spot-nrt" },
        { id: "d8-5", time: "19:30", title: "全員返港（Jetstar Japan GK27）", area: "NRT T3 → HKG T1", tag: "flight", notes: "23:45 抵達香港國際機場 T1，滿載而歸！", spotId: "spot-nrt" }
      ]
    }
  ],

  spots: [
    { id: "spot-venue", name: "台東區民會館 9F（Japan Grand Prix 2027 會場）", area: "淺草", category: "event", lat: 35.71385, lng: 139.79828, note: "2/1–2/4 似顏繪大賽主場地，淺草寺旁" },
    { id: "spot-aoi", name: "Aoi House（2/1–2/4 住宿）", area: "淺草", category: "stay", lat: 35.71804, lng: 139.79825, note: "Airbnb 已確認 · 步行往會場約 7 分鐘" },
    { id: "spot-asakusa", name: "淺草寺・仲見世通", area: "淺草", category: "shop", lat: 35.71476, lng: 139.79665, note: "比賽空檔散步及晚餐熱點" },
    { id: "spot-ueno", name: "上野站・阿美橫丁", area: "上野", category: "transit", lat: 35.71230, lng: 139.77680, note: "Keisei Skyliner 終點站，往返成田最方便" },
    { id: "spot-superpotato", name: "Super Potato 秋葉原（Game Boy 復古遊戲聖地）", area: "秋葉原", category: "anime", lat: 35.69977, lng: 139.77068, note: "多層復古遊戲店（Game Boy／GBA／紅白機），周邊還有 Retro Game Camp & BEEP" },
    { id: "spot-akiba", name: "秋葉原 Animate / Radio Kaikan（咒術＆鬼滅）", area: "秋葉原", category: "anime", days: [8], lat: 35.69836, lng: 139.77311, note: "《咒術迴戰》《鬼滅之刃》手辦、周邊、畫集及 Mandarake 集中地" },
    { id: "spot-2k540", name: "2k540 AKI-OKA ARTISAN（職人手作＆獨立服飾街）", area: "秋葉原／御徒町", category: "shop", lat: 35.70405, lng: 139.77395, note: "高架橋下 50+ 間日本獨立職人店（手工染布服飾、訂製帽、皮具飾物），離秋葉原步行 5 分鐘" },
    { id: "spot-sekaido", name: "世界堂 新宿本店（Sekaido）", area: "新宿", category: "art", lat: 35.68972, lng: 139.70615, note: "畫家必逛！全東京最齊全畫材、原稿紙與文具" },
    { id: "spot-shibuya", name: "澀谷 PARCO（1–5F 設計師選物＋6F JUMP SHOP）", area: "澀谷", category: "anime", lat: 35.66202, lng: 139.69878, note: "1–5F 特色女裝選物；6F JUMP SHOP（咒術／鬼滅）、Nintendo TOKYO、Pokémon Center" },
    { id: "spot-sorano", name: "豆腐料理 空野 渋谷（《鬼滅》無限城風）", area: "澀谷", category: "food", lat: 35.65668, lng: 139.70108, note: "和風城郭夢幻裝潢，名物手工豆腐與天婦羅（週六 16:30–22:45，建議訂座）" },
    { id: "spot-kugutsuso", name: "COFFEE HALL くぐつ草（吉祥寺洞穴喫茶店）", area: "吉祥寺", category: "food", lat: 35.70422, lng: 139.57905, note: "1979 年創業、宮崎駿曾造訪的地下洞穴喫茶店；鄰近プティット村＆中道通" },
    { id: "spot-petitmura", name: "KICHIJOUJI PETIT MURA（吉祥寺童話貓咪村）", area: "吉祥寺・中道通", category: "art", lat: 35.70428, lng: 139.57645, note: "吉卜力風迷你貓咪城堡村（免費入村拍照，內有「てまりのおしろ」貓 Café 及手作小店）" },
    { id: "spot-nakamichi", name: "吉祥寺中道通（獨立特色服飾＆選物小店街）", area: "吉祥寺", category: "shop", days: [6], lat: 35.70460, lng: 139.57580, note: "清靜有個性！大量日本小眾設計師女裝、手工布料與獨立古著選物店" },
    { id: "spot-itoya", name: "銀座伊東屋（Ginza Itoya）", area: "銀座", category: "art", days: [7], lat: 35.67360, lng: 139.76765, note: "12 層頂級文具與紙品旗艦店（週日 10:00–19:00）" },
    { id: "spot-gekkoso", name: "月光莊畫材店（Gekkoso）", area: "銀座", category: "art", days: [7], lat: 35.66945, lng: 139.76168, note: "百年老字號自家製水彩、畫筆與素描本" },
    { id: "spot-okuno", name: "銀座奧野大廈（Okuno Building・復古獨立小店）", area: "銀座一丁目", category: "shop", lat: 35.67440, lng: 139.76955, note: "1932 年復古建築，內藏獨立畫廊、古董飾物及小眾訂製服裝小店（伊東屋步行 5 分鐘）" },
    { id: "spot-timburton", name: "CREVIA BASE Tokyo（Tim Burton's Labyrinth）", area: "豐洲", category: "art", lat: 35.64628, lng: 139.78462, note: "2/21 閉展！150+ 幅原稿及互動迷宮（市場前站步行 3 分鐘，需於 Fever 預約）" },
    { id: "spot-tokyo-station", name: "東京車站一番街（JUMP SHOP《咒術／鬼滅》）", area: "東京站", category: "anime", lat: 35.68124, lng: 139.76810, note: "JUMP SHOP 官方店、吉卜力橡子共和國、Chiikawa 及伴手禮" },
    { id: "spot-yushima", name: "湯島天滿宮（2 月早開梅花祭）", area: "湯島", category: "art", lat: 35.70775, lng: 139.76838, note: "東京知名賞梅名所，2 月初白梅紅梅綻放，離上野僅 5–10 分鐘" },
    { id: "spot-nezu", name: "根津神社（清靜千本鳥居）", area: "根津", category: "art", lat: 35.72022, lng: 139.76078, note: "江戶古社與朱紅千本鳥居，平日清靜少人" },
    { id: "spot-yanaka", name: "谷中銀座（「東京貓街」尋社區浪浪）", area: "谷中・日暮里", category: "food", lat: 35.72770, lng: 139.76565, note: "舊東京下町貓街！溫馴社區貓、貓主題小店、下町小食與夕陽階梯" },
    { id: "spot-nrt", name: "成田國際機場（NRT T1 / T3）", area: "千葉成田", category: "transit", lat: 35.77199, lng: 140.39285, note: "UO848 抵達；GK28 家人抵達 T3；GK27 全員由 T3 返港" },
    { id: "spot-ici", name: "🏨 ICI 上野新御徒町酒店（2/4–2/8 已確認住宿）", area: "台東區・新御徒町", category: "stay", days: [4, 5, 8], lat: 35.7067, lng: 139.7809, note: "已預訂 HK$3,961.26｜Room 1 大床房 (2/4–8)＋Room 2 雙床房 (2/5–8)｜24h 前台免費寄行李" }
  ],

  checklists: [
    {
      id: "cl-pre",
      title: "出發行前待辦（重要）",
      items: [
        { id: "c1", text: "預訂 2 月 4 日 – 8 日東京家庭住宿（ICI 上野新御徒町酒店已確認！）", done: true },
        { id: "c3", text: "全家 4 人填寫 Visit Japan Web（入境＋海關 QR Code）", done: false },
        { id: "c4", text: "購買旅遊保險（涵蓋 2/1–2/8 及家人 2/5–2/8）", done: false },
        { id: "c5", text: "準備日本上網卡 / eSIM（William 8 日、家人 4 日）", done: false },
        { id: "c6", text: "於 iPhone Apple Wallet 預先加入 Suica / PASMO 並增值", done: false },
        { id: "c7", text: "於 Fever 預訂 Tim Burton's Labyrinth 門票（2/7 豐洲 11:00 場次，展期至 2/21 易滿額）", done: false },
        { id: "c8", text: "預訂 2/6 晚餐：豆腐料理 空野 渋谷（4 位，電話 03-5728-5191 或網上訂座）", done: false },
        { id: "c9", text: "預約 SHIBUYA SKY 門票（如欲看日落，需提前 2–4 週）", done: false }
      ]
    },
    {
      id: "cl-art",
      title: "Japan Grand Prix 比賽裝備",
      items: [
        { id: "a1", text: "慣用畫具（麥克筆、色鉛筆、水彩、勾線筆、橡皮擦等）", done: false },
        { id: "a2", text: "作品保護筒 / 硬卡紙文件夾（方便比賽後帶回香港）", done: false },
        { id: "a3", text: "個人名片 / IG QR Code 立牌（williamon9）", done: false },
        { id: "a4", text: "確認大會報到郵件及參賽編號", done: true },
        { id: "a5", text: "隨身剪刀／𠝹刀記得放寄艙行李（不可手提上機）", done: false }
      ]
    },
    {
      id: "cl-pack",
      title: "冬季東京行裝（2 月氣溫約 2°C – 10°C）",
      items: [
        { id: "p1", text: "護照（確認有效期超過 6 個月）", done: false },
        { id: "p2", text: "保暖大衣、發熱內衣（Heattech）、頸巾及手套", done: false },
        { id: "p3", text: "舒適好走的波鞋（日行 15,000+ 步）", done: false },
        { id: "p4", text: "可摺疊購物袋（世界堂、銀座、秋葉原掃貨必備）", done: false },
        { id: "p5", text: "流動充電器（尿袋）＋ 日本兩腳扁插頭", done: false }
      ]
    }
  ],

  expenses: [
    { id: "ex-1", category: "機票", title: "William 來回機票（UO848 / GK027，永安旅遊）", amount: 3892, currency: "HKD", paid: true, splitNote: "已付" },
    { id: "ex-2", category: "機票", title: "家人 3 位來回機票（Jetstar，輕裝手提行李）", amount: 10497.21, currency: "HKD", paid: true, splitNote: "已付" },
    { id: "ex-3", category: "比賽", title: "Japan Grand Prix 2027 四日參賽費（Super Early Bird）", amount: 27000, currency: "JPY", paid: true, splitNote: "已付" },
    { id: "ex-4", category: "住宿", title: "Aoi House（2/1–2/4 個人 1/7 攤分，全單 HK$8,355.61）", amount: 1193.66, currency: "HKD", paid: true, splitNote: "全單由你墊付 HK$8,355.61" },
    { id: "ex-5", category: "住宿", title: "ICI 上野新御徒町酒店（2/4–2/8 大床房 4 晚＋2/5–2/8 雙床房 3 晚，Trip.com）", amount: 3961.26, currency: "HKD", paid: true, splitNote: "已付（HSBC Red）" },
    { id: "ex-7", category: "交通", title: "機場 Skyliner / Access 特快＋市內交通（4 人預算）", amount: 30000, currency: "JPY", paid: false, splitNote: "預算" },
    { id: "ex-8", category: "餐飲", title: "8 日餐飲（獨自 4 日＋家庭 4 日預算）", amount: 95000, currency: "JPY", paid: false, splitNote: "預算" },
    { id: "ex-9", category: "展覽", title: "Tim Burton's Labyrinth 門票（4 位，¥4,400 起/位，Fever）", amount: 17600, currency: "JPY", paid: false, splitNote: "建議提早預約" }
  ]
};
