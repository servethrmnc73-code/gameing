// ═══ LANGUAGES ═══
const L = {
tr:{sub:"Engelleri dodla, coin topla!",hs:"🏆 En Yüksek",lsc:"🪙 Son Skor",gd:"💰 Altın",start:"🚀 Başla",shop:"🛒 Mağaza",shopT:"🛒 Mağaza",shopS:"Karakter al!",df:"🎮 Zorluk",ln:"🌍 Dil",ez:"Kolay",nm:"Normal",hd:"Zor",rst:"🗑️ Sıfırla",pau:"⏸ Duraklatıldı",res:"▶️ Devam",menu:"🏠 Menü",newR:"🏆 YENİ REKOR!",unl:"🎉 Açıldı!",bot:"✅ Alındı!",noG:"❌ Altın Yok!",rd:"🗑️ Sıfırlandı",own:"Alındı",buy:"Al",sel:"Seçili",lock:"Kilitli",cdR:"✅ Yetenek Hazır!"},
en:{sub:"Dodge and collect!",hs:"🏆 High Score",lsc:"🪙 Last Score",gd:"💰 Gold",start:"🚀 Start",shop:"🛒 Shop",shopT:"🛒 Store",shopS:"Buy characters!",df:"🎮 Difficulty",ln:"🌍 Lang",ez:"Easy",nm:"Normal",hd:"Hard",rst:"🗑️ Reset",pau:"⏸ Paused",res:"▶️ Resume",menu:"🏠 Menu",newR:"🏆 NEW RECORD!",unl:"🎉 Unlocked!",bot:"✅ Bought!",noG:"❌ No Gold!",rd:"🗑️ Reset done",own:"Owned",buy:"Buy",sel:"Selected",lock:"Locked",cdR:"✅ Ready!"},
ku:{sub:"Ji astengiyan dûr bikeve!",hs:"🏆 Herî bilind",lsc:"🪙 Skora paşîn",gd:"💰 Zêr",start:"🚀 Destpêk",shop:"🛒 Dikan",shopT:"🛒 Dikan",shopS:"Bikire!",df:"🎮 Astengî",ln:"🌍 Ziman",ez:"Hêsan",nm:"Navîn",hd:"Zor",rst:"🗑️ Sifir",pau:"⏸ Rawestîn",res:"▶️ Bidomîne",menu:"🏠 Menû",newR:"🏆 REKORA NÛ!",unl:"🎉 Vebû!",bot:"✅ Kirîn!",noG:"❌ Zêr Tine!",rd:"🗑️ Sifirkirin",own:"Hatiye kirîn",buy:"Bikire",sel:"Bijartî",lock:"Girtî",cdR:"✅ Amade!"},
de:{sub:"Weiche aus und sammle!",hs:"🏆 Highscore",lsc:"🪙 Letzter",gd:"💰 Gold",start:"🚀 Start",shop:"🛒 Shop",shopT:"🛒 Laden",shopS:"Kaufe!",df:"🎮 Schwierig.",ln:"🌍 Spr.",ez:"Leicht",nm:"Normal",hd:"Schwer",rst:"🗑️ Reset",pau:"⏸ Pause",res:"▶️ Weiter",menu:"🏠 Menü",newR:"🏆 NEUER REKORD!",unl:"🎉 Entsperrt!",bot:"✅ Gekauft!",noG:"❌ Kein Gold!",rd:"🗑️ Reset",own:"Im Besitz",buy:"Kauf",sel:"Ausgewählt",lock:"Gesperrt",cdR:"✅ Bereit!"},
es:{sub:"¡Esquiva y recoge!",hs:"🏆 Récord",lsc:"🪙 Último",gd:"💰 Oro",start:"🚀 Inicio",shop:"🛒 Tienda",shopT:"🛒 Tienda",shopS:"¡Compra!",df:"🎮 Dificultad",ln:"🌍 Idioma",ez:"Fácil",nm:"Normal",hd:"Difícil",rst:"🗑️ Reiniciar",pau:"⏸ Pausa",res:"▶️ Seguir",menu:"🏠 Menú",newR:"🏆 ¡RÉCORD!",unl:"🎉 ¡Desbloqueado!",bot:"✅ ¡Comprado!",noG:"❌ ¡Sin oro!",rd:"🗑️ Reiniciado",own:"Comprado",buy:"Comprar",sel:"Elegido",lock:"Bloqueado",cdR:"✅ ¡Listo!"},
fr:{sub:"Esquive et collecte!",hs:"🏆 Record",lsc:"🪙 Dernier",gd:"💰 Or",start:"🚀 Start",shop:"🛒 Bout.",shopT:"🛒 Boutique",shopS:"Achète!",df:"🎮 Difficulte",ln:"🌍 Lang.",ez:"Facile",nm:"Normal",hd:"Dur",rst:"🗑️ Reset",pau:"⏸ Pause",res:"▶️ Reprendre",menu:"🏠 Menu",newR:"🏆 RECORD!",unl:"🎉 Débloqué!",bot:"✅ Acheté!",noG:"❌ Pas d'or!",rd:"🗑️ Fait",own:"Possédé",buy:"Achat",sel:"Sélectionné",lock:"Verrouillé",cdR:"✅ Prêt!"},
it:{sub:"Schiiva e raccogli!",hs:"🏆 Record",lsc:"🪙 Ultimo",gd:"💰 Oro",start:"🚀 Start",shop:"🛒 Negozio",shopT:"🛒 Negozio",shopS:"Compra!",df:"🎮 Difficoltà",ln:"🌍 Lingua",ez:"Facile",nm:"Normale",hd:"Difficile",rst:"🗑️ Reset",pau:"⏸ Pausa",res:"▶️ Riprendi",menu:"🏠 Menu",newR:"🏆 RECORD!",unl:"🎉 Sbloccato!",bot:"✅ Comprato!",noG:"❌ No oro!",rd:"🗑️ Fatto",own:"Posseduto",buy:"Compra",sel:"Selezionato",lock:"Bloccato",cdR:"✅ Pronto!"},
ru:{sub:"Уворачивайся и собирай!",hs:"🏆 Рекорд",lsc:"🪙 Последний",gd:"💰 Золото",start:"🚀 Старт",shop:"🛒 Магазин",shopT:"🛒 Магазин",shopS:"Купить!",df:"🎮 Сложность",ln:"🌍 Язык",ez:"Легко",nm:"Норм",hd:"Сложно",rst:"🗑️ Сброс",pau:"⏸ Пауза",res:"▶️ Продолжить",menu:"🏠 Меню",newR:"🏆 РЕКОРД!",unl:"🎉 Открыто!",bot:"✅ Куплено!",noG:"❌ Нет золота!",rd:"🗑️ Сброс",own:"Куплено",buy:"Купить",sel:"Выбран",lock:"Закрыто",cdR:"✅ Готово!"},
ar:{sub:"تجنب واجمع!",hs:"🏆 أعلى",lsc:"🪙 الأخير",gd:"💰 ذهب",start:"🚀 ابدأ",shop:"🛒 متجر",shopT:"🛒 متجر",shopS:"شراء!",df:"🎮 صعوبة",ln:"🌍 لغة",ez:"سهل",nm:"عادي",hd:"صعب",rst:"🗑️ إعادة",pau:"⏸ توقف",res:"▶️ تابع",menu:"🏠 قائمة",newR:"🏆 رقم قياسي!",unl:"🎉 مفتوح!",bot:"✅ تم الشراء!",noG:"❌ لا ذهب!",rd:"🗑️ إعادة",own:"مملوك",buy:"شراء",sel:"محدد",lock:"مغلق",cdR:"✅ جاهز!"},
ja:{sub:"よけて集めろ！",hs:"🏆 ハイスコア",lsc:"🪙 前回",gd:"💰 ゴールド",start:"🚀 スタート",shop:"🛒 ショップ",shopT:"🛒 ショップ",shopS:"キャラ購入",df:"🎮 難易度",ln:"🌍 言語",ez:"簡単",nm:"普通",hd:"難しい",rst:"🗑️ リセット",pau:"⏸ 停止中",res:"▶️ 再開",menu:"🏠 メニュー",newR:"🏆 新記録！",unl:"🎉 解放！",bot:"✅ 購入済！",noG:"❌ ゴールド不足!",rd:"🗑️ リセット済",own:"所有",buy:"買う",sel:"選択中",lock:"ロック",cdR:"✅ 準備完了!"},
zh:{sub:"躲避并收集！",hs:"🏆 最高分",lsc:"🪙 上次",gd:"💰 金币",start:"🚀 开始",shop:"🛒 商店",shopT:"🛒 商店",shopS:"购买角色",df:"🎮 难度",ln:"🌍 语言",ez:"简单",nm:"普通",hd:"困难",rst:"🗑️ 重置",pau:"⏸ 暂停",res:"▶️ 继续",menu:"🏠 菜单",newR:"🏆 新纪录！",unl:"🎉 已解锁！",bot:"✅ 已购买！",noG:"❌ 金币不足!",rd:"🗑️ 已重置",own:"已拥有",buy:"购买",sel:"已选择",lock:"未解锁",cdR:"✅ 准备就绪!"},
ko:{sub:"피하고 모으세요!",hs:"🏆 최고 점수",lsc:"🪙 최근",gd:"💰 골드",start:"🚀 시작",shop:"🛒 상점",shopT:"🛒 상점",shopS:"캐릭터 구매",df:"🎮 난이도",ln:"🌍 언어",ez:"쉬움",nm:"보통",hd:"어려움",rst:"🗑️ 초기화",pau:"⏸ 일시정지",res:"▶️ 계속",menu:"🏠 메뉴",newR:"🏆 신기록!",unl:"🎉 잠금해제!",bot:"✅ 구매완료!",noG:"❌ 골드 부족!",rd:"🗑️ 초기화됨",own:"보유함",buy:"구매",sel:"선택됨",lock:"잠김",cdR:"✅ 준비됨!"},
pt:{sub:"Esquive e colete!",hs:"🏆 Recorde",lsc:"🪙 Último",gd:"💰 Ouro",start:"🚀 Start",shop:"🛒 Loja",shopT:"🛒 Loja",shopS:"Compre!",df:"🎮 Dif.",ln:"🌍 Idioma",ez:"Fácil",nm:"Normal",hd:"Difícil",rst:"🗑️ Reset",pau:"⏸ Pausa",res:"▶️ Seguir",menu:"🏠 Menu",newR:"🏆 RECORDE!",unl:"🎉 Desbloqueado!",bot:"✅ Comprado!",noG:"❌ Sem ouro!",rd:"🗑️ Reset",own:"Comprado",buy:"Comprar",sel:"Selecionado",lock:"Bloqueado",cdR:"✅ Pronto!"},
nl:{sub:"Ontwijk en verzamel!",hs:"🏆 Record",lsc:"🪙 Laatste",gd:"💰 Goud",start:"🚀 Start",shop:"🛒 Winkel",shopT:"🛒 Winkel",shopS:"Koop!",df:"🎮 Moeilijkheid",ln:"🌍 Taal",ez:"Makkelijk",nm:"Normaal",hd:"Moeilijk",rst:"🗑️ Reset",pau:"⏸ Pauze",res:"▶️ Verder",menu:"🏠 Menu",newR:"🏆 RECORD!",unl:"🎉 Ontgrendeld!",bot:"✅ Gekocht!",noG:"❌ Geen goud!",rd:"🗑️ Reset",own:"In bezit",buy:"Koop",sel:"Geselecteerd",lock:"Vergrendeld",cdR:"✅ Klaar!"},
hi:{sub:"बचो और इकट्ठा करो!",hs:"🏆 हाईस्कोर",lsc:"🪙 अंतिम",gd:"💰 सोना",start:"🚀 शुरू",shop:"🛒 दुकान",shopT:"🛒 दुकान",shopS:"खरीदें!",df:"🎮 कठिनाई",ln:"🌍 भाषा",ez:"आसान",nm:"सामान्य",hd:"कठिन",rst:"🗑️ रीसेट",pau:"⏸ रोका गया",res:"▶️ जारी",menu:"🏠 मेनू",newR:"🏆 नया रिकॉर्ड!",unl:"🎉 अनलॉक!",bot:"✅ खरीदा!",noG:"❌ सोना नहीं!",rd:"🗑️ रीसेट",own:"पास है",buy:"खरीदें",sel:"चयनित",lock:"बंद",cdR:"✅ तैयार!"}
};
const langs = ["tr","en","ku","de","es","fr","it","ru","ar","ja","zh","ko","pt","nl","hi"];
let lang=localStorage.getItem("lang")||"tr";
function t(k){return L[lang][k]||L.tr[k]||k;}

// ═══ CRAZYGAMES SDK ═══
const leaderboardId = "dont-fall-bro-leaderboard";
let cgsdk = null;
let cgUser = null;
async function initSDK() {
  try {
    if (window.CrazyGames && window.CrazyGames.SDK) {
      cgsdk = window.CrazyGames.SDK;
      await cgsdk.init();
      console.log("CrazyGames SDK V3 Initialized Successfully");
      
      // Initialize User listeners & status
      if(cgsdk.user){
        cgsdk.user.addAuthListener(u => { cgUser = u; updateAuthUI(); });
        try {
          const isAv = await cgsdk.user.isUserAccountAvailable();
          if(isAv){
            cgUser = await cgsdk.user.getUser();
            updateAuthUI();
          }
        } catch(e){}
      }
    } else {
      console.warn("CrazyGames SDK script not found or blocked.");
    }
  } catch (e) { 
    console.error("SDK Init Error:", e);
    // Notify user on screen if possible for better debugging
    if(window.location.hostname === "localhost") alert("SDK Init Error: " + e.message);
  }
}
initSDK();

// Global Error Handler for Debugging on localhost
if(window.location.hostname === "localhost") {
  window.onerror = function(msg, url, lineNo, columnNo, error) {
    alert("Error: " + msg + "\nLine: " + lineNo + "\nFile: " + url);
    return false;
  };
}

function updateAuthUI(){
  const btn = document.getElementById("authBtn");
  const txt = document.getElementById("authText");
  const msg = document.getElementById("authMsg");
  const icon = document.getElementById("authIcon");
  if(!btn) return;
  
  if(cgUser){
    icon.innerHTML = cgUser.avatarUrl ? `<img src="${cgUser.avatarUrl}" alt="AV">` : "👤";
    txt.textContent = t("welcome") + cgUser.username;
    msg.classList.remove("show");
  } else {
    icon.textContent = "🔑";
    txt.textContent = t("logIn");
    msg.textContent = t("logMsg");
    msg.classList.add("show");
  }
}

const authBtn = document.getElementById("authBtn");
// Old listener removed (moved to unified function below)

const L_extra = {
  tr: {leaderboard:'Sıralama', logIn:'🔑 Giriş Yap', logMsg:'Skorunu kaydetmek için giriş yap!', welcome:'Hoş geldin, ', cls:'Klasik', spc:'Özel Skin', msnH:'📜 Görev', msnOn:' aktif! Avantaj: x2 Altın & Skor', msnD:'✅ GÖREV TAMAMLANDI', stt:'Durum: ', buy2:'SATIN AL', sel2:'✅ SEÇİLİ', pick:'👆 SEÇ', cht:'HİLE', chtM:'+100 Altın', unlT:'🎉 GÖREV TAMAMLANDI!', unlN:' açıldı! Mağazadan seç!', msnDesc:'Oyun anında {0} altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.', tabChars:'Karakterler', tabWeapons:'Ekipmanlar', wpnLock:'2. levelde açılacak', wpnEquipped:'✅ Kuşanıldı', wpnDefault:'Varsayılan', lvlMod:'Level Mod', freeMod:'Serbest Mod', freeBadge:'SERBEST', infinite:'Sonsuz'},
  en: {leaderboard:'Leaderboard', logIn:'🔑 Login', logMsg:'Login to save your score!', welcome:'Welcome, ', cls:'Classic', spc:'Special Skin', msnH:'📜 Mission', msnOn:' active! Perk: x2 Gold & Score', msnD:'✅ COMPLETED', stt:'Status: ', buy2:'BUY', sel2:'✅ SELECTED', pick:'👆 SELECT', cht:'CHEAT', chtM:'+100 Gold', unlT:'🎉 MISSION COMPLETED!', unlN:' unlocked! Equip from shop!', msnDesc:'Collect {0} gold in one run to unlock! Perk: 2x Gold & Score.', tabChars:'Characters', tabWeapons:'Weaponry', wpnLock:'Unlocks at Level 2', wpnEquipped:'✅ Equipped', wpnDefault:'Default', lvlMod:'Level Mode', freeMod:'Free Mode', freeBadge:'FREE', infinite:'Infinite'},
  ku: {leaderboard:'Rêzbendî', logIn:'🔑 Têkeve', logMsg:'Ji bo tomarkirina skora xwe têkeve!', welcome:'Bi xêr hatî, ', cls:'Klasîk', spc:'Çermê Taybet', msnH:'📜 Peywir', msnOn:' çalak! Avantaj: x2 Zêr & Skor', msnD:'✅ TEMAMBÛ', stt:'Rewş: ', buy2:'BIKIRE', sel2:'✅ BIJARTÎ', pick:'👆 HILBIJÊRE', cht:'HÎLE', chtM:'+100 Zêr', unlT:'🎉 TEMAMBÛ!', unlN:' vebû! Dikanê hilbijêre!', msnDesc:'Di yek lîstikê de {0} zêr berhev bike da ku vebe! Avantaj: x2 Zêr & Skor.', tabChars:'Karakter', tabWeapons:'Çek', wpnLock:'Di asta 2an de vedibe', wpnEquipped:'✅ Bijartî', wpnDefault:'Bingehîn', lvlMod:'Moda Asta', freeMod:'Moda Serbest', freeBadge:'SERBEST', infinite:'Bêdawî'},
  de: {leaderboard:'Bestenliste', logIn:'🔑 Login', logMsg:'Einloggen um Score zu speichern!', welcome:'Willkommen, ', cls:'Klassisch', spc:'Spezial-Skin', msnH:'📜 Mission', msnOn:' aktiv! Perk: x2 Gold & Score', msnD:'✅ ABGESCHLOSSEN', stt:'Status: ', buy2:'KAUFEN', sel2:'✅ AUSGEWÄHLT', pick:'👆 AUSWÄHLEN', cht:'CHEAT', chtM:'+100 Gold', unlT:'🎉 ABGESCHLOSSEN!', unlN:' entsperrt! Im Shop rüsten!', msnDesc:'Sammle {0} Gold in einem Lauf, um es zu entsperren! Perk: 2x Gold & Score.', tabChars:'Charaktere', tabWeapons:'Waffen', wpnLock:'Ab Level 2', wpnEquipped:'✅ Ausgerüstet', wpnDefault:'Standard', lvlMod:'Level-Modus', freeMod:'Freier Modus', freeBadge:'FREI', infinite:'Unendlich'},
  es: {leaderboard:'Clasificación', logIn:'🔑 Iniciar sesión', logMsg:'¡Inicia sesión para guardar el puntaje!', welcome:'Bienvenido, ', cls:'Clásico', spc:'Aspecto Especial', msnH:'📜 Misión', msnOn:' ¡activo! Beneficio: x2 Oro y Puntos', msnD:'✅ COMPLETADO', stt:'Estado: ', buy2:'COMPRAR', sel2:'✅ SELECCIONADO', pick:'👆 SELECCIONAR', cht:'TRUCO', chtM:'+100 Oro', unlT:'🎉 COMPLETADO!', unlN:' desbloqueado! ¡Equípalo!', msnDesc:'¡Recoge {0} de oro en una partida para desbloquear! Beneficio: x2 Oro y Puntos.', tabChars:'Personajes', tabWeapons:'Armamento', wpnLock:'En Nivel 2', wpnEquipped:'✅ Equipado', wpnDefault:'Por defecto', lvlMod:'Modo Nivel', freeMod:'Modo Libre', freeBadge:'LIBRE', infinite:'Infinito'},
  fr: {leaderboard:'Classement', logIn:'🔑 Connexion', logMsg:'Connectez-vous pour sauver le score!', welcome:'Bienvenue, ', cls:'Classique', spc:'Skin Spécial', msnH:'📜 Mission', msnOn:' actif! Avantage : x2 Or & Score', msnD:'✅ TERMINÉ', stt:'Statut : ', buy2:'ACHETER', sel2:'✅ SÉLECTIONNÉ', pick:'👆 CHOISIR', cht:'TRICHE', chtM:'+100 Or', unlT:'🎉 TERMINÉ !', unlN:' débloqué ! Équipez-le !', msnDesc:'Collectez {0} or en une partie pour débloquer ! Avantage : x2 Or & Score.', tabChars:'Personnages', tabWeapons:'Armement', wpnLock:'Au Niveau 2', wpnEquipped:'✅ Équipé', wpnDefault:'Par défaut', lvlMod:'Mode Niveau', freeMod:'Mode Libre', freeBadge:'LIBRE', infinite:'Infini'},
  it: {leaderboard:'Classifica', logIn:'🔑 Accedi', logMsg:'Accedi per salvare il punteggio!', welcome:'Benvenuto, ', cls:'Classico', spc:'Skin Speciale', msnH:'📜 Missione', msnOn:' attivo! Vantaggio: x2 Oro & Pt', msnD:'✅ COMPLETATO', stt:'Stato: ', buy2:'COMPRA', sel2:'✅ SELEZIONATO', pick:'👆 SCEGLI', cht:'TRUCCO', chtM:'+100 Oro', unlT:'🎉 COMPLETATO!', unlN:' sbloccato! Equipaggialo!', msnDesc:'Raccogli {0} oro in una partita per sbloccare! Vantaggio: x2 Oro & Score.', tabChars:'Personaggi', tabWeapons:'Armamenti', wpnLock:'Al Livello 2', wpnEquipped:'✅ Equipaggiato', wpnDefault:'Predefinito', lvlMod:'Modalità Livello', freeMod:'Modalità Libera', freeBadge:'LIBERA', infinite:'Infinito'},
  ru: {leaderboard:'Лидеры', logIn:'🔑 Войти', logMsg:'Войдите, чтобы сохранить счет!', welcome:'Добро пожаловать, ', cls:'Классика', spc:'Особый Скин', msnH:'📜 Миссия', msnOn:' активен! Бонус: x2', msnD:'✅ ЗАВЕРШЕНО', stt:'Статус: ', buy2:'КУПИТЬ', sel2:'✅ ВЫБРАН', pick:'👆 ВЫБРАТЬ', cht:'ЧИТ', chtM:'+100 Золота', unlT:'🎉 ЗАВЕРШЕНО!', unlN:' разблокирован! Надеть!', msnDesc:'Соберите {0} золота за забег, чтобы открыть! Бонус: x2 Золото и Очки.', tabChars:'Персонажи', tabWeapons:'Оружие', wpnLock:'На уровне 2', wpnEquipped:'✅ Надето', wpnDefault:'Обычное', lvlMod:'Режим уровней', freeMod:'Свободный', freeBadge:'СВОБОДА', infinite:'Бесконечно'},
  ar: {leaderboard:'المتصدرون', logIn:'🔑 دخول', logMsg:'سجل الدخول لحفظ سكورك!', welcome:'مرحباً، ', cls:'كلاسيكي', spc:'مظهر خاص', msnH:'📜 مهمة', msnOn:' نشط! ميزة: x2', msnD:'✅ مكتمل', stt:'الحالة: ', buy2:'شراء', sel2:'✅ محدد', pick:'👆 اختر', cht:'غش', chtM:'+100 ذهب', unlT:'🎉 مكتمل!', unlN:' تم فتحه! جهزه!', msnDesc:'اجمع {0} ذهب في سباق للفتح! ميزة: x2 ذهب ونقاط.', tabChars:'شخصيات', tabWeapons:'أسلحة', wpnLock:'في المستوى 2', wpnEquipped:'✅ مجهز', wpnDefault:'افتراضي', lvlMod:'وضع المستوى', freeMod:'وضع حر', freeBadge:'حر', infinite:'لانهائي'},
  ja: {leaderboard:'リーダーボード', logIn:'🔑 ログイン', logMsg:'スコア保存のためログイン！', welcome:'ようこそ、', cls:'クラシック', spc:'特別スキン', msnH:'ミッション', msnOn:' アクティブ! 特典: x2', msnD:'✅ 完了', stt:'状況: ', buy2:'購入', sel2:'✅ 選択中', pick:'👆 選択', cht:'チート', chtM:'+100G', unlT:'🎉 完了！', unlN:' 解放！ 装備可能！', msnDesc:'1回のプレイで {0} ゴールド集め！特典: ゴールドとスコア2倍。', tabChars:'キャラクター', tabWeapons:'武器', wpnLock:'レベル2で解放', wpnEquipped:'✅ 装備中', wpnDefault:'デフォルト', lvlMod:'レベルモード', freeMod:'フリーモード', freeBadge:'フリー', infinite:'無限'},
  zh: {leaderboard:'排行榜', logIn:'🔑 登录', logMsg:'登录以保存分数！', welcome:'欢迎，', cls:'经典', spc:'特别皮肤', msnH:'任务', msnOn:' 激活！特权：x2', msnD:'✅ 已完成', stt:'状态：', buy2:'购买', sel2:'✅ 已选择', pick:'👆 选择', cht:'作弊', chtM:'+100金币', unlT:'🎉 已完成！', unlN:' 解锁！去装备！', msnDesc:'单局收集 {0} 金币即可解锁！ 特权：x2 金币和分数。', tabChars:'角色', tabWeapons:'武器库', wpnLock:'等级2解锁', wpnEquipped:'✅ 已装备', wpnDefault:'默认', lvlMod:'关卡模式', freeMod:'自由模式', freeBadge:'自由', infinite:'无限'},
  ko: {leaderboard:'리더보드', logIn:'🔑 로그인', logMsg:'점수 저장을 위해 로그인하세요!', welcome:'환영합니다, ', cls:'클래식', spc:'스페셜 스킨', msnH:'미션', msnOn:' 활성화! 혜택: x2', msnD:'✅ 완료됨', stt:'상태: ', buy2:'구매', sel2:'✅ 선택됨', pick:'👆 선택', cht:'치트', chtM:'+100골드', unlT:'🎉 완료됨!', unlN:' 잠금 해제! 장착하세요!', msnDesc:'한 게임에 {0} 골드를 모아 잠금 해제! 혜택: 2x점수.', tabChars:'캐릭터', tabWeapons:'무기', wpnLock:'레벨 2에서 해제', wpnEquipped:'✅ 장착됨', wpnDefault:'기본', lvlMod:'레벨 모드', freeMod:'자유 모드', freeBadge:'자유', infinite:'무한'},
  pt: {leaderboard:'Classificação', logIn:'🔑 Entrar', logMsg:'Entre para salvar seu recorde!', welcome:'Bem-vindo, ', cls:'Clássico', spc:'Skin Especial', msnH:'📜 Missão', msnOn:' ativo! Vantagem: x2', msnD:'✅ CONCLUÍDO', stt:'Status: ', buy2:'COMPRAR', sel2:'✅ SELECIONADO', pick:'👆 ESCOLHER', cht:'TRUQUE', chtM:'+100 Ouro', unlT:'🎉 CONCLUÍDO!', unlN:' desbloqueado! Equipe!', msnDesc:'Colete {0} ouro em uma corrida para desbloquear! Vantagem: x2.', tabChars:'Personagens', tabWeapons:'Armamento', wpnLock:'No Nível 2', wpnEquipped:'✅ Equipado', wpnDefault:'Padrão', lvlMod:'Modo Nível', freeMod:'Modo Livre', freeBadge:'LIVRE', infinite:'Infinito'},
  nl: {leaderboard:'Leaderboard', logIn:'🔑 Inloggen', logMsg:'Log in om score op te slaan!', welcome:'Welkom, ', cls:'Klassiek', spc:'Speciale Skin', msnH:'📜 Missie', msnOn:' actief! Voordeel: x2', msnD:'✅ VOLTOOID', stt:'Status: ', buy2:'KOPEN', sel2:'✅ GESELECTEERD', pick:'👆 KIEZEN', cht:'CHEAT', chtM:'+100 Goud', unlT:'🎉 VOLTOOID!', unlN:' ontgrendeld! Rust hem uit!', msnDesc:'Verzamel {0} goud in één run om te ontgrendelen! Voordeel: 2x.', tabChars:'Karakters', tabWeapons:'Wapens', wpnLock:'Op Level 2', wpnEquipped:'✅ Uitgerust', wpnDefault:'Standaard', lvlMod:'Level Modus', freeMod:'Vrije Modus', freeBadge:'VRIJ', infinite:'Oneindig'},
  hi: {leaderboard:'लीडरबोर्ड', logIn:'🔑 लॉगिन', logMsg:'स्कोर बचाने के लिए लॉगिन करें!', welcome:'स्वागत है, ', cls:'क्लासिक', spc:'विशेष स्किन', msnH:'मिशन', msnOn:' सक्रिय! लाभ: x2', msnD:'✅ पूरा हुआ', stt:'स्थिति: ', buy2:'खरीदें', sel2:'✅ चयनित', pick:'👆 चुनें', cht:'चीट', chtM:'+100', unlT:'🎉 पूरा हुआ!', unlN:' अलरॉक! पहनें!', msnDesc:'अनलॉक करने के लिए {0} सोना इकट्ठा करें! लाभ: 2x।', tabChars:'पात्र', tabWeapons:'हथियार', wpnLock:'लेवल 2 पर', wpnEquipped:'✅ सज्जित', wpnDefault:'डिफ़ॉल्ट', lvlMod:'लेवल मोड', freeMod:'फ्री मोड', freeBadge:'फ्री', infinite:'अनंत'}
};
Object.keys(L_extra).forEach(k => { if(L[k]) Object.assign(L[k], L_extra[k]); });

// ═══ AD / CONTINUE PANEL LANGUAGES ═══
const L_ad = {
  tr: {contTitle:'Devam etmek ister misin?', contSub:'Reklam izleyerek kaldığın yerden devam et!', contAd:'🎬 Reklam İzle', contNo:'Hayır'},
  en: {contTitle:'Want to continue?', contSub:'Watch an ad to continue from where you left off!', contAd:'🎬 Watch Ad', contNo:'No'},
  ku: {contTitle:'Dixwazî bidomînî?', contSub:'Reklamê temaşe bike û ji cihê ku maye bidomîne!', contAd:'🎬 Reklamê Temaşe Bike', contNo:'Na'},
  de: {contTitle:'Weitermachen?', contSub:'Schau eine Werbung, um weiterzuspielen!', contAd:'🎬 Werbung ansehen', contNo:'Nein'},
  es: {contTitle:'¿Quieres continuar?', contSub:'¡Mira un anuncio para continuar donde lo dejaste!', contAd:'🎬 Ver Anuncio', contNo:'No'},
  fr: {contTitle:'Continuer ?', contSub:'Regardez une pub pour reprendre où vous en étiez !', contAd:'🎬 Regarder la Pub', contNo:'Non'},
  it: {contTitle:'Vuoi continuare?', contSub:'Guarda una pubblicità per continuare da dove eri!', contAd:'🎬 Guarda Pubblicità', contNo:'No'},
  ru: {contTitle:'Продолжить?', contSub:'Посмотрите рекламу, чтобы продолжить с того же места!', contAd:'🎬 Смотреть Рекламу', contNo:'Нет'},
  ar: {contTitle:'هل تريد المتابعة؟', contSub:'شاهد إعلاناً للمتابعة من حيث توقفت!', contAd:'🎬 شاهد الإعلان', contNo:'لا'},
  ja: {contTitle:'続けますか？', contSub:'広告を見て中断した場所から再開！', contAd:'🎬 広告を見る', contNo:'いいえ'},
  zh: {contTitle:'要继续吗？', contSub:'观看广告从上次位置继续！', contAd:'🎬 观看广告', contNo:'不了'},
  ko: {contTitle:'계속하시겠습니까?', contSub:'광고를 보고 이어서 플레이하세요!', contAd:'🎬 광고 보기', contNo:'아니요'},
  pt: {contTitle:'Quer continuar?', contSub:'Assista um anúncio para continuar de onde parou!', contAd:'🎬 Assistir Anúncio', contNo:'Não'},
  nl: {contTitle:'Doorgaan?', contSub:'Bekijk een advertentie om verder te spelen!', contAd:'🎬 Advertentie bekijken', contNo:'Nee'},
  hi: {contTitle:'जारी रखना चाहते हैं?', contSub:'विज्ञापन देखकर जहाँ रुके थे वहाँ से जारी रखें!', contAd:'🎬 विज्ञापन देखें', contNo:'नहीं'}
};
Object.keys(L_ad).forEach(k => { if(L[k]) Object.assign(L[k], L_ad[k]); });

// ═══ AD-PURCHASE LANGUAGE KEYS ═══
const L_adBuy = {
  tr: {watchAd:'🎬 Reklam İzle', adProgress:'{0}/{1} 🎬', adUnlocked:'🎉 Açıldı!', adBuyDesc:'Reklam izleyerek ücretsiz al!'},
  en: {watchAd:'🎬 Watch Ad', adProgress:'{0}/{1} 🎬', adUnlocked:'🎉 Unlocked!', adBuyDesc:'Get free by watching ads!'},
  ku: {watchAd:'🎬 Reklamê Temaşe Bike', adProgress:'{0}/{1} 🎬', adUnlocked:'🎉 Vebû!', adBuyDesc:'Bi temaşekirina reklamê belaş bistîne!'},
  de: {watchAd:'🎬 Werbung ansehen', adProgress:'{0}/{1} 🎬', adUnlocked:'🎉 Entsperrt!', adBuyDesc:'Kostenlos durch Werbung erhalten!'},
  es: {watchAd:'🎬 Ver Anuncio', adProgress:'{0}/{1} 🎬', adUnlocked:'🎉 ¡Desbloqueado!', adBuyDesc:'¡Consigue gratis viendo anuncios!'},
  fr: {watchAd:'🎬 Regarder Pub', adProgress:'{0}/{1} 🎬', adUnlocked:'🎉 Débloqué!', adBuyDesc:'Obtenez gratuitement en regardant des pubs!'},
  it: {watchAd:'🎬 Guarda Pubblicità', adProgress:'{0}/{1} 🎬', adUnlocked:'🎉 Sbloccato!', adBuyDesc:'Ottieni gratis guardando pubblicità!'},
  ru: {watchAd:'🎬 Смотреть Рекламу', adProgress:'{0}/{1} 🎬', adUnlocked:'🎉 Разблокировано!', adBuyDesc:'Получи бесплатно просматривая рекламу!'},
  ar: {watchAd:'🎬 شاهد الإعلان', adProgress:'{0}/{1} 🎬', adUnlocked:'🎉 مفتوح!', adBuyDesc:'احصل عليه مجاناً بمشاهدة الإعلانات!'},
  ja: {watchAd:'🎬 広告を見る', adProgress:'{0}/{1} 🎬', adUnlocked:'🎉 解放！', adBuyDesc:'広告を見て無料でゲット！'},
  zh: {watchAd:'🎬 观看广告', adProgress:'{0}/{1} 🎬', adUnlocked:'🎉 已解锁！', adBuyDesc:'看广告免费获得！'},
  ko: {watchAd:'🎬 광고 보기', adProgress:'{0}/{1} 🎬', adUnlocked:'🎉 잠금해제!', adBuyDesc:'광고를 보고 무료로 얻으세요!'},
  pt: {watchAd:'🎬 Assistir Anúncio', adProgress:'{0}/{1} 🎬', adUnlocked:'🎉 Desbloqueado!', adBuyDesc:'Ganhe de graça assistindo anúncios!'},
  nl: {watchAd:'🎬 Advertentie bekijken', adProgress:'{0}/{1} 🎬', adUnlocked:'🎉 Ontgrendeld!', adBuyDesc:'Gratis krijgen door advertenties te bekijken!'},
  hi: {watchAd:'🎬 विज्ञापन देखें', adProgress:'{0}/{1} 🎬', adUnlocked:'🎉 अनलॉक!', adBuyDesc:'विज्ञापन देखकर मुफ्त में पाएं!'}
};
Object.keys(L_adBuy).forEach(k => { if(L[k]) Object.assign(L[k], L_adBuy[k]); });

const L_celeb = {
  tr: {celebT:'TEBRİKLER!', celebMsg:'Tüm seviyeleri bitirdin! Şimdi keyfine bak ve skor tablosunda yerini en önlere taşı!', celebOk:'TAMAM'},
  en: {celebT:'CONGRATULATIONS!', celebMsg:'You have finished all levels! Now enjoy Free Mode and climb the leaderboard!', celebOk:'OKAY'},
  ku: {celebT:'PÎROZ BE!', celebMsg:'Te hemî ast qedandin! Naha kêfa xwe bîne û li tabloya skoran derkeve lûtkeyê!', celebOk:'TEMAM'},
  de: {celebT:'HERZLICHEN GLÜCKWUNSCH!', celebMsg:'Alle Level abgeschlossen! Viel Spaß im Freien Modus und erobere die Bestenliste!', celebOk:'OKAY'},
  es: {celebT:'¡FELICIDADES!', celebMsg:'¡Has terminado todos los niveles! ¡Ahora disfruta y lidera la tabla de posiciones!', celebOk:'OK'},
  fr: {celebT:'FÉLICITATIONS !', celebMsg:'Vous avez terminé tous les niveaux ! Profitez-en et grimpez dans le classement !', celebOk:'D\'ACCORD'},
  it: {celebT:'CONGRATULAZIONI!', celebMsg:'Hai completato tutti i livelli! Ora divertiti e scala la classifica!', celebOk:'OK'},
  ru: {celebT:'ПОЗДРАВЛЯЕМ!', celebMsg:'Все уровни пройдены! Наслаждайтесь игрой и покоряйте таблицу лидеров!', celebOk:'ОК'},
  ar: {celebT:'تهانينا!', celebMsg:'لقد أنهيت جميع المستويات! استمتع الآن وتصدر قائمة المتصدرين!', celebOk:'حسنا'},
  ja: {celebT:'おめでとうございます！', celebMsg:'全レベルクリア！フリーモードを楽しんで、リーダーボードのトップを目指しましょう！', celebOk:'OK'},
  zh: {celebT:'恭喜！', celebMsg:'你已完成所有关卡！现在尽情享受自由模式，在排行榜上名列前茅吧！', celebOk:'确定'},
  ko: {celebT:'축하합니다!', celebMsg:'모든 레벨을 완료했습니다! 이제 자유 모드를 즐기고 리더보드의 최상단에 오르세요!', celebOk:'확인'},
  pt: {celebT:'PARABÉNS!', celebMsg:'Você terminou todos os níveis! Agora divirta-se e suba na tabela de classificação!', celebOk:'OK'},
  nl: {celebT:'GEFELICITEERD!', celebMsg:'Je hebt alle levels voltooid! Geniet nu en verover het klassement!', celebOk:'OK'},
  hi: {celebT:'बधाई हो!', celebMsg:'आपने सभी स्तर पूरे कर लिए हैं! अब मजे करें और लीडरबोर्ड पर शीर्ष पर पहुंचें!', celebOk:'ठीक है'}
};
Object.keys(L_celeb).forEach(k => { if(L[k]) Object.assign(L[k], L_celeb[k]); });


const L_chars = {
  tr: {
    c_astro_aT:'Jetpack', c_astro_aD:'10 sn havada kal, engelleri yoksay.',
    c_muhittin_aT:'Köpük Temizliği', c_muhittin_aD:'Ekrana köpükler çıkar, tüm engeller anında yok olur.',
    c_robot_aT:'Lazer', c_robot_aD:'10 sn boyunca önündeki engelleri yok et.',
    c_alien_aT:'Zaman Bükümü', c_alien_aD:'15 sn boyunca oyun yavaşlar.',
    c_ninja_aT:'Yıldız Bıçak', c_ninja_aD:'15 sn önüne yıldız fırlatır, engelleri kırar.',
    c_wizard_aT:'Korku Büyüsü', c_wizard_aD:'15 sn engeller yavaşlar, canavar korkar.',
    c_phoenix_aT:'Ateş Patlaması', c_phoenix_aD:'10 sn yakındaki engelleri yak.',
    c_iceking_aT:'Buzul Çağı', c_iceking_aD:'15 sn engeller donar. Kır ve +20 altın',
    c_shadow_aT:'Hayalet', c_shadow_aD:'12 sn engellere çarpmazsın.',
    c_golden_aT:'Ultra Çekim', c_golden_aD:'15 sn devasa mıknatıs etkisi.',
    c_selahaddin_aT:'Kutsal Patlama', c_selahaddin_aD:'Ekranda beyaz bir patlama olur, her şeyi yok eder ve x2 altın kazandırır.',
    c_sherko_aT:'Aslan Kükreyişi', c_sherko_aD:'Aslan kükrer, ekran titrer ve tüm engeller patlar. x2 altın kazandırır.',
    c_seyda_aT:'Kutsal Işıltı', c_seyda_aD:'Tüm engelleri patlatır ve canavarı korkutup kaçırır.',
    c_pesewa_aT:'Ok Patlaması', c_pesewa_aD:'Karakterden her yöne oklar fırlar ve çarptığı engelleri patlatır. x2 Altın ve Skor.',
    c_neko_aT:'Pençe Fırtınası', c_neko_aD:'12 sn pençe dalgaları yayılır, engelleri parçalar ve altınları çeker.',
    c_pixel_aT:'Glitch Bombası', c_pixel_aD:'Ekran glitch ile temizlenir, 8 sn boyunca engeller yavaş gelir.'
  },
  en: {
    c_astro_aT:'Jetpack', c_astro_aD:'Fly for 10s, ignore obstacles.',
    c_muhittin_aT:'Foam Wash', c_muhittin_aD:'Clears all obstacles from screen instantly.',
    c_robot_aT:'Laser', c_robot_aD:'Destroy obstacles in front for 10s.',
    c_alien_aT:'Time Warp', c_alien_aD:'Slow down the game for 15s.',
    c_ninja_aT:'Shuriken', c_ninja_aD:'Throw shurikens to break obstacles for 15s.',
    c_wizard_aT:'Fear Spell', c_wizard_aD:'Slow obstacles and scare boss for 15s.',
    c_phoenix_aT:'Fire Burst', c_phoenix_aD:'Burn nearby obstacles for 10s.',
    c_iceking_aT:'Ice Age', c_iceking_aD:'Freeze obstacles for 15s. Break for +20 gold.',
    c_shadow_aT:'Ghost', c_shadow_aD:'Become invincible for 12s.',
    c_golden_aT:'Mega Magnet', c_golden_aD:'Massive magnet effect for 15s.',
    c_selahaddin_aT:'Holy Burst', c_selahaddin_aD:'A white explosion clears everything and grants x2 gold.',
    c_sherko_aT:"Lion's Roar", c_sherko_aD:"A mighty roar shakes the screen and clears all obstacles. Grants x2 gold.",
    c_seyda_aT:'Holy Sparkle', c_seyda_aD:'Explodes all obstacles and scares the boss away.',
    c_pesewa_aT:'Arrow Burst', c_pesewa_aD:'Arrows shoot in all directions from the character and explode obstacles on hit. x2 Gold & Score.',
    c_neko_aT:'Claw Storm', c_neko_aD:'Claw waves spread for 12s, destroying obstacles and attracting gold.',
    c_pixel_aT:'Glitch Bomb', c_pixel_aD:'Screen clears with glitch, obstacles slow down for 8s.'
  }
};
// Extend L_chars with remaining languages
const L_chars_extra = {
  ku: {
    c_astro_aT:'Jetpack', c_astro_aD:'10 sn di hewayê de bimîne, astengî binêre.',
    c_muhittin_aT:'Paqijiya Kefê', c_muhittin_aD:'Kef li ser ekranê xuya dibe, hemû asteng tavilê tune dibin.',
    c_robot_aT:'Lazer', c_robot_aD:'10 sn astengên pêşiya xwe tune bike.',
    c_alien_aT:'Xêzkirina Demê', c_alien_aD:'15 sn lîstik hêdî dibe.',
    c_ninja_aT:'Stêrka Birrê', c_ninja_aD:'15 sn stêrk davêje pêşiya xwe, astengê dişikîne.',
    c_wizard_aT:'Sêra Tirsê', c_wizard_aD:'15 sn asteng hêdî dibin, cinawir ditirse.',
    c_phoenix_aT:'Teqîna Agir', c_phoenix_aD:'10 sn astengên nêzik bişewitîne.',
    c_iceking_aT:'Serdemа Qeşayê', c_iceking_aD:'15 sn asteng cemidî dibin. Bişkîne û +20 zêr.',
    c_shadow_aT:'Xeyalet', c_shadow_aD:'12 sn bi astengên nagihîjî.',
    c_golden_aT:'Kişandina Ultra', c_golden_aD:'15 sn bandora mêknatîsê ya mezin.',
    c_selahaddin_aT:'Teqîna Pîroz', c_selahaddin_aD:'Teqînek spî xuya dibe, her tişt tune dibe û x2 zêr dide.',
    c_sherko_aT:'Zirra Şêr', c_sherko_aD:'Şêr dizire, ekran lerizî û hemû asteng difeqin. x2 zêr dide.',
    c_seyda_aT:'Ronahiya Pîroz', c_seyda_aD:'Hemû asteng difêqin û cinawir ditirse û direvin.',
    c_pesewa_aT:'Teqîna Tîrên', c_pesewa_aD:'Ji karakterê tîr bi hemû aliyan diçin û astengên xin digirin difeqin. x2 Zêr û Skor.',
    c_neko_aT:'Bahoza Çengê', c_neko_aD:'12 sn pêlên çengê belav dibin, astengan dişkînin û zêr dikişînin.',
    c_pixel_aT:'Bombeya Glitch', c_pixel_aD:'Ekran bi glitch paqij dibe, 8 sn asteng hêdî tên.'
  },
  de: {
    c_astro_aT:'Jetpack', c_astro_aD:'10 Sek. in der Luft, Hindernisse ignorieren.',
    c_muhittin_aT:'Schaumwäsche', c_muhittin_aD:'Schaum erscheint, alle Hindernisse verschwinden sofort.',
    c_robot_aT:'Laser', c_robot_aD:'10 Sek. Hindernisse vor dir zerstören.',
    c_alien_aT:'Zeitkrümmung', c_alien_aD:'15 Sek. verlangsamt das Spiel.',
    c_ninja_aT:'Shuriken', c_ninja_aD:'15 Sek. Shurikens werfen, Hindernisse brechen.',
    c_wizard_aT:'Angst-Zauber', c_wizard_aD:'15 Sek. Hindernisse langsamer, Boss erschrickt.',
    c_phoenix_aT:'Feuerausbruch', c_phoenix_aD:'10 Sek. nahe Hindernisse verbrennen.',
    c_iceking_aT:'Eiszeit', c_iceking_aD:'15 Sek. Hindernisse einfrieren. Brechen für +20 Gold.',
    c_shadow_aT:'Geist', c_shadow_aD:'12 Sek. unverwundbar gegen Hindernisse.',
    c_golden_aT:'Mega-Magnet', c_golden_aD:'15 Sek. massiver Magneteffekt.',
    c_selahaddin_aT:'Heiliger Ausbruch', c_selahaddin_aD:'Weiße Explosion, alles zerstört, x2 Gold.',
    c_sherko_aT:'Löwenbrüllen', c_sherko_aD:'Gebrüll erschüttert den Bildschirm, alle Hindernisse platzen. x2 Gold.',
    c_seyda_aT:'Heiliges Funkeln', c_seyda_aD:'Alle Hindernisse explodieren, Boss verschwindet.',
    c_pesewa_aT:'Pfeilexplosion', c_pesewa_aD:'Pfeile schießen in alle Richtungen und lassen Hindernisse explodieren. x2 Gold & Punkte.',
    c_neko_aT:'Krallensturm', c_neko_aD:'Krallenwellen für 12 Sek., zerstören Hindernisse und ziehen Gold an.',
    c_pixel_aT:'Glitch-Bombe', c_pixel_aD:'Bildschirm wird durch Glitch gelöscht, Hindernisse 8 Sek. langsamer.'
  },
  es: {
    c_astro_aT:'Jetpack', c_astro_aD:'Vuela 10s, ignora obstáculos.',
    c_muhittin_aT:'Lavado de Espuma', c_muhittin_aD:'Aparece espuma, todos los obstáculos desaparecen.',
    c_robot_aT:'Láser', c_robot_aD:'Destruye obstáculos al frente por 10s.',
    c_alien_aT:'Distorsión Temporal', c_alien_aD:'Ralentiza el juego 15s.',
    c_ninja_aT:'Shuriken', c_ninja_aD:'Lanza shurikens 15s, rompe obstáculos.',
    c_wizard_aT:'Hechizo de Miedo', c_wizard_aD:'15s obstáculos lentos, el jefe se asusta.',
    c_phoenix_aT:'Explosión de Fuego', c_phoenix_aD:'Quema obstáculos cercanos 10s.',
    c_iceking_aT:'Era de Hielo', c_iceking_aD:'Congela obstáculos 15s. Romper +20 oro.',
    c_shadow_aT:'Fantasma', c_shadow_aD:'Invencible 12s.',
    c_golden_aT:'Mega Imán', c_golden_aD:'Efecto de imán masivo 15s.',
    c_selahaddin_aT:'Explosión Sagrada', c_selahaddin_aD:'Explosión blanca, lo elimina todo, x2 oro.',
    c_sherko_aT:'Rugido del León', c_sherko_aD:'Rugido sacude la pantalla, todos los obstáculos estallan. x2 oro.',
    c_seyda_aT:'Destello Sagrado', c_seyda_aD:'Explota todos los obstáculos y ahuyenta al jefe.',
    c_pesewa_aT:'Explosión de Flechas', c_pesewa_aD:'Flechas salen en todas direcciones y explotan obstáculos. x2 Oro y Puntos.',
    c_neko_aT:'Tormenta de Garras', c_neko_aD:'Ondas de garras por 12s, destruyendo obstáculos y atrayendo oro.',
    c_pixel_aT:'Bomba Glitch', c_pixel_aD:'La pantalla se limpia con glitch, obstáculos se ralentizan 8s.'
  },
  fr: {
    c_astro_aT:'Jetpack', c_astro_aD:'Vole 10s, ignore les obstacles.',
    c_muhittin_aT:'Lavage à la Mousse', c_muhittin_aD:'Mousse sur l\'écran, tous les obstacles disparaissent.',
    c_robot_aT:'Laser', c_robot_aD:'Détruit les obstacles devant toi 10s.',
    c_alien_aT:'Distorsion Temporelle', c_alien_aD:'Ralentit le jeu 15s.',
    c_ninja_aT:'Shuriken', c_ninja_aD:'Lance des shurikens 15s, brise les obstacles.',
    c_wizard_aT:'Sort de Peur', c_wizard_aD:'15s obstacles ralentis, le boss a peur.',
    c_phoenix_aT:'Explosion de Feu', c_phoenix_aD:'Brûle les obstacles proches 10s.',
    c_iceking_aT:'Âge de Glace', c_iceking_aD:'Gèle les obstacles 15s. Casser pour +20 or.',
    c_shadow_aT:'Fantôme', c_shadow_aD:'Invincible 12s.',
    c_golden_aT:'Méga Aimant', c_golden_aD:'Effet magnétique massif 15s.',
    c_selahaddin_aT:'Explosion Sacrée', c_selahaddin_aD:'Explosion blanche, tout est détruit, x2 or.',
    c_sherko_aT:'Rugissement du Lion', c_sherko_aD:'Rugissement secoue l\'écran, tous les obstacles explosent. x2 or.',
    c_seyda_aT:'Éclat Sacré', c_seyda_aD:'Explose tous les obstacles et fait fuir le boss.',
    c_pesewa_aT:'Explosion de Flèches', c_pesewa_aD:'Des flèches partent dans toutes les directions et explosent les obstacles. x2 Or et Points.',
    c_neko_aT:'Tempête de Griffes', c_neko_aD:'Vagues de griffes pendant 12s, détruisant les obstacles et attirant l\'or.',
    c_pixel_aT:'Bombe Glitch', c_pixel_aD:'L\'écran se nettoie avec un glitch, les obstacles ralentissent 8s.'
  },
  it: {
    c_astro_aT:'Jetpack', c_astro_aD:'Vola per 10s, ignora ostacoli.',
    c_muhittin_aT:'Lavaggio Schiuma', c_muhittin_aD:'Schiuma sullo schermo, tutti gli ostacoli spariscono.',
    c_robot_aT:'Laser', c_robot_aD:'Distruggi ostacoli davanti per 10s.',
    c_alien_aT:'Distorsione Temporale', c_alien_aD:'Rallenta il gioco 15s.',
    c_ninja_aT:'Shuriken', c_ninja_aD:'Lancia shuriken 15s, rompe ostacoli.',
    c_wizard_aT:'Incantesimo Paura', c_wizard_aD:'15s ostacoli lenti, il boss ha paura.',
    c_phoenix_aT:'Scoppio di Fuoco', c_phoenix_aD:'Brucia ostacoli vicini 10s.',
    c_iceking_aT:'Era Glaciale', c_iceking_aD:'Gela ostacoli 15s. Rompi per +20 oro.',
    c_shadow_aT:'Fantasma', c_shadow_aD:'Invincibile 12s.',
    c_golden_aT:'Mega Magnete', c_golden_aD:'Effetto magnetico enorme 15s.',
    c_selahaddin_aT:'Esplosione Sacra', c_selahaddin_aD:'Esplosione bianca, tutto distrutto, x2 oro.',
    c_sherko_aT:'Ruggito del Leone', c_sherko_aD:'Il ruggito scuote lo schermo, tutti gli ostacoli esplodono. x2 oro.',
    c_seyda_aT:'Scintilla Sacra', c_seyda_aD:'Fa esplodere tutti gli ostacoli e mette in fuga il boss.',
    c_pesewa_aT:'Esplosione di Frecce', c_pesewa_aD:'Frecce sparano in tutte le direzioni ed esplodono gli ostacoli. x2 Oro e Punti.',
    c_neko_aT:'Tempesta di Artigli', c_neko_aD:'Onde di artigli per 12s, distruggendo ostacoli e attirando oro.',
    c_pixel_aT:'Bomba Glitch', c_pixel_aD:'Lo schermo si pulisce con glitch, gli ostacoli rallentano 8s.'
  },
  ru: {
    c_astro_aT:'Джетпак', c_astro_aD:'Лети 10 сек, игнорируй препятствия.',
    c_muhittin_aT:'Пенная Уборка', c_muhittin_aD:'Пена на экране, все препятствия исчезают.',
    c_robot_aT:'Лазер', c_robot_aD:'Уничтожай препятствия впереди 10 сек.',
    c_alien_aT:'Искривление Времени', c_alien_aD:'Замедляет игру на 15 сек.',
    c_ninja_aT:'Сюрикен', c_ninja_aD:'Бросает сюрикены 15 сек, ломает препятствия.',
    c_wizard_aT:'Заклятие Страха', c_wizard_aD:'15 сек препятствия медленные, босс испуган.',
    c_phoenix_aT:'Огненный Взрыв', c_phoenix_aD:'Сжигает ближние препятствия 10 сек.',
    c_iceking_aT:'Ледниковый Период', c_iceking_aD:'Замораживает препятствия 15 сек. Сломать +20 золота.',
    c_shadow_aT:'Призрак', c_shadow_aD:'Неуязвим 12 сек.',
    c_golden_aT:'Мега Магнит', c_golden_aD:'Огромный магнитный эффект 15 сек.',
    c_selahaddin_aT:'Священный Взрыв', c_selahaddin_aD:'Белый взрыв, всё уничтожено, x2 золота.',
    c_sherko_aT:'Рёв Льва', c_sherko_aD:'Рёв трясёт экран, все препятствия взрываются. x2 золота.',
    c_seyda_aT:'Священное Сияние', c_seyda_aD:'Взрывает все препятствия и пугает босса.',
    c_pesewa_aT:'Взрыв Стрел', c_pesewa_aD:'Стрелы летят во все стороны и взрывают препятствия. x2 Золото и Очки.',
    c_neko_aT:'Шторм Когтей', c_neko_aD:'Волны когтей 12 сек, разрушая препятствия и притягивая золото.',
    c_pixel_aT:'Глитч Бомба', c_pixel_aD:'Экран очищается глитчем, препятствия замедляются на 8 сек.'
  },
  ar: {
    c_astro_aT:'جت باك', c_astro_aD:'اطر 10 ثوانٍ، تجاهل العوائق.',
    c_muhittin_aT:'غسيل الرغوة', c_muhittin_aD:'رغوة على الشاشة، تختفي كل العوائق فوراً.',
    c_robot_aT:'ليزر', c_robot_aD:'دمّر العوائق الأمامية 10 ثوانٍ.',
    c_alien_aT:'تشويه الزمن', c_alien_aD:'يُبطئ اللعبة 15 ثانية.',
    c_ninja_aT:'شوريكن', c_ninja_aD:'يرمي شوريكن 15 ثانية، يكسر العوائق.',
    c_wizard_aT:'تعويذة الخوف', c_wizard_aD:'15 ثانية عوائق بطيئة، الزعيم خائف.',
    c_phoenix_aT:'انفجار نار', c_phoenix_aD:'يحرق العوائق القريبة 10 ثوانٍ.',
    c_iceking_aT:'العصر الجليدي', c_iceking_aD:'يجمّد العوائق 15 ثانية. اكسر للحصول على +20 ذهب.',
    c_shadow_aT:'شبح', c_shadow_aD:'غير قابل للهزيمة 12 ثانية.',
    c_golden_aT:'مغناطيس عملاق', c_golden_aD:'تأثير مغناطيسي ضخم 15 ثانية.',
    c_selahaddin_aT:'انفجار مقدس', c_selahaddin_aD:'انفجار أبيض يمحو كل شيء ويمنح x2 ذهب.',
    c_sherko_aT:'زئير الأسد', c_sherko_aD:'الزئير يهز الشاشة وتنفجر كل العوائق. x2 ذهب.',
    c_seyda_aT:'البريق المقدس', c_seyda_aD:'يفجّر كل العوائق ويطرد الزعيم.',
    c_pesewa_aT:'انفجار السهام', c_pesewa_aD:'تطير السهام في كل الاتجاهات وتفجر العوائق. x2 ذهب ونقاط.',
    c_neko_aT:'عاصفة المخالب', c_neko_aD:'موجات مخالب لمدة 12 ثانية، تدمر العوائق وتجذب الذهب.',
    c_pixel_aT:'قنبلة الخلل', c_pixel_aD:'تنظف الشاشة بخلل، وتتباطأ العوائق لمدة 8 ثوانٍ.'
  },
  ja: {
    c_astro_aT:'ジェットパック', c_astro_aD:'10秒間飛行、障害物無視。',
    c_muhittin_aT:'泡洗浄', c_muhittin_aD:'画面に泡が出て、全障害物が即座に消える。',
    c_robot_aT:'レーザー', c_robot_aD:'10秒間前の障害物を破壊。',
    c_alien_aT:'タイムワープ', c_alien_aD:'15秒間ゲームが遅くなる。',
    c_ninja_aT:'手裏剣', c_ninja_aD:'15秒間手裏剣を投げて障害物を壊す。',
    c_wizard_aT:'恐怖呪文', c_wizard_aD:'15秒間障害物遅く、ボス怯える。',
    c_phoenix_aT:'炎の爆発', c_phoenix_aD:'10秒間近くの障害物を燃やす。',
    c_iceking_aT:'氷河時代', c_iceking_aD:'15秒間障害物を凍らせる。壊して+20G。',
    c_shadow_aT:'ゴースト', c_shadow_aD:'12秒間無敵。',
    c_golden_aT:'メガ磁石', c_golden_aD:'15秒間巨大な磁力効果。',
    c_selahaddin_aT:'聖なる爆発', c_selahaddin_aD:'白い爆発で全てを消し去り、x2ゴールド。',
    c_sherko_aT:'ライオンの咆哮', c_sherko_aD:'画面が揺れ、全障害物が爆発。x2ゴールド。',
    c_seyda_aT:'聖なる輝き', c_seyda_aD:'全障害物を爆発させ、ボスを追い払う.',
    c_pesewa_aT:'箭矢爆发', c_pesewa_aD:'箭矢向四面八方射出，击中障碍物使其爆炸。x2金币和分数。',
    c_neko_aT:'クローストーム', c_neko_aD:'12秒間爪の波が広がり、障害物を破壊しゴールドを引き寄せる。',
    c_pixel_aT:'グリッチボム', c_pixel_aD:'グリッチで画面がクリアになり、8秒間障害物が遅くなる。'
  },
  zh: {
    c_astro_aT:'喷气背包', c_astro_aD:'飞行10秒，无视障碍物。',
    c_muhittin_aT:'泡沫清洗', c_muhittin_aD:'屏幕出现泡沫，所有障碍物立刻消失。',
    c_robot_aT:'激光', c_robot_aD:'10秒内摧毁前方障碍物。',
    c_alien_aT:'时间扭曲', c_alien_aD:'游戏减速15秒。',
    c_ninja_aT:'飞镖', c_ninja_aD:'15秒投掷飞镖，打碎障碍物。',
    c_wizard_aT:'恐惧咒语', c_wizard_aD:'15秒障碍物减速，Boss受惊。',
    c_phoenix_aT:'火焰爆发', c_phoenix_aD:'10秒燃烧附近障碍物。',
    c_iceking_aT:'冰河时代', c_iceking_aD:'冻结障碍物15秒。打碎获得+20金币。',
    c_shadow_aT:'幽灵', c_shadow_aD:'无敌12秒。',
    c_golden_aT:'超级磁铁', c_golden_aD:'15秒巨大磁力效果。',
    c_selahaddin_aT:'神圣爆炸', c_selahaddin_aD:'白色爆炸清除一切，获得x2金币。',
    c_sherko_aT:'狮子的咆哮', c_sherko_aD:'咆哮震动屏幕，所有障碍爆炸。x2金币。',
    c_seyda_aT:'神圣光辉', c_seyda_aD:'爆炸所有障碍物并驱逐Boss.',
    c_pesewa_aT:'箭矢爆发', c_pesewa_aD:'箭矢向四面八方射出，击中障碍物使其爆炸。x2金币和分数。',
    c_neko_aT:'利爪风暴', c_neko_aD:'利爪波持续12秒，摧毁障碍物并吸引金币。',
    c_pixel_aT:'故障炸弹', c_pixel_aD:'屏幕以故障效果清除，障碍物减速8秒。'
  },
  ko: {
    c_astro_aT:'제트팩', c_astro_aD:'10초 비행, 장애물 무시.',
    c_muhittin_aT:'거품 청소', c_muhittin_aD:'화면에 거품이 생기고, 모든 장애물이 즉시 사라진다.',
    c_robot_aT:'레이저', c_robot_aD:'10초간 앞의 장애물 파괴.',
    c_alien_aT:'시간 왜곡', c_alien_aD:'15초간 게임 속도 감소.',
    c_ninja_aT:'수리검', c_ninja_aD:'15초간 수리검 던져 장애물 파괴.',
    c_wizard_aT:'공포 주문', c_wizard_aD:'15초간 장애물 느려지고, 보스 겁 먹음.',
    c_phoenix_aT:'화염 폭발', c_phoenix_aD:'10초간 주변 장애물 불태움.',
    c_iceking_aT:'빙하기', c_iceking_aD:'15초간 장애물 얼림. 부수면 +20골드.',
    c_shadow_aT:'유령', c_shadow_aD:'12초간 무적.',
    c_golden_aT:'메가 자석', c_golden_aD:'15초간 강력한 자석 효과.',
    c_selahaddin_aT:'성스러운 폭발', c_selahaddin_aD:'하얀 폭발로 모든 것 제거, x2 골드.',
    c_sherko_aT:'사자의 포효', c_sherko_aD:'화면이 흔들리고 모든 장애물 폭발. x2 골드.',
    c_seyda_aT:'성스러운 빛', c_seyda_aD:'모든 장애물 폭발, 보스 도주.',
    c_pesewa_aT:'화살 폭발', c_pesewa_aD:'모든 방향으로 화살이 날아가 장애물을 폭발시킨다. x2 골드 및 점수.',
    c_neko_aT:'발톱 폭풍', c_neko_aD:'12초 동안 발톱 파동이 퍼져 장애물을 파괴하고 골드를 끌어당깁니다.',
    c_pixel_aT:'글리치 폭탄', c_pixel_aD:'글리치로 화면이 정리되고 8초 동안 장애물이 느려집니다.'
  },
  pt: {
    c_astro_aT:'Jetpack', c_astro_aD:'Voa 10s, ignora obstáculos.',
    c_muhittin_aT:'Lavagem de Espuma', c_muhittin_aD:'Espuma aparece, todos os obstáculos somem.',
    c_robot_aT:'Laser', c_robot_aD:'Destrói obstáculos à frente por 10s.',
    c_alien_aT:'Distorção Temporal', c_alien_aD:'Desacelera o jogo por 15s.',
    c_ninja_aT:'Shuriken', c_ninja_aD:'Arremessa shurikens 15s, quebra obstáculos.',
    c_wizard_aT:'Feitiço do Medo', c_wizard_aD:'15s obstáculos lentos, o chefe se assusta.',
    c_phoenix_aT:'Explosão de Fogo', c_phoenix_aD:'Queima obstáculos próximos por 10s.',
    c_iceking_aT:'Era do Gelo', c_iceking_aD:'Congela obstáculos 15s. Quebrar para +20 ouro.',
    c_shadow_aT:'Fantasma', c_shadow_aD:'Invencível por 12s.',
    c_golden_aT:'Mega Ímã', c_golden_aD:'Enorme efeito magnético por 15s.',
    c_selahaddin_aT:'Explosão Sagrada', c_selahaddin_aD:'Explosão branca elimina tudo e concede x2 ouro.',
    c_sherko_aT:'Rugido do Leão', c_sherko_aD:'Rugido sacode a tela, todos os obstáculos explodem. x2 ouro.',
    c_seyda_aT:'Brilho Sagrado', c_seyda_aD:'Explode todos os obstáculos e afugenta o chefe.',
    c_pesewa_aT:'Explosão de Flechas', c_pesewa_aD:'Flechas disparam em todas as direções e explodem obstáculos. x2 Ouro e Pontos.',
    c_neko_aT:'Tempestade de Garras', c_neko_aD:'Ondas de garras por 12s, destruindo obstáculos e atraindo ouro.',
    c_pixel_aT:'Bomba Glitch', c_pixel_aD:'A tela é limpa com glitch, obstáculos desaceleram 8s.'
  },
  nl: {
    c_astro_aT:'Jetpack', c_astro_aD:'Vlieg 10s, negeer obstakels.',
    c_muhittin_aT:'Schuimwassing', c_muhittin_aD:'Schuim op het scherm, alle obstakels verdwijnen meteen.',
    c_robot_aT:'Laser', c_robot_aD:'Vernietig obstakels voor je 10s.',
    c_alien_aT:'Tijdvervorming', c_alien_aD:'Vertraagt het spel 15s.',
    c_ninja_aT:'Shuriken', c_ninja_aD:'Gooit shurikens 15s, breekt obstakels.',
    c_wizard_aT:'Angst-Spreuk', c_wizard_aD:'15s obstakels langzamer, de baas is bang.',
    c_phoenix_aT:'Vuuruitbarsting', c_phoenix_aD:'Verbrandt nabije obstakels 10s.',
    c_iceking_aT:'Ijstijd', c_iceking_aD:'Bevriest obstakels 15s. Breken voor +20 goud.',
    c_shadow_aT:'Geest', c_shadow_aD:'Onoverwinnelijk 12s.',
    c_golden_aT:'Mega Magneet', c_golden_aD:'Enorm magnetisch effect 15s.',
    c_selahaddin_aT:'Heilige Explosie', c_selahaddin_aD:'Witte explosie, alles vernietigd, x2 goud.',
    c_sherko_aT:'Leeuwengebrul', c_sherko_aD:'Gebrul schudt het scherm, alle obstakels exploderen. x2 goud.',
    c_seyda_aT:'Heilige Glinstering', c_seyda_aD:'Laat alle obstakels exploderen en jaagt de baas weg.',
    c_pesewa_aT:'Pijl Explosie', c_pesewa_aD:'Pijlen schieten in alle richtingen en laten obstakels exploderen. x2 Goud en Punten.',
    c_neko_aT:'Klauwstorm', c_neko_aD:'Klauwgolven voor 12s, vernietigen obstakels en trekken goud aan.',
    c_pixel_aT:'Glitch Bom', c_pixel_aD:'Scherm wordt gewist met glitch, obstakels vertragen 8s.'
  },
  hi: {
    c_astro_aT:'जेटपैक', c_astro_aD:'10 सेकंड उड़ें, बाधाएं नजरअंदाज करें।',
    c_muhittin_aT:'फोम सफाई', c_muhittin_aD:'स्क्रीन पर फोम आता है, सभी बाधाएं तुरंत गायब होती हैं।',
    c_robot_aT:'लेज़र', c_robot_aD:'10 सेकंड सामने की बाधाएं नष्ट करें।',
    c_alien_aT:'समय मोड़', c_alien_aD:'15 सेकंड गेम धीमा होता है।',
    c_ninja_aT:'शूरिकेन', c_ninja_aD:'15 सेकंड शूरिकेन फेंकता है, बाधाएं तोड़ता है।',
    c_wizard_aT:'भय मंत्र', c_wizard_aD:'15 सेकंड बाधाएं धीमी, बॉस डरता है।',
    c_phoenix_aT:'आग विस्फोट', c_phoenix_aD:'10 सेकंड पास की बाधाएं जलाएं।',
    c_iceking_aT:'हिम युग', c_iceking_aD:'15 सेकंड बाधाएं जमती हैं। तोड़ें +20 सोना।',
    c_shadow_aT:'भूत', c_shadow_aD:'12 सेकंड अजेय।',
    c_golden_aT:'मेगा चुंबक', c_golden_aD:'15 सेकंड विशाल चुंबक प्रभाव।',
    c_selahaddin_aT:'पवित्र विस्फोट', c_selahaddin_aD:'सफेद विस्फोट सब कुछ नष्ट, x2 सोना।',
    c_sherko_aT:'शेर की दहाड़', c_sherko_aD:'दहाड़ से स्क्रीन हिलती है, सभी बाधाएं फटती हैं। x2 सोना।',
    c_seyda_aT:'पवित्र चमक', c_seyda_aD:'सभी बाधाएं फटती हैं और बॉस भाग जाता है।',
    c_neko_aT:'पंजे का तूफान', c_neko_aD:'12 सेकंड तक पंजे की लहरें फैलती हैं, बाधाओं को नष्ट करती हैं और सोना खींचती हैं।',
    c_pixel_aT:'ग्लिच बम', c_pixel_aD:'स्क्रीन ग्लिच से साफ होती है, 8 सेकंड के लिए बाधाएं धीमी हो जाती हैं।'
  }
};
Object.keys(L_chars).forEach(k => { if(L[k]) Object.assign(L[k], L_chars[k]); });
Object.keys(L_chars_extra).forEach(k => { if(L[k]) Object.assign(L[k], L_chars_extra[k]); });

const L_levels = {
  tr: { l1:'Komik Dünya', l2:'Zorlu Gezegen', l3:'Plüton', l4:'Nebula', l5:'Asteroid Kuşağı', l6:'Kara Delik Çevresi', l7:'Uzay Çöplüğü', l8:'Canavarın Midesinde', l9:'Buzul Gezegen', l10:'Siber Uzay', lNew:'Yeni Level: ', lSt:' başladı!' },
  en: { l1:'Funny World', l2:'Tough Planet', l3:'Pluto', l4:'Nebula', l5:'Asteroid Belt', l6:'Black Hole', l7:'Space Junk', l8:'Monster Belly', l9:'Ice Planet', l10:'Cyber Space', lNew:'New Level: ', lSt:' started!' },
  ku: { l1:'Dinyaya Kenê', l2:'Gerstêrka Zor', l3:'Pluton', l4:'Nebula', l5:'Zencîra Asteroî', l6:'Dora Kula Reş', l7:'Zibala Fezayê', l8:'Zikê Cinawir', l9:'Gerstêrka Qeşayê', l10:'Qada Sîber', lNew:'Asta Nû: ', lSt:' dest pê kir!' },
  de: { l1:'Lustige Welt', l2:'Harter Planet', l3:'Pluto', l4:'Nebel', l5:'Asteroidengürtel', l6:'Schwarzes Loch', l7:'Weltraummüll', l8:'Monsterbauch', l9:'Eisplanet', l10:'Cyberwelt', lNew:'Neues Level: ', lSt:' gestartet!' },
  es: { l1:'Mundo Divertido', l2:'Planeta Difícil', l3:'Plutón', l4:'Nebulosa', l5:'Cinturón Asteroides', l6:'Agujero Negro', l7:'Basura Espacial', l8:'Vientre Monstruo', l9:'Planeta de Hielo', l10:'Ciberespacio', lNew:'Nuevo Nivel: ', lSt:' comenzó!' },
  fr: { l1:'Monde Drôle', l2:'Planète Dure', l3:'Pluton', l4:'Nébuleuse', l5:'Ceinture Astéroïdes', l6:'Trou Noir', l7:'Débris Spatiaux', l8:'Ventre de Monstre', l9:'Planète de Glace', l10:'Cyberespace', lNew:'Nouveau Niveau: ', lSt:' a commencé!' },
  it: { l1:'Mondo Buffo', l2:'Pianeta Difficile', l3:'Plutone', l4:'Nebulosa', l5:'Cintura Asteroidi', l6:'Buco Nero', l7:'Rifiuti Spaziali', l8:'Pancia del Mostro', l9:'Pianeta di Ghiaccio', l10:'Ciberspazio', lNew:'Nuovo Livello: ', lSt:' iniziato!' },
  ru: { l1:'Смешной мир', l2:'Сложная планета', l3:'Плутон', l4:'Туманность', l5:'Пояс астероидов', l6:'Черная дыра', l7:'Косм. мусор', l8:'Дно монстра', l9:'Ледяная планета', l10:'Кибер-пространство', lNew:'Новый уровень: ', lSt:' начался!' },
  ar: { l1:'عالم مضحك', l2:'كوكب صعب', l3:'بلوتو', l4:'سديم', l5:'حزام الكويكبات', l6:'ثقب أسود', l7:'خردة فضائية', l8:'بطن الوحش', l9:'كوكب جليدي', l10:'فضاء إلكتروني', lNew:'مستوى جديد: ', lSt:' بدأ!' },
  ja: { l1:'面白い世界', l2:'難しい惑星', l3:'冥王星', l4:'星雲', l5:'小惑星帯', l6:'ブラックホール', l7:'宇宙のゴミ', l8:'モンスターの腹', l9:'氷の惑星', l10:'サイバースペース', lNew:'新レベル: ', lSt:' 開始！' },
  zh: { l1:'有趣的世界', l2:'艰难的星球', l3:'冥王星', l4:'星云', l5:'小行星带', l6:'黑洞', l7:'太空垃圾', l8:'怪物的肚子里', l9:'冰冻星球', l10:'网络空间', lNew:'新关卡: ', lSt:' 开始！' },
  ko: { l1:'재미있는 세계', l2:'어려운 행성', l3:'명왕성', l4:'성운', l5:'소행성대', l6:'블랙홀', l7:'우주 쓰레기', l8:'괴물 뱃속', l9:'얼음 행성', l10:'사이버 공간', lNew:'새로운 레벨: ', lSt:' 시작!' },
  pt: { l1:'Mundo Engraçado', l2:'Planeta Difícil', l3:'Plutão', l4:'Nebulosa', l5:'Cinturão Espacial', l6:'Buraco Negro', l7:'Lixo Espacial', l8:'Barriga do Monstro', l9:'Planeta de Gelo', l10:'Ciberespaço', lNew:'Novo Nível: ', lSt:' começou!' },
  nl: { l1:'Grappige Wereld', l2:'Harde Planeet', l3:'Pluto', l4:'Nevel', l5:'Gordel', l6:'Zwart Gat', l7:'Ruimteschroot', l8:'Monsterbuik', l9:'IJsplaneet', l10:'Cyberspace', lNew:'Nieuw Level: ', lSt:' begonnen!' },
  hi: { l1:'मजेदार दुनिया', l2:'कठिन ग्रह', l3:'प्लूटो', l4:'नीहारिका', l5:'क्षुद्रग्रह बेल्ट', l6:'ब्लैक होल', l7:'कचरा', l8:'राक्षस का पेट', l9:'बर्फ का ग्रह', l10:'साइबर स्पेस', lNew:'नया स्तर: ', lSt:' शुरू!' }
};
Object.keys(L_levels).forEach(k => { if(L[k]) Object.assign(L[k], L_levels[k]); });

const L_l5 = {
  tr: { l5Warn1:'⚠️ Asteroid Ana Gemisi!', l5Warn2:'Uzay silahını al!', l5Wpn1:'🔫 Uzay Silahı Alındı!', l5Wpn2:'Lazerleri hedeflere yönlendir!', l5Vic1:'✅ ZAFER!', l5Vic2:'Asteroid Ana Gemisi Yok Edildi!', l5Name:'🛸 Asteroid Ana Gemisi' },
  en: { l5Warn1:'⚠️ Asteroid Mothership!', l5Warn2:'Take the space weapon!', l5Wpn1:'🔫 Space Weapon Acquired!', l5Wpn2:'Direct lasers to targets!', l5Vic1:'✅ VICTORY!', l5Vic2:'Asteroid Mothership Destroyed!', l5Name:'🛸 Asteroid Mothership' },
  ku: { l5Warn1:'⚠️ Keştiya Dayikê ya Asteroîd!', l5Warn2:'Çeka fezayê bigire!', l5Wpn1:'🔫 Çeka Fezayê Hat Girtin!', l5Wpn2:'Lazeran ber bi armancan ve bibe!', l5Vic1:'✅ SERKEFTIN!', l5Vic2:'Keştiya Dayikê ya Asteroîd Hat Têkbirin!', l5Name:'🛸 Keştiya Dayikê ya Asteroîd' },
  de: { l5Warn1:'⚠️ Asteroiden Mutterschiff!', l5Warn2:'Nimm die Weltraumwaffe!', l5Wpn1:'🔫 Waffe Erhalten!', l5Wpn2:'Laser auf Ziele richten!', l5Vic1:'✅ SIEG!', l5Vic2:'Mutterschiff Zerstört!', l5Name:'🛸 Mutterschiff' },
  es: { l5Warn1:'⚠️ ¡Nave Nodriza Asteroide!', l5Warn2:'¡Toma el arma espacial!', l5Wpn1:'🔫 ¡Arma Adquirida!', l5Wpn2:'¡Dirige los láseres a los objetivos!', l5Vic1:'✅ ¡VICTORIA!', l5Vic2:'¡Nave Nodriza Destruida!', l5Name:'🛸 Nave Nodriza' },
  fr: { l5Warn1:'⚠️ Vaisseau Mère Astéroïde!', l5Warn2:'Prends l\'arme spatiale!', l5Wpn1:'🔫 Arme Obtenue!', l5Wpn2:'Dirigez les lasers vers les cibles!', l5Vic1:'✅ VICTOIRE!', l5Vic2:'Vaisseau Mère Détruit!', l5Name:'🛸 Vaisseau Mère' },
  it: { l5Warn1:'⚠️ Nave Madre Asteroide!', l5Warn2:'Prendi l\'arma spaziale!', l5Wpn1:'🔫 Arma Ottenuta!', l5Wpn2:'Dirigi i laser verso i bersagli!', l5Vic1:'✅ VITTORIA!', l5Vic2:'Nave Madre Distrutta!', l5Name:'🛸 Nave Madre' },
  ru: { l5Warn1:'⚠️ Материнский корабль!', l5Warn2:'Возьми оружие!', l5Wpn1:'🔫 Оружие получено!', l5Wpn2:'Направляйте лазеры!', l5Vic1:'✅ ПОБЕДА!', l5Vic2:'Корабль уничтожен!', l5Name:'🛸 Корабль' },
  ar: { l5Warn1:'⚠️ سفينة الكويكب الأم!', l5Warn2:'خذ سلاح الفضاء!', l5Wpn1:'🔫 تم الحصول على السلاح!', l5Wpn2:'وجه الليزر نحو الأهداف!', l5Vic1:'✅ انتصار!', l5Vic2:'تم تدمير السفينة الأم!', l5Name:'🛸 سفينة الأم' },
  ja: { l5Warn1:'⚠️ アステロイド母艦！', l5Warn2:'宇宙兵器を取れ！', l5Wpn1:'🔫 宇宙兵器獲得！', l5Wpn2:'レーザーをターゲットに向けろ！', l5Vic1:'✅ 勝利！', l5Vic2:'母艦を破壊した！', l5Name:'🛸 母艦' },
  zh: { l5Warn1:'⚠️ 小行星母舰！', l5Warn2:'拿起太空武器！', l5Wpn1:'🔫 获得太空武器！', l5Wpn2:'将激光对准目标！', l5Vic1:'✅ 胜利！', l5Vic2:'母舰已摧毁！', l5Name:'🛸 母舰' },
  ko: { l5Warn1:'⚠️ 소행성 모선!', l5Warn2:'우주 무기를 들어라!', l5Wpn1:'🔫 우주 무기 획득!', l5Wpn2:'레이저를 향해라!', l5Vic1:'✅ 승리!', l5Vic2:'모선 파괴됨!', l5Name:'🛸 모선' },
  pt: { l5Warn1:'⚠️ Nave-Mãe Asteroide!', l5Warn2:'Pegue a arma espacial!', l5Wpn1:'🔫 Arma Adquirida!', l5Wpn2:'Direcione os lasers para os alvos!', l5Vic1:'✅ VITÓRIA!', l5Vic2:'Nave-Mãe Destruída!', l5Name:'🛸 Nave-Mãe' },
  nl: { l5Warn1:'⚠️ Asteroïde Moederschip!', l5Warn2:'Neem het ruimtewapen!', l5Wpn1:'🔫 Wapen Verkregen!', l5Wpn2:'Richt lasers op de doelen!', l5Vic1:'✅ OVERWINNING!', l5Vic2:'Moederschip Vernietigd!', l5Name:'🛸 Moederschip' },
  hi: { l5Warn1:'⚠️ क्षुद्रग्रह मदरशिप!', l5Warn2:'अंतरिक्ष हथियार लें!', l5Wpn1:'🔫 हथियार प्राप्त किया!', l5Wpn2:'लेज़र निर्देशित करें!', l5Vic1:'✅ विजय!', l5Vic2:'मदरशिप नष्ट!', l5Name:'🛸 मदरशिप' }
};
Object.keys(L_l5).forEach(k => { if(L[k]) Object.assign(L[k], L_l5[k]); });

// Map UI languages
const lGrid = document.getElementById("langGrid");
langs.forEach(lg => {
  const b=document.createElement("button");
  b.className="db"+(lang===lg?" active":"");
  b.dataset.lang=lg;
  b.textContent=lg.toUpperCase();
  b.addEventListener("click",function(){
    document.querySelectorAll("#langGrid .db").forEach(x=>x.classList.remove("active"));
    this.classList.add("active");
    lang=this.dataset.lang; localStorage.setItem("lang",lang);
    applyLang(); renderShop();
  });
  lGrid.appendChild(b);
});

function applyLang(){
  document.getElementById("subT").textContent=t("sub");
  document.getElementById("lHS").textContent=t("hs");
  document.getElementById("lLS").textContent=t("lsc");
  document.getElementById("lGd").textContent=t("gd");
  document.getElementById("startBtn").textContent=t("start");
  document.getElementById("shopBtn").textContent=t("shop");
  document.getElementById("shopTit").textContent=t("shopT");
  document.getElementById("shopSub").textContent=t("shopS");
  document.getElementById("lDf").textContent=t("df");
  document.getElementById("dE").textContent=t("ez");
  document.getElementById("dN").textContent=t("nm");
  document.getElementById("dH").textContent=t("hd");
  document.getElementById("lblLevelMode").textContent=t("lvlMod");
  document.getElementById("lblFreeMode").textContent=t("freeMod");
  document.getElementById("celebTitle").textContent=t("celebT")||"TEBRİKLER!";
  document.getElementById("celebMsg").textContent=t("celebMsg")||"Tüm seviyeleri bitirdin!";
  document.getElementById("celebOkText").textContent=t("celebOk")||"TAMAM";
  updateAuthUI();
  document.getElementById("resetBtn").textContent=t("rst");
  document.getElementById("pauseT").textContent=t("pau");
  document.getElementById("resBtn").textContent=t("res");
  document.getElementById("pMenuBtn").textContent=t("menu");
  const lbText = document.getElementById("lLB"); if(lbText) lbText.textContent = t("leaderboard");
  
  const cb = document.getElementById("cBaseNameH"); if(cb) cb.textContent=t("cls");
  const cM = document.getElementById("cMsnH"); if(cM) cM.textContent=t("msnH");
  
  // Update menu diamond display
  updateMenuDiamonds();
  
  if(viewCId) openCharDetail(chars.find(c=>c.id===viewCId));
}

function updateMenuDiamonds(){
  const mdh=document.getElementById('menuDiamondHud');
  const mdc=document.getElementById('menuDiamondCount');
  if(mdh && mdc){
    if(currentLevel>=2 || diamonds>0){ mdh.style.display='block'; mdc.textContent=diamonds; }
    else { mdh.style.display='none'; }
  }
}

// ═══ AUDIO ═══
const aC=new(window.AudioContext||window.webkitAudioContext)();
let sndOn=true;

function playLionRoar(){
  if(!sndOn)return;
  // Synthesize a roar-like low frequency noise
  const duration = 1.5;
  const osc = aC.createOscillator();
  const noise = aC.createBufferSource();
  const gain = aC.createGain();
  const filter = aC.createBiquadFilter();

  const bufferSize = aC.sampleRate * duration;
  const buffer = aC.createBuffer(1, bufferSize, aC.sampleRate);
  const data = buffer.getChannelData(0);
  for(let i=0; i<bufferSize; i++) data[i] = Math.random()*2-1;
  noise.buffer = buffer;

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(400, aC.currentTime);
  filter.frequency.exponentialRampToValueAtTime(100, aC.currentTime + duration);

  gain.gain.setValueAtTime(0.3, aC.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, aC.currentTime + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(aC.destination);
  noise.start();
}

// ═══ CANVAS ═══
const cv=document.getElementById("game"),cx=cv.getContext("2d");
function rsCv(){cv.width=window.innerWidth;cv.height=window.innerHeight;}
rsCv();window.addEventListener("resize",rsCv);

// ═══ DISNEY-PIXAR STYLE DRAWINGS ═══
function drawGradientCircle(c,x,y,r,color1,color2) {
  let g = c.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);
  g.addColorStop(0,color1); g.addColorStop(1,color2);
  c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill();
}
function drawEye(c,x,y,r) {
  c.fillStyle="#fff"; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill();
  c.fillStyle="#000"; c.beginPath(); c.arc(x,y,r*.5,0,Math.PI*2); c.fill();
  c.fillStyle="#fff"; c.beginPath(); c.arc(x+r*.15,y-r*.15,r*.2,0,Math.PI*2); c.fill();
}

const chars=[
{id:"astro",name:"Astronaut",emoji:"👨‍🚀",price:0,aT:"Jetpack",aD:"10 sn havada kal, engelleri yoksay.",dur:600,aID:"inv",
 skinReq:100, skinName:"Star Wars Robotu", skinDesc:"Görev: Oyun anında 100 altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.",
 draw:(c,x,y,s,isSkin)=>{
  if(isSkin){
    drawGradientCircle(c,x+s/2,y+s*.55,s*.4,"#f8fafc","#cbd5e1");
    drawGradientCircle(c,x+s/2,y+s*.3,s*.35,"#ffffff","#e2e8f0");
    c.fillStyle="#000"; c.beginPath(); c.moveTo(x+s*.2, y+s*.3); c.lineTo(x+s*.8, y+s*.3); c.lineTo(x+s*.6, y+s*.4); c.lineTo(x+s*.4, y+s*.4); c.fill();
  } else {
    drawGradientCircle(c,x+s/2,y+s*.55,s*.4,"#f1f5f9","#cbd5e1");
    drawGradientCircle(c,x+s/2,y+s*.3,s*.32,"#e0f2fe","#7dd3fc");
    c.fillStyle="#0284c7"; c.beginPath(); c.arc(x+s/2,y+s*.32,s*.22,0,Math.PI*2); c.fill();
    c.fillStyle="rgba(255,255,255,.3)"; c.beginPath(); c.arc(x+s*.42,y+s*.24,s*.08,0,Math.PI*2); c.fill();
  }
}},
{id:"muhittin",name:"Muhittin Abi",emoji:"👨🏻‍🔧",price:1000,aT:"Köpük Temizliği",aD:"Ekrana köpükler çıkar, tüm engeller anında yok olur.",dur:30,aID:"bubbles",
 skinReq:700, skinName:"gold version", skinDesc:"Görev: Oyun anında 700 altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.",
 draw:(c,x,y,s,isSkin)=>{
  c.fillStyle="#93c5fd"; c.beginPath(); c.arc(x+s*.2, y+s*.75, s*.15, 0, Math.PI*2); c.fill(); c.beginPath(); c.arc(x+s*.8, y+s*.75, s*.15, 0, Math.PI*2); c.fill();
  drawGradientCircle(c, x+s/2, y+s*.8, s*.3, "#2563eb", "#1e3a8a");
  c.shadowColor="rgba(0,0,0,0.4)"; c.shadowBlur=4;
  c.fillStyle="#f8fafc"; c.beginPath(); c.arc(x+s*.35, y+s*.75, s*.07, 0, Math.PI*2); c.fill(); c.beginPath(); c.arc(x+s*.65, y+s*.75, s*.07, 0, Math.PI*2); c.fill();
  c.shadowBlur=0;
  if(isSkin){
    c.shadowColor="#ffff33"; c.shadowBlur=15; // Işıldama efekti
    c.fillStyle="#ffff33"; c.fillRect(x+s*.3, y+s*.6, s*.4, s*.4); // önlük
    c.fillStyle="#78350f"; c.fillRect(x+s*.1, y+s*.4, s*.05, s*.5); // paspas sapı
    c.fillStyle="#fef08a"; c.beginPath(); c.arc(x+s*.12, y+s*.4, s*.1, 0, Math.PI*2); c.fill(); // paspas başı
    c.shadowBlur=0;
  }
  c.fillStyle="#fca5a5"; c.beginPath(); c.arc(x+s*.15, y+s*.48, s*.08, 0, Math.PI*2); c.fill(); c.beginPath(); c.arc(x+s*.85, y+s*.48, s*.08, 0, Math.PI*2); c.fill();
  drawGradientCircle(c, x+s/2, y+s*.42, s*.28, "#ffedd5", "#fb923c");
  c.shadowColor="rgba(0,0,0,0.3)"; c.shadowBlur=6;
  c.fillStyle="#451a03"; c.beginPath(); c.ellipse(x+s/2, y+s*.55, s*.32, s*.13, 0, 0, Math.PI*2); c.fill();
  c.shadowBlur=0;
  c.shadowColor="rgba(0,0,0,0.4)"; c.shadowBlur=5;
  drawGradientCircle(c, x+s/2, y+s*.46, s*.15, "#fecaca", "#f87171");
  c.shadowBlur=0;
  c.fillStyle="#fff"; c.strokeStyle="#0284c7"; c.lineWidth=s*.05; c.lineJoin="round";
  c.beginPath(); c.rect(x+s*.15, y+s*.2, s*.32, s*.2); c.fill(); c.stroke();
  c.beginPath(); c.rect(x+s*.53, y+s*.2, s*.32, s*.2); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x+s*.47, y+s*.3); c.lineTo(x+s*.53, y+s*.3); c.stroke();
  c.fillStyle="#000"; c.beginPath(); c.arc(x+s*.38, y+s*.3, s*.035, 0, Math.PI*2); c.fill(); c.beginPath(); c.arc(x+s*.62, y+s*.3, s*.035, 0, Math.PI*2); c.fill();
  c.shadowColor="rgba(0,0,0,0.3)"; c.shadowBlur=5;
  c.fillStyle="#ffff33"; c.beginPath(); c.arc(x+s/2, y+s*.25, s*.26, Math.PI, 0); c.fill();
  c.shadowBlur=0;
  c.fillStyle="#ca8a04"; c.beginPath(); c.ellipse(x+s*.35, y+s*.24, s*.22, s*.05, -0.1, 0, Math.PI*2); c.fill();
}},
{id:"robot",name:"Robot",emoji:"🤖",price:300,aT:"Lazer",aD:"10 sn boyunca önündeki engelleri yok et.",dur:600,aID:"laser",
 skinReq:200, skinName:"advanced robot", skinDesc:"Görev: Oyun anında 200 altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.",
 draw:(c,x,y,s,isSkin)=>{
  if(isSkin){
    c.fillStyle="#1e293b"; c.fillRect(x+s*.15,y+s*.4,s*.7,s*.5);
    c.fillStyle="#334155"; c.fillRect(x+s*.2,y+s*.1,s*.6,s*.4);
    c.fillStyle="#ef4444"; c.fillRect(x+s*.4,y+s*.5,s*.2,s*.2);
    c.fillStyle="#38bdf8"; c.fillRect(x+s*.3,y+s*.25,s*.4,s*.1);
    c.shadowColor="#38bdf8"; c.shadowBlur=15;
    c.fillStyle="#0ea5e9"; c.fillRect(x+s*.45,y+s*.25,s*.1,s*.1);
    c.shadowBlur=0;
  } else {
    c.fillStyle="#3b82f6"; c.fillRect(x+s*.15,y+s*.4,s*.7,s*.5); // body
    c.fillStyle="#60a5fa"; c.fillRect(x+s*.2,y+s*.1,s*.6,s*.4); // head
    c.fillStyle="#ffff33"; c.beginPath(); c.arc(x+s/2,y+s*.05,s*.05,0,Math.PI*2); c.fill(); // antenna top
    c.fillStyle="#ef4444"; c.fillRect(x+s*.3,y+s*.25,s*.15,s*.08); c.fillRect(x+s*.55,y+s*.25,s*.15,s*.08); // eyes
  }
}},
{id:"alien",name:"Alien",emoji:"👽",price:1000,aT:"Zaman Bükümü",aD:"15 sn boyunca oyun yavaşlar.",dur:900,aID:"slow",
 skinReq:200, skinName:"pink alien", skinDesc:"Görev: Oyun anında 200 altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.",
 draw:(c,x,y,s,isSkin)=>{
  if(isSkin){
    drawGradientCircle(c,x+s/2,y+s*.7,s*.25,"#f472b6","#be185d");
    c.fillStyle="#ec4899"; c.beginPath(); c.ellipse(x+s/2,y+s*.35,s*.4,s*.3,0,0,Math.PI*2); c.fill();
  } else {
    drawGradientCircle(c,x+s/2,y+s*.7,s*.25,"#34d399","#059669");
    c.fillStyle="#10b981"; c.beginPath(); c.ellipse(x+s/2,y+s*.35,s*.4,s*.3,0,0,Math.PI*2); c.fill();
  }
  c.fillStyle="#111827"; c.beginPath(); c.ellipse(x+s*.32,y+s*.35,s*.1,s*.18,-.3,0,Math.PI*2); c.fill();
  c.beginPath(); c.ellipse(x+s*.68,y+s*.35,s*.1,s*.18,.3,0,Math.PI*2); c.fill();
  c.fillStyle="#fff"; c.beginPath(); c.arc(x+s*.32,y+s*.3,s*.03,0,Math.PI*2); c.fill(); c.beginPath(); c.arc(x+s*.68,y+s*.3,s*.03,0,Math.PI*2); c.fill();
}},
{id:"ninja",name:"Ninja",emoji:"🥷",price:1000,aT:"Yıldız Bıçak",aD:"15 sn önüne yıldız fırlatır, engelleri kırar.",dur:900,aID:"shuriken",
 skinReq:700, skinName:"purple special Ninja", skinDesc:"Görev: Oyun anında 700 altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.",
 draw:(c,x,y,s,isSkin)=>{
  if(isSkin){
    c.shadowColor="#c084fc"; c.shadowBlur=15;
    drawGradientCircle(c,x+s/2,y+s*.55,s*.38,"#a855f7","#7e22ce");
    drawGradientCircle(c,x+s/2,y+s*.3,s*.28,"#a855f7","#7e22ce");
    c.shadowBlur=0;
  } else {
    drawGradientCircle(c,x+s/2,y+s*.55,s*.38,"#374151","#111827");
    drawGradientCircle(c,x+s/2,y+s*.3,s*.28,"#374151","#111827");
  }
  c.fillStyle="#ef4444"; c.fillRect(x+s*.2,y+s*.25,s*.6,s*.1);
  c.fillStyle="#fed7aa"; c.fillRect(x+s*.3,y+s*.35,s*.4,s*.1);
  c.fillStyle="#000"; c.beginPath(); c.arc(x+s*.38,y+s*.38,s*.04,0,Math.PI*2); c.fill(); c.beginPath(); c.arc(x+s*.62,y+s*.38,s*.04,0,Math.PI*2); c.fill();
}},
{id:"wizard",name:"Wizard",emoji:"🧙",price:1000,aT:"Korku Büyüsü",aD:"15 sn engeller yavaşlar, canavar korkar.",dur:900,aID:"scare",
 skinReq:700, skinName:"princess wizard", skinDesc:"Görev: Oyun anında 700 altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.",
 draw:(c,x,y,s,isSkin)=>{
  if(isSkin){
    c.fillStyle="#f472b6"; c.beginPath(); c.moveTo(x+s*.2,y+s*.95); c.lineTo(x+s*.35,y+s*.4); c.lineTo(x+s*.65,y+s*.4); c.lineTo(x+s*.8,y+s*.95); c.fill();
    c.fillStyle="#fcd34d"; c.fillRect(x+s*.35, y+s*.7, s*.3, s*.05);
    drawGradientCircle(c,x+s/2,y+s*.35,s*.18,"#fed7aa","#fdba74");
    c.fillStyle="#ffff33"; c.beginPath(); c.arc(x+s/2, y+s*.2, s*.1, 0, Math.PI*2); c.fill();
    drawEye(c,x+s*.42,y+s*.35,s*.04); drawEye(c,x+s*.58,y+s*.35,s*.04);
  } else {
    c.fillStyle="#6d28d9"; c.beginPath(); c.moveTo(x+s*.2,y+s*.95); c.lineTo(x+s*.35,y+s*.4); c.lineTo(x+s*.65,y+s*.4); c.lineTo(x+s*.8,y+s*.95); c.fill();
    drawGradientCircle(c,x+s/2,y+s*.4,s*.18,"#fcd34d","#d97706");
    c.fillStyle="#4c1d95"; c.beginPath(); c.moveTo(x+s*.2,y+s*.35); c.lineTo(x+s/2,y+s*.02); c.lineTo(x+s*.8,y+s*.35); c.fill();
    drawEye(c,x+s*.42,y+s*.4,s*.04); drawEye(c,x+s*.58,y+s*.4,s*.04);
  }
}},
{id:"phoenix",name:"phoenix",emoji:"🔥",price:1000,aT:"Ateş Patlaması",aD:"10 sn yakındaki engelleri yak.",dur:600,aID:"laser",
 skinReq:700, skinName:"firebird", skinDesc:"Görev: Oyun anında 700 altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.",
 draw:(c,x,y,s,isSkin)=>{
  if(isSkin){ c.shadowColor="#ef4444"; c.shadowBlur=20; }
  c.fillStyle="#ea580c"; c.beginPath(); c.ellipse(x+s/2,y+s*.6,s*.25,s*.35,0,0,Math.PI*2); c.fill();
  if(isSkin){ c.fillStyle="#ef4444"; c.beginPath(); c.ellipse(x+s/2,y+s*.6,s*.15,s*.2,0,0,Math.PI*2); c.fill(); }
  c.fillStyle="#f97316"; c.beginPath(); c.ellipse(x+s*.2,y+s*.5,s*.2,s*.3,-.4,0,Math.PI*2); c.fill();
  c.beginPath(); c.ellipse(x+s*.8,y+s*.5,s*.2,s*.3,.4,0,Math.PI*2); c.fill();
  drawGradientCircle(c,x+s/2,y+s*.25,s*.2,"#fbbf24","#ea580c");
  drawEye(c,x+s*.42,y+s*.25,s*.05); drawEye(c,x+s*.58,y+s*.25,s*.05);
  c.fillStyle="#ffedd5"; c.beginPath(); c.moveTo(x+s/2,y+s*.45); c.lineTo(x+s*.4,y+s*.35); c.lineTo(x+s*.6,y+s*.35); c.fill();
  if(isSkin) c.shadowBlur=0;
}},
{id:"iceking",name:"ice king",emoji:"❄️",price:1000,aT:"Buzul Çağı",aD:"15 sn engeller donar. Kır ve +20 altın",dur:900,aID:"freeze",
 skinReq:700, skinName:"royal dress", skinDesc:"Görev: Oyun anında 700 altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.",
 draw:(c,x,y,s,isSkin)=>{
  if(isSkin){
    drawGradientCircle(c,x+s/2,y+s*.6,s*.3,"#1e3a8a","#172554");
    drawGradientCircle(c,x+s/2,y+s*.3,s*.22,"#bae6fd","#38bdf8");
    c.fillStyle="#ffffff"; c.beginPath(); c.moveTo(x+s*.2,y+s*.4); c.lineTo(x+s*.8,y+s*.4); c.lineTo(x+s/2,y+s*.8); c.fill(); // sakal
    c.fillStyle="#ffff33"; c.beginPath(); c.moveTo(x+s*.32,y+s*.15); c.lineTo(x+s*.38,y); c.lineTo(x+s*.45,y+s*.1); c.lineTo(x+s/2,y-.05*s); c.lineTo(x+s*.55,y+s*.1); c.lineTo(x+s*.62,y); c.lineTo(x+s*.68,y+s*.15); c.fill();
    c.fillStyle="#ef4444"; c.beginPath(); c.arc(x+s/2,y+s*.1,s*.04,0,Math.PI*2); c.fill(); // zümrüt
  } else {
    drawGradientCircle(c,x+s/2,y+s*.6,s*.3,"#0891b2","#164e63");
    drawGradientCircle(c,x+s/2,y+s*.3,s*.22,"#22d3ee","#0891b2");
    c.fillStyle="#a5f3fc"; c.beginPath(); c.moveTo(x+s*.32,y+s*.15); c.lineTo(x+s*.38,y); c.lineTo(x+s*.45,y+s*.1); c.lineTo(x+s/2,y-.05*s); c.lineTo(x+s*.55,y+s*.1); c.lineTo(x+s*.62,y); c.lineTo(x+s*.68,y+s*.15); c.fill(); // crown
  }
  drawEye(c,x+s*.4,y+s*.32,s*.04); drawEye(c,x+s*.6,y+s*.32,s*.04);
}},
{id:"shadow",name:"shadow",emoji:"👻",price:1000,aT:"Hayalet",aD:"12 sn engellere çarpmazsın.",dur:720,aID:"inv",
 skinReq:700, skinName:"bright shade", skinDesc:"Görev: Oyun anında 700 altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.",
 draw:(c,x,y,s,isSkin)=>{
  c.save(); c.globalAlpha = isSkin ? 0.9 : 0.7;
  if(isSkin){
    c.shadowColor="#ffffff"; c.shadowBlur=15;
    drawGradientCircle(c,x+s/2,y+s*.4,s*.35,"#000000","#111111"); 
  } else {
    drawGradientCircle(c,x+s/2,y+s*.4,s*.35,"#6b7280","#1f2937"); 
  }
  c.fillStyle = isSkin ? "#111111" : "#1f2937";
  c.beginPath(); c.moveTo(x+s*.15,y+s*.4); c.lineTo(x+s*.85,y+s*.4); c.lineTo(x+s*.85,y+s*.8);
  for(let i=1;i<=3;i++) c.lineTo(x+s*(.85 - i*.23),y+s*(.8+Math.random()*.15));
  c.lineTo(x+s*.15,y+s*.8); c.fill();
  c.fillStyle="#ef4444"; c.beginPath(); c.arc(x+s*.38,y+s*.35,s*.05,0,Math.PI*2); c.fill(); c.beginPath(); c.arc(x+s*.62,y+s*.35,s*.05,0,Math.PI*2); c.fill();
  c.restore();
}},
{id:"golden",name:"Orhan",emoji:"⚔️",price:1000,aT:"Ultra Çekim",aD:"15 sn devasa mıknatıs etkisi.",dur:900,aID:"magn",
 skinReq:200, skinName:"Yeniçeri", skinDesc:"Görev: Oyun anında 200 altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.",
 draw:(c,x,y,s,isSkin)=>{
  if(isSkin){
    // Yeniçeri - Janissary
    // Body / Kaftan
    c.fillStyle="#b91c1c"; c.fillRect(x+s*.2,y+s*.45,s*.6,s*.5);
    c.fillStyle="#991b1b"; c.fillRect(x+s*.35,y+s*.45,s*.3,s*.5); // Middle stripe
    
    // Head / Face
    drawGradientCircle(c,x+s/2,y+s*.3,s*.22,"#ffedd5","#fdba74");
    
    // Beard (More realistic)
    c.fillStyle="#1f2937";
    c.beginPath();
    c.moveTo(x+s*.3, y+s*.35);
    c.quadraticCurveTo(x+s*.35, y+s*.55, x+s/2, y+s*.6);
    c.quadraticCurveTo(x+s*.65, y+s*.55, x+s*.7, y+s*.35);
    c.lineTo(x+s*.6, y+s*.35);
    c.quadraticCurveTo(x+s/2, y+s*.45, x+s*.4, y+s*.35);
    c.fill();
    
    // Eyes
    drawEye(c, x+s*.4, y+s*.3, s*.04);
    drawEye(c, x+s*.6, y+s*.3, s*.04);
    
    // Börk (Helmet/Hat)
    c.fillStyle="#ffffff";
    c.beginPath();
    c.moveTo(x+s*.2, y+s*.2);
    c.lineTo(x+s*.8, y+s*.2);
    c.lineTo(x+s*.7, y+s*.05);
    c.lineTo(x+s*.3, y+s*.05);
    c.fill();
    // Silver ornament on hat
    c.fillStyle="#e2e8f0";
    c.fillRect(x+s*.45, y+s*.02, s*.1, s*.18);
    
    // Shield (Kalkan)
    c.save();
    c.translate(x+s*.85, y+s*.65);
    c.rotate(0.2);
    c.fillStyle="#78350f"; // Wood
    c.beginPath(); c.arc(0,0, s*.25, 0, Math.PI*2); c.fill();
    c.strokeStyle="#ffff33"; c.lineWidth=2; c.stroke(); // Gold rim
    c.fillStyle="#ffff33"; c.beginPath(); c.arc(0,0, s*.05, 0, Math.PI*2); c.fill(); // Center boss
    c.restore();
    
    // Sword (Kılıç) - Yatagan style
    c.save();
    c.translate(x+s*.15, y+s*.7);
    c.rotate(-0.5);
    c.strokeStyle="#cbd5e1"; c.lineWidth=s*.08; c.lineCap="round";
    c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(s*.1, -s*.2, s*.2, -s*.45); c.stroke(); // Blade
    c.fillStyle="#713f12"; // Handle
    c.beginPath(); c.arc(0,0, s*.06, 0, Math.PI*2); c.fill();
    c.restore();

  } else {
    // Orhan - Classic Ottoman Soldier/Gazi Style
    c.fillStyle="#065f46"; c.fillRect(x+s*.2, y+s*.45, s*.6, s*.5); // Green kaftan
    c.fillStyle="#064e3b"; c.fillRect(x+s*.35, y+s*.45, s*.3, s*.5); // Middle stripe
    
    drawGradientCircle(c, x+s/2, y+s*.3, s*.22, "#ffedd5", "#fdba74"); // Face
    
    // Mustache
    c.fillStyle="#1f2937";
    c.beginPath(); c.ellipse(x+s*.42, y+s*.42, s*.08, s*.025, -0.2, 0, Math.PI*2); c.fill();
    c.beginPath(); c.ellipse(x+s*.58, y+s*.42, s*.08, s*.025, 0.2, 0, Math.PI*2); c.fill();
    
    drawEye(c, x+s*.4, y+s*.3, s*.04);
    drawEye(c, x+s*.6, y+s*.3, s*.04);
    
    // Turban (Sarık)
    c.fillStyle="#ffffff";
    c.beginPath(); c.ellipse(x+s/2, y+s*.18, s*.28, s*.1, 0, 0, Math.PI, true); c.fill();
    c.beginPath(); c.ellipse(x+s/2, y+s*.22, s*.3, s*.08, 0, 0, Math.PI, true); c.fill();
    
    // Yatagan (Sword)
    c.save();
    c.translate(x+s*.15, y+s*.7);
    c.rotate(-0.5);
    c.strokeStyle="#cbd5e1"; c.lineWidth=s*.08; c.lineCap="round";
    c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(s*.1, -s*.2, s*.2, -s*.45); c.stroke();
    c.fillStyle="#713f12"; c.beginPath(); c.arc(0,0, s*.06, 0, Math.PI*2); c.fill();
    c.restore();
  }
}},
{id:"selahaddin",name:"Selahaddin",emoji:"🛡️",price:2000,aT:"Kutsal Patlama",aD:"Ekranda beyaz bir patlama olur, her şeyi yok eder ve x2 altın kazandırır.",dur:120,aID:"holy_burst",
 skinReq:700, skinName:"Conqueror of Jerusalem", skinDesc:"Görev: Oyun anında 700 altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.",
 draw:(c,x,y,s,isSkin)=>{
  if(isSkin){
    // Traditional Kurdish Clothing (Şal û Şapik style)
    // Body - Vest/Shirt (Khaki/Brown)
    c.fillStyle="#78350f"; // Khaki brown
    c.fillRect(x+s*.2, y+s*.45, s*.6, s*.5);
    
    // Head
    drawGradientCircle(c, x+s/2, y+s*.35, s*.2, "#ffedd5", "#fdba74");
    
    // Beard
    c.fillStyle="#1f2937";
    c.beginPath();
    c.moveTo(x+s*.32, y+s*.4);
    c.quadraticCurveTo(x+s*.35, y+s*.6, x+s/2, y+s*.65);
    c.quadraticCurveTo(x+s*.65, y+s*.6, x+s*.68, y+s*.4);
    c.fill();
    
    // Eyes
    drawEye(c, x+s*.42, y+s*.36, s*.045);
    drawEye(c, x+s*.58, y+s*.36, s*.045);
    
    // Turban (Sarık)
    c.fillStyle="#f8fafc"; // White/Cream
    // Multiple layers for the turban effect
    c.beginPath(); c.ellipse(x+s/2, y+s*.18, s*.28, s*.1, 0, 0, Math.PI, true); c.fill();
    c.beginPath(); c.ellipse(x+s/2, y+s*.22, s*.3, s*.08, 0, 0, Math.PI, true); c.fill();
    c.beginPath(); c.ellipse(x+s/2, y+s*.15, s*.25, s*.07, 0, 0, Math.PI, true); c.fill();
    
    // Traditional Belt (Kemer) - Red/Patterned wide belt
    c.fillStyle="#b91c1c"; // Red
    c.fillRect(x+s*.18, y+s*.65, s*.64, s*.15);
    c.strokeStyle="#ffff33"; c.lineWidth=1;
    // Pattern on belt
    for(let i=0; i<6; i++) {
        c.strokeRect(x+s*.22+i*s*.1, y+s*.67, s*.05, s*.1);
    }
    
  } else {
    // Body - Scale Armor (Zırh)
    c.fillStyle="#92400e"; c.fillRect(x+s*.2, y+s*.5, s*.6, s*.45);
    // Scales
    c.fillStyle="#b45309";
    for(let i=0; i<3; i++) {
      for(let j=0; j<4; j++) {
        c.beginPath(); c.arc(x+s*.3+j*s*.13, y+s*.6+i*s*.12, s*.06, 0, Math.PI); c.fill();
      }
    }
    
    // Head
    drawGradientCircle(c, x+s/2, y+s*.35, s*.2, "#ffedd5", "#fdba74");
    
    // Beard
    c.fillStyle="#1f2937";
    c.beginPath();
    c.moveTo(x+s*.32, y+s*.4);
    c.quadraticCurveTo(x+s*.35, y+s*.6, x+s/2, y+s*.65);
    c.quadraticCurveTo(x+s*.65, y+s*.6, x+s*.68, y+s*.4);
    c.fill();
    
    // Eyes
    drawEye(c, x+s*.42, y+s*.36, s*.045);
    drawEye(c, x+s*.58, y+s*.36, s*.045);
    
    // Helmet (Miğfer)
    c.fillStyle="#64748b"; // Steel
    c.beginPath();
    c.moveTo(x+s*.25, y+s*.25);
    c.lineTo(x+s*.75, y+s*.25);
    c.quadraticCurveTo(x+s/2, y-s*.05, x+s*.25, y+s*.25);
    c.fill();
    // Helmet Top Spike
    c.fillStyle="#475569";
    c.beginPath();
    c.moveTo(x+s/2, y);
    c.lineTo(x+s*.45, y+s*.1);
    c.lineTo(x+s*.55, y+s*.1);
    c.fill();
    // Face Guard / Nose piece
    c.fillStyle="#94a3b8";
    c.fillRect(x+s*.48, y+s*.2, s*.04, s*.15);
  }
  
  // Sword in hand (Keep for both)
  c.save();
  c.translate(x+s*.1, y+s*.7);
  c.rotate(-0.3);
  c.fillStyle="#e2e8f0"; c.fillRect(0, -s*.4, s*.06, s*.45); // Blade
  c.fillStyle="#713f12"; c.fillRect(-s*.03, 0, s*.12, s*.06); // Guard
  c.restore();
 }},
{id:"sherko",name:"Şêrko",emoji:"🦁",price:2000,aT:"Aslan Kükreyişi",aD:"Aslan kükrer, ekran titrer ve tüm engeller patlar. x2 altın kazandırır.",dur:150,aID:"lion_roar",
 skinReq:800, skinName:"Pêşmerge Şêrko", skinDesc:"Görev: Oyun anında 800 altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.",
 draw:(c,x,y,s,isSkin)=>{
  // Body - Square torso
  let torsoG = c.createLinearGradient(x+s*.2, y+s*.45, x+s*.8, y+s*.45);
  if(isSkin) {
    torsoG.addColorStop(0, "#3f441a"); torsoG.addColorStop(0.5, "#4b5320"); torsoG.addColorStop(1, "#3f441a");
  } else {
    torsoG.addColorStop(0, "#1a1a1a"); torsoG.addColorStop(0.5, "#000000"); torsoG.addColorStop(1, "#1a1a1a");
  }
  c.fillStyle=torsoG;
  c.fillRect(x+s*.2, y+s*.45, s*.6, s*.5);
  
  // Highlights on shoulders
  c.fillStyle="rgba(255,255,255,0.15)";
  c.fillRect(x+s*.2, y+s*.45, s*.6, s*.08);
  c.fillRect(x+s*.22, y+s*.45, s*.08, s*.5);
  c.fillRect(x+s*.7, y+s*.45, s*.08, s*.5);

  // Scarf (Dotted/Checkered around neck)
  c.fillStyle="#ffffff"; c.beginPath(); c.moveTo(x+s*.3, y+s*.45); c.lineTo(x+s*.7, y+s*.45); c.lineTo(x+s*.5, y+s*.6); c.fill();
  c.fillStyle="#000000";
  for(let i=0; i<4; i++){
    for(let j=0; j<4; j++) {
      if((i+j)%2===0) c.fillRect(x+s*.38+j*s*.03, y+s*.48+i*s*.02, s*.02, s*.015);
    }
  }

  // Sun Badge (viewer's right)
  c.fillStyle="#ffff33"; 
  let sOn = typeof shadowOn !== 'undefined' ? shadowOn : true;
  c.shadowColor="#f59e0b"; c.shadowBlur=sOn?10:0;
  c.beginPath(); c.arc(x+s*.68, y+s*.52, s*.04, 0, Math.PI*2); c.fill();
  for(let i=0; i<8; i++){
    c.save(); c.translate(x+s*.68, y+s*.52); c.rotate(i*Math.PI/4);
    c.fillRect(s*.05, -1, s*.04, 2); c.restore();
  }
  c.shadowBlur=0;

  // Belt (Green with 5 red triangles)
  let beltG = c.createLinearGradient(x+s*.2, y+s*.75, x+s*.2, y+s*.87);
  beltG.addColorStop(0, "#166534"); beltG.addColorStop(0.5, "#14532d"); beltG.addColorStop(1, "#064e3b");
  c.fillStyle=beltG; c.fillRect(x+s*.2, y+s*.75, s*.6, s*.12);
  c.fillStyle="#ef4444";
  for(let i=0; i<5; i++){
    c.beginPath(); 
    c.moveTo(x+s*.25+i*s*.11, y+s*.84); 
    c.lineTo(x+s*.3+i*s*.11, y+s*.77); 
    c.lineTo(x+s*.35+i*s*.11, y+s*.84); 
    c.fill();
  }

  // Head
  drawGradientCircle(c, x+s/2, y+s*.35, s*.2, "#ffedd5", "#fdba74");
  
  // Facial hair
  c.fillStyle="#000000";
  // Mustache
  c.beginPath(); c.ellipse(x+s*.42, y+s*.42, s*.08, s*.03, -0.2, 0, Math.PI*2); c.fill();
  c.beginPath(); c.ellipse(x+s*.58, y+s*.42, s*.08, s*.03, 0.2, 0, Math.PI*2); c.fill();
  // Goatee
  c.beginPath(); c.moveTo(x+s*.48, y+s*.45); c.lineTo(x+s/2, y+s*.52); c.lineTo(x+s*.52, y+s*.45); c.fill();

  // Eyes (Looking up)
  c.fillStyle="#ffffff"; c.beginPath(); c.arc(x+s*.42, y+s*.33, s*.04, 0, Math.PI*2); c.fill();
  c.beginPath(); c.arc(x+s*.58, y+s*.33, s*.04, 0, Math.PI*2); c.fill();
  c.fillStyle="#000000"; c.beginPath(); c.arc(x+s*.42, y+s*.31, s*.015, 0, Math.PI*2); c.fill();
  c.beginPath(); c.arc(x+s*.58, y+s*.31, s*.015, 0, Math.PI*2); c.fill();

  // Turban (Black with layers)
  let turbanG = c.createRadialGradient(x+s/2, y+s*.2, s*.05, x+s/2, y+s*.2, s*.3);
  turbanG.addColorStop(0, "#374151"); turbanG.addColorStop(1, "#111827");
  c.fillStyle=turbanG;
  c.beginPath(); c.ellipse(x+s/2, y+s*.18, s*.28, s*.1, 0, 0, Math.PI, true); c.fill();
  c.beginPath(); c.ellipse(x+s/2, y+s*.22, s*.3, s*.08, 0, 0, Math.PI, true); c.fill();
  c.beginPath(); c.ellipse(x+s/2, y+s*.15, s*.25, s*.07, 0, 0, Math.PI, true); c.fill();
  
  // Folds/Highlights on turban
  c.strokeStyle="rgba(255,255,255,0.2)"; c.lineWidth=1;
  for(let i=0; i<3; i++){
    c.beginPath(); c.ellipse(x+s/2, y+s*.16+i*0.03*s, s*.24-i*0.02*s, s*.06-i*0.01*s, 0, 0, Math.PI, true); c.stroke();
  }
 }}
,
 {id:"seyda",name:"Seyda",emoji:"🧔🏻‍♂️",price:200,priceType:"diamond",aT:"Kutsal Işıltı",aD:"Tüm engelleri patlatır ve canavarı uzaklaştırır.",dur:900,aID:"scare_explode",
 skinReq:700, skinName:"luminous Seyda", skinDesc:"Görev: Oyun anında 700 altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.",
 draw:(c,x,y,s,isSkin)=>{
  if(isSkin){
    c.shadowColor="#ffff33"; c.shadowBlur=15;
  }
  // Base clothing (Black Robe)
  c.fillStyle="#1a1a1a";
  c.beginPath(); c.moveTo(x+s*.2,y+s*.4); c.lineTo(x+s*.8,y+s*.4); c.lineTo(x+s*.9,y+s); c.lineTo(x+s*.1,y+s); c.fill();
  
  // Gold Trim
  c.strokeStyle="#ca8a04"; c.lineWidth=s*.06;
  c.beginPath(); c.moveTo(x+s*.3, y+s*.4); c.lineTo(x+s/2, y+s*.8); c.lineTo(x+s*.7, y+s*.4); c.stroke();
  
  // Head
  drawGradientCircle(c, x+s/2, y+s*.36, s*.22, "#ffedd5", "#fdba74");
  
  // Beard & Mustache (Black)
  c.fillStyle="#1f2937";
  c.beginPath(); c.moveTo(x+s*.25,y+s*.38); c.quadraticCurveTo(x+s/2,y+s*.65, x+s*.75,y+s*.38); c.lineTo(x+s*.7,y+s*.55); c.quadraticCurveTo(x+s/2,y+s*.7,x+s*.3,y+s*.55); c.fill();
  // Mustache
  c.beginPath(); c.ellipse(x+s*.4, y+s*.46, s*.09, s*.03, -0.2, 0, Math.PI*2); c.fill();
  c.beginPath(); c.ellipse(x+s*.6, y+s*.46, s*.09, s*.03, 0.2, 0, Math.PI*2); c.fill();
  
  // Eyes
  drawEye(c, x+s*.4, y+s*.35, s*.04); drawEye(c, x+s*.6, y+s*.35, s*.04);
  
  // Hat (Black Flat Cap/Taqiyah)
  c.fillStyle="#111827";
  c.beginPath(); c.ellipse(x+s/2, y+s*.17, s*.32, s*.12, 0, 0, Math.PI*2); c.fill();
  if(isSkin) c.shadowBlur=0;
 }}
,
// ═══ PÊŞEWA - Kurdish Leader Character (Ad-Purchased) ═══
{id:"pesewa",name:"Pêşewa",emoji:"👑",price:3,priceType:"ad",adRequired:3,
 aT:"Ok Patlaması",aD:"Karakterden her yöne oklar fırlar ve çarptığı engelleri patlatır. x2 Altın ve Skor.",dur:150,aID:"arrow_burst",
 skinReq:500, skinName:"Altın Takım Elbise", skinDesc:"Görev: Oyun anında 500 altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.",
 draw:(c,x,y,s,isSkin)=>{
  // ═══ PÊŞEWA DRAWING ═══
  if(isSkin){
    // SPECIAL SKIN - Glowing golden suit
    c.shadowColor="#ffd700"; c.shadowBlur=18;
    // Glowing suit body
    let suitG=c.createLinearGradient(x+s*.2,y+s*.45,x+s*.8,y+s*.45);
    suitG.addColorStop(0,"#92400e"); suitG.addColorStop(0.3,"#fbbf24"); suitG.addColorStop(0.7,"#fbbf24"); suitG.addColorStop(1,"#92400e");
    c.fillStyle=suitG; c.fillRect(x+s*.2,y+s*.45,s*.6,s*.5);
    // Lapels
    c.fillStyle="#fcd34d"; c.beginPath(); c.moveTo(x+s*.4,y+s*.45); c.lineTo(x+s*.5,y+s*.7); c.lineTo(x+s*.35,y+s*.45); c.fill();
    c.beginPath(); c.moveTo(x+s*.6,y+s*.45); c.lineTo(x+s*.5,y+s*.7); c.lineTo(x+s*.65,y+s*.45); c.fill();
    // Gold star badge
    c.fillStyle="#ffffff"; c.shadowColor="#ffffff"; c.shadowBlur=10;
    for(let i=0;i<5;i++){
      c.save(); c.translate(x+s*.67,y+s*.55); c.rotate(i*Math.PI*2/5-Math.PI/2);
      c.beginPath(); c.moveTo(0,-s*.06); c.lineTo(s*.015,0); c.lineTo(0,s*.04); c.lineTo(-s*.015,0); c.closePath(); c.fill(); c.restore();
    }
    c.shadowBlur=18; c.shadowColor="#ffd700";
    // Glowing gold border on suit
    c.strokeStyle="#ffd700"; c.lineWidth=s*.04;
    c.strokeRect(x+s*.2,y+s*.45,s*.6,s*.5);
    // Head - face
    c.shadowBlur=0;
    c.fillStyle="#ffedd5"; c.beginPath(); c.arc(x+s/2,y+s*.32,s*.2,0,Math.PI*2); c.fill();
    // Mustache
    c.fillStyle="#1f2937";
    c.beginPath(); c.ellipse(x+s*.41,y+s*.39,s*.07,s*.025,-0.2,0,Math.PI*2); c.fill();
    c.beginPath(); c.ellipse(x+s*.59,y+s*.39,s*.07,s*.025,0.2,0,Math.PI*2); c.fill();
    // Eyes
    drawEye(c,x+s*.4,y+s*.3,s*.04); drawEye(c,x+s*.6,y+s*.3,s*.04);
    // Kurdish turban (white - leadership) with gold trim - GLOWING
    c.shadowColor="#ffd700"; c.shadowBlur=12;
    c.fillStyle="#f8fafc";
    c.beginPath(); c.ellipse(x+s/2,y+s*.16,s*.3,s*.1,0,0,Math.PI,true); c.fill();
    c.beginPath(); c.ellipse(x+s/2,y+s*.2,s*.32,s*.09,0,0,Math.PI,true); c.fill();
    c.beginPath(); c.ellipse(x+s/2,y+s*.13,s*.27,s*.08,0,0,Math.PI,true); c.fill();
    // Gold trim on turban
    c.strokeStyle="#ffd700"; c.lineWidth=s*.025;
    c.beginPath(); c.ellipse(x+s/2,y+s*.17,s*.28,s*.085,0,Math.PI*.1,Math.PI*.9); c.stroke();
    // Dramatic trailing scarf
    c.shadowBlur=15;
    c.fillStyle="rgba(251,191,36,0.6)";
    c.beginPath(); c.moveTo(x+s*.68,y+s*.18); c.quadraticCurveTo(x+s*.95,y+s*.3,x+s*.9,y+s*.7); c.lineTo(x+s*.78,y+s*.65); c.quadraticCurveTo(x+s*.82,y+s*.3,x+s*.6,y+s*.22); c.closePath(); c.fill();
    c.shadowBlur=0;
  } else {
    // BASE - Kurdish traditional leadership clothing (Şal û Şapik style)
    // Body - Kurdistan flag style
    // Red top
    c.fillStyle="#ef4444";
    c.fillRect(x+s*.2,y+s*.45,s*.6,s*.15);
    // White middle
    c.fillStyle="#f8fafc";
    c.fillRect(x+s*.2,y+s*.6,s*.6,s*.15);
    // Green bottom
    c.fillStyle="#16a34a";
    c.fillRect(x+s*.2,y+s*.75,s*.6,s*.2);

    // Traditional belt (Kemer)
    c.fillStyle="#1e293b";
    c.fillRect(x+s*.18,y+s*.68,s*.64,s*.1);
    // Yellow sun buckle in the middle of the belt
    let sunX = x+s/2, sunY = y+s*.73, sunR = s*.035;
    c.fillStyle="#facc15";
    c.beginPath();
    c.arc(sunX, sunY, sunR, 0, Math.PI*2);
    c.fill();
    c.strokeStyle="#facc15";
    c.lineWidth=s*.012;
    for(let i=0; i<8; i++){
      const a = (Math.PI*2/8)*i;
      c.beginPath();
      c.moveTo(sunX + Math.cos(a)*sunR, sunY + Math.sin(a)*sunR);
      c.lineTo(sunX + Math.cos(a)*(sunR*1.7), sunY + Math.sin(a)*(sunR*1.7));
      c.stroke();
    }
    // Leadership badge/medal
    c.fillStyle="#fbbf24"; c.beginPath(); c.arc(x+s*.65,y+s*.53,s*.05,0,Math.PI*2); c.fill();
    c.fillStyle="#f59e0b";
    for(let i=0;i<5;i++){
      c.save(); c.translate(x+s*.65,y+s*.53); c.rotate(i*Math.PI*2/5-Math.PI/2);
      c.beginPath(); c.moveTo(0,-s*.05); c.lineTo(s*.012,0); c.lineTo(0,s*.035); c.lineTo(-s*.012,0); c.closePath(); c.fill(); c.restore();
    }
    // Head - face
    c.fillStyle="#ffedd5"; c.beginPath(); c.arc(x+s/2,y+s*.32,s*.2,0,Math.PI*2); c.fill();
    // Beard (light)
    c.fillStyle="#374151";
    c.beginPath(); c.moveTo(x+s*.32,y+s*.36);
    c.quadraticCurveTo(x+s*.35,y+s*.52,x+s/2,y+s*.55);
    c.quadraticCurveTo(x+s*.65,y+s*.52,x+s*.68,y+s*.36);
    c.lineTo(x+s*.62,y+s*.38); c.quadraticCurveTo(x+s/2,y+s*.48,x+s*.38,y+s*.38); c.fill();
    // Mustache
    c.fillStyle="#1f2937";
    c.beginPath(); c.ellipse(x+s*.41,y+s*.39,s*.07,s*.025,-0.2,0,Math.PI*2); c.fill();
    c.beginPath(); c.ellipse(x+s*.59,y+s*.39,s*.07,s*.025,0.2,0,Math.PI*2); c.fill();
    // Eyes - determined/leader gaze
    drawEye(c,x+s*.4,y+s*.3,s*.04); drawEye(c,x+s*.6,y+s*.3,s*.04);
    // WHITE Kurdish turban (leadership)
    c.fillStyle="#f8fafc";
    c.beginPath(); c.ellipse(x+s/2,y+s*.16,s*.3,s*.1,0,0,Math.PI,true); c.fill();
    c.beginPath(); c.ellipse(x+s/2,y+s*.2,s*.32,s*.09,0,0,Math.PI,true); c.fill();
    c.beginPath(); c.ellipse(x+s/2,y+s*.13,s*.27,s*.08,0,0,Math.PI,true); c.fill();
    // Turban folds
    c.strokeStyle="rgba(200,200,200,0.4)"; c.lineWidth=1;
    for(let i=0;i<3;i++){
      c.beginPath(); c.ellipse(x+s/2,y+s*.14+i*0.025*s,s*.25-i*0.015*s,s*.06-i*0.01*s,0,0,Math.PI,true); c.stroke();
    }
    // Traditional scarf hanging (Hevraz)
    c.fillStyle="#1d4ed8";
    c.beginPath(); c.moveTo(x+s*.68,y+s*.18); c.quadraticCurveTo(x+s*.9,y+s*.3,x+s*.85,y+s*.65); c.lineTo(x+s*.75,y+s*.62); c.quadraticCurveTo(x+s*.8,y+s*.3,x+s*.6,y+s*.22); c.closePath(); c.fill();
    // Eagle / leadership symbol on chest
    c.fillStyle="#fbbf24"; c.font=`${s*.18}px serif`; c.textAlign='center';
    c.fillText('🐝',x+s*.38,y+s*.62);
    c.textAlign='left';
  }
}},
// ═══ NEKO - Space Cat Character ═══
{id:"neko",name:"Neko",emoji:"🐱",price:300,priceType:"diamond",aT:"Pençe Fırtınası",aD:"12 sn pençe dalgaları yayılır, engelleri parçalar ve altınları çeker.",dur:720,aID:"claw_storm",
 skinReq:400, skinName:"Kozmik Neko", skinDesc:"Görev: Oyun anında 400 altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.",
 draw:(c,x,y,s,isSkin)=>{
  if(isSkin){
    c.shadowColor="#a855f7"; c.shadowBlur=15;
    // Cosmic glowing body
    let bodyG=c.createLinearGradient(x,y,x+s,y+s);
    bodyG.addColorStop(0,"#4c1d95"); bodyG.addColorStop(0.5,"#9333ea"); bodyG.addColorStop(1,"#3b82f6");
    c.fillStyle=bodyG; c.beginPath(); c.arc(x+s/2,y+s*.5,s*.3,0,Math.PI*2); c.fill();
    // Ears
    c.beginPath(); c.moveTo(x+s*.2,y+s*.3); c.lineTo(x+s*.1,y+s*.05); c.lineTo(x+s*.4,y+s*.25); c.fill();
    c.beginPath(); c.moveTo(x+s*.8,y+s*.3); c.lineTo(x+s*.9,y+s*.05); c.lineTo(x+s*.6,y+s*.25); c.fill();
    // Starry eyes
    c.fillStyle="#fef08a"; c.shadowColor="#fef08a"; c.shadowBlur=10;
    c.beginPath(); c.arc(x+s*.35,y+s*.45,s*.08,0,Math.PI*2); c.fill();
    c.beginPath(); c.arc(x+s*.65,y+s*.45,s*.08,0,Math.PI*2); c.fill();
    // Nose
    c.fillStyle="#f472b6"; c.shadowBlur=0;
    c.beginPath(); c.moveTo(x+s*.45,y+s*.55); c.lineTo(x+s*.55,y+s*.55); c.lineTo(x+s/2,y+s*.6); c.fill();
    // Glowing tail
    c.strokeStyle="#06b6d4"; c.lineWidth=s*.08; c.lineCap="round"; c.shadowColor="#06b6d4"; c.shadowBlur=12;
    c.beginPath(); c.moveTo(x+s*.8,y+s*.7); c.quadraticCurveTo(x+s,y+s*.9,x+s*.9,y+s); c.stroke();
    c.shadowBlur=0;
  } else {
    // Normal neon space cat
    c.fillStyle="#1e293b"; c.beginPath(); c.arc(x+s/2,y+s*.5,s*.3,0,Math.PI*2); c.fill();
    // Ears
    c.beginPath(); c.moveTo(x+s*.2,y+s*.3); c.lineTo(x+s*.1,y+s*.1); c.lineTo(x+s*.4,y+s*.25); c.fill();
    c.beginPath(); c.moveTo(x+s*.8,y+s*.3); c.lineTo(x+s*.9,y+s*.1); c.lineTo(x+s*.6,y+s*.25); c.fill();
    // Neon details (goggles)
    c.strokeStyle="#10b981"; c.lineWidth=s*.04;
    c.beginPath(); c.arc(x+s*.35,y+s*.45,s*.1,0,Math.PI*2); c.stroke();
    c.beginPath(); c.arc(x+s*.65,y+s*.45,s*.1,0,Math.PI*2); c.stroke();
    c.beginPath(); c.moveTo(x+s*.45,y+s*.45); c.lineTo(x+s*.55,y+s*.45); c.stroke();
    // Nose & Whiskers
    c.fillStyle="#f43f5e"; c.beginPath(); c.arc(x+s/2,y+s*.55,s*.03,0,Math.PI*2); c.fill();
    c.strokeStyle="#94a3b8"; c.lineWidth=s*.02;
    c.beginPath(); c.moveTo(x+s*.3,y+s*.55); c.lineTo(x+s*.15,y+s*.5); c.stroke();
    c.beginPath(); c.moveTo(x+s*.3,y+s*.6); c.lineTo(x+s*.15,y+s*.65); c.stroke();
    c.beginPath(); c.moveTo(x+s*.7,y+s*.55); c.lineTo(x+s*.85,y+s*.5); c.stroke();
    c.beginPath(); c.moveTo(x+s*.7,y+s*.6); c.lineTo(x+s*.85,y+s*.65); c.stroke();
  }
}},
// ═══ PIXEL - Retro Gamer Character ═══
{id:"pixel",name:"Pixel",emoji:"🎮",price:400,priceType:"diamond",aT:"Glitch Bombası",aD:"Ekran glitch ile temizlenir, 8 sn boyunca engeller yavaş gelir.",dur:480,aID:"glitch_bomb",
 skinReq:350, skinName:"Neon Arcade", skinDesc:"Görev: Oyun anında 350 altın topla yeni skin kazan! Ek Avantaj: 2x Altın ve Skor.",
 draw:(c,x,y,s,isSkin)=>{
  const pSz = s/10; // Pixel size
  c.fillStyle = isSkin ? "#000000" : "#111827"; // Base color
  c.fillRect(x+s*.2, y+s*.2, s*.6, s*.6);
  
  if(isSkin){
    c.shadowColor="#06b6d4"; c.shadowBlur=10;
    c.strokeStyle="#06b6d4"; c.lineWidth=pSz;
    c.strokeRect(x+s*.2, y+s*.2, s*.6, s*.6);
    // Rainbow glow inside
    c.shadowBlur=0;
    c.fillStyle="#ec4899"; c.fillRect(x+s*.3, y+s*.3, pSz*2, pSz*2);
    c.fillStyle="#eab308"; c.fillRect(x+s*.5, y+s*.3, pSz*2, pSz*2);
    c.fillStyle="#10b981"; c.fillRect(x+s*.3, y+s*.5, pSz*4, pSz*2);
    
    // Glowing pixel eyes
    c.fillStyle="#ffffff"; c.shadowColor="#ffffff"; c.shadowBlur=8;
    c.fillRect(x+s*.3, y+s*.3, pSz, pSz);
    c.fillRect(x+s*.6, y+s*.3, pSz, pSz);
    c.shadowBlur=0;
  } else {
    // 8-bit style simple colors
    c.fillStyle="#3b82f6"; c.fillRect(x+s*.2, y+s*.2, s*.6, s*.6); // Blue box
    c.fillStyle="#1e3a8a"; c.fillRect(x+s*.2, y+s*.7, s*.6, pSz); // Shadow
    // Eyes
    c.fillStyle="#ffffff"; 
    c.fillRect(x+s*.3, y+s*.4, pSz*2, pSz*2);
    c.fillRect(x+s*.5, y+s*.4, pSz*2, pSz*2);
    // Pupils
    c.fillStyle="#000000";
    c.fillRect(x+s*.3+pSz, y+s*.4+pSz, pSz, pSz);
    c.fillRect(x+s*.5, y+s*.4+pSz, pSz, pSz);
  }
}}
];

// ═══ STATE & INIT ═══
let gold=parseInt(localStorage.getItem("gold"))||0;
let owned=JSON.parse(localStorage.getItem("ownedC")||'["astro"]');
let selCId=localStorage.getItem("selC")||"astro";
let unlockedSkins=JSON.parse(localStorage.getItem("unlockedSkins")||'[]');
let activeSkins=JSON.parse(localStorage.getItem("activeSkins")||'{}');
let hasContinuedThisRun = false;
let spawnEffectTimer = 0;
let countdownActive = false;
let countdownTimer = 0;
let originalSndOn = true;
let diff="normal", setClk=0;
const DS={easy:{bs:1.5,si:.0003,ms:5,or:80,cr:70},normal:{bs:2.5,si:.0005,ms:8,or:55,cr:90},hard:{bs:3.5,si:.001,ms:11,or:35,cr:110}};

// Returns the skin bonus multiplier (gold, score, diamonds) for the active character skin
function getSkinMult(){
  if(!unlockedSkins.includes(selCId)||activeSkins[selCId]!=='skin') return 1;
  const x4 = ['muhittin','iceking','golden','selahaddin','sherko','seyda'];
  const x2 = ['ninja','wizard','shadow','pesewa','neko','pixel'];
  if(x4.includes(selCId)) return 4;
  if(x2.includes(selCId)) return 2;
  return 2;
}

let player,obs=[],stars=[],confetti=[],coins=[],boosts=[],bubbles=[],boss={active:false,t:0,x:0,y:-100,cd:600,projs:[],hp:10,maxHp:10},shurikens=[],floatingTexts=[];
let msnHudFadeOut=0; // Timer for mission HUD fade-out animation
let pendingSkinUnlock=null; // Deferred skin unlock (don't change appearance mid-game)
let score=0,spd=0,running=false,paused=false,shakeT=0,frame=0,whiteFlash=0;
let isFreeMode = false;
let combo=0,multi=1,comboT=0,coinCt=0,obsT=0,coinT=0;
let animId=null,nebulaH=0,bgShips=[],comets=[];
// ═══ LEVEL SYSTEM ═══
let currentLevel=parseInt(localStorage.getItem('currentLevel'))||1,xp=parseInt(localStorage.getItem('xp'))||0,lastXPScore=0;
let diamonds=parseInt(localStorage.getItem('diamonds')||'0');
let goldenCups=[],diamondDrops=[],goldenCupT=0,diamondDropT=0;
let spaceWeapon=null,playerHasWeapon=false,weaponLasers=[];
let l5Boss={active:false,hp:8,maxHp:8,x:0,y:-300,visible:false,dying:false,dyingT:0,shootT:0,projs:[]};
let snowflakes=[],snowActive=false,snowTimer=0;
let portalActive=false,portalFrame=0,portalCB=null;
let bgCode=[],codeOff=0;
let hiScore=parseInt(localStorage.getItem("hiScore"))||0;
// ═══ AD-WATCH COUNTS (for ad-purchasable characters) ═══
let adWatchCounts=JSON.parse(localStorage.getItem('adWatchCounts')||'{}');
// Arrow projectiles for Pêşewa's arrow_burst ability
let arrowProjs=[];

// ═══ UNIVERSAL WEAPON SYSTEM ═══
let uniWeapon=null; // Falling weapon pickup object
let uniWeaponActive=false; // Player has weapon
let uniWeaponTimer=0; // 40s = 2400 frames
let uniWeaponDropT=0; // Timer between drops
let uniWeaponLasers=[]; // Active laser projectiles

// ═══ WEAPON SKINS ═══
const weaponSkins=[
  {id:'default',name:'Default',price:0,color:'#38bdf8',emoji:'🔫'},
  {id:'ice',name:'Ice Weapon',price:300,color:'#7dd3fc',emoji:'❄️'},
  {id:'fire',name:'Fire Weapon',price:350,color:'#ef4444',emoji:'🔥'},
  {id:'rainbow',name:'Rainbow',price:400,color:'rainbow',emoji:'🌈'},
  {id:'shadow',name:'Shadow',price:500,color:'#9ca3af',emoji:'🌑'},
  {id:'sun',name:'Sun',price:600,color:'#ffff33',emoji:'☀️'}
];
let ownedWeapons=JSON.parse(localStorage.getItem('ownedWeapons')||'["default"]');
let selWeaponId=localStorage.getItem('selWeapon')||'default';

// Abilities & Boosts
let curAbilityEff=null, abilTimer=0;
let abilEnergy=0, abilCharges=0; // 300 score = 1 charge
let activeBoosts={magnet:0, shield:0, x2:0};
let boostSpT=0;

document.getElementById("hs").innerText=hiScore;
document.getElementById("gD").innerText=gold;
let burnSnd=new Audio('burn.mp3');

// ═══ NOTIFICATIONS ═══
let nQ=[],nS=false;
function showN(t,b,d){nQ.push({t,b,d:d||2500});if(!nS)procN();}
function procN(){
  if(!nQ.length){nS=false;return;}
  nS=true; let n=nQ.shift();
  document.getElementById("nT").textContent=n.t; document.getElementById("nB").textContent=n.b;
  document.getElementById("notif").classList.add("show");
  if(sndOn&&n.b!==t("cdR"))playG();
  setTimeout(()=>{document.getElementById("notif").classList.remove("show");setTimeout(procN,350);},n.d);
}

// ═══ SHOP RENDER ═══
function createShopTabs(activeTab){
  const g = document.getElementById("sTabs"); g.innerHTML="";

  const tabWrap=document.createElement('div');
  tabWrap.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:10px';
  
  const tabC=document.createElement('div');
  tabC.style.cssText='text-align:center;padding:10px 0;border-radius:12px;cursor:pointer;font-size:13px;font-weight:700;transition:all .2s;border:2px solid '+(activeTab==='chars'?'#bf00ff':'rgba(255,255,255,.08)');
  tabC.style.background=activeTab==='chars'?'rgba(124,58,237,.15)':'rgba(255,255,255,.03)';
  tabC.style.color=activeTab==='chars'?'#a78bfa':'rgba(255,255,255,.5)';
  tabC.innerHTML='👤<br><span style="font-size:11px">'+t('tabChars')+'</span>';
  
  const tabW=document.createElement('div');
  if(currentLevel<2){
    tabW.style.cssText='text-align:center;padding:10px 0;border-radius:12px;cursor:not-allowed;font-size:13px;font-weight:700;opacity:0.35;border:2px solid rgba(255,255,255,.05);background:rgba(255,255,255,.02);color:rgba(255,255,255,.3)';
    tabW.innerHTML='🔫<br><span style="font-size:11px">'+t('tabWeapons')+'</span><br><span style="font-size:8px;color:#f59e0b">🔒 '+t('wpnLock')+'</span>';
  } else {
    tabW.style.cssText='text-align:center;padding:10px 0;border-radius:12px;cursor:pointer;font-size:13px;font-weight:700;transition:all .2s;border:2px solid '+(activeTab==='weapons'?'#3b82f6':'rgba(255,255,255,.08)');
    tabW.style.background=activeTab==='weapons'?'rgba(59,130,246,.15)':'rgba(255,255,255,.03)';
    tabW.style.color=activeTab==='weapons'?'#60a5fa':'rgba(255,255,255,.5)';
    tabW.innerHTML='🔫<br><span style="font-size:11px">'+t('tabWeapons')+'</span>';
  }
  
  tabC.onclick=()=>{ renderShopChars(); };
  tabW.onclick=()=>{ if(currentLevel>=2) renderShopWeapons(); };
  tabWrap.appendChild(tabC); tabWrap.appendChild(tabW);
  g.appendChild(tabWrap);

  // Diamond badge — shown BELOW tab buttons when weapons tab is active
  if(activeTab==='weapons'){
    const dBadge=document.createElement('div');
    dBadge.style.cssText='display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:8px;padding:7px 16px;background:linear-gradient(135deg,rgba(59,130,246,.18),rgba(96,165,250,.1));border:1px solid rgba(96,165,250,.3);border-radius:14px;backdrop-filter:blur(8px)';
    dBadge.innerHTML='<span style="font-size:18px;filter:drop-shadow(0 0 6px #3b82f6)">💎</span><span style="font-size:15px;font-weight:800;color:#60a5fa;letter-spacing:.5px">'+diamonds+'</span><span style="font-size:10px;color:rgba(255,255,255,.4);font-weight:600">diamonds</span>';
    g.appendChild(dBadge);
  }
}

function renderShop(){
  const g=document.getElementById("sG"); g.innerHTML="";
  const activeChar=chars.find(c=>c.id===selCId)||chars[0];
  document.getElementById("abilEmoji").textContent = activeChar.emoji;
  createShopTabs('chars');
  renderShopCharsInner(g);
}

function renderShopChars(){
  const g=document.getElementById("sG"); g.innerHTML="";
  createShopTabs('chars');
  renderShopCharsInner(g);
}


function renderShopCharsInner(g){
  // 2-column grid filling full panel width, min-height keeps panel stable when switching tabs
  g.style.cssText='display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:8px;width:100%;min-height:320px;align-content:start';
  chars.forEach(ch=>{
    const isOwn=owned.includes(ch.id), isSel=ch.id===selCId;
    const d=document.createElement("div");
    d.className="cc"+(isSel?" sel":"")+(!isOwn?" lk":"");
    d.style.cssText='padding:10px 8px 9px;';
    const mc=document.createElement("canvas"); mc.width=80; mc.height=80;
    mc.style.cssText='width:80px;height:80px;display:block;margin:0 auto 6px';
    ch.draw(mc.getContext("2d"),4,4,72, unlockedSkins.includes(ch.id) && activeSkins[ch.id]==='skin');
    const nm=document.createElement("div"); nm.className="cn"; nm.style.fontSize='11px'; nm.textContent=ch.emoji+" "+ch.name;
    const rq=document.createElement("div"); rq.className="cr"; rq.style.fontSize='10px';
    if(isSel) rq.textContent="✅ "+t("sel");
    else if(isOwn) rq.textContent="✅ "+t("own");
    else if(ch.priceType==="ad"){
      rq.className="cr price-tag"; rq.style.fontSize='10px';
      const curCount = adWatchCounts[ch.id] || 0;
      rq.textContent = t("adProgress").replace("{0}", curCount).replace("{1}", ch.price);
    }
    else {rq.className="cr price-tag"; rq.style.fontSize='10px'; rq.textContent=(ch.priceType==="diamond"?"💎 ":"💰 ")+ch.price;}
    d.appendChild(mc); d.appendChild(nm); d.appendChild(rq);
    d.addEventListener("click",()=>{
      document.getElementById("shopOv").classList.add("hidden");
      document.getElementById("charOv").classList.remove("hidden");
      openCharDetail(ch);
    });
    g.appendChild(d);
  });
}

function renderShopWeapons(){
  const g=document.getElementById("sG"); g.innerHTML="";
  createShopTabs('weapons');
  
  // 3-column grid with same min-height as chars tab — panel stays same size
  g.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px;width:100%;min-height:320px;align-content:start';
  
  weaponSkins.forEach(ws=>{
    const isOwn=ownedWeapons.includes(ws.id);
    const isSel=ws.id===selWeaponId;
    const d=document.createElement('div');
    d.className='cc'+(isSel?' sel':'')+(!isOwn&&ws.price>0?' lk':'');
    
    const emD=document.createElement('div');
    emD.style.cssText='font-size:36px;height:52px;display:flex;align-items:center;justify-content:center';
    emD.textContent=ws.emoji;
    
    const nm=document.createElement('div'); nm.className='cn'; nm.textContent=ws.name;
    const rq=document.createElement('div'); rq.className='cr';
    if(isSel) rq.textContent=t('wpnEquipped');
    else if(isOwn) rq.textContent='✅ '+t('own');
    else if(ws.price===0) rq.textContent=t('wpnDefault');
    else {rq.className='cr price-tag'; rq.textContent='💎 '+ws.price;}
    
    d.appendChild(emD); d.appendChild(nm); d.appendChild(rq);
    d.addEventListener('click',()=>{
      if(isOwn){
        selWeaponId=ws.id; localStorage.setItem('selWeapon',selWeaponId);
        renderShopWeapons(); if(sndOn)playCS();
      } else if(ws.price>0){
        if(diamonds>=ws.price){
          diamonds-=ws.price; ownedWeapons.push(ws.id); selWeaponId=ws.id;
          localStorage.setItem('diamonds',diamonds); localStorage.setItem('ownedWeapons',JSON.stringify(ownedWeapons)); localStorage.setItem('selWeapon',selWeaponId);
          document.getElementById('diamondCount').textContent=diamonds;
          showN(t('bot'),ws.emoji+' '+ws.name); if(sndOn)playCS();
          renderShopWeapons();
        } else showN('❌','💎 '+ws.price);
      }
    });
    g.appendChild(d);
  });
}

let viewCId = null;
function openCharDetail(ch) {
  viewCId = ch.id;
  const isOwn = owned.includes(ch.id);
  const isSel = ch.id === selCId;
  const isSkinUnl = unlockedSkins.includes(ch.id);
  
  document.getElementById("cNameH").textContent = ch.emoji + " " + ch.name;
  document.getElementById("cAbilH").textContent = "✨ " + t("c_"+ch.id+"_aT") + " - " + t("c_"+ch.id+"_aD");
  
  const bCtx = document.getElementById("cBaseCv").getContext("2d");
  bCtx.clearRect(0,0,80,80); ch.draw(bCtx, 12, 12, 56, false);
  
  const sCtx = document.getElementById("cSkinCv").getContext("2d");
  sCtx.clearRect(0,0,80,80); ch.draw(sCtx, 12, 12, 56, true);
  
  document.getElementById("cSkinNameH").textContent = t("spc") + ": " + ch.skinName;
  document.getElementById("cSkinLock").style.display = isSkinUnl ? "none" : "flex";

  const bBox = document.getElementById("cBaseBox"), sBox = document.getElementById("cSkinBox");
  const actSkin = activeSkins[ch.id] === "skin" ? "skin" : "base";
  bBox.style.borderColor = actSkin === "base" ? "#bf00ff" : "rgba(255,255,255,.08)";
  bBox.style.boxShadow = actSkin === "base" ? "0 0 14px rgba(124,58,237,.3)" : "none";
  sBox.style.borderColor = actSkin === "skin" ? "#ffff33" : "rgba(255,255,255,.08)";
  sBox.style.boxShadow = actSkin === "skin" ? "0 0 14px rgba(250,204,21,.3)" : "none";

  bBox.onclick = () => { if(isOwn){ activeSkins[ch.id] = "base"; localStorage.setItem("activeSkins", JSON.stringify(activeSkins)); openCharDetail(ch); renderShop(); } };
  sBox.onclick = () => { if(isSkinUnl && isOwn){ activeSkins[ch.id] = "skin"; localStorage.setItem("activeSkins", JSON.stringify(activeSkins)); openCharDetail(ch); renderShop(); } };
  
  const charSkinMult = ['muhittin','iceking','golden','selahaddin','sherko','seyda'].includes(ch.id) ? 4 : 2;
  const multLabel = `x${charSkinMult}`;
  if(isSkinUnl) {
    document.getElementById("cMissT").textContent = ch.skinName + t("msnOn").replace(/x2/g, multLabel);
    document.getElementById("cMissP").textContent = t("msnD");
  } else {
    document.getElementById("cMissT").textContent = t("msnDesc").replace("{0}", ch.skinReq).replace(/x2/g, multLabel);
    document.getElementById("cMissP").textContent = "";
  }
  
  const btn = document.getElementById("cActBtn");
  btn.onclick = () => {
    if(!isOwn) {
      if(ch.priceType === 'ad') {
        watchAdForCharacter(ch);
      } else if(ch.priceType === 'diamond') {
        if(diamonds >= ch.price) {
          diamonds -= ch.price; owned.push(ch.id); selCId=ch.id;
          localStorage.setItem("diamonds",diamonds); localStorage.setItem("ownedC",JSON.stringify(owned)); localStorage.setItem("selC",ch.id);
          document.getElementById("diamondCount").textContent=diamonds; 
          showN(t("bot"),ch.emoji+" "+t("c_"+ch.id+"_n")); if(sndOn)playCS();
          openCharDetail(ch); renderShop();
        } else showN("❌","💎 "+ch.price);
      } else {
        if(gold >= ch.price) {
          gold -= ch.price; owned.push(ch.id); selCId=ch.id;
          localStorage.setItem("gold",gold); localStorage.setItem("ownedC",JSON.stringify(owned)); localStorage.setItem("selC",ch.id);
          document.getElementById("gD").innerText=gold; 
          showN(t("bot"),ch.emoji+" "+t("c_"+ch.id+"_n")); if(sndOn)playCS();
          openCharDetail(ch); renderShop();
        } else showN(t("noG"),"💰 "+ch.price);
      }
    } else {
      selCId = ch.id; 
      localStorage.setItem("selC",ch.id); 
      if(sndOn)playCS();
      openCharDetail(ch); renderShop();
    }
  };
  
  if(!isOwn) {
    if(ch.priceType === 'ad') {
      const curCount = adWatchCounts[ch.id] || 0;
      btn.textContent = t("watchAd") + " (" + curCount + "/" + ch.adRequired + ")";
      btn.style.background = "linear-gradient(135deg,#10b981,#059669)";
    } else {
      btn.textContent = (ch.priceType==='diamond'?"💎 ":"💰 ") + ch.price + " - " + t("buy2");
      btn.style.background = "linear-gradient(135deg,#bf00ff,#3b82f6)";
    }
  }
  else if(isSel) { btn.textContent = t("sel2"); btn.style.background="#10b981"; }
  else { btn.textContent = t("pick"); btn.style.background="linear-gradient(135deg,#f59e0b,#ea580c)"; }
}

// ═══ AD-WATCH FOR CHARACTERS ═══
function watchAdForCharacter(ch) {
  const sdk = cgsdk || (window.CrazyGames && window.CrazyGames.SDK);
  const onAdComplete = () => {
    const curCount = (adWatchCounts[ch.id] || 0) + 1;
    adWatchCounts[ch.id] = curCount;
    localStorage.setItem('adWatchCounts', JSON.stringify(adWatchCounts));
    
    if (curCount >= ch.adRequired) {
      owned.push(ch.id);
      selCId = ch.id;
      localStorage.setItem("ownedC", JSON.stringify(owned));
      localStorage.setItem("selC", ch.id);
      showN(t("adUnlocked"), ch.emoji + " " + ch.name);
      if (sndOn) playCS();
    } else {
      showN(t("watchAd"), (ch.adRequired - curCount) + " left!");
      if (sndOn) playCS();
    }
    openCharDetail(ch);
    renderShop();
  };

  if (sdk && sdk.ad) {
    sdk.ad.requestAd("rewarded", {
      adStarted: () => { console.log("CrazyGames rewarded ad for character started"); },
      adFinished: () => { console.log("CrazyGames rewarded ad for character finished"); onAdComplete(); },
      adError: (error, errorData) => { console.warn("CrazyGames rewarded ad error:", error, errorData); onAdComplete(); }
    });
  } else {
    console.log("CrazyGames SDK not available, skipping ad for character");
    onAdComplete();
  }
}

// ═══ CONTINUE / AD PANEL LISTENERS ═══
function playBeep(freq, dur) {
  if (!sndOn) return;
  try {
    const o = aC.createOscillator(), g = aC.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(freq, aC.currentTime);
    g.gain.setValueAtTime(0.08, aC.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, aC.currentTime + dur);
    o.connect(g); g.connect(aC.destination);
    o.start(); o.stop(aC.currentTime + dur);
  } catch(e){}
}

document.getElementById("contNoBtn").onclick = () => {
  document.getElementById("continueOv").classList.remove("show");
  // Restore sound preferences when exiting to main menu
  sndOn = originalSndOn;
  burnSnd.muted = false;
  if (aC && aC.state === "suspended") {
    aC.resume().catch(()=>{});
  }
  setTimeout(() => {
    endG();
  }, 400);
};

document.getElementById("contAdBtn").onclick = () => {
  const sdk = cgsdk || (window.CrazyGames && window.CrazyGames.SDK);
  if (sdk && sdk.ad) {
    sdk.ad.requestAd("rewarded", {
      adStarted: () => {
        console.log("CrazyGames rewarded ad started");
      },
      adFinished: () => {
        console.log("CrazyGames rewarded ad finished");
        resumeWithContinue();
      },
      adError: (error, errorData) => {
        console.warn("CrazyGames rewarded ad error:", error, errorData);
        // Fallback: resume anyway per CrazyGames policy
        resumeWithContinue();
      }
    });
  } else {
    // Local / fallback mode
    console.log("CrazyGames SDK not available, skipping ad");
    resumeWithContinue();
  }
};

function showContinuePanel() {
  paused = true;
  document.getElementById("pauseBtn").classList.remove("show");
  
  // Mute game audio completely
  originalSndOn = sndOn;
  sndOn = false;
  burnSnd.muted = true;
  if (aC && aC.state === "running") {
    aC.suspend().catch(()=>{});
  }
  
  // Populate translations
  document.getElementById("contTitle").textContent = t("contTitle");
  document.getElementById("contSub").textContent = t("contSub");
  document.getElementById("contScore").textContent = score;
  document.getElementById("contAdText").textContent = t("contAd");
  document.getElementById("contNoText").textContent = t("contNo");
  
  document.getElementById("continueOv").classList.add("show");
}

function resumeWithContinue() {
  document.getElementById("continueOv").classList.remove("show");
  
  // Restore sound preferences
  sndOn = originalSndOn;
  burnSnd.muted = false;
  if (aC && aC.state === "suspended") {
    aC.resume().catch(()=>{});
  }
  
  // Apply continue effects
  hasContinuedThisRun = true;
  obs = [];
  if (boss) boss.projs = [];
  if (l5Boss) l5Boss.projs = [];
  
  // Recenter player
  player.x = cv.width / 2 - player.size / 2;
  
  // Invincibility (2 seconds of play + 3 seconds of countdown = 300 frames)
  curAbilityEff = "inv";
  abilTimer = 300;
  
  // Spawn particles
  for (let k = 0; k < 35; k++) {
    confetti.push({
      x: player.x + player.size / 2,
      y: player.y + player.size / 2,
      sz: 4 + Math.random() * 6,
      sx: (Math.random() - .5) * 12,
      sy: (Math.random() - .5) * 12,
      c: Math.random() < 0.5 ? "#00f2ff" : "#bf00ff",
      r: Math.random() * 360,
      rs: -5 + Math.random() * 10
    });
  }
  
  spawnEffectTimer = 45;
  
  // Start the countdown
  countdownActive = true;
  countdownTimer = 180;
  
  // Resume game state
  running = true;
  paused = false;
  document.getElementById("pauseBtn").classList.add("show");
}

function triggerGameOverCheck() {
  if (!hasContinuedThisRun) {
    let dc = parseInt(localStorage.getItem("deathCount") || "0") + 1;
    localStorage.setItem("deathCount", dc);
    if (dc % 2 === 0) {
      showContinuePanel();
      return;
    }
  }
  endG();
}

// ═══ UI LISTENERS ═══
const closeOvl=id=>{
  document.getElementById(id).classList.add("hidden");
  document.getElementById("mP").style.display="block";
  document.getElementById("menuOv").classList.remove("hidden");
  document.getElementById("authContainer").style.display="flex";
};
document.getElementById("shopClose").onclick=()=>closeOvl("shopOv");
document.getElementById("charClose").onclick=()=>{
  document.getElementById("charOv").classList.add("hidden");
  document.getElementById("shopOv").classList.remove("hidden");
};
document.getElementById("setClose").onclick=()=>closeOvl("setOv");

document.getElementById("sndTg").onclick=function(){sndOn=!sndOn;this.classList.toggle("on",sndOn);};
document.getElementById("modeTg").onclick=function(){
  isFreeMode=!isFreeMode;
  this.classList.toggle("on",!isFreeMode);
  
  // If player manually switches back to Level Mode after beating the game, restart from Level 1
  if (!isFreeMode && currentLevel === 10 && xp >= 500) {
    currentLevel = 1;
    xp = 0;
    localStorage.setItem('currentLevel', 1);
    localStorage.setItem('xp', 0);
    localStorage.removeItem('completed10');
    updateLevelHudTop();
    updateXPBar();
  }
  
  const lblL = document.getElementById("lblLevelMode");
  const lblF = document.getElementById("lblFreeMode");
  if(isFreeMode){
    lblL.style.color="rgba(255,255,255,0.4)"; lblL.style.textShadow="none";
    lblF.style.color="#7c3aed"; lblF.style.textShadow="0 0 8px rgba(124,58,237,0.8)";
  } else {
    lblF.style.color="rgba(255,255,255,0.4)"; lblF.style.textShadow="none";
    lblL.style.color="#7c3aed"; lblL.style.textShadow="0 0 8px rgba(124,58,237,0.8)";
  }
};
document.getElementById("setBtn").onclick=()=>{
  document.getElementById("mP").style.display="none"; document.getElementById("setOv").classList.remove("hidden");
  setClk++; if(setClk>=5){gold+=100000;localStorage.setItem("gold",gold);document.getElementById("gD").innerText=gold;showN("🎮 Test","100k!");setClk=0;}
};
document.getElementById("shopBtn").onclick=()=>{
  document.getElementById("mP").style.display="none";
  document.getElementById("shopOv").classList.remove("hidden");
  document.getElementById("authContainer").style.display="none";
  renderShop(); setClk=0;
};
document.querySelectorAll(".db[data-diff]").forEach(b=>b.onclick=function(){
  document.querySelectorAll(".db[data-diff]").forEach(x=>x.classList.remove("active")); this.classList.add("active"); diff=this.dataset.diff;
});
document.getElementById("resetBtn").onclick=()=>{
  hiScore=0; gold=0; owned=["astro"]; selCId="astro"; unlockedSkins=[];
  localStorage.setItem("hiScore","0"); localStorage.setItem("gold","0"); localStorage.setItem("ownedC",'["astro"]'); localStorage.setItem("selC","astro"); localStorage.setItem("unlockedSkins",'[]');
  diamonds=0; localStorage.setItem('diamonds','0');
  ownedWeapons=['default']; selWeaponId='default';
  localStorage.setItem('ownedWeapons','["default"]'); localStorage.setItem('selWeapon','default');
  xp=0; currentLevel=1; localStorage.setItem('xp','0'); localStorage.setItem('currentLevel','1');
  document.getElementById('diamondCount').textContent='0';
  document.getElementById('diamondHud').classList.remove('show');
  document.getElementById('menuDiamondHud').style.display='none';
  document.getElementById("hs").innerText="0"; document.getElementById("ls").innerText="-"; document.getElementById("gD").innerText="0";
  renderShop(); showN(t("rd"),"");
};

// Pause + Start
const pOv=document.getElementById("pauseOv"), pBtn=document.getElementById("pauseBtn");
document.getElementById("pauseBtn").onclick=()=>{if(running&&!paused)pauseG();};
document.getElementById("resBtn").onclick=resumeG;
document.getElementById("pMenuBtn").onclick=()=>{
  running=false; paused=false; 
  portalActive=false; document.getElementById('portalOverlay').classList.remove('active');
  pOv.classList.add("hidden"); pBtn.classList.remove("show");
  document.getElementById("ui").classList.remove("show");
  document.getElementById("abilBtn").classList.remove("show");
  document.getElementById("boostHud").classList.remove("show");
  document.getElementById("xpBarWrap").classList.remove("show");
  document.getElementById("levelHudTop").classList.remove("show");
  document.getElementById("diamondHud").classList.remove("show");
  document.getElementById("menuOv").classList.remove("hidden");
  document.getElementById("authContainer").style.display="flex";
  applyPendingSkinUnlock(); localStorage.setItem("gold",gold);
  document.getElementById("gD").innerText=gold;
  document.getElementById("ls").innerText=score;
  if(score>hiScore){hiScore=score;localStorage.setItem("hiScore",hiScore);document.getElementById("hs").innerText=hiScore;}
  updateMenuDiamonds(); renderShop();
};
document.getElementById("startBtn").onclick=(e)=>{e.preventDefault();startG();};

function pauseG(){if(!running||paused)return;paused=true;pOv.classList.remove("hidden");pBtn.classList.remove("show");}
function resumeG(){if(!paused)return;paused=false;pOv.classList.add("hidden");pBtn.classList.add("show");}
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(running&&!paused)pauseG();else if(paused)resumeG();}});

// ═══ SEKME DEĞİŞTİRİNCE OTO-DURDUR ═══
let _tabPaused = false; // sekme yüzünden mi durduruldu?
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    // Sekme gizlendi → oyun çalışıyorsa durdur
    if (running && !paused) { pauseG(); _tabPaused = true; }
  } else {
    // Sekmeye geri dönüldü → yalnızca biz durdurduysak devam et
    if (_tabPaused && paused) { resumeG(); }
    _tabPaused = false;
  }
});

// Ability Button Click
const abBtn = document.getElementById("abilBtn");
abBtn.addEventListener("touchstart", (e) => { e.preventDefault(); abBtn.click(); }, {passive: false});
abBtn.onclick=()=>{
  if(!running||paused||abilCharges<=0||abilTimer>0)return;
  abilCharges--; updateAbilUI();
  const ch=chars.find(c=>c.id===selCId)||chars[0];
  curAbilityEff=ch.aID; abilTimer=ch.dur;
  playG();
  
  if(curAbilityEff==="bubbles"){
    // Screen wipe bubbles for Muhittin Abi
    for(let i=0;i<40;i++) bubbles.push({x:Math.random()*cv.width,y:Math.random()*cv.height,sz:10+Math.random()*30,sx:(Math.random()-.5)*4,sy:-1-Math.random()*4,life:40+Math.random()*40});
    obs.forEach(o=>{
      for(let i=0;i<8;i++) bubbles.push({x:o.x+o.size/2,y:o.y+o.size/2,sz:5+Math.random()*15,sx:(Math.random()-.5)*8,sy:(Math.random()-.5)*8,life:20+Math.random()*20});
      let pt=10*(selCId==='robot'?2:1); score+=pt; addAbilEnergy(pt);
    });
    boss.projs.forEach(p=>{
      for(let i=0;i<8;i++) bubbles.push({x:p.x,y:p.y,sz:5+Math.random()*15,sx:(Math.random()-.5)*8,sy:(Math.random()-.5)*8,life:20+Math.random()*20});
      let pt=10*(selCId==='robot'?2:1); score+=pt; addAbilEnergy(pt);
    });
    l5Boss.projs.forEach(p=>{
      for(let i=0;i<8;i++) bubbles.push({x:p.x,y:p.y,sz:5+Math.random()*15,sx:(Math.random()-.5)*8,sy:(Math.random()-.5)*8,life:20+Math.random()*20});
      let pt=10*(selCId==='robot'?2:1); score+=pt; addAbilEnergy(pt);
    });
    obs=[]; boss.projs=[]; l5Boss.projs=[]; playCS(); shakeT=15; damageAnyBoss(2);
  }
  
  if(curAbilityEff==="scare_explode"){
    playSparkle();
    obs.forEach(o=>{
      for(let i=0;i<8;i++) confetti.push({x:o.x+o.size/2,y:o.y+o.size/2,sz:5+Math.random()*15,sx:(Math.random()-.5)*8,sy:(Math.random()-.5)*8,c:'#ffff33',r:0,rs:12});
      let pt=20; score+=pt; addAbilEnergy(pt);
    });
    if(boss&&boss.projs) {
      boss.projs.forEach(p=>{
        for(let i=0;i<8;i++) confetti.push({x:p.x,y:p.y,sz:5+Math.random()*15,sx:(Math.random()-.5)*8,sy:(Math.random()-.5)*8,c:'#ffff33',r:0,rs:12});
        let pt=20; score+=pt; addAbilEnergy(pt);
      });
    }
    l5Boss.projs.forEach(p=>{
      for(let i=0;i<8;i++) confetti.push({x:p.x,y:p.y,sz:5+Math.random()*15,sx:(Math.random()-.5)*8,sy:(Math.random()-.5)*8,c:'#ffff33',r:0,rs:12});
      let pt=20; score+=pt; addAbilEnergy(pt);
    });
    obs=[]; if(boss)boss.projs=[]; l5Boss.projs=[]; shakeT=20; whiteFlash=15; showN("✨ Seyda","Kutsal Işıltı!",2500); damageAnyBoss(2);
    curAbilityEff = "scare";
  }
  
  if(curAbilityEff==="holy_burst"){
    shakeT=30; whiteFlash=30;
    showN("✨ HOLY BURST!", "x2 GOLD & CLEAR!", 3000);
    activeBoosts.x2 = 600;
    obs.forEach(o => {
      for(let i=0; i<12; i++) confetti.push({x:o.x+o.size/2, y:o.y+o.size/2, sz:6, sx:(Math.random()-.5)*15, sy:(Math.random()-.5)*15, c:"#ffffff", r:0, rs:10});
      let pt=20*(selCId==='robot'?2:1); score+=pt; addAbilEnergy(pt);
    });
    boss.projs.forEach(p => {
      for(let i=0; i<8; i++) confetti.push({x:p.x, y:p.y, sz:4, sx:(Math.random()-.5)*15, sy:(Math.random()-.5)*15, c:"#ffffff", r:0, rs:10});
      let pt=20*(selCId==='robot'?2:1); score+=pt; addAbilEnergy(pt);
    });
    l5Boss.projs.forEach(p => {
      for(let i=0; i<8; i++) confetti.push({x:p.x, y:p.y, sz:4, sx:(Math.random()-.5)*15, sy:(Math.random()-.5)*15, c:"#ffffff", r:0, rs:10});
      let pt=20*(selCId==='robot'?2:1); score+=pt; addAbilEnergy(pt);
    });
    obs=[]; boss.projs=[]; l5Boss.projs=[];
    playG(); damageAnyBoss(2);
  }

  if(curAbilityEff==="glitch_bomb"){
    playSparkle(); shakeT=30; whiteFlash=20;
    showN("🎮 GLITCH BOMB!", "SYSTEM WIPE!", 3000);
    obs.forEach(o=>{
      for(let i=0;i<12;i++) confetti.push({x:o.x+o.size/2,y:o.y+o.size/2,sz:6,sx:(Math.random()-.5)*15,sy:(Math.random()-.5)*15,c:'#06b6d4',r:0,rs:10});
      let pt=20; score+=pt; addAbilEnergy(pt);
    });
    if(boss&&boss.projs){
      boss.projs.forEach(p=>{
        for(let i=0;i<8;i++) confetti.push({x:p.x,y:p.y,sz:4,sx:(Math.random()-.5)*15,sy:(Math.random()-.5)*15,c:'#06b6d4',r:0,rs:10});
        let pt=20; score+=pt; addAbilEnergy(pt);
      });
    }
    l5Boss.projs.forEach(p=>{
      for(let i=0;i<8;i++) confetti.push({x:p.x,y:p.y,sz:4,sx:(Math.random()-.5)*15,sy:(Math.random()-.5)*15,c:'#06b6d4',r:0,rs:10});
      let pt=20; score+=pt; addAbilEnergy(pt);
    });
    obs=[]; if(boss)boss.projs=[]; l5Boss.projs=[]; damageAnyBoss(2);
  }
  
  if(curAbilityEff==="claw_storm"){
    playLionRoar(); shakeT=15;
    showN("🐱 PENÇE FIRTINASI!", "x2 SCORE!", 3000);
    activeBoosts.x2 = 720;
  }

  if(curAbilityEff==="lion_roar"){
    shakeT=45; playLionRoar();
    showN("🦁 ASLAN KÜKREYİŞİ!", "x2 GOLD & CLEAR!", 3000);
    activeBoosts.x2 = 600;
    obs.forEach(o => {
      for(let i=0; i<15; i++) confetti.push({x:o.x+o.size/2, y:o.y+o.size/2, sz:6, sx:(Math.random()-.5)*18, sy:(Math.random()-.5)*18, c:"#ffff33", r:0, rs:12});
      let pt=25*(selCId==='robot'?2:1); score+=pt; addAbilEnergy(pt);
    });
    boss.projs.forEach(p => {
      for(let i=0; i<10; i++) confetti.push({x:p.x, y:p.y, sz:4, sx:(Math.random()-.5)*18, sy:(Math.random()-.5)*18, c:"#ffff33", r:0, rs:12});
      let pt=25*(selCId==='robot'?2:1); score+=pt; addAbilEnergy(pt);
    });
    l5Boss.projs.forEach(p => {
      for(let i=0; i<10; i++) confetti.push({x:p.x, y:p.y, sz:4, sx:(Math.random()-.5)*18, sy:(Math.random()-.5)*18, c:"#ffff33", r:0, rs:12});
      let pt=25*(selCId==='robot'?2:1); score+=pt; addAbilEnergy(pt);
    });
    obs=[]; boss.projs=[]; l5Boss.projs=[]; damageAnyBoss(2);
  }

  if(curAbilityEff==="arrow_burst"){
    shakeT=30;
    playSparkle();
    showN("🏹 OK PATLAMASI!", "x2 SCORE & GOLD!", 3000);
    activeBoosts.x2 = 600;
    
    const numArrows = 16;
    for(let i=0; i<numArrows; i++) {
      const angle = (Math.PI * 2 / numArrows) * i;
      arrowProjs.push({
        x: player.x + player.size / 2,
        y: player.y + player.size / 2,
        vx: Math.cos(angle) * 12,
        vy: Math.sin(angle) * 12,
        angle: angle
      });
    }
  }
};

function updateAbilUI(){
  const pct = abilCharges>=1 ? 100 : (abilEnergy/300)*100;
  document.getElementById("abilFill").style.width = pct+"%";
  const btn = document.getElementById("abilBtn");
  if(abilCharges>=1) {
    if(!btn.classList.contains("ready")) {btn.classList.add("ready"); showN(t("cdR"),"");}
  } else { btn.classList.remove("ready"); }
}
function addAbilEnergy(amt){
  if(abilCharges>=1)return;
  abilEnergy+=amt;
  if(abilEnergy>=300){abilCharges++; abilEnergy=0;}
  updateAbilUI();
}

// ═══ START ═══
function startG(){
  if(animId!==null){cancelAnimationFrame(animId);animId=null;}
  document.getElementById("menuOv").classList.add("hidden"); pOv.classList.add("hidden");
  document.getElementById("ui").classList.add("show"); pBtn.classList.add("show");
  document.getElementById("authContainer").style.display="none";
  document.getElementById("abilBtn").classList.add("show");
  document.getElementById("boostHud").classList.add("show");
  document.getElementById("xpBarWrap").classList.add("show");
  if(!isFreeMode) document.getElementById("levelHudTop").classList.add("show");
  else document.getElementById("levelHudTop").classList.remove("show");
  document.getElementById("funMsg").innerText=""; document.getElementById("recMsg").innerText="";
  
  const d=DS[diff];
  player={x:cv.width/2-22,y:cv.height-80,size:44,speed:8};
  obs=[];stars=[];confetti=[];coins=[];boosts=[];bubbles=[];shurikens=[];arrowProjs=[];floatingTexts=[];
  boss={active:false,t:0,x:cv.width/2,y:-100,cd:600,projs:[],hp:10,maxHp:10};
  score=0;spd=d.bs;running=true;paused=false;shakeT=0;frame=0;obsT=0;coinT=0;coinCt=0;combo=0;comboT=0;multi=1;boostSpT=0;
  hasContinuedThisRun = false;
  spawnEffectTimer = 0;
  countdownActive = false;
  countdownTimer = 0;
  originalSndOn = true;
  uniWeapon=null; uniWeaponActive=false; uniWeaponTimer=0; uniWeaponDropT=0; uniWeaponLasers=[];
  activeBoosts={magnet:0, shield:0, x2:0};
  curAbilityEff=null; abilTimer=0; abilEnergy=0; abilCharges=0; updateAbilUI();
  // Level system reset
  lastXPScore=0;
  goldenCups=[]; diamondDrops=[]; goldenCupT=0; diamondDropT=0;
  spaceWeapon=null; playerHasWeapon=false; weaponLasers=[];
  l5Boss={active:false,hp:8,maxHp:8,x:0,y:-300,visible:false,dying:false,dyingT:0,shootT:0,projs:[]};
  snowflakes=[]; snowActive=false; snowTimer=0;
  portalActive=false; portalFrame=0; portalCB=null;
  bgCode=[]; codeOff=0;
  updateXPBar(); 
  updateLevelHudTop();
  if(currentLevel>=2 || diamonds>0) document.getElementById('diamondHud').classList.add('show');
  else document.getElementById('diamondHud').classList.remove('show');
  setClk=0; createStars(); update();
}

// ═══ CONTROLS ═══
let kD={};
document.addEventListener("keydown",e=>{
  if(e.key===" " || e.key==="f" || e.key==="F") { 
    e.preventDefault(); 
    if(running && !paused) document.getElementById("abilBtn").click();
    return; 
  }
  kD[e.key]=true;
  if(e.key==="c" && running) { coinCt+=100; gold+=100; localStorage.setItem("gold",gold); showN(t("cht"),t("chtM"),1000); }
  if(e.key==="v" && running) { diamonds+=50; localStorage.setItem('diamonds',diamonds); document.getElementById('diamondCount').textContent=diamonds; showN('💎 +50','',1000); }
  if((e.key==='t'||e.key==='T') && running && currentLevel<10) { xp=currentLevel*50; checkLevelUp(); }
}); 
document.addEventListener("keyup",e=>{kD[e.key]=false;});
function hI(){
  if(!running||paused||!player)return;
  let s=player.speed;
  if(kD["ArrowLeft"]||kD["a"])player.x-=s; if(kD["ArrowRight"]||kD["d"])player.x+=s;
}
let tA=false,tX=0;
// Handle both touch and basic mouse clicks for testing Left/Right steering
cv.addEventListener("touchstart",e=>{
  if(!running||paused)return;
  tA=true;
  tX=e.touches[0].clientX;
},{passive:false});
cv.addEventListener("touchmove",e=>{
  if(!running||paused)return;
  tX=e.touches[0].clientX;
},{passive:false});
cv.addEventListener("touchend",e=>{
  if(e.touches.length > 0) { tX=e.touches[0].clientX; }
  else { tA=false; }
});
// Mouse movement disabled on PC as requested. Keyboard (Arrows/WASD) or Touch should be used.
/*
cv.addEventListener("mousedown",e=>{
  if(!running||paused)return;
  tA=true; tX=e.clientX;
});
cv.addEventListener("mousemove",e=>{
  if(tA) tX=e.clientX;
});
cv.addEventListener("mouseup",()=>{tA=false;});
*/

function hT(){
  if(!tA||!running||paused||!player)return;
  let s=player.speed*1.7; // Slightly faster for mobile responsiveness
  if(tX<cv.width/2)player.x-=s; else player.x+=s;
}

// ═══ ENTITIES ═══
function createStars(){stars=[];let n=Math.min(Math.floor(cv.width*cv.height/3500),120);for(let i=0;i<n;i++)stars.push({x:Math.random()*cv.width,y:Math.random()*cv.height,sz:.5+Math.random()*2,sp:.3+Math.random()*.7,tw:Math.random()*Math.PI*2});}
function getLevelObsTypes(){if(isFreeMode)return['cube','spaceship'];switch(currentLevel){case 1:return['toilet','paper','squirrel','frog','alien_soldier'];case 2:return['asteroid3d','fireball','satellite'];case 3:return['colorAsteroid'];case 4:return['ghost','skull','demon'];case 5:return['rock1','rock2','rock3'];case 6:return['sofa','tv','fridge','chair'];case 7:return['debris','cable','rusty'];case 8:return['bone','skeleton','helmet','slime'];case 9:return['icechunk','icespike'];case 10:return['vec1','vec2','vec3'];default:return['default'];}}
function spawnObs(){let sz=22+Math.random()*22;let ts=getLevelObsTypes();let type=ts[Math.floor(Math.random()*ts.length)];obs.push({x:Math.random()*(cv.width-sz),y:-40,size:sz,hue:Math.random()*360,rot:Math.random()*360,rs:-3+Math.random()*6,type:type});}
function spawnCoin(){coins.push({x:Math.random()*(cv.width-24),y:-24,w:24,h:24,sp:2.5+Math.random()});}
function spawnBoost(){
  const types=["magnet","shield","x2"];const t=types[Math.floor(Math.random()*types.length)];
  const em={magnet:"🧲",shield:"🛡️",x2:"⚡"};
  boosts.push({x:Math.random()*(cv.width-32),y:-32,w:32,h:32,type:t,emoji:em[t],sp:2});
}

function playCS(){try{const o=aC.createOscillator(),g=aC.createGain();o.type="square";o.frequency.setValueAtTime(800,aC.currentTime);o.frequency.exponentialRampToValueAtTime(1200,aC.currentTime+.08);g.gain.setValueAtTime(.08,aC.currentTime);g.gain.exponentialRampToValueAtTime(.001,aC.currentTime+.12);o.connect(g);g.connect(aC.destination);o.start();o.stop(aC.currentTime+.12);}catch(e){}}
function playG(){try{const o=aC.createOscillator(),g=aC.createGain();o.type="sine";o.frequency.setValueAtTime(400,aC.currentTime);o.frequency.exponentialRampToValueAtTime(800,aC.currentTime+.2);g.gain.setValueAtTime(.1,aC.currentTime);g.gain.exponentialRampToValueAtTime(.001,aC.currentTime+.3);o.connect(g);g.connect(aC.destination);o.start();o.stop(aC.currentTime+.3);}catch(e){}}
function playBossSnd(){try{const o=aC.createOscillator(),g=aC.createGain();o.type="sawtooth";o.frequency.setValueAtTime(50,aC.currentTime);o.frequency.linearRampToValueAtTime(80,aC.currentTime+2);g.gain.setValueAtTime(.2,aC.currentTime);g.gain.linearRampToValueAtTime(.001,aC.currentTime+3);o.connect(g);g.connect(aC.destination);o.start();o.stop(aC.currentTime+3);}catch(e){}}
function playSparkle(){try{const o=aC.createOscillator(),g=aC.createGain();o.type="sine";o.frequency.setValueAtTime(1000,aC.currentTime);o.frequency.exponentialRampToValueAtTime(3000,aC.currentTime+.3);g.gain.setValueAtTime(.1,aC.currentTime);g.gain.exponentialRampToValueAtTime(.001,aC.currentTime+.5);o.connect(g);g.connect(aC.destination);o.start();o.stop(aC.currentTime+.5);}catch(e){}}

function playClownLaugh(){
  if(!sndOn)return;
  try {
    for(let i=0; i<4; i++){
      const o=aC.createOscillator(), g=aC.createGain();
      o.type="sine";
      o.frequency.setValueAtTime(400 + i*100, aC.currentTime + i*0.15);
      o.frequency.exponentialRampToValueAtTime(800 + i*100, aC.currentTime + i*0.15 + 0.1);
      g.gain.setValueAtTime(0, aC.currentTime + i*0.15);
      g.gain.linearRampToValueAtTime(0.1, aC.currentTime + i*0.15 + 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, aC.currentTime + i*0.15 + 0.15);
      o.connect(g); g.connect(aC.destination);
      o.start(aC.currentTime+i*0.15); o.stop(aC.currentTime+i*0.15+0.15);
    }
  } catch(e){}
}

function playSparkleSound(){
  if(!sndOn)return;
  try {
    for(let i=0; i<8; i++){
      const o=aC.createOscillator(), g=aC.createGain();
      o.type="triangle";
      const startTime = aC.currentTime + i*0.05;
      o.frequency.setValueAtTime(1000 + Math.random()*2000, startTime);
      g.gain.setValueAtTime(0, startTime);
      g.gain.linearRampToValueAtTime(0.08, startTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, startTime + 0.15);
      o.connect(g); g.connect(aC.destination);
      o.start(startTime); o.stop(startTime + 0.15);
    }
  } catch(e){}
}

function playLevelBossSnd(){
  if(!sndOn)return;
  if(currentLevel===1) playClownLaugh();
  else if(currentLevel===3) playSparkleSound();
  else playBossSnd();
}

function drawBoss(){
  // Level 5 asteroid boss is active — hide regular boss
  if(currentLevel===5 && l5Boss.visible && !l5Boss.dying) return;
  for(let i=0;i<boss.projs.length;i++){
    let p=boss.projs[i]; cx.save();
    if(currentLevel===1){
      // Confetti Projectile
      cx.fillStyle = `hsl(${frame*5 + i*30}, 80%, 60%)`;
      cx.translate(p.x, p.y);
      cx.rotate(frame*0.1 + i);
      cx.fillRect(-6,-6, 12, 12);
    } else if(currentLevel===9){
      // Ice Projectile
      cx.fillStyle="#bae6fd";
      // Faster glow substitute
      let rg = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 12);
      rg.addColorStop(0, "rgba(14, 165, 233, 0.4)");
      rg.addColorStop(1, "transparent");
      cx.fillStyle = rg; cx.beginPath(); cx.arc(p.x, p.y, 12, 0, Math.PI*2); cx.fill();
      cx.fillStyle="#bae6fd";
      cx.beginPath();
      cx.moveTo(p.x, p.y-10); cx.lineTo(p.x+8, p.y); cx.lineTo(p.x, p.y+10); cx.lineTo(p.x-8, p.y);
      cx.fill();
    } else if(currentLevel===10){
      // Mouse Cursor Projectile (Arrow style)
      cx.fillStyle="#fff"; cx.strokeStyle="#000"; cx.lineWidth=1;
      cx.translate(p.x, p.y);
      cx.beginPath();
      cx.moveTo(0,0); cx.lineTo(12,8); cx.lineTo(6,8); cx.lineTo(10,14); cx.lineTo(8,15); cx.lineTo(4,9); cx.lineTo(0,12);
      cx.closePath(); cx.fill(); cx.stroke();
    } else {
      cx.fillStyle="#f87171";
      // Optimized glow
      let rg = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 12);
      rg.addColorStop(0, "rgba(239, 68, 68, 0.4)");
      rg.addColorStop(1, "transparent");
      cx.fillStyle = rg; cx.beginPath(); cx.arc(p.x, p.y, 12, 0, Math.PI*2); cx.fill();
      cx.fillStyle="#f87171";
      cx.beginPath(); cx.arc(p.x, p.y, 8, 0, Math.PI*2); cx.fill(); 
    }
    if(curAbilityEff==="freeze") { cx.fillStyle="rgba(165,243,252,0.6)"; cx.beginPath(); cx.arc(p.x, p.y, 10, 0, Math.PI*2); cx.fill(); }
    cx.restore();
  }
  if(boss.active||boss.y>-100){
    let bx=boss.x, by=boss.y + Math.sin(frame*.1)*10;
    if(curAbilityEff==="freeze") bx+=(Math.random()-.5)*6;
    cx.save(); cx.translate(bx,by);
    if(curAbilityEff==="freeze") { cx.globalAlpha=0.8; cx.shadowColor="#a5f3fc"; cx.shadowBlur=12; drawGradientCircle(cx, 0, 0, 40, "#a5f3fc", "#0891b2"); }
    else if(currentLevel===1){
      // Clown Boss
      cx.shadowColor="#ffff33"; cx.shadowBlur=12;
      drawGradientCircle(cx, 0, 0, 45, "#ffffff", "#f1f5f9");
      // Wig (colorful hair)
      cx.fillStyle="#ef4444"; cx.beginPath(); cx.arc(-35, -15, 20, 0, Math.PI*2); cx.fill();
      cx.fillStyle="#3b82f6"; cx.beginPath(); cx.arc(35, -15, 20, 0, Math.PI*2); cx.fill();
      cx.fillStyle="#22c55e"; cx.beginPath(); cx.arc(0, -45, 20, 0, Math.PI*2); cx.fill();
      // Red Nose
      cx.fillStyle="#ef4444"; cx.beginPath(); cx.arc(0, 5, 12, 0, Math.PI*2); cx.fill();
      // Funny Mouth
      cx.strokeStyle="#ef4444"; cx.lineWidth=4; cx.beginPath(); cx.arc(0, 15, 20, 0.2, Math.PI-0.2); cx.stroke();
    } else if(currentLevel===3){
      // Pink Cute Creature
      cx.shadowColor="#f472b6"; cx.shadowBlur=12;
      drawGradientCircle(cx, 0, 0, 42, "#fbcfe8", "#f472b6");
      // Cheeks
      cx.fillStyle="rgba(244,114,182,0.4)"; cx.beginPath(); cx.arc(-20, 10, 8, 0, Math.PI*2); cx.fill(); cx.beginPath(); cx.arc(20, 10, 8, 0, Math.PI*2); cx.fill();
    } else if(currentLevel===6){
      // Scary Red Creature
      cx.shadowColor="#ef4444"; cx.shadowBlur=15;
      drawGradientCircle(cx, 0, 0, 45, "#450a0a", "#991b1b");
      // Spikes
      cx.fillStyle="#450a0a";
      for(let i=0; i<8; i++){
        cx.save(); cx.rotate(i*Math.PI/4);
        cx.beginPath(); cx.moveTo(35, -10); cx.lineTo(55, 0); cx.lineTo(35, 10); cx.fill();
        cx.restore();
      }
    } else if(currentLevel===9){
      // Ice Monster
      cx.shadowColor="#0ea5e9"; cx.shadowBlur=12;
      drawGradientCircle(cx, 0, 0, 45, "#f0f9ff", "#7dd3fc");
      // Ice spikes
      cx.fillStyle="#bae6fd";
      for(let i=0; i<8; i++){ // Faster loop
        cx.rotate(Math.PI/4);
        cx.beginPath(); cx.moveTo(38, -5); cx.lineTo(52, 0); cx.lineTo(38, 5); cx.fill();
      }
    } else if(currentLevel===10){
      // Cyberspace Coded Monster
      cx.shadowColor="#22c55e"; cx.shadowBlur=12;
      cx.fillStyle="#000"; cx.beginPath(); cx.arc(0,0, 45, 0, Math.PI*2); cx.fill();
      cx.strokeStyle="#22c55e"; cx.lineWidth=2; cx.stroke();
      // Matrix-style bits (less frequent)
      if(frame%2===0) {
        cx.fillStyle="#22c55e"; cx.font="bold 10px monospace"; cx.textAlign="center";
        for(let i=0; i<3; i++){
          cx.fillText(Math.random()>0.5?"1":"0", (Math.random()-.5)*60, (Math.random()-.5)*60);
        }
      }
    } else { cx.shadowColor="#a855f7"; cx.shadowBlur=12; drawGradientCircle(cx, 0, 0, 40, "#c084fc", "#7e22ce"); }
    cx.shadowBlur=0; cx.globalAlpha=1;
    if(curAbilityEff==="scare" || curAbilityEff==="holy_burst" || curAbilityEff==="lion_roar") {
      cx.fillStyle="#fff"; cx.beginPath(); cx.arc(-15, -10, 14, 0, Math.PI*2); cx.fill(); cx.beginPath(); cx.arc(15, -10, 14, 0, Math.PI*2); cx.fill();
      cx.fillStyle="#000"; cx.beginPath(); cx.arc(-15, -10, 2, 0, Math.PI*2); cx.fill(); cx.beginPath(); cx.arc(15, -10, 2, 0, Math.PI*2); cx.fill();
      cx.fillStyle="#60a5fa"; cx.beginPath(); cx.arc(28, -25, 4, 0, Math.PI*2); cx.fill();
      cx.fillStyle="#000"; cx.beginPath(); cx.ellipse(0, 15, 8, 12, 0, 0, Math.PI*2); cx.fill();
    } else {
      cx.fillStyle="#fff"; cx.beginPath(); cx.arc(-15, -10, 12, 0, Math.PI*2); cx.fill(); cx.beginPath(); cx.arc(15, -10, 12, 0, Math.PI*2); cx.fill();
      let eyeColor = currentLevel===6 ? "#ff0000" : (currentLevel===10?"#22c55e":"#ef4444");
      cx.fillStyle=eyeColor; cx.beginPath(); cx.arc(-15+(player.x-bx)*0.02, -10, 4, 0, Math.PI*2); cx.fill(); cx.beginPath(); cx.arc(15+(player.x-bx)*0.02, -10, 4, 0, Math.PI*2); cx.fill();
      cx.lineWidth=6; cx.strokeStyle="#000"; cx.lineCap="round";
      if(curAbilityEff==="freeze") { cx.beginPath(); cx.moveTo(-20, 15); cx.lineTo(20, 15); cx.stroke(); for(let i=-15; i<=15; i+=5) { cx.beginPath(); cx.moveTo(i, 10); cx.lineTo(i, 20); cx.stroke(); } }
      else { cx.beginPath(); cx.moveTo(-30, -25); cx.lineTo(0, -15); cx.lineTo(30, -25); cx.stroke(); cx.fillStyle="#fff"; cx.beginPath(); cx.moveTo(-20, 10); cx.lineTo(20, 10); cx.lineTo(15, 25); cx.lineTo(10, 10); cx.lineTo(5, 25); cx.lineTo(0, 10); cx.lineTo(-5, 25); cx.lineTo(-10, 10); cx.lineTo(-15, 25); cx.fill(); }
    }
    cx.fillStyle="#ffff33"; cx.beginPath(); cx.moveTo(-20,-30); cx.lineTo(-35,-50); cx.lineTo(-10,-35); cx.fill();
    cx.beginPath(); cx.moveTo(20,-30); cx.lineTo(35,-50); cx.lineTo(10,-35); cx.fill();
    cx.restore();
    // ─── BOSS HP BAR ───
    if(boss.active && boss.hp>0){
      const bW=100,bH=10,bX2=bx-bW/2,bY2=by-65;
      cx.fillStyle='rgba(0,0,0,0.7)';cx.fillRect(bX2-2,bY2-2,bW+4,bH+4);
      cx.fillStyle='#374151';cx.fillRect(bX2,bY2,bW,bH);
      const hpPct=boss.hp/boss.maxHp;
      cx.fillStyle=hpPct>0.5?'#22c55e':hpPct>0.25?'#f59e0b':'#ef4444';
      cx.fillRect(bX2,bY2,bW*hpPct,bH);
      cx.strokeStyle='rgba(255,255,255,0.2)';cx.lineWidth=1;cx.strokeRect(bX2,bY2,bW,bH);
    }
  }
}

function damageBoss(amt, color = '#ef4444') {
  if (!boss.active || boss.hp <= 0) return;
  boss.hp -= amt;
  shakeT = Math.max(shakeT, 5);
  for(let k=0; k<6; k++) confetti.push({x:boss.x+(Math.random()-.5)*60, y:boss.y, sz:5, sx:(Math.random()-.5)*10, sy:(Math.random()-.5)*10, c:color, r:0, rs:10});
  if (boss.hp <= 0) {
    boss.active = false; boss.cd = 600 + Math.random() * 600; boss.y = -100;
    score += 200; shakeT = 15;
    showN('✅ Boss!', '+200 ⭐', 2000);
    for(let k=0; k<30; k++) confetti.push({x:boss.x+(Math.random()-.5)*100, y:boss.y+50, sz:5+Math.random()*8, sx:(Math.random()-.5)*15, sy:(Math.random()-.5)*15, c:`hsl(${Math.random()*360},80%,60%)`, r:0, rs:12});
    playCS();
  } else {
    playCS();
  }
}

function damageL5Boss(amt) {
  if (!l5Boss.active || !l5Boss.visible || l5Boss.dying || l5Boss.hp <= 0) return;
  l5Boss.hp -= amt;
  shakeT = Math.max(shakeT, 8);
  for(let k=0; k<6; k++) confetti.push({x:l5Boss.x+(Math.random()-.5)*60, y:l5Boss.y, sz:5, sx:(Math.random()-.5)*10, sy:(Math.random()-.5)*10, c:'#f97316', r:0, rs:10});
  if (l5Boss.hp <= 0) {
    killL5Boss();
  } else {
    playCS();
  }
}

function damageAnyBoss(amt) {
  if (l5Boss.visible && !l5Boss.dying) {
    damageL5Boss(amt);
  } else if (boss.active && boss.hp > 0 && boss.y > -80) {
    damageBoss(amt);
  }
}

function updateBoss(){
  if(currentLevel===5 && l5Boss.visible && !l5Boss.dying) return;
  if(score>=60 && !boss.active && boss.cd<=0){boss.active=true; boss.t=1800; boss.hp=boss.maxHp; if(sndOn)playLevelBossSnd();}
  if(!boss.active && score>=60) boss.cd--;
  if(boss.active){
    boss.t--; if(boss.t<=0){boss.active=false; boss.cd=600+Math.random()*600;}
    if(boss.y<60) boss.y+=2;
    boss.x += (player.x+player.size/2 - boss.x)*0.02;
    let bRate = diff==='hard'?35:60;
    if(frame%bRate===0 && boss.y>=50 && curAbilityEff!=="freeze" && curAbilityEff!=="holy_burst" && curAbilityEff!=="lion_roar") boss.projs.push({x:boss.x, y:boss.y+20, sp:(5+Math.random()*4)*(diff==='hard'?1.15:1)});
    if(boss.y>=0 && (curAbilityEff==="laser" || curAbilityEff==="claw_storm")){
      let lx = player.x + player.size/2;
      let w = curAbilityEff==="claw_storm" ? 60 : 8;
      if(boss.x - 45 < lx + w && boss.x + 45 > lx - w && boss.y < player.y) {
        if(frame % 30 === 0) {
          damageBoss(1, curAbilityEff==="claw_storm"?"#ec4899":"#ef4444");
        }
      }
    }
  } else { if(boss.y>-100) boss.y-=3; }

  for(let i=boss.projs.length-1;i>=0;i--){
    let p=boss.projs[i]; 
    if(curAbilityEff==="laser" || curAbilityEff==="claw_storm"){
       let lx=player.x+player.size/2;
       let w = curAbilityEff==="claw_storm" ? 60 : 8;
       if(p.x>lx-w&&p.x<lx+w&&p.y>0&&p.y<player.y){
         boss.projs.splice(i,1); let pVal=10*(selCId==='robot'?2:1)*getSkinMult(); score+=pVal; addAbilEnergy(pVal); playCS(); continue;
       }
    }
    p.y+=p.sp * (curAbilityEff==="scare"||curAbilityEff==="glitch_bomb"?0.3:(curAbilityEff==="freeze"?0:(curAbilityEff==="slow"?0.3:1)));
    let hit=player.x<p.x+8&&player.x+player.size>p.x-8&&player.y<p.y+8&&player.y+player.size>p.y-8;
    if(hit){
      if(curAbilityEff==="freeze") {
        boss.projs.splice(i,1); shakeT=5; gold+=20; localStorage.setItem("gold",gold);
        floatingTexts.push({x:player.x+20, y:player.y-10, text:"+20 💰", life:60}); playCS();
        for(let k=0;k<8;k++) confetti.push({x:p.x,y:p.y,sz:5,sx:(Math.random()-.5)*8,sy:(Math.random()-.5)*8,c:"#a5f3fc",r:0,rs:0});
      }
      else if(curAbilityEff==="inv"||activeBoosts.shield>0||curAbilityEff==="bubbles"||curAbilityEff==="arrow_burst"||curAbilityEff==="glitch_bomb"||curAbilityEff==="holy_burst"||curAbilityEff==="lion_roar"||curAbilityEff==="scare_explode"||curAbilityEff==="scare"){activeBoosts.shield=0; boss.projs.splice(i,1); shakeT=5;}
      else{triggerGameOverCheck(); break;}

    } else if(p.y>cv.height) boss.projs.splice(i,1);
  }
}

// ═══ UNIVERSAL WEAPON SYSTEM ═══
function getWeaponColor(){
  const ws=weaponSkins.find(w=>w.id===selWeaponId)||weaponSkins[0];
  if(ws.color==='rainbow') return `hsl(${(frame*5)%360},90%,60%)`;
  return ws.color;
}

function updateUniWeapon(){
  if(currentLevel===5) return; // Level 5 has its own weapon system
  
  // Active weapon logic
  if(uniWeaponActive){
    uniWeaponTimer--;
    // Draw weapon on player
    cx.save(); cx.font='18px Arial'; cx.textAlign='left';
    cx.fillText('🔫',player.x+player.size+2,player.y+player.size/2+6);
    cx.restore();
    // Shoot lasers
    if(frame%10===0) uniWeaponLasers.push({x:player.x+player.size/2,y:player.y,sp:-16});
    
    if(uniWeaponTimer<=0){
      // Expire with bubble burst effect
      uniWeaponActive=false;
      for(let i=0;i<12;i++) bubbles.push({x:player.x+player.size/2,y:player.y,sz:4+Math.random()*10,sx:(Math.random()-.5)*5,sy:(Math.random()-.5)*5,life:20+Math.random()*15});
      uniWeaponDropT=0; // Reset drop timer to start counting for next drop
    }
  } else {
    // Weapon drop logic
    if(!uniWeapon) {
      uniWeaponDropT++;
      if(uniWeaponDropT > 1200 + Math.random()*900){ // 20-35 seconds
        uniWeapon={x:cv.width*0.3+Math.random()*cv.width*0.4,y:-50,w:38,h:38,sp:2,glow:0};
        uniWeaponDropT=0;
      }
    }
  }
  
  // Draw falling weapon
  if(uniWeapon){
    uniWeapon.y+=uniWeapon.sp; uniWeapon.glow+=0.06;
    cx.save();
    cx.shadowColor='#38bdf8'; cx.shadowBlur=8+Math.sin(uniWeapon.glow)*6;
    cx.font='34px Arial'; cx.textAlign='center'; cx.textBaseline='middle';
    cx.fillText('🔫',uniWeapon.x+uniWeapon.w/2,uniWeapon.y+uniWeapon.h/2);
    cx.restore();
    // Pickup collision
    if(player&&player.x<uniWeapon.x+uniWeapon.w&&player.x+player.size>uniWeapon.x&&
       player.y<uniWeapon.y+uniWeapon.h&&player.y+player.size>uniWeapon.y){
      uniWeaponActive=true; uniWeaponTimer=2400; // 40 seconds
      uniWeapon=null;
      showN('🔫 '+t('wpnEquipped'),'40s',2000);
    }
    if(uniWeapon&&uniWeapon.y>cv.height) uniWeapon=null;
  }
  
  // Update weapon lasers
  const wColor=getWeaponColor();
  for(let i=uniWeaponLasers.length-1;i>=0;i--){
    const wl=uniWeaponLasers[i]; wl.y+=wl.sp;
    cx.save(); cx.translate(wl.x, wl.y);
    const wid = selWeaponId;
    if(wid === 'ice') {
      cx.fillStyle = wColor;
      cx.beginPath(); cx.moveTo(0, -12); cx.lineTo(5, 5); cx.lineTo(0, 10); cx.lineTo(-5, 5); cx.fill();
      cx.fillStyle = '#ffffff'; cx.beginPath(); cx.moveTo(0, -9); cx.lineTo(2, 3); cx.lineTo(0, 6); cx.fill();
    } else if(wid === 'fire') {
      cx.fillStyle = wColor;
      cx.beginPath(); cx.arc(0, 5, 6, 0, Math.PI, false); cx.lineTo(0, -12); cx.fill();
      cx.fillStyle = '#fbbf24'; cx.beginPath(); cx.arc(0, 5, 3, 0, Math.PI, false); cx.lineTo(0, -5); cx.fill();
    } else if(wid === 'rainbow') {
      let rColors = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'];
      for(let j=0; j<5; j++){
         cx.fillStyle = rColors[(j + frame)%5];
         cx.fillRect(-4, -10 + j*4, 8, 4);
      }
    } else if(wid === 'shadow') {
      cx.fillStyle = '#1f2937';
      cx.beginPath(); cx.arc(0, 0, 8, 0, Math.PI*2); cx.fill();
      cx.fillStyle = '#9ca3af';
      cx.beginPath(); cx.arc(3, -2, 5, 0, Math.PI*2); cx.fill();
    } else if(wid === 'sun') {
      cx.fillStyle = '#ffff33';
      cx.beginPath(); cx.arc(0, 0, 7, 0, Math.PI*2); cx.fill();
      cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(0, 0, 3, 0, Math.PI*2); cx.fill();
      cx.strokeStyle = '#ffff33'; cx.lineWidth = 2;
      for(let j=0; j<4; j++) {
        cx.save(); cx.rotate(frame*0.2 + (j*Math.PI/2)); cx.beginPath(); cx.moveTo(0,7); cx.lineTo(0,12); cx.stroke(); cx.restore();
      }
    } else {
      cx.fillStyle = wColor;
      cx.fillRect(-3, -9, 6, 18);
    }
    cx.restore();
    let hit=false;
    // Hit boss
    if(boss.active&&!hit){
      if(Math.abs(wl.x-boss.x)<40&&wl.y>boss.y-40&&wl.y<boss.y+40){
        uniWeaponLasers.splice(i,1); hit=true;
        boss.hp--; shakeT=5;
        for(let k=0;k<4;k++) confetti.push({x:boss.x+(Math.random()-.5)*40,y:boss.y,sz:4,sx:(Math.random()-.5)*8,sy:(Math.random()-.5)*8,c:wColor,r:0,rs:8});
        if(boss.hp<=0){
          boss.active=false; boss.cd=600+Math.random()*600; boss.y=-100;
          score+=200; shakeT=15;
          showN('✅ Boss!','+200 ⭐',2000);
          for(let k=0;k<30;k++) confetti.push({x:boss.x+(Math.random()-.5)*100,y:boss.y+50,sz:5+Math.random()*8,sx:(Math.random()-.5)*15,sy:(Math.random()-.5)*15,c:`hsl(${Math.random()*360},80%,60%)`,r:0,rs:12});
        }
        playCS(); continue;
      }
    }
    // Hit boss projectiles
    for(let j=boss.projs.length-1;j>=0&&!hit;j--){
      const p=boss.projs[j];
      if(Math.abs(wl.x-p.x)<14&&Math.abs(wl.y-p.y)<14){
        boss.projs.splice(j,1); uniWeaponLasers.splice(i,1); hit=true; playCS();
        for(let k=0;k<3;k++) confetti.push({x:p.x,y:p.y,sz:3,sx:(Math.random()-.5)*6,sy:(Math.random()-.5)*6,c:wColor,r:0,rs:8});
      }
    }
    // Hit obstacles
    if(!hit){
      for(let j=obs.length-1;j>=0&&!hit;j--){
        const o=obs[j];
        if(wl.x>o.x&&wl.x<o.x+o.size&&wl.y>o.y&&wl.y<o.y+o.size){
          obs.splice(j,1); uniWeaponLasers.splice(i,1); hit=true; playCS();
          let pVal=10*(selCId==='robot'?2:1); score+=pVal; addAbilEnergy(pVal);
          for(let k=0;k<3;k++) confetti.push({x:o.x,y:o.y,sz:3,sx:(Math.random()-.5)*6,sy:(Math.random()-.5)*6,c:wColor,r:0,rs:8});
        }
      }
    }
    if(wl.y<-25) uniWeaponLasers.splice(i,1);
  }
}

function spawnConf(){for(let i=0;i<60;i++)confetti.push({x:Math.random()*cv.width,y:Math.random()*cv.height*.4,sz:4+Math.random()*6,sx:-2+Math.random()*4,sy:2+Math.random()*3,c:'hsl('+Math.random()*360+',90%,60%)',r:Math.random()*360,rs:-5+Math.random()*10});}
function drawConf(){for(let i=confetti.length-1;i>=0;i--){let c=confetti[i];cx.save();cx.translate(c.x,c.y);cx.rotate(c.r*Math.PI/180);cx.fillStyle=c.c;cx.fillRect(-c.sz/2,-c.sz/2,c.sz,c.sz);cx.restore();c.x+=c.sx;c.y+=c.sy;c.r+=c.rs;if(c.y>cv.height||c.x<-10||c.x>cv.width+10)confetti.splice(i,1);}}

function drawBubbles(){
  for(let i=bubbles.length-1;i>=0;i--){
    let b=bubbles[i];
    cx.save(); cx.fillStyle="rgba(255,255,255,.3)"; cx.strokeStyle="rgba(255,255,255,.7)"; cx.lineWidth=2;
    cx.beginPath(); cx.arc(b.x, b.y, b.sz, 0, Math.PI*2); cx.fill(); cx.stroke();
    cx.fillStyle="rgba(255,255,255,.8)"; cx.beginPath(); cx.arc(b.x-b.sz*.3, b.y-b.sz*.3, b.sz*.2, 0, Math.PI*2); cx.fill();
    cx.restore();
    b.x+=b.sx; b.y+=b.sy; b.life--;
    if(b.life<=0) bubbles.splice(i,1);
  }
}
function drawShurikens() {
  for(let i=shurikens.length-1; i>=0; i--) {
    let s = shurikens[i];
    cx.save(); cx.translate(s.x, s.y); cx.rotate(s.rot);
    cx.fillStyle="#e2e8f0"; cx.shadowColor="#fff"; cx.shadowBlur=10;
    cx.beginPath(); cx.moveTo(0,-15); cx.lineTo(3,-3); cx.lineTo(15,0); cx.lineTo(3,3); cx.lineTo(0,15); cx.lineTo(-3,3); cx.lineTo(-15,0); cx.lineTo(-3,-3); cx.fill();
    cx.restore();
    s.y += s.sp; s.rot += 0.4;
    let hitAny = false;
    for(let j=obs.length-1; j>=0; j--){
      let o=obs[j];
      if(s.x > o.x && s.x < o.x+o.size && s.y > o.y && s.y < o.y+o.size){
        obs.splice(j,1); hitAny=true; let pVal=10*(selCId==='robot'?2:1)*getSkinMult(); score+=pVal; addAbilEnergy(pVal); playCS();
        for(let k=0;k<5;k++) confetti.push({x:o.x, y:o.y, sz:4, sx:(Math.random()-.5)*6, sy:(Math.random()-.5)*6, c:"#fff", r:0, rs:0});
        break;
      }
    }
    for(let j=boss.projs.length-1; j>=0 && !hitAny; j--){
      let p=boss.projs[j];
      if(s.x > p.x-10 && s.x < p.x+10 && s.y > p.y-10 && s.y < p.y+10){
        boss.projs.splice(j,1); hitAny=true; let pVal=10*(selCId==='robot'?2:1)*getSkinMult(); score+=pVal; addAbilEnergy(pVal); playCS();
        for(let k=0;k<5;k++) confetti.push({x:p.x, y:p.y, sz:4, sx:(Math.random()-.5)*6, sy:(Math.random()-.5)*6, c:"#fff", r:0, rs:0});
        break;
      }
    }
    if(!hitAny){
      if(l5Boss.visible && !l5Boss.dying){
        if(Math.abs(s.x-l5Boss.x)<70 && Math.abs(s.y-l5Boss.y)<70){
          damageL5Boss(1); hitAny=true;
        }
      } else if(boss.active && boss.y>=0){
        if(Math.abs(s.x-boss.x)<50 && Math.abs(s.y-boss.y)<50){
          damageBoss(1); hitAny=true;
        }
      }
    }
    if(hitAny || s.y < -20) shurikens.splice(i,1);
  }
}
function drawArrows() {
  for(let i=arrowProjs.length-1; i>=0; i--) {
    let a = arrowProjs[i];
    cx.save();
    cx.translate(a.x, a.y);
    cx.rotate(a.angle);
    cx.fillStyle = "#fbbf24";
    cx.shadowColor = "#f59e0b";
    cx.shadowBlur = 10;
    cx.beginPath();
    cx.moveTo(15, 0);
    cx.lineTo(5, -6);
    cx.lineTo(5, -2);
    cx.lineTo(-15, -2);
    cx.lineTo(-15, 2);
    cx.lineTo(5, 2);
    cx.lineTo(5, 6);
    cx.closePath();
    cx.fill();
    cx.restore();
    
    a.x += a.vx;
    a.y += a.vy;
    
    if(a.x < -50 || a.x > cv.width + 50 || a.y < -50 || a.y > cv.height + 50) {
      arrowProjs.splice(i, 1);
      continue;
    }
    
    let hitAny = false;
    for(let j=obs.length-1; j>=0; j--){
      let o=obs[j];
      const dist = Math.hypot(a.x - (o.x + o.size/2), a.y - (o.y + o.size/2));
      if(dist < o.size/2 + 10){
        obs.splice(j, 1);
        hitAny = true;
        let pVal = 10 * (selCId==='robot'?2:1) * getSkinMult();
        score += pVal;
        addAbilEnergy(pVal);
        playCS();
        for(let k=0; k<12; k++) {
          confetti.push({
            x: o.x + o.size/2,
            y: o.y + o.size/2,
            sz: 4 + Math.random()*4,
            sx: (Math.random() - 0.5) * 12,
            sy: (Math.random() - 0.5) * 12,
            c: "#fbbf24",
            r: 0,
            rs: 0
          });
        }
        break;
      }
    }
    
    if(!hitAny) {
      for(let j=boss.projs.length-1; j>=0; j--){
        let p=boss.projs[j];
        const dist = Math.hypot(a.x - p.x, a.y - p.y);
        if(dist < 20){
          boss.projs.splice(j, 1);
          hitAny = true;
          let pVal = 10 * (selCId==='robot'?2:1) * getSkinMult();
          score += pVal;
          addAbilEnergy(pVal);
          playCS();
          for(let k=0; k<8; k++) {
            confetti.push({
              x: p.x,
              y: p.y,
              sz: 3 + Math.random()*3,
              sx: (Math.random() - 0.5) * 10,
              sy: (Math.random() - 0.5) * 10,
              c: "#fbbf24",
              r: 0,
              rs: 0
            });
          }
          break;
        }
      }
    }
    
    if(!hitAny){
      if(l5Boss.visible && !l5Boss.dying){
        const dist = Math.hypot(a.x - l5Boss.x, a.y - l5Boss.y);
        if(dist < 70) {
          hitAny = true;
          damageL5Boss(1);
        }
      } else if(boss.active && boss.y >= 0) {
        const dist = Math.hypot(a.x - boss.x, a.y - boss.y);
        if(dist < 50) {
          hitAny = true;
          damageBoss(1);
        }
      }
    }

    if(hitAny) {
      arrowProjs.splice(i, 1);
    }
  }
}
function drawFloatingTexts() {
  for(let i=floatingTexts.length-1; i>=0; i--) {
    let ft = floatingTexts[i];
    cx.save(); cx.fillStyle="#ffff33"; cx.font="bold 20px 'Outfit',Arial"; cx.textAlign="center";
    cx.globalAlpha = ft.life/60; cx.fillText(ft.text, ft.x, ft.y);
    cx.restore();
    ft.y -= 1; ft.life--;
    if(ft.life<=0) floatingTexts.splice(i,1);
  }
}

// ═══ DRAW LOOP ═══
function drawBG(){ 
  if(!running) drawMenuBG(); 
  else if(isFreeMode) drawBG_FreeMode();
  else drawLevelBG(currentLevel); 
}
function drawBG_FreeMode(){
  nebulaH=(nebulaH+.05)%360;
  let g=cx.createLinearGradient(0,0,0,cv.height);
  g.addColorStop(0,'#0f0c29'); g.addColorStop(.5,'#302b63'); g.addColorStop(1,'#24243e');
  cx.fillStyle=g; cx.fillRect(0,0,cv.width,cv.height);
  stars.forEach(s=>{
    if(!paused){s.y+=s.sp*1.5;if(s.y>cv.height){s.y=0;s.x=Math.random()*cv.width;}}
    cx.globalAlpha=.3+.5*Math.sin(frame*.05+s.tw); cx.fillStyle="#fff"; cx.beginPath(); cx.arc(s.x,s.y,s.sz,0,Math.PI*2); cx.fill();
  }); cx.globalAlpha=1;
}
function drawLevelBG(level){
  switch(level){
    case 1: drawBG_Level1(); break;
    case 2: drawBG_Level2(); break;
    case 3: drawBG_Default(); break;
    case 4: drawBG_Level4(); break;
    case 5: drawBG_Level5(); break;
    case 6: drawBG_Level6(); break;
    case 7: drawBG_Default(); break;
    case 8: drawBG_Level8(); break;
    case 9: drawBG_Level9(); break;
    case 10: drawBG_Level10(); break;
    default: drawBG_Default(); break;
  }
}
function drawBG_Default(){
  nebulaH=(nebulaH+.03)%360;
  let g=cx.createLinearGradient(0,0,0,cv.height);
  g.addColorStop(0,'hsl('+((nebulaH+240)%360)+',30%,6%)'); g.addColorStop(.5,'hsl('+((nebulaH+270)%360)+',40%,8%)'); g.addColorStop(1,'hsl('+((nebulaH+260)%360)+',25%,4%)');
  cx.fillStyle=g; cx.fillRect(0,0,cv.width,cv.height);
  stars.forEach(s=>{
    if(!paused){s.y+=s.sp;if(s.y>cv.height){s.y=0;s.x=Math.random()*cv.width;}}
    cx.globalAlpha=.2+.4*Math.sin(frame*.03+s.tw); cx.fillStyle="#fff"; cx.beginPath(); cx.arc(s.x,s.y,s.sz,0,Math.PI*2); cx.fill();
  }); cx.globalAlpha=1;
}

// ═══ MAIN LOOP ═══
function update(){
  animId=requestAnimationFrame(update); cx.clearRect(0,0,cv.width,cv.height);
  
  // Update portal transition even if paused/stopped to allow it to finish smoothly
  if(portalActive) updatePortal();

  if(!running||paused){
    drawBG(); 
    if(paused&&player){
      drawBoss(); drawPlayer(); drawCoins(); obs.forEach(drawObs); drawBubbles();
      boosts.forEach(b=>{cx.fillStyle="rgba(0,0,0,.5)";cx.beginPath();cx.arc(b.x+b.w/2,b.y+b.h/2,b.w/2,0,Math.PI*2);cx.fill();cx.fillStyle="#fff";cx.font="18px Arial";cx.textAlign="center";cx.textBaseline="middle";cx.fillText(b.emoji,b.x+b.w/2,b.y+b.h/2);});
    } else {
      drawConf(); drawBubbles();
    }
    return;
  }
  
  if (countdownActive) {
    drawBG();
    hI(); hT(); player.x=Math.max(0,Math.min(cv.width-player.size,player.x));
    
    if (currentLevel===5) drawL5Boss();
    else drawBoss();
    
    if (uniWeaponActive || playerHasWeapon) {
      cx.save(); cx.font='18px Arial'; cx.textAlign='left';
      cx.fillText('🔫',player.x+player.size+2,player.y+player.size/2+6);
      cx.restore();
    }
    
    if (uniWeapon) {
      cx.save();
      cx.shadowColor='#38bdf8'; cx.shadowBlur=8+Math.sin(uniWeapon.glow)*6;
      cx.font='34px Arial'; cx.textAlign='center'; cx.textBaseline='middle';
      cx.fillText('🔫',uniWeapon.x+uniWeapon.w/2,uniWeapon.y+uniWeapon.h/2);
      cx.restore();
    }
    if (spaceWeapon) {
      cx.save();
      cx.shadowColor='#38bdf8'; cx.shadowBlur=10+Math.sin(spaceWeapon.glow)*8;
      cx.font='34px Arial'; cx.textAlign='center'; cx.textBaseline='middle';
      cx.fillText('🔫',spaceWeapon.x+spaceWeapon.w/2,spaceWeapon.y+spaceWeapon.h/2);
      cx.restore();
    }
    
    drawShurikens();
    drawArrows();
    drawCoins();
    obs.forEach(drawObs);
    drawBubbles();
    drawFloatingTexts();
    drawPlayer();
    drawConf();
    
    if (spawnEffectTimer > 0) {
      let pct = (45 - spawnEffectTimer) / 45;
      cx.save();
      cx.strokeStyle = `rgba(0, 242, 255, ${1 - pct})`;
      cx.lineWidth = 4;
      cx.shadowColor = "#00f2ff";
      cx.shadowBlur = 15;
      cx.beginPath();
      cx.arc(player.x + player.size/2, player.y + player.size/2, player.size * (1 + pct * 2.5), 0, Math.PI*2);
      cx.stroke();
      cx.restore();
      spawnEffectTimer--;
    }
    
    if (countdownTimer === 180 || countdownTimer === 120 || countdownTimer === 60) {
      playBeep(600, 0.15);
    }
    
    let secLeft = Math.ceil(countdownTimer / 60);
    let pct = (60 - (countdownTimer % 60)) / 60;
    let size = 130 - pct * 60;
    let alpha = 1 - pct;
    
    cx.save();
    cx.fillStyle = `rgba(0, 242, 255, ${alpha})`;
    cx.shadowColor = "#00f2ff";
    cx.shadowBlur = 25;
    cx.font = `bold ${size}px 'Outfit', Arial`;
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillText(secLeft, cv.width / 2, cv.height / 2);
    cx.restore();
    
    countdownTimer--;
    if (countdownTimer <= 0) {
      countdownActive = false;
      playBeep(1000, 0.3);
    }
    
    frame++;
    return;
  }
  
  const chInfo = chars.find(c=>c.id===selCId)||chars[0];
  if(!unlockedSkins.includes(selCId) && !pendingSkinUnlock && coinCt >= chInfo.skinReq){
    pendingSkinUnlock=selCId; // Defer unlock - don't change appearance mid-game
    showN(t("unlT"), t("c_"+chInfo.id+"_sn") + t("unlN"), 4000);
    for(let k=0;k<30;k++) confetti.push({x:cv.width/2,y:cv.height/2,sz:6,sx:(Math.random()-.5)*15,sy:(Math.random()-.5)*15,c:"#ffff33",r:0,rs:10});
    playG();
    msnHudFadeOut=90; // Start 1.5s fade-out animation
  }
  
  const d=DS[diff];
  let isShaking = shakeT>0;
  if(isShaking){cx.save();cx.translate((Math.random()-.5)*8,(Math.random()-.5)*8);shakeT--;}
  
  drawBG(); hI(); hT(); player.x=Math.max(0,Math.min(cv.width-player.size,player.x));
  
  // Ability tick
  if(abilTimer>0){abilTimer--; if(abilTimer<=0)curAbilityEff=null;}
  
  // --- DYNAMIC DIFFICULTY & SPEED ---
  let sec = frame / 60;
  let timeMult = 0.5;
  if(sec > 5) timeMult = 0.5 + Math.min((sec - 5) / 25, 1) * 0.8;
  
  let levelBaseSpd = 2.0 + (currentLevel - 1) * 0.33;
  let levelBaseOr = 65 - (currentLevel - 1) * 3.5;
  
  let perfMult = 1 + Math.max(0, (multi - 1)) * 0.02;
  let diffMult = diff === 'easy' ? 0.8 : (diff === 'hard' ? 1.2 : 1.0);
  
  spd = Math.min(levelBaseSpd * timeMult * perfMult * diffMult, 9.5);
  let finalOr = Math.max(diff==='hard'?7:12, levelBaseOr / (timeMult * perfMult * (diff==='hard'?1.8:diffMult)));
  // ----------------------------------

  let baseSpd = spd;
  let obsSpd = spd * (curAbilityEff==="slow"||curAbilityEff==="scare"||curAbilityEff==="glitch_bomb"?0.3:(curAbilityEff==="freeze"?0:1));

  // Spawns
  if(curAbilityEff==="shuriken" && frame%15===0) { shurikens.push({x:player.x+player.size/2, y:player.y, sp:-12, rot:0}); }
  if(curAbilityEff==="arrow_burst" && frame%30===0) {
    const numArrows = 8;
    for(let i=0; i<numArrows; i++) {
      const angle = (Math.PI * 2 / numArrows) * i;
      arrowProjs.push({
        x: player.x + player.size / 2,
        y: player.y + player.size / 2,
        vx: Math.cos(angle) * 12,
        vy: Math.sin(angle) * 12,
        angle: angle
      });
    }
  }
  obsT++; coinT++; boostSpT++;
  if(obsT>finalOr * (curAbilityEff==="slow"||curAbilityEff==="scare"||curAbilityEff==="glitch_bomb"?1.5:1)){spawnObs();obsT=0;}
  if(coinT>d.cr){spawnCoin();coinT=0;}
  if(boostSpT>900){spawnBoost();boostSpT=0;} // ~15s

  updateBoss(); drawBoss();
  updateUniWeapon();
  drawShurikens(); drawArrows(); drawFloatingTexts();
  drawPlayer(); 
  if (spawnEffectTimer > 0) {
    let pct = (45 - spawnEffectTimer) / 45;
    cx.save();
    cx.strokeStyle = `rgba(0, 242, 255, ${1 - pct})`;
    cx.lineWidth = 4;
    cx.shadowColor = "#00f2ff";
    cx.shadowBlur = 15;
    cx.beginPath();
    cx.arc(player.x + player.size/2, player.y + player.size/2, player.size * (1 + pct * 2.5), 0, Math.PI*2);
    cx.stroke();
    cx.restore();
    spawnEffectTimer--;
  }  
  // Boosts logic
  for(let i=boosts.length-1;i>=0;i--){
    let b=boosts[i]; b.y+=b.sp + baseSpd*0.5; // Unaffected by slow-mo literally
    if(player.x<b.x+b.w&&player.x+player.size>b.x&&player.y<b.y+b.h&&player.y+player.size>b.y){
      activeBoosts[b.type]=480; // ~8s
      boosts.splice(i,1); playG(); continue;
    }
    if(b.y>cv.height)boosts.splice(i,1);
    else {
      cx.shadowColor="#ffff33";cx.shadowBlur=16;cx.fillStyle="rgba(0,0,0,.5)";cx.beginPath();cx.arc(b.x+b.w/2,b.y+b.h/2,b.w/2,0,Math.PI*2);cx.fill();
      cx.shadowBlur=0;cx.fillStyle="#fff";cx.font="18px Arial";cx.textAlign="center";cx.textBaseline="middle";cx.fillText(b.emoji,b.x+b.w/2,b.y+b.h/2);
    }
  }
  for(let k in activeBoosts) {if(activeBoosts[k]>0) activeBoosts[k]--;}
  
  // Boost HUD Update
  let hD="";
  if(activeBoosts.magnet>0)hD+='<div class="boost-pill">🧲 '+Math.ceil(activeBoosts.magnet/60)+'s</div>';
  if(activeBoosts.shield>0)hD+='<div class="boost-pill">🛡️ '+Math.ceil(activeBoosts.shield/60)+'s</div>';
  if(activeBoosts.x2>0)hD+='<div class="boost-pill">⚡ '+Math.ceil(activeBoosts.x2/60)+'s</div>';
  if(abilTimer>0)hD+='<div class="boost-pill" style="border-color:#ffff33">✨ '+Math.ceil(abilTimer/60)+'s</div>';
  if(uniWeaponActive)hD+='<div class="boost-pill" style="border-color:#38bdf8">🔫 '+Math.ceil(uniWeaponTimer/60)+'s</div>';

  document.getElementById("boostHud").innerHTML=hD;

  // Coins
  for(let i=coins.length-1;i>=0;i--){
    let c=coins[i]; c.y+=c.sp + baseSpd*0.6; // Not slowed by slow-mo ability
    let isMagn = activeBoosts.magnet>0 || curAbilityEff==="magn" || curAbilityEff==="claw_storm";
    if(isMagn){let dx=(player.x+player.size/2)-(c.x+c.w/2),dy=(player.y+player.size/2)-(c.y+c.h/2),dst=Math.sqrt(dx*dx+dy*dy);
    if(dst<200&&dst>0){c.x+=dx/dst*6;c.y+=dy/dst*6;}}
    if(player.x<c.x+c.w&&player.x+player.size>c.x&&player.y<c.y+c.h&&player.y+player.size>c.y){
      let snowMult=(snowActive&&currentLevel===9&&selCId==='iceking')?2:1;
      let add=(activeBoosts.x2>0?2:1)*getSkinMult()*snowMult; coinCt+=add; gold+=add;
      localStorage.setItem("gold",gold); coins.splice(i,1); if(sndOn)playCS(); continue;
    }
    if(c.y>cv.height)coins.splice(i,1);
  }
  drawCoins();

  // Obstacles
  for(let i=obs.length-1;i>=0;i--){
    let o=obs[i]; 
    if(curAbilityEff==="laser" || curAbilityEff==="claw_storm"){
      let lx=player.x+player.size/2;
      let w = curAbilityEff==="claw_storm" ? 60 : 8;
      if(o.x<lx+w&&o.x+o.size>lx-w&&o.y+o.size>0&&o.y<player.y){
        obs.splice(i,1); let pVal=10*(selCId==='robot'?2:1)*getSkinMult(); score+=pVal; addAbilEnergy(pVal); playCS(); continue;
      }
    }
    o.y+=obsSpd; o.rot+=o.rs * (curAbilityEff==="scare"||curAbilityEff==="slow"||curAbilityEff==="glitch_bomb"?0.3:(curAbilityEff==="freeze"?0:1)); drawObs(o);
    
    if(curAbilityEff==="freeze") {
      cx.save(); cx.fillStyle="rgba(165,243,252,0.4)"; cx.strokeStyle="#a5f3fc"; cx.lineWidth=2;
      cx.fillRect(o.x-4, o.y-4, o.size+8, o.size+8); cx.strokeRect(o.x-4, o.y-4, o.size+8, o.size+8); cx.restore();
    }

    let hit = player.x<o.x+o.size&&player.x+player.size>o.x&&player.y<o.y+o.size&&player.y+player.size>o.y;
    
    if(hit) {
      if(curAbilityEff==="freeze") {
        obs.splice(i,1); shakeT=5; gold+=20; localStorage.setItem("gold",gold);
        floatingTexts.push({x:player.x+20, y:player.y-10, text:"+20 💰", life:60}); playCS();
        for(let k=0;k<12;k++) confetti.push({x:o.x+o.size/2, y:o.y+o.size/2, sz:6, sx:(Math.random()-.5)*10, sy:(Math.random()-.5)*10, c:"#a5f3fc", r:0, rs:0});
        continue;
      }
      if(curAbilityEff==="laser" || curAbilityEff==="bubbles" || curAbilityEff==="arrow_burst" || curAbilityEff==="glitch_bomb" || curAbilityEff==="holy_burst" || curAbilityEff==="lion_roar" || curAbilityEff==="scare_explode" || curAbilityEff==="scare"){
        obs.splice(i,1); let pVal=10*(selCId==='robot'?2:1)*getSkinMult(); score+=pVal; addAbilEnergy(pVal); playCS(); continue;
      }
      if(curAbilityEff==="inv" || activeBoosts.shield>0){
        activeBoosts.shield=0; obs.splice(i,1); shakeT=5; continue;
      }
      triggerGameOverCheck(); break;

    }
    if(o.y>cv.height){
      obs.splice(i,1); combo++;
      if(combo%5===0){multi++;comboT=60;}
      let scGained = 1*(selCId==='robot'?2:1)*(activeBoosts.x2>0?2:1)*getSkinMult();
      score += scGained;
      addAbilEnergy(scGained);
    }
  }

  if(comboT>0){
    let sc=1+.3*Math.sin(comboT*.2); cx.save(); cx.translate(cv.width/2,cv.height/2); cx.scale(sc,sc);
    cx.fillStyle="rgba(250,204,21,"+(comboT/60)+")"; cx.font="bold 42px 'Outfit',Arial"; cx.textAlign="center";
    cx.fillText("🔥 COMBO x"+multi,0,0); cx.restore(); comboT--;
  }

  if(spd<d.ms)spd+=d.si;
  let hudHTML = "⭐ "+score+" &nbsp;|&nbsp; 🔥 x"+multi+" &nbsp;|&nbsp; 🪙 "+coinCt+" &nbsp;|&nbsp; 💰 "+gold;
  const msnCh = chars.find(c=>c.id===selCId)||chars[0];
  if(!unlockedSkins.includes(selCId) && !pendingSkinUnlock) {
    hudHTML += ' &nbsp;|&nbsp; <span style="color:#ffff33;font-weight:700">📜 '+coinCt+'/'+msnCh.skinReq+'</span>';
  } else if(msnHudFadeOut>0) {
    let opacity = msnHudFadeOut/90;
    let scale = 1 + (1-opacity)*0.5;
    hudHTML += ' &nbsp;|&nbsp; <span style="display:inline-block;color:#4ade80;font-weight:700;opacity:'+opacity.toFixed(2)+';transform:scale('+scale.toFixed(2)+');transition:none">✅ '+t("msnD")+'</span>';
    msnHudFadeOut--;
  }
  document.getElementById("ui").innerHTML = hudHTML;
  
  drawConf(); 
  drawBubbles();
  if(whiteFlash>0){
    cx.fillStyle = `rgba(255,255,255,${whiteFlash/30})`;
    cx.fillRect(0,0,cv.width,cv.height);
    whiteFlash--;
  }
  if(isShaking)cx.restore();
  // ── Level system updates ──
  if(score - lastXPScore >= 40){
    let gainedXP = Math.floor((score - lastXPScore) / 40);
    xp += gainedXP;
    lastXPScore += gainedXP * 40;
    localStorage.setItem('xp', xp);
    updateXPBar(); 
    checkLevelUp();
  }
  if(currentLevel===1) updateGoldenCups();
  if(currentLevel>=2) updateDiamondDrops();
  if(currentLevel===9&&selCId==='iceking'&&!snowActive&&!snowTimer) activateSnow();
  if(snowActive) updateSnow();
  if(currentLevel===5) updateL5Boss();
  else if (l5Boss.visible) { // Cleanup if level changed and boss still there
    l5Boss.dying = true;
    l5Boss.dyingT = 40; // Short fade out
    l5Boss.active = false;
  }
  // Portal update moved to start of update() for robustness when paused
  // if(portalActive) updatePortal();
  frame++;
}

// ═══ SUB-RENDERS ═══
function drawPlayer(){
  let wb=Math.sin(frame*.15)*3,px=player.x,py=player.y+wb;
  const ch=chars.find(c=>c.id===selCId)||chars[0];
  const isSkinUnl = unlockedSkins.includes(selCId) && activeSkins[selCId]==='skin';
  cx.save(); cx.shadowColor=(curAbilityEff==="inv"||activeBoosts.shield>0||curAbilityEff==="arrow_burst")?"#ffff33":"rgba(167,139,250,.4)";
  cx.shadowBlur=(curAbilityEff||activeBoosts.shield>0)?30:18;
  if(curAbilityEff==="inv"||activeBoosts.shield>0||curAbilityEff==="arrow_burst"){
    cx.fillStyle="rgba(250,204,21,.3)"; cx.beginPath(); cx.arc(px+player.size/2,py+player.size/2,player.size*.8,0,Math.PI*2); cx.fill();
  }
  if(curAbilityEff==="laser"){
    cx.fillStyle="#ef4444"; cx.shadowColor="#ef4444"; cx.shadowBlur=20;
    cx.fillRect(px+player.size/2-4,0,8,py);
  }
  if(curAbilityEff==="claw_storm"){
    cx.fillStyle="rgba(236,72,153,0.2)"; cx.shadowColor="#ec4899"; cx.shadowBlur=20;
    cx.fillRect(px+player.size/2-60,0,120,py);
    cx.fillStyle="rgba(236,72,153,0.6)";
    for(let i=0; i<3; i++){
       let wY = (frame*8 + i*(py/3)) % py;
       cx.fillRect(px+player.size/2-60, py-wY, 120, 15);
    }
  }
  ch.draw(cx,px,py,player.size, isSkinUnl); cx.restore();
}
function drawCoins(){
  coins.forEach(c=>{
    let cx2=c.x+c.w/2,cy=c.y+c.h/2,r=c.w/2;
    cx.save();cx.shadowColor="#ffff33";cx.shadowBlur=12;cx.beginPath();cx.arc(cx2,cy,r,0,Math.PI*2);cx.fillStyle="#ffff33";cx.fill();cx.restore();
    cx.beginPath();cx.arc(cx2-2,cy-2,r*.5,0,Math.PI*2);cx.fillStyle="rgba(255,255,255,.35)";cx.fill();
  });
}
function drawObs_FreeMode(o){
  const cx2=o.x+o.size/2,cy=o.y+o.size/2,r=o.size/2;
  cx.translate(cx2,cy);cx.rotate(o.rot*Math.PI/180);
  if(o.type==='cube'){
    cx.shadowColor='hsl('+o.hue+',100%,60%)';cx.shadowBlur=15;
    cx.fillStyle='hsl('+o.hue+',80%,50%)';
    cx.fillRect(-r,-r,r*2,r*2);
    cx.fillStyle='hsla(0,0%,100%,.3)';
    cx.fillRect(-r,-r,r*2,r*.4);
    cx.strokeStyle='hsl('+o.hue+',100%,80%)';cx.lineWidth=2;
    cx.strokeRect(-r,-r,r*2,r*2);
  } else if(o.type==='spaceship'){
    cx.shadowColor='#eab308';cx.shadowBlur=15;
    cx.fillStyle='#475569';
    cx.beginPath();cx.moveTo(0,-r);cx.lineTo(r,r);cx.lineTo(0,r*.5);cx.lineTo(-r,r);cx.closePath();cx.fill();
    cx.fillStyle='#38bdf8';
    cx.beginPath();cx.arc(0,0,r*.3,0,Math.PI*2);cx.fill();
    cx.fillStyle='#ef4444';
    cx.beginPath();cx.moveTo(-r*.5,r*.8);cx.lineTo(0,r*1.4);cx.lineTo(r*.5,r*.8);cx.closePath();cx.fill();
  }
}
function drawObs(o){
  cx.save();
  if(isFreeMode) {
    drawObs_FreeMode(o);
    cx.restore();
    return;
  }
  switch(currentLevel){
    case 1: drawObs1(o); break;
    case 2: drawObs2(o); break;
    case 3: drawObs3(o); break;
    case 4: drawObs4(o); break;
    case 5: drawObs5(o); break;
    case 6: drawObs6(o); break;
    case 7: drawObs7(o); break;
    case 8: drawObsEmoji8(o); break;
    case 9: drawObs9(o); break;
    case 10: drawObs10(o); break;
    default:
      let cx2=o.x+o.size/2,cy=o.y+o.size/2; cx.translate(cx2,cy); cx.rotate(o.rot*Math.PI/180);
      cx.shadowColor='hsl('+o.hue+',80%,55%)'; cx.shadowBlur=12; cx.fillStyle='hsl('+o.hue+',65%,55%)'; cx.fillRect(-o.size/2,-o.size/2,o.size,o.size);
      cx.fillStyle='hsla(0,0%,100%,.2)'; cx.fillRect(-o.size/2,-o.size/2,o.size,o.size/3);
  }
  cx.restore();
}

function applyPendingSkinUnlock(){
  if(pendingSkinUnlock){
    if(!unlockedSkins.includes(pendingSkinUnlock)){
      unlockedSkins.push(pendingSkinUnlock);
      activeSkins[pendingSkinUnlock]='base'; // Don't auto-apply skin
      localStorage.setItem('unlockedSkins',JSON.stringify(unlockedSkins));
      localStorage.setItem('activeSkins',JSON.stringify(activeSkins));
    }
    pendingSkinUnlock=null;
  }
}

function endG(){
  applyPendingSkinUnlock();
  running=false; paused=false; combo=0; comboT=0; multi=1; shakeT=15;
  
  // Hide level-up effects if they were active
  portalActive=false; 
  document.getElementById('portalOverlay').classList.remove('active');
  document.getElementById('levelNotif').classList.remove('show');

  document.getElementById("pauseBtn").classList.remove("show"); 
  document.getElementById("boostHud").classList.remove("show"); 
  document.getElementById("abilBtn").classList.remove("show");
  document.getElementById("levelHudTop").classList.remove("show");
  document.getElementById("diamondHud").classList.remove("show");
  document.getElementById("xpBarWrap").classList.remove("show");
  if(sndOn){burnSnd.currentTime=0;burnSnd.play().catch(()=>{});}
  document.getElementById("funMsg").innerText=t("funny")||"Düştün!"; document.getElementById("ls").innerText=score; document.getElementById("gD").innerText=gold;
  if(score>hiScore){
    hiScore=score;localStorage.setItem("hiScore",hiScore);document.getElementById("recMsg").innerText=t("newR");spawnConf();
    if(cgsdk) {
      try { cgsdk.game.happytime(); } catch(e){}
    }
  }else{document.getElementById("recMsg").innerText="";}
  
  // Always submit score to leaderboard
  if(cgsdk) {
    try { cgsdk.leaderboard.submitScore(leaderboardId, score); } catch(e){}
  }

  document.getElementById("hs").innerText=hiScore;
  setTimeout(()=>{document.getElementById("menuOv").classList.remove("hidden");document.getElementById("ui").classList.remove("show");document.getElementById("authContainer").style.display="flex";updateMenuDiamonds();renderShop();},50);
}

// ═══ INIT ═══
// ═══ SDK MODULE LISTENERS & ROBUSTNESS ═══
let listenersAttached = false;
function attachSDKListeners() {
  if(listenersAttached) return;
  
  // 1. Leaderboard Button
  const lbBtn = document.getElementById("leadBtn");
  if(lbBtn) {
    lbBtn.addEventListener("click", () => {
      console.log("Leaderboard button clicked!");
      const sdk = cgsdk || (window.CrazyGames && window.CrazyGames.SDK);
      if(sdk && sdk.leaderboard) {
        try { sdk.leaderboard.show(leaderboardId); } 
        catch(e){ alert("Leaderboard Show Error: " + e.message); }
      } else {
        alert(!sdk ? "CrazyGames SDK not loaded yet." : "Leaderboard module not available.");
      }
    });
  }

  // 2. Auth/Login Button
  const aBtn = document.getElementById("authBtn");
  if(aBtn) {
    aBtn.addEventListener("click", async () => {
      console.log("Auth button clicked!");
      const sdk = cgsdk || (window.CrazyGames && window.CrazyGames.SDK);
      if(sdk && sdk.user) {
        if(cgUser) return;
        try {
          await sdk.user.showAuthPrompt();
        } catch(e){
          if(e.code === 'userAlreadySignedIn') {
            cgUser = await sdk.user.getUser();
            updateAuthUI();
          } else if(e.code !== 'userCancelled') {
            alert("Auth Error: " + e.message);
          }
        }
      } else {
        alert(!sdk ? "CrazyGames SDK not loaded yet." : "Auth module not available.");
      }
    });
  }
  
  if(lbBtn || aBtn) listenersAttached = true;
}

// Ensure listeners are attached as early as possible and confirmed on load
attachSDKListeners();
window.addEventListener('load', attachSDKListeners);
window.addEventListener('DOMContentLoaded', attachSDKListeners);

applyLang(); renderShop(); createStars(); update();

// ════════════════════════════════════════════════════════════
//  LEVEL SYSTEM FUNCTIONS
// ════════════════════════════════════════════════════════════

function updateXPBar(){
  if(isFreeMode){
    document.getElementById('xpLevelBadge').textContent=t('freeBadge');
    document.getElementById('xpBarInner').style.width='100%';
    document.getElementById('xpText').textContent=t('infinite');
    return;
  }
  const xpInLevel = Math.max(0, xp - (currentLevel-1)*50);
  const pct = Math.min(100,(xpInLevel/50)*100);
  document.getElementById('xpLevelBadge').textContent='LV '+currentLevel;
  document.getElementById('xpBarInner').style.width=pct+'%';
  document.getElementById('xpText').textContent=xpInLevel+' / 50 XP';
}

let isCelebrating = false;
let celebAnim = null;

function showCelebrationPanel() {
  running = false; paused = true; isCelebrating = true;
  document.getElementById("celebOv").classList.add("show");
  if(sndOn){ playLevelUpSound(); setTimeout(playLevelUpSound, 600); }
  
  let cvConf = document.getElementById("celebConfCanvas");
  let cxConf = cvConf.getContext("2d");
  cvConf.width = window.innerWidth;
  cvConf.height = window.innerHeight;
  let conf = [];
  for(let i=0; i<150; i++) {
    conf.push({
      x: Math.random()*cvConf.width, y: -20-Math.random()*cvConf.height,
      sz: 5+Math.random()*10, sx: -3+Math.random()*6, sy: 3+Math.random()*5,
      c: 'hsl('+Math.random()*360+',100%,60%)', r: Math.random()*360, rs: -10+Math.random()*20
    });
  }
  
  function animC() {
    celebAnim = requestAnimationFrame(animC);
    cxConf.clearRect(0,0,cvConf.width,cvConf.height);
    for(let i=conf.length-1; i>=0; i--) {
      let c=conf[i];
      cxConf.save(); cxConf.translate(c.x,c.y); cxConf.rotate(c.r*Math.PI/180);
      cxConf.fillStyle=c.c; cxConf.fillRect(-c.sz/2,-c.sz/2,c.sz,c.sz); cxConf.restore();
      c.x+=c.sx; c.y+=c.sy; c.r+=c.rs;
      if(c.y > cvConf.height) { c.y = -20; c.x = Math.random()*cvConf.width; }
    }
  }
  animC();
  
  document.getElementById("celebOkBtn").onclick = () => {
    cancelAnimationFrame(celebAnim);
    document.getElementById("celebOv").classList.remove("show");
    isCelebrating = false;
    
    // switch to free mode automatically
    isFreeMode = true;
    document.getElementById("modeTg").classList.remove("on");
    const lblL = document.getElementById("lblLevelMode");
    const lblF = document.getElementById("lblFreeMode");
    lblL.style.color="rgba(255,255,255,0.4)"; lblL.style.textShadow="none";
    lblF.style.color="#7c3aed"; lblF.style.textShadow="0 0 8px rgba(124,58,237,0.8)";
    
    endG(); // back to main menu
    document.getElementById("funMsg").innerText = ""; // clear death text
  };
}

function checkLevelUp(){
  if(isFreeMode) return;
  while(xp >= currentLevel*50 && currentLevel<10){
    currentLevel++;
    localStorage.setItem('currentLevel', currentLevel);
    resetLevelExtras();
    playLevelUpSound();
    triggerPortalEffect(()=>{
      showLevelBanner(currentLevel);
      updateLevelHudTop();
      if(currentLevel>=2) document.getElementById('diamondHud').classList.add('show');
      if(currentLevel===9 && selCId==='iceking') activateSnow();
    });
    updateXPBar();
  }
  
  if(currentLevel === 10 && xp >= 500 && !isCelebrating && !localStorage.getItem('completed10')) {
    localStorage.setItem('completed10', 'true');
    showCelebrationPanel();
  }
}

function resetLevelExtras(){
  goldenCups=[]; diamondDrops=[]; goldenCupT=0; diamondDropT=0;
  snowflakes=[]; snowActive=false; snowTimer=0;
  spaceWeapon=null; playerHasWeapon=false; weaponLasers=[];
  
  // Cleanup boss if it was active
  if (l5Boss.visible && !l5Boss.dying) {
    killL5Boss(true); // silent death for level transition
  } else {
    l5Boss={active:false,hp:8,maxHp:8,x:0,y:-300,visible:false,dying:false,dyingT:0,shootT:0,projs:[]};
  }
}

function triggerPortalEffect(cb){
  const pc=document.getElementById('portalCanvas');
  pc.width=cv.width; pc.height=cv.height;
  portalActive=true; portalFrame=0; portalCB=cb;
  document.getElementById('portalOverlay').classList.add('active');
}

function updatePortal(){
  const pc=document.getElementById('portalCanvas');
  const pctx=pc.getContext('2d');
  pctx.clearRect(0,0,pc.width,pc.height);
  const cx2=pc.width/2, cy2=pc.height/2, t=portalFrame;
  const alpha=t<30?t/30:(t<60?1:(t<90?(90-t)/30:0));
  pctx.fillStyle=`rgba(0,0,10,${alpha*0.92})`;
  pctx.fillRect(0,0,pc.width,pc.height);
  for(let i=0;i<7;i++){
    const r=30+i*55+Math.sin(t*0.08+i)*15;
    const hue=(t*4+i*52)%360;
    const a=Math.max(0,1-Math.abs(t-45)/45);
    pctx.save(); pctx.translate(cx2,cy2);
    pctx.rotate((t*0.09+i*Math.PI/3.5)*(i%2===0?1:-1));
    pctx.strokeStyle=`hsla(${hue},100%,65%,${a})`;
    pctx.lineWidth=2.5+i*0.4;
    pctx.shadowColor=`hsl(${hue},100%,65%)`; pctx.shadowBlur=18;
    pctx.beginPath(); pctx.arc(0,0,r,0,Math.PI*1.75); pctx.stroke();
    pctx.restore();
  }
  if(t>5&&t<80){
    const glA=t<45?(t-5)/40:(80-t)/35;
    const g=pctx.createRadialGradient(cx2,cy2,0,cx2,cy2,180);
    g.addColorStop(0,`rgba(180,80,255,${glA*0.7})`);
    g.addColorStop(0.5,`rgba(80,40,200,${glA*0.25})`);
    g.addColorStop(1,'transparent');
    pctx.fillStyle=g; pctx.beginPath(); pctx.arc(cx2,cy2,180,0,Math.PI*2); pctx.fill();
  }
  // Stars flying through portal
  for(let i=0;i<12;i++){
    const a=(t*0.15+i*Math.PI/6)%(Math.PI*2);
    const r=80+Math.sin(t*0.12+i)*40;
    const sx=cx2+Math.cos(a)*r, sy=cy2+Math.sin(a)*r;
    const sa=Math.max(0,Math.sin(t*0.08+i));
    pctx.fillStyle=`rgba(255,255,255,${sa*0.7})`;
    pctx.beginPath(); pctx.arc(sx,sy,2+i%3,0,Math.PI*2); pctx.fill();
  }
  portalFrame++;
  if(portalFrame>=90){
    portalActive=false;
    document.getElementById('portalOverlay').classList.remove('active');
    if(portalCB){portalCB();portalCB=null;}
  }
}

const LEVEL_ICONS=['','🎪','🪐','🌸','🌌','☄️','🕳️','🚀','💀','🧊','💻'];

const levelHudTop = document.createElement('div');
levelHudTop.id = 'levelHudTop';
document.body.appendChild(levelHudTop);

const styleLvl = document.createElement('style');
styleLvl.innerHTML = `
#levelHudTop {
  position:absolute; top:45px; left:14px;
  background:rgba(0,0,0,0.5); backdrop-filter:blur(8px);
  border:1px solid rgba(250,204,21,0.3); border-radius:12px;
  padding:5px 12px; font-size:12px; font-weight:800; color:#fff;
  z-index:12; opacity:0; pointer-events:none; text-shadow: 0 1px 3px rgba(0,0,0,0.8);
  transition: opacity 0.4s, transform 0.3s;
}
#levelHudTop.show {
  opacity:1; animation: levelPulse 2s infinite;
}
@keyframes levelPulse {
  0%, 100% { box-shadow: 0 0 8px rgba(250,204,21,0.3); border-color: rgba(250,204,21,0.3); transform: scale(1); }
  50% { box-shadow: 0 0 18px rgba(250,204,21,0.7); border-color: rgba(250,204,21,0.7); transform: scale(1.02); }
}
`;
document.head.appendChild(styleLvl);

function updateLevelHudTop() {
  levelHudTop.innerHTML = (LEVEL_ICONS[currentLevel]||'🌟') + ' ' + (t('l'+currentLevel)||('Level '+currentLevel));
}

function showLevelBanner(level){
  const el=document.getElementById('levelNotif');
  document.getElementById('lnIcon').textContent=LEVEL_ICONS[level]||'🌟';
  document.getElementById('lnTitle').textContent=(t('lNew')||'Yeni Level: ') + (t('l'+level)||('Level '+level));
  document.getElementById('lnSub').textContent='Level '+level+(t('lSt')||' başladı!');
  el.classList.add('show');
  setTimeout(()=>el.classList.remove('show'),4500);
}

function playLevelUpSound(){
  if(!sndOn)return;
  try{
    [523,659,784,1047].forEach((freq,i)=>{
      const o=aC.createOscillator(),g=aC.createGain();
      o.type='sine'; o.frequency.setValueAtTime(freq,aC.currentTime+i*0.1);
      g.gain.setValueAtTime(0,aC.currentTime+i*0.1);
      g.gain.linearRampToValueAtTime(0.12,aC.currentTime+i*0.1+0.06);
      g.gain.exponentialRampToValueAtTime(0.001,aC.currentTime+i*0.1+0.55);
      o.connect(g);g.connect(aC.destination);
      o.start(aC.currentTime+i*0.1); o.stop(aC.currentTime+i*0.1+0.6);
    });
    const b=aC.createOscillator(),bg=aC.createGain();
    b.type='triangle'; b.frequency.setValueAtTime(130,aC.currentTime);
    bg.gain.setValueAtTime(0.18,aC.currentTime);
    bg.gain.exponentialRampToValueAtTime(0.001,aC.currentTime+0.9);
    b.connect(bg);bg.connect(aC.destination);b.start();b.stop(aC.currentTime+0.9);
  }catch(e){}
}

function playL5BossDeathSound(){
  if(!sndOn)return;
  try{
    // Explosion noise
    const buf=aC.createBuffer(1,aC.sampleRate*0.8,aC.sampleRate);
    const d=buf.getChannelData(0);
    for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,0.4);
    const src=aC.createBufferSource(); src.buffer=buf;
    const filt=aC.createBiquadFilter(); filt.type='lowpass'; filt.frequency.value=380;
    const g=aC.createGain(); g.gain.setValueAtTime(0.5,aC.currentTime); g.gain.exponentialRampToValueAtTime(0.001,aC.currentTime+0.8);
    src.connect(filt); filt.connect(g); g.connect(aC.destination); src.start();
    // Alien scream
    const o=aC.createOscillator(),og=aC.createGain();
    o.type='sawtooth'; o.frequency.setValueAtTime(820,aC.currentTime);
    o.frequency.exponentialRampToValueAtTime(180,aC.currentTime+1.3);
    og.gain.setValueAtTime(0.15,aC.currentTime); og.gain.exponentialRampToValueAtTime(0.001,aC.currentTime+1.3);
    o.connect(og);og.connect(aC.destination);o.start();o.stop(aC.currentTime+1.3);
  }catch(e){}
}

// ════════════════════════════════════════════════════════════
//  LEVEL 1 — GOLDEN CUPS
// ════════════════════════════════════════════════════════════

function updateGoldenCups(){
  if(currentLevel!==1){goldenCups=[];return;}
  goldenCupT++;
  if(goldenCupT>200+Math.random()*220){
    goldenCups.push({x:Math.random()*(cv.width-44),y:-50,w:44,h:44,sp:1.8+Math.random()*1.5,glow:0,glowD:1});
    goldenCupT=0;
  }
  for(let i=goldenCups.length-1;i>=0;i--){
    const cup=goldenCups[i];
    cup.y+=cup.sp+spd*0.25;
    cup.glow+=cup.glowD*0.07;
    if(cup.glow>=1||cup.glow<=0) cup.glowD*=-1;
    cx.save();
    cx.shadowColor='#ffff33'; cx.shadowBlur=12+cup.glow*22;
    cx.font='40px Arial'; cx.textAlign='center'; cx.textBaseline='middle';
    cx.fillText('🏆',cup.x+cup.w/2,cup.y+cup.h/2);
    // Sparkle particles
    if(Math.random()<0.15){
      const spx=cup.x+cup.w/2+(Math.random()-.5)*30;
      const spy=cup.y+(Math.random()-.5)*10;
      confetti.push({x:spx,y:spy,sz:3,sx:(Math.random()-.5)*3,sy:-1-Math.random()*2,c:'#ffff33',r:0,rs:8});
    }
    cx.restore();
    if(player&&player.x<cup.x+cup.w&&player.x+player.size>cup.x&&player.y<cup.y+cup.h&&player.y+player.size>cup.y){
      gold+=20; coinCt+=20; localStorage.setItem('gold',gold);
      document.getElementById('gD').innerText=gold;
      floatingTexts.push({x:cup.x+cup.w/2,y:cup.y,text:'+20 💰',life:80});
      for(let k=0;k<14;k++) confetti.push({x:cup.x+cup.w/2,y:cup.y+cup.h/2,sz:5,sx:(Math.random()-.5)*12,sy:(Math.random()-.5)*12,c:'#ffff33',r:0,rs:9});
      if(sndOn)playCS();
      goldenCups.splice(i,1); continue;
    }
    if(cup.y>cv.height) goldenCups.splice(i,1);
  }
}

// ════════════════════════════════════════════════════════════
//  DIAMOND DROPS (Level 2+)
// ════════════════════════════════════════════════════════════

function updateDiamondDrops(){
  if(currentLevel<2){diamondDrops=[];return;}
  diamondDropT++;
  if(diamondDropT>280+Math.random()*280){
    diamondDrops.push({x:Math.random()*(cv.width-32),y:-40,w:30,h:30,sp:1.8+Math.random()*1.8,glow:Math.random()*Math.PI*2});
    diamondDropT=0;
  }
  for(let i=diamondDrops.length-1;i>=0;i--){
    const dm=diamondDrops[i];
    dm.y+=dm.sp+spd*0.18;
    dm.glow+=0.06;
    cx.save();
    cx.shadowColor='#60a5fa'; cx.shadowBlur=8+Math.sin(dm.glow)*10;
    cx.font='26px Arial'; cx.textAlign='center'; cx.textBaseline='middle';
    cx.fillText('💎',dm.x+dm.w/2,dm.y+dm.h/2);
    cx.restore();
    if(player&&player.x<dm.x+dm.w&&player.x+player.size>dm.x&&player.y<dm.y+dm.h&&player.y+player.size>dm.y){
      const dAdd=getSkinMult(); diamonds+=dAdd; localStorage.setItem('diamonds',diamonds);
      document.getElementById('diamondCount').textContent=diamonds;
      floatingTexts.push({x:dm.x+dm.w/2,y:dm.y,text:'+'+(dAdd>1?dAdd+' ':'')+'💎',life:80});
      for(let k=0;k<8;k++) confetti.push({x:dm.x+dm.w/2,y:dm.y+dm.h/2,sz:4,sx:(Math.random()-.5)*9,sy:(Math.random()-.5)*9,c:'#60a5fa',r:0,rs:9});
      if(sndOn)playCS();
      diamondDrops.splice(i,1); continue;
    }
    if(dm.y>cv.height) diamondDrops.splice(i,1);
  }
}

// ════════════════════════════════════════════════════════════
//  LEVEL 5 — ASTEROID ANA GEMİSİ BOSS
// ════════════════════════════════════════════════════════════

function updateL5Boss(){
  if(!l5Boss.visible && !l5Boss.dying && currentLevel===5){
    l5Boss.visible=true; l5Boss.active=true;
    l5Boss.x=cv.width/2; l5Boss.y=-250;
    l5Boss.hp=l5Boss.maxHp;
    showN(t('l5Warn1'),t('l5Warn2'),3500);
    // Immediate weapon drop
    if(!spaceWeapon && !playerHasWeapon){
      spaceWeapon={x:cv.width*0.5,y:-50,w:38,h:38,sp:2,glow:0};
    }
  }
  if(!l5Boss.visible) return;
  if(l5Boss.dying){
    l5Boss.dyingT--;
    if(Math.random()<0.5){
      for(let k=0;k<3;k++) confetti.push({
        x:l5Boss.x+(Math.random()-.5)*110,y:l5Boss.y+(Math.random()-.5)*60,
        sz:5+Math.random()*9,sx:(Math.random()-.5)*14,sy:(Math.random()-.5)*14,
        c:Math.random()<0.5?'#f97316':'#ef4444',r:0,rs:12
      });
    }
    if(l5Boss.dyingT<=0){l5Boss.visible=false;l5Boss.dying=false;l5Boss.projs=[];}
    drawL5Boss(); return;
  }
  if(l5Boss.y<90) l5Boss.y+=1.8;
  l5Boss.x+=(player.x+player.size/2-l5Boss.x)*0.015;
  if(l5Boss.y>=0 && (curAbilityEff==="laser" || curAbilityEff==="claw_storm")){
    let lx = player.x + player.size/2;
    let w = curAbilityEff==="claw_storm" ? 60 : 8;
    if(l5Boss.x - 70 < lx + w && l5Boss.x + 70 > lx - w && l5Boss.y < player.y) {
      if(frame % 30 === 0) {
        damageL5Boss(1);
      }
    }
  }
  l5Boss.shootT++;
  let l5rt = diff==='hard'?8:15; // MUCH FASTER SHOOTING
  if(l5Boss.shootT>l5rt&&l5Boss.y>=70){
    l5Boss.projs.push({x:l5Boss.x-20,y:l5Boss.y+50,sp:(4+Math.random()*4)*(diff==='hard'?1.2:1)});
    l5Boss.projs.push({x:l5Boss.x+20,y:l5Boss.y+50,sp:(4+Math.random()*4)*(diff==='hard'?1.2:1)});
    l5Boss.shootT=0;
    if(sndOn && Math.random() < 0.2) playCS(); // Subtle sound for fast shots
  }
  for(let i=l5Boss.projs.length-1;i>=0;i--){
    const p=l5Boss.projs[i];

    // Laser & Claw Storm: destroy projectiles in beam path
    if(curAbilityEff==='laser' || curAbilityEff==='claw_storm'){
      let lx=player.x+player.size/2;
      let w = curAbilityEff==='claw_storm' ? 60 : 8;
      if(p.x>lx-w && p.x<lx+w && p.y>0 && p.y<player.y){
        let pVal=10*(selCId==='robot'?2:1)*getSkinMult(); score+=pVal; addAbilEnergy(pVal);
        for(let k=0;k<5;k++) confetti.push({x:p.x,y:p.y,sz:4,sx:(Math.random()-.5)*8,sy:(Math.random()-.5)*8,c:curAbilityEff==='claw_storm'?'#ec4899':'#ef4444',r:0,rs:9});
        l5Boss.projs.splice(i,1); playCS(); continue;
      }
    }

    // Move speed affected by slow/scare/freeze/glitch_bomb
    p.y+=p.sp*(curAbilityEff==='scare'||curAbilityEff==='slow'||curAbilityEff==='glitch_bomb'?0.3:(curAbilityEff==='freeze'?0:1));

    if(player&&player.x<p.x+10&&player.x+player.size>p.x-10&&player.y<p.y+10&&player.y+player.size>p.y-10){
      if(curAbilityEff==='freeze') {
        l5Boss.projs.splice(i,1); shakeT=5; gold+=20; localStorage.setItem("gold",gold);
        floatingTexts.push({x:player.x+20, y:player.y-10, text:"+20 💰", life:60}); playCS();
        for(let k=0;k<8;k++) confetti.push({x:p.x,y:p.y,sz:5,sx:(Math.random()-.5)*8,sy:(Math.random()-.5)*8,c:"#a5f3fc",r:0,rs:0});
        continue;
      }
      else if(curAbilityEff==='inv'||activeBoosts.shield>0||curAbilityEff==='bubbles'||curAbilityEff==='arrow_burst'||curAbilityEff==='laser'||curAbilityEff==='claw_storm'||curAbilityEff==='glitch_bomb'||curAbilityEff==='holy_burst'||curAbilityEff==='lion_roar'||curAbilityEff==='scare_explode'||curAbilityEff==='scare'){
        activeBoosts.shield=0; l5Boss.projs.splice(i,1); shakeT=5;
      } else if(curAbilityEff!=='freeze'){triggerGameOverCheck();return;}
    }
    if(p.y>cv.height) l5Boss.projs.splice(i,1);
  }
  // Space weapon pickup & laser updates
  if(spaceWeapon){
    spaceWeapon.y+=spaceWeapon.sp; spaceWeapon.glow+=0.06;
    cx.save();
    cx.shadowColor='#38bdf8'; cx.shadowBlur=10+Math.sin(spaceWeapon.glow)*8;
    cx.font='34px Arial'; cx.textAlign='center'; cx.textBaseline='middle';
    cx.fillText('🔫',spaceWeapon.x+spaceWeapon.w/2,spaceWeapon.y+spaceWeapon.h/2);
    cx.restore();
    if(player&&player.x<spaceWeapon.x+spaceWeapon.w&&player.x+player.size>spaceWeapon.x&&
       player.y<spaceWeapon.y+spaceWeapon.h&&player.y+player.size>spaceWeapon.y){
      playerHasWeapon=true; spaceWeapon=null;
      showN(t('l5Wpn1'),t('l5Wpn2'),3000);
    }
    if(spaceWeapon&&spaceWeapon.y>cv.height) spaceWeapon=null;
  }
  if(playerHasWeapon){
    cx.save(); cx.font='18px Arial'; cx.textAlign='left';
    cx.fillText('🔫',player.x+player.size+2,player.y+player.size/2+6);
    cx.restore();
    if(frame%10===0) weaponLasers.push({x:player.x+player.size/2,y:player.y,sp:-16});
  }
  for(let i=weaponLasers.length-1;i>=0;i--){
    const wl=weaponLasers[i]; wl.y+=wl.sp;
    cx.save(); cx.shadowColor='#38bdf8'; cx.shadowBlur=14; cx.fillStyle='#38bdf8';
    cx.fillRect(wl.x-3,wl.y,6,18); cx.restore();
    let hit=false;
    for(let j=l5Boss.projs.length-1;j>=0&&!hit;j--){
      const p=l5Boss.projs[j];
      if(Math.abs(wl.x-p.x)<16&&Math.abs(wl.y-p.y)<16){
        l5Boss.projs.splice(j,1); weaponLasers.splice(i,1); hit=true; playCS();
        for(let k=0;k<4;k++) confetti.push({x:p.x,y:p.y,sz:4,sx:(Math.random()-.5)*9,sy:(Math.random()-.5)*9,c:'#38bdf8',r:0,rs:9});
      }
    }
    if(!hit&&l5Boss.visible&&!l5Boss.dying){
      if(Math.abs(wl.x-l5Boss.x)<65&&wl.y>l5Boss.y-60&&wl.y<l5Boss.y+80){
        weaponLasers.splice(i,1); hit=true;
        l5Boss.hp--; shakeT=8;
        for(let k=0;k<6;k++) confetti.push({x:l5Boss.x+(Math.random()-.5)*60,y:l5Boss.y,sz:5,sx:(Math.random()-.5)*10,sy:(Math.random()-.5)*10,c:'#f97316',r:0,rs:10});
        if(l5Boss.hp<=0) killL5Boss();
        else playCS();
      }
    }
    if(!hit){
      for(let j=obs.length-1;j>=0&&!hit;j--){
        const o=obs[j];
        if(wl.x>o.x&&wl.x<o.x+o.size&&wl.y>o.y&&wl.y<o.y+o.size){
          obs.splice(j,1); weaponLasers.splice(i,1); hit=true; playCS();
          for(let k=0;k<4;k++) confetti.push({x:o.x,y:o.y,sz:4,sx:(Math.random()-.5)*8,sy:(Math.random()-.5)*8,c:'#ffff33',r:0,rs:9});
        }
      }
    }
    if(wl.y<-25) weaponLasers.splice(i,1);
  }
  drawL5Boss();
}

function killL5Boss(silent=false){
  l5Boss.dying=true; l5Boss.dyingT=100; l5Boss.active=false;
  playerHasWeapon=false; weaponLasers=[];
  if(!silent) {
    playL5BossDeathSound(); shakeT=60; score+=500;
    showN(t('l5Vic1'), t('l5Vic2'), 3000);
  } else {
    shakeT=20; // Minor shake for transition
  }
  for(let k=0;k<60;k++) confetti.push({
    x:l5Boss.x+(Math.random()-.5)*150,y:l5Boss.y+(Math.random()-.5)*80,
    sz:4+Math.random()*12,sx:(Math.random()-.5)*22,sy:(Math.random()-.5)*22,
    c:Math.random()<0.3?'#38bdf8':(Math.random()<0.6?'#f97316':'#ef4444'),
    r:0,rs:15
  });
}

function drawL5Boss(){
  if(!l5Boss.visible) return;
  const alpha=l5Boss.dying?l5Boss.dyingT/100:1;
  cx.save(); cx.globalAlpha=alpha;
  const offX=l5Boss.dying?(Math.random()-.5)*18:0, offY=l5Boss.dying?(Math.random()-.5)*10:0;
  cx.translate(l5Boss.x+offX,l5Boss.y+offY);
  // Main asteroid body
  cx.shadowColor='#f97316'; cx.shadowBlur=28;
  cx.fillStyle='#78350f';
  cx.beginPath();
  cx.moveTo(-65,-35);cx.lineTo(-45,-55);cx.lineTo(0,-60);cx.lineTo(45,-55);
  cx.lineTo(65,-35);cx.lineTo(60,10);cx.lineTo(32,38);cx.lineTo(0,44);
  cx.lineTo(-32,38);cx.lineTo(-60,10);cx.closePath();cx.fill();
  // Surface detail
  cx.fillStyle='#92400e';
  cx.beginPath();cx.moveTo(-65,-35);cx.lineTo(-30,-10);cx.lineTo(-45,-55);cx.fill();
  cx.beginPath();cx.moveTo(45,-55);cx.lineTo(20,-15);cx.lineTo(65,-35);cx.fill();
  // Cracks
  cx.strokeStyle='#92400e';cx.lineWidth=2.5;
  cx.beginPath();cx.moveTo(-22,-32);cx.lineTo(12,2);cx.lineTo(-6,22);cx.stroke();
  cx.beginPath();cx.moveTo(22,-38);cx.lineTo(44,-12);cx.stroke();
  // Engine glow
  cx.shadowColor='#7dd3fc'; cx.shadowBlur=22;
  cx.fillStyle='#38bdf8';
  [-22,22].forEach(ex=>{ cx.beginPath();cx.arc(ex,44,10,0,Math.PI*2);cx.fill(); });
  // Engine flame exhaust
  cx.shadowColor='#f97316'; cx.shadowBlur=15;
  const ft=frame*.12;
  cx.fillStyle='rgba(249,115,22,0.6)';
  [-22,22].forEach(ex=>{ cx.beginPath();cx.ellipse(ex,52+Math.sin(ft)*5,6,10+Math.sin(ft)*4,0,0,Math.PI*2);cx.fill(); });
  // Eye/sensor
  cx.shadowColor='#ef4444'; cx.shadowBlur=18;
  cx.fillStyle='#ef4444'; cx.beginPath();cx.arc(0,-5,13,0,Math.PI*2);cx.fill();
  cx.fillStyle='#fff'; cx.beginPath();cx.arc(-4,-8,5,0,Math.PI*2);cx.fill();
  cx.fillStyle='#000'; cx.beginPath();cx.arc(-3,-7,2.5,0,Math.PI*2);cx.fill();
  cx.shadowBlur=0; cx.restore();
  // Draw projs
  l5Boss.projs.forEach(p=>{
    cx.save();cx.shadowColor='#ef4444';cx.shadowBlur=14;cx.fillStyle='#f97316';
    cx.beginPath();cx.arc(p.x,p.y,9,0,Math.PI*2);cx.fill();cx.restore();
  });
  // HP bar
  if(!l5Boss.dying){
    const bW=130,bH=13,bX=l5Boss.x-bW/2,bY=l5Boss.y-82;
    cx.fillStyle='rgba(0,0,0,0.75)';cx.fillRect(bX-2,bY-2,bW+4,bH+4);
    cx.fillStyle='#374151';cx.fillRect(bX,bY,bW,bH);
    const hp=l5Boss.hp/l5Boss.maxHp;
    cx.fillStyle=hp>0.5?'#22c55e':hp>0.25?'#f59e0b':'#ef4444';
    cx.fillRect(bX,bY,bW*hp,bH);
    cx.strokeStyle='rgba(255,255,255,0.25)';cx.lineWidth=1;cx.strokeRect(bX,bY,bW,bH);
    cx.fillStyle='#fff';cx.font='bold 9px Outfit,Arial';cx.textAlign='center';
    cx.fillText(t('l5Name'),l5Boss.x,bY-4);
  }
}

// ════════════════════════════════════════════════════════════
//  SNOW SYSTEM (Level 9)
// ════════════════════════════════════════════════════════════

function activateSnow(){
  snowActive=true; snowTimer=1800;
  for(let i=0;i<50;i++) snowflakes.push({
    x:Math.random()*cv.width,y:Math.random()*cv.height,
    r:3+Math.random()*5,sp:0.8+Math.random()*1.8,sx:(Math.random()-.5)*1.2,tw:Math.random()*Math.PI*2
  });
}

function updateSnow(){
  if(!snowActive) return;
  snowTimer--;
  if(snowTimer<=0){snowActive=false;snowflakes=[];return;}
  if(Math.random()<0.25) snowflakes.push({x:Math.random()*cv.width,y:-12,r:3+Math.random()*4,sp:0.8+Math.random()*1.8,sx:(Math.random()-.5)*1.2,tw:Math.random()*Math.PI*2});
  for(let i=snowflakes.length-1;i>=0;i--){
    const s=snowflakes[i];
    s.y+=s.sp; s.x+=s.sx+Math.sin(frame*.02+s.tw)*0.5;
    cx.save(); cx.strokeStyle='rgba(173,216,230,0.85)'; cx.lineWidth=1.5;
    cx.shadowColor='#bae6fd'; cx.shadowBlur=6;
    cx.translate(s.x,s.y);
    for(let a=0;a<6;a++){
      cx.save();cx.rotate(a*Math.PI/3);
      cx.beginPath();cx.moveTo(0,0);cx.lineTo(0,-s.r);cx.stroke();
      if(s.r>4){
        cx.beginPath();cx.moveTo(0,-s.r*.5);cx.lineTo(s.r*.25,-s.r*.72);cx.stroke();
        cx.beginPath();cx.moveTo(0,-s.r*.5);cx.lineTo(-s.r*.25,-s.r*.72);cx.stroke();
      }
      cx.restore();
    }
    cx.restore();
    if(s.y>cv.height+20) snowflakes.splice(i,1);
  }
  const secLeft=Math.ceil(snowTimer/60);
  cx.save();cx.fillStyle='rgba(186,230,253,0.8)';cx.font='bold 10px Outfit,Arial';cx.textAlign='left';
  cx.fillText('❄️ Kar Yağışı: '+secLeft+'s | x2 Coin',14,cv.height-18);cx.restore();
}

// ════════════════════════════════════════════════════════════
//  NEON SPACE BACKGROUND & SHIPS
// ════════════════════════════════════════════════════════════

function spawnBGShip() {
  const dir = Math.random() > 0.5 ? 1 : -1;
  const x = dir === 1 ? -100 : cv.width + 100;
  const y = 50 + Math.random() * (cv.height - 100);
  const speed = (2 + Math.random() * 4) * dir;
  const type = Math.floor(Math.random() * 3);
  const scale = 0.5 + Math.random() * 0.8;
  bgShips.push({ x, y, speed, type, scale, trail: [] });
}

function updateBGShips() {
  if (Math.random() < 0.01 && bgShips.length < 6) spawnBGShip();
  
  for (let idx = bgShips.length - 1; idx >= 0; idx--) {
    let ship = bgShips[idx];
    ship.x += ship.speed;
    
    // Fire Trail logic
    ship.trail.push({ x: ship.x, y: ship.y, life: 1.0 });
    if (ship.trail.length > 25) ship.trail.shift();
    
    ship.trail.forEach((t, i) => {
      t.life -= 0.04;
      const r = (5 * ship.scale * (i / ship.trail.length)) * t.life;
      const alpha = t.life * 0.4;
      cx.fillStyle = ship.type === 1 ? `rgba(0, 242, 255, ${alpha})` : `rgba(255, ${120 + i * 4}, 0, ${alpha})`;
      cx.beginPath();
      cx.arc(t.x - (ship.speed * 4), t.y, r, 0, Math.PI * 2);
      cx.fill();
    });
    
    cx.save();
    cx.translate(ship.x, ship.y);
    cx.scale(ship.scale * (ship.speed > 0 ? 1 : -1), ship.scale);
    cx.globalAlpha = 0.7; // Slightly faded to stay in background
    
    // Draw Cinematic Ship
    cx.fillStyle = "#0a0a15";
    cx.strokeStyle = ship.type === 1 ? "#00f2ff" : "#bf00ff";
    cx.lineWidth = 2;
    
    if (ship.type === 0) { // Fighter
      cx.beginPath(); cx.moveTo(25, 0); cx.lineTo(-15, -12); cx.lineTo(-8, 0); cx.lineTo(-15, 12); cx.closePath();
    } else if (ship.type === 1) { // Scout
      cx.beginPath(); cx.moveTo(20, 0); cx.lineTo(-5, -15); cx.lineTo(-15, -5); cx.lineTo(-15, 5); cx.lineTo(-5, 15); cx.closePath();
    } else { // Freighter
      cx.fillRect(-20, -8, 40, 16); cx.strokeRect(-20, -8, 40, 16);
      cx.beginPath(); cx.moveTo(20, 0); cx.lineTo(30, -5); cx.lineTo(30, 5); cx.closePath();
    }
    cx.fill(); cx.stroke();
    
    // Static Lights (removed blinking to prevent flicker)
    cx.fillStyle = "#fff";
    cx.beginPath(); cx.arc(-10, -5, 1.5, 0, Math.PI*2); cx.arc(-10, 5, 1.5, 0, Math.PI*2); cx.fill();
    
    cx.restore();
    if (ship.x < -300 || ship.x > cv.width + 300) bgShips.splice(idx, 1);
  }
  cx.globalAlpha = 1;
}

function updateComets() {
  if (Math.random() < 0.002 && comets.length < 2) {
    comets.push({ x: Math.random() * cv.width, y: -50, speedX: (Math.random() - 0.5) * 8, speedY: 10 + Math.random() * 5, size: 2 + Math.random() * 3 });
  }
  comets.forEach((c, i) => {
    c.x += c.speedX; c.y += c.speedY;
    cx.save();
    let g = cx.createLinearGradient(c.x, c.y, c.x - c.speedX * 10, c.y - c.speedY * 10);
    g.addColorStop(0, "#fff"); g.addColorStop(1, "transparent");
    cx.strokeStyle = g; cx.lineWidth = c.size;
    cx.beginPath(); cx.moveTo(c.x, c.y); cx.lineTo(c.x - c.speedX * 15, c.y - c.speedY * 15); cx.stroke();
    cx.restore();
    if (c.y > cv.height + 100) comets.splice(i, 1);
  });
}

function drawMenuBG() {
  nebulaH = (nebulaH + 0.04) % 360;
  
  // 1. Deep Space Base
  cx.fillStyle = "#05051a";
  cx.fillRect(0, 0, cv.width, cv.height);

  // 2. Multi-layer Nebula
  for(let i=0; i<4; i++) {
    const x = cv.width/2 + Math.sin(frame*0.001 + i)*cv.width*0.3;
    const y = cv.height/2 + Math.cos(frame*0.0015 + i)*cv.height*0.2;
    const rad = 300 + i*100;
    let ng = cx.createRadialGradient(x, y, 0, x, y, rad);
    const hue = (nebulaH + i*60) % 360;
    ng.addColorStop(0, `hsla(${hue}, 80%, 50%, 0.22)`);
    ng.addColorStop(0.6, `hsla(${(hue+40)%360}, 60%, 30%, 0.1)`);
    ng.addColorStop(1, 'transparent');
    cx.fillStyle = ng;
    cx.fillRect(0, 0, cv.width, cv.height);
  }

  // 3. Parallax Star Layers
  const layers = [
    { count: 60, speed: 0.2, size: 0.8, color: "#fff", alpha: 0.4 },
    { count: 40, speed: 0.5, size: 1.2, color: "#bf00ff", alpha: 0.6 },
    { count: 20, speed: 1.2, size: 2.0, color: "#00f2ff", alpha: 0.8 }
  ];

  layers.forEach((layer, lIdx) => {
    // We use the existing 'stars' array but distribute them into layers based on index
    const start = Math.floor((lIdx / layers.length) * stars.length);
    const end = Math.floor(((lIdx + 1) / layers.length) * stars.length);
    
    for (let i = start; i < end; i++) {
      let s = stars[i];
      if (!paused) {
        s.y += layer.speed + (spd * 0.1 * layer.speed); // Small parallax response to game speed
        if (s.y > cv.height) { s.y = 0; s.x = Math.random() * cv.width; }
      }
      const blink = 0.5 + 0.5 * Math.sin(frame * 0.04 + s.tw);
      cx.globalAlpha = layer.alpha * blink;
      cx.fillStyle = layer.color;
      if (layer.size > 1.5) {
        cx.shadowColor = layer.color; cx.shadowBlur = 6;
      }
      cx.beginPath(); cx.arc(s.x, s.y, s.size, 0, Math.PI * 2); cx.fill();
    }
  });
  cx.globalAlpha = 1; cx.shadowBlur = 0;

  // 4. Background Entities
  updateComets();
  updateBGShips();
  
  // 5. Ambient Vignette (Lightened)
  let vig = cx.createRadialGradient(cv.width/2, cv.height/2, cv.width*0.5, cv.width/2, cv.height/2, cv.width);
  vig.addColorStop(0, "transparent");
  vig.addColorStop(1, "rgba(0,0,0,0.3)");
  cx.fillStyle = vig;
  cx.fillRect(0, 0, cv.width, cv.height);
}

// ════════════════════════════════════════════════════════════
//  LEVEL BACKGROUNDS
// ════════════════════════════════════════════════════════════

function drawBG_Level1(){
  const t=frame*.008;
  let g=cx.createLinearGradient(0,0,cv.width,cv.height);
  g.addColorStop(0,`hsl(${(t*25)%360},72%,40%)`);
  g.addColorStop(0.33,`hsl(${(t*25+120)%360},80%,45%)`);
  g.addColorStop(0.66,`hsl(${(t*25+240)%360},75%,42%)`);
  g.addColorStop(1,`hsl(${(t*25+60)%360},68%,38%)`);
  cx.fillStyle=g;cx.fillRect(0,0,cv.width,cv.height);
  stars.forEach(s=>{
    if(!paused){s.y+=s.sp;if(s.y>cv.height){s.y=0;s.x=Math.random()*cv.width;}}
    const h=(s.x/cv.width*180+frame*.4)%360;
    cx.globalAlpha=0.12+0.08*Math.sin(frame*.04+s.tw);
    cx.fillStyle=`hsl(${h},100%,80%)`;cx.beginPath();cx.arc(s.x,s.y,s.sz*3,0,Math.PI*2);cx.fill();
  });cx.globalAlpha=1;
  for(let i=0;i<5;i++){
    const h=((frame+i*72)*.4)%360;
    cx.strokeStyle=`hsla(${h},100%,70%,0.08)`;cx.lineWidth=14;
    cx.beginPath();cx.arc(cv.width/2,0,cv.width*.25+i*90,0,Math.PI);cx.stroke();
  }
}

function drawBG_Level2(){
  const g=cx.createLinearGradient(0,0,0,cv.height);
  g.addColorStop(0,'#06000a');g.addColorStop(0.4,'#180408');g.addColorStop(0.7,'#7f1d1d');g.addColorStop(1,'#450a0a');
  cx.fillStyle=g;cx.fillRect(0,0,cv.width,cv.height);
  for(let i=0;i<5;i++){
    const cx2=cv.width*(0.08+i*0.21),cy2=cv.height*.76+Math.sin(i)*28,r=18+i*16;
    cx.strokeStyle='rgba(100,0,0,0.45)';cx.lineWidth=1.5;cx.beginPath();cx.arc(cx2,cy2,r,0,Math.PI*2);cx.stroke();
    cx.fillStyle='rgba(55,0,0,0.35)';cx.beginPath();cx.arc(cx2,cy2,r,0,Math.PI*2);cx.fill();
  }
  stars.forEach(s=>{
    if(!paused){s.y+=s.sp;if(s.y>cv.height*.58){s.y=0;s.x=Math.random()*cv.width;}}
    cx.globalAlpha=0.25+0.3*Math.sin(frame*.03+s.tw);cx.fillStyle='#fca5a5';cx.beginPath();cx.arc(s.x,s.y*.6,s.sz,0,Math.PI*2);cx.fill();
  });cx.globalAlpha=1;
  const atm=cx.createRadialGradient(cv.width/2,cv.height,cv.height*.08,cv.width/2,cv.height,cv.height*.5);
  atm.addColorStop(0,'rgba(200,30,30,0.25)');atm.addColorStop(1,'transparent');
  cx.fillStyle=atm;cx.fillRect(0,0,cv.width,cv.height);
}

function drawBG_Level4(){
  const g=cx.createLinearGradient(0,0,0,cv.height);
  g.addColorStop(0,'#0d001a');g.addColorStop(0.5,'#1a0a2e');g.addColorStop(1,'#0a001a');
  cx.fillStyle=g;cx.fillRect(0,0,cv.width,cv.height);
  const gasColors=['rgba(147,51,234,0.1)','rgba(236,72,153,0.08)','rgba(34,197,94,0.07)','rgba(168,85,247,0.12)'];
  for(let i=0;i<7;i++){
    const bx=cv.width*(0.08+0.13*i)+Math.sin(frame*.004+i)*45;
    const by=cv.height*(0.18+0.1*i)+Math.cos(frame*.006+i)*30;
    const br=90+i*38;
    const gc=cx.createRadialGradient(bx,by,0,bx,by,br);
    gc.addColorStop(0,gasColors[i%gasColors.length]);gc.addColorStop(1,'transparent');
    cx.fillStyle=gc;cx.beginPath();cx.arc(bx,by,br,0,Math.PI*2);cx.fill();
  }
  stars.forEach(s=>{
    if(!paused){s.y+=s.sp;if(s.y>cv.height){s.y=0;s.x=Math.random()*cv.width;}}
    cx.globalAlpha=0.25+0.35*Math.sin(frame*.025+s.tw);
    const h=(s.x/cv.width*120+280)%360;cx.fillStyle=`hsl(${h},80%,72%)`;cx.beginPath();cx.arc(s.x,s.y,s.sz,0,Math.PI*2);cx.fill();
  });cx.globalAlpha=1;
  for(let i=0;i<3;i++){
    const fx=cv.width*(0.18+i*0.3)+Math.sin(frame*.003+i*2)*22;
    const fy=cv.height*(0.28+i*0.22)+Math.cos(frame*.004+i)*14;
    const fog=cx.createRadialGradient(fx,fy,0,fx,fy,130);
    fog.addColorStop(0,'rgba(255,255,255,0.035)');fog.addColorStop(1,'transparent');
    cx.fillStyle=fog;cx.fillRect(0,0,cv.width,cv.height);
  }
}

function drawBG_Level5(){
  const g=cx.createLinearGradient(0,0,0,cv.height);
  g.addColorStop(0,'#04070c');g.addColorStop(1,'#090c12');
  cx.fillStyle=g;cx.fillRect(0,0,cv.width,cv.height);
  const sx=cv.width*.15,sy=cv.height*.18;
  const sg=cx.createRadialGradient(sx,sy,0,sx,sy,160+Math.sin(frame*.015)*20);
  sg.addColorStop(0,'rgba(253,224,71,0.4)');sg.addColorStop(0.2,'rgba(251,191,36,0.25)');sg.addColorStop(0.5,'rgba(249,115,22,0.1)');sg.addColorStop(1,'transparent');
  cx.fillStyle=sg;cx.fillRect(0,0,cv.width,cv.height);
  cx.save();cx.shadowColor='rgba(254,240,138,0.8)';cx.shadowBlur=60;
  const sd=cx.createRadialGradient(sx-10,sy-10,10,sx,sy,45);
  sd.addColorStop(0,'rgba(255,255,255,0.9)');sd.addColorStop(0.4,'rgba(254,240,138,0.8)');sd.addColorStop(1,'rgba(249,115,22,0.4)');
  cx.fillStyle=sd;cx.beginPath();cx.arc(sx,sy,45,0,Math.PI*2);cx.fill();cx.restore();
  
  // corona rays
  cx.save(); cx.translate(sx,sy); cx.rotate(frame*0.005);
  for(let i=0;i<12;i++){
    cx.rotate(Math.PI/6);
    cx.fillStyle='rgba(253,224,71,'+(0.1+0.05*Math.sin(frame*0.02+i))+')';
    cx.beginPath(); cx.moveTo(-2,-45); cx.lineTo(2,-45); cx.lineTo(0,-100); cx.fill();
  }
  cx.restore();

  stars.forEach(s=>{
    if(!paused){s.y+=s.sp;if(s.y>cv.height){s.y=0;s.x=Math.random()*cv.width;}}
    cx.globalAlpha=0.12+0.2*Math.sin(frame*.025+s.tw);cx.fillStyle='#fff';cx.beginPath();cx.arc(s.x,s.y,s.sz,0,Math.PI*2);cx.fill();
  });cx.globalAlpha=1;
}

function drawBG_Level6(){
  const g=cx.createLinearGradient(0,0,0,cv.height);
  g.addColorStop(0,'#010005');g.addColorStop(1,'#040010');
  cx.fillStyle=g;cx.fillRect(0,0,cv.width,cv.height);
  const bhx=cv.width/2,bhy=70;
  stars.forEach(s=>{
    if(!paused){s.y+=s.sp;if(s.y>cv.height){s.y=0;s.x=Math.random()*cv.width;}}
    const dx=s.x-bhx,dy=s.y-bhy,dist=Math.sqrt(dx*dx+dy*dy)+1;
    const lens=Math.min(4500/(dist*dist+80),35);
    const lx=s.x+(dx/dist)*(-lens),ly=s.y+(dy/dist)*(-lens);
    cx.globalAlpha=0.18+0.28*Math.sin(frame*.022+s.tw);
    cx.fillStyle='rgba(200,160,255,0.9)';cx.beginPath();cx.arc(lx|0,ly|0,s.sz,0,Math.PI*2);cx.fill();
  });cx.globalAlpha=1;
  for(let i=3;i>=0;i--){
    const r=55+i*28,h=235+i*14;
    const dg=cx.createRadialGradient(bhx,bhy,r-16,bhx,bhy,r+16);
    dg.addColorStop(0,'transparent');dg.addColorStop(0.5,`hsla(${h},90%,62%,${0.14-i*0.025})`);dg.addColorStop(1,'transparent');
    cx.fillStyle=dg;cx.beginPath();cx.arc(bhx,bhy,r,0,Math.PI*2);cx.fill();
  }
  const bhG=cx.createRadialGradient(bhx,bhy,0,bhx,bhy,65);
  bhG.addColorStop(0,'rgba(0,0,0,1)');bhG.addColorStop(0.6,'rgba(0,0,0,0.95)');bhG.addColorStop(1,'transparent');
  cx.fillStyle=bhG;cx.beginPath();cx.arc(bhx,bhy,85,0,Math.PI*2);cx.fill();
}

function drawBG_Level8(){
  const g=cx.createLinearGradient(0,0,0,cv.height);
  g.addColorStop(0,'#2a0808');g.addColorStop(0.5,'#3a0e0e');g.addColorStop(1,'#180404');
  cx.fillStyle=g;cx.fillRect(0,0,cv.width,cv.height);
  cx.strokeStyle='rgba(180,28,28,0.35)';cx.lineWidth=2;
  for(let i=0;i<9;i++){
    cx.beginPath();
    const sx2=(cv.width/9)*i;
    cx.moveTo(sx2,0);
    cx.quadraticCurveTo(sx2+Math.sin(frame*.018+i)*42,cv.height/2,sx2+Math.cos(frame*.013+i)*28,cv.height);
    cx.stroke();
  }
  const pulse=Math.sin(frame*.045)*.1;
  for(let i=0;i<5;i++){
    const bx=cv.width*(0.1+i*0.2),by=cv.height*(0.28+i*0.12)+Math.sin(frame*.035+i)*18;
    const pG=cx.createRadialGradient(bx,by,0,bx,by,65+pulse*120);
    pG.addColorStop(0,'rgba(185,28,28,0.14)');pG.addColorStop(1,'transparent');
    cx.fillStyle=pG;cx.beginPath();cx.arc(bx,by,75,0,Math.PI*2);cx.fill();
  }
  for(let i=0;i<7;i++){
    const tx=(cv.width/7)*i+cv.width/14;
    cx.strokeStyle=`rgba(127,29,29,${0.45+Math.sin(frame*.025+i)*.18})`;
    cx.lineWidth=7+Math.sin(frame*.035+i)*4;cx.lineCap='round';
    cx.beginPath();cx.moveTo(tx,cv.height);
    cx.quadraticCurveTo(tx+Math.sin(frame*.04+i)*28,cv.height-110,tx+Math.cos(frame*.028+i)*18,cv.height-220);
    cx.stroke();
  }
}

function drawBG_Level9(){
  const g=cx.createLinearGradient(0,0,0,cv.height);
  g.addColorStop(0,'#0e1d2c');g.addColorStop(0.5,'#152330');g.addColorStop(1,'#091420');
  cx.fillStyle=g;cx.fillRect(0,0,cv.width,cv.height);
  stars.forEach(s=>{
    if(!paused){s.y+=s.sp*.35;if(s.y>cv.height){s.y=0;s.x=Math.random()*cv.width;}}
    const a=0.25+0.38*Math.sin(frame*.04+s.tw);
    cx.globalAlpha=a;cx.fillStyle='#bae6fd';cx.beginPath();cx.arc(s.x,s.y,s.sz,0,Math.PI*2);cx.fill();
    if(s.sz>1.2){
      cx.strokeStyle=`rgba(186,230,253,${a*.45})`;cx.lineWidth=1;
      cx.beginPath();cx.moveTo(s.x-s.sz*2.2,s.y);cx.lineTo(s.x+s.sz*2.2,s.y);cx.stroke();
      cx.beginPath();cx.moveTo(s.x,s.y-s.sz*2.2);cx.lineTo(s.x,s.y+s.sz*2.2);cx.stroke();
    }
  });cx.globalAlpha=1;
  const iceG=cx.createLinearGradient(0,cv.height*.78,0,cv.height);
  iceG.addColorStop(0,'rgba(125,211,252,0.18)');iceG.addColorStop(1,'rgba(56,189,248,0.32)');
  cx.fillStyle=iceG;cx.fillRect(0,cv.height*.78,cv.width,cv.height*.22);
}

function drawBG_Level10(){
  cx.fillStyle='#000a01';cx.fillRect(0,0,cv.width,cv.height);
  const colW = 20; // Increased width decreases column count
  const numCols=Math.floor(cv.width/colW);
  while(bgCode.length<numCols) bgCode.push({y:Math.random()*cv.height,speed:2+Math.random()*5,opacity:.3+Math.random()*.5});
  codeOff++;
  cx.font='12px monospace';cx.textAlign='center';
  const chars='0123456789ABCDEF<>{}[]()!@#アイウエオ';
  bgCode.forEach((col,i)=>{
    // Optimization: Skip every other column to save 50% CPU
    if(i%2===0 && frame%2===0) return; 
    
    col.y+=col.speed*(paused?0:1);
    if(col.y>cv.height+50){col.y=-30;col.speed=2+Math.random()*5;col.opacity=.3+Math.random()*.5;}
    
    const maxR = 10; // Reduced from 14
    for(let r=0;r<maxR;r++){
      const cy2=col.y-r*14;
      if(cy2<0||cy2>cv.height) continue;
      // Skip some characters for performance
      if(r > 0 && r % 2 !== 0) continue;
      
      const ch=chars[(codeOff*.5+i+r|0)%chars.length];
      const alpha=r===0?col.opacity:col.opacity*(1-r/maxR);
      cx.fillStyle=r===0?`rgba(0,255,70,${alpha})`:`rgba(0,180,50,${alpha*.55})`;
      cx.fillText(ch,i*colW+colW/2,cy2);
    }
  });
}

// ════════════════════════════════════════════════════════════
//  OBSTACLE DRAWING — PER LEVEL
// ════════════════════════════════════════════════════════════

function drawObs1(o){
  const cx2=o.x+o.size/2,cy=o.y+o.size/2,r=o.size/2;
  cx.translate(cx2,cy);cx.rotate(o.rot*Math.PI/180);
  
  if(o.type==='toilet'){
    // Porcelain Tank
    cx.fillStyle='#f8fafc'; cx.fillRect(-r*0.6, -r, r*1.2, r*0.6);
    // Porcelain Bowl
    cx.beginPath(); cx.arc(0, r*0.2, r*0.7, 0, Math.PI); cx.lineTo(r*0.7, r*0.2); cx.fill();
    // Water
    cx.fillStyle='#0ea5e9'; cx.beginPath(); cx.ellipse(0, 0, r*0.5, r*0.2, 0, 0, Math.PI*2); cx.fill();
    // Flusher
    cx.fillStyle='#cbd5e1'; cx.fillRect(r*0.3, -r*0.9, r*0.2, r*0.1);
  } else if(o.type==='paper'){
    // Roll
    cx.fillStyle='#fff'; cx.beginPath(); cx.ellipse(0, -r*0.4, r*0.6, r*0.3, 0, 0, Math.PI*2); cx.fill();
    cx.fillRect(-r*0.6, -r*0.4, r*1.2, r*0.8);
    cx.beginPath(); cx.ellipse(0, r*0.4, r*0.6, r*0.3, 0, 0, Math.PI*2); cx.fill();
    // Inner tube
    cx.fillStyle='#a8a29e'; cx.beginPath(); cx.ellipse(0, -r*0.4, r*0.2, r*0.1, 0, 0, Math.PI*2); cx.fill();
    // Dangling paper
    cx.fillStyle='#f1f5f9'; cx.fillRect(-r*0.6, r*0.4, r*0.5, r*0.6);
  } else if(o.type==='squirrel'){
    // Tail
    cx.fillStyle='#ea580c'; cx.beginPath(); cx.moveTo(-r*0.2, r*0.6); cx.bezierCurveTo(-r*1.2, r*0.8, -r*1.5, -r*0.5, -r*0.4, -r*0.8); cx.lineTo(-r*0.2, -r*0.6); cx.fill();
    // Body
    cx.beginPath(); cx.ellipse(r*0.1, r*0.2, r*0.6, r*0.7, 0, 0, Math.PI*2); cx.fill();
    // Ears
    cx.beginPath(); cx.ellipse(r*-0.1, -r*0.5, r*0.15, r*0.25, -0.2, 0, Math.PI*2); cx.fill();
    cx.beginPath(); cx.ellipse(r*0.3, -r*0.5, r*0.15, r*0.25, 0.2, 0, Math.PI*2); cx.fill();
    // Eyes
    cx.fillStyle='#000'; cx.beginPath(); cx.arc(r*0, -r*0.1, r*0.08, 0, Math.PI*2); cx.fill();
    cx.beginPath(); cx.arc(r*0.35, -r*0.1, r*0.08, 0, Math.PI*2); cx.fill();
  } else if(o.type==='frog'){
    // Body
    cx.fillStyle='#22c55e'; cx.beginPath(); cx.ellipse(0, r*0.1, r*0.9, r*0.7, 0, 0, Math.PI*2); cx.fill();
    // Eyes
    cx.fillStyle='#fff'; cx.beginPath(); cx.arc(-r*0.4, -r*0.5, r*0.32, 0, Math.PI*2); cx.fill();
    cx.beginPath(); cx.arc(r*0.4, -r*0.5, r*0.32, 0, Math.PI*2); cx.fill();
    cx.fillStyle='#000'; cx.beginPath(); cx.arc(-r*0.4, -r*0.5, r*0.15, 0, Math.PI*2); cx.fill();
    cx.beginPath(); cx.arc(r*0.4, -r*0.5, r*0.15, 0, Math.PI*2); cx.fill();
    // Mouth
    cx.strokeStyle='#14532d'; cx.lineWidth=3; cx.beginPath(); cx.arc(0, r*0.1, r*0.5, 0.2, Math.PI-0.2); cx.stroke();
  } else if(o.type==='alien_soldier'){
    // Head
    cx.fillStyle='#94a3b8'; cx.beginPath(); cx.ellipse(0, 0, r*0.8, r*0.9, 0, 0, Math.PI*2); cx.fill();
    // Eyes
    cx.fillStyle='#000'; cx.beginPath(); cx.ellipse(-r*0.3, -r*0.1, r*0.25, r*0.4, 0.3, 0, Math.PI*2); cx.fill();
    cx.beginPath(); cx.ellipse(r*0.3, -r*0.1, r*0.25, r*0.4, -0.3, 0, Math.PI*2); cx.fill();
    // Antennas
    cx.strokeStyle='#64748b'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*0.3, -r*0.7); cx.lineTo(-r*0.6, -r*1.1); cx.stroke();
    cx.beginPath(); cx.moveTo(r*0.3, -r*0.7); cx.lineTo(r*0.6, -r*1.1); cx.stroke();
    cx.fillStyle='#64748b'; cx.beginPath(); cx.arc(-r*0.6, -r*1.1, r*0.12, 0, Math.PI*2); cx.fill();
    cx.beginPath(); cx.arc(r*0.6, -r*1.1, r*0.12, 0, Math.PI*2); cx.fill();
  } else {
    cx.fillStyle='#ffff33'; cx.fillRect(-r, -r, r*2, r*2);
  }
}

function drawObs2(o){
  const cx2=o.x+o.size/2,cy=o.y+o.size/2,r=o.size/2;
  cx.translate(cx2,cy);cx.rotate(o.rot*Math.PI/180);
  if(o.type==='fireball'){
    cx.shadowColor='#f97316';cx.shadowBlur=22;
    const fg=cx.createRadialGradient(0,0,0,0,0,r);
    fg.addColorStop(0,'#fef08a');fg.addColorStop(0.4,'#f97316');fg.addColorStop(1,'#dc2626');
    cx.fillStyle=fg;cx.beginPath();cx.arc(0,0,r,0,Math.PI*2);cx.fill();
    cx.fillStyle='rgba(251,146,60,.45)';
    for(let i=0;i<5;i++){const a=i*Math.PI*2/5+frame*.1;cx.beginPath();cx.arc(Math.cos(a)*r*.7,Math.sin(a)*r*.7,r*.28,0,Math.PI*2);cx.fill();}
  } else if(o.type==='satellite'){
    cx.fillStyle='#94a3b8';cx.fillRect(-r*.4,-r*.3,r*.8,r*.6);
    cx.shadowColor='#60a5fa';cx.shadowBlur=12;cx.fillStyle='#60a5fa';
    cx.fillRect(-r*1.2,-r*.15,r*.75,r*.3);cx.fillRect(r*.5,-r*.15,r*.75,r*.3);
    cx.strokeStyle='#94a3b8';cx.lineWidth=1.5;
    cx.beginPath();cx.moveTo(0,-r*.3);cx.lineTo(0,-r*.75);cx.stroke();
    cx.beginPath();cx.arc(0,-r*.75,r*.1,0,Math.PI*2);cx.fill();
  } else {
    const ag=cx.createRadialGradient(-r*.3,-r*.3,r*.1,0,0,r);
    ag.addColorStop(0,'#9ca3af');ag.addColorStop(0.5,'#6b7280');ag.addColorStop(1,'#374151');
    cx.shadowColor='#9ca3af';cx.shadowBlur=9;cx.fillStyle=ag;
    cx.beginPath();cx.moveTo(0,-r);cx.lineTo(r*.72,-r*.68);cx.lineTo(r,0);cx.lineTo(r*.65,r*.82);cx.lineTo(0,r);cx.lineTo(-r*.78,r*.72);cx.lineTo(-r,0);cx.lineTo(-r*.68,-r*.72);cx.closePath();cx.fill();
    cx.fillStyle='rgba(55,65,81,0.5)';cx.beginPath();cx.arc(r*.3,-r*.22,r*.2,0,Math.PI*2);cx.fill();cx.beginPath();cx.arc(-r*.25,r*.3,r*.15,0,Math.PI*2);cx.fill();
  }
}

function drawObs3(o){
  const cx2=o.x+o.size/2,cy=o.y+o.size/2,r=o.size/2;
  cx.translate(cx2,cy);cx.rotate(o.rot*Math.PI/180);
  const ag=cx.createRadialGradient(-r*.28,-r*.28,0,0,0,r);
  ag.addColorStop(0,`hsl(${o.hue},95%,75%)`);ag.addColorStop(0.6,`hsl(${o.hue},80%,52%)`);ag.addColorStop(1,`hsl(${o.hue},65%,28%)`);
  cx.fillStyle=ag;cx.shadowColor=`hsl(${o.hue},100%,60%)`;cx.shadowBlur=16;
  cx.beginPath();cx.moveTo(0,-r);cx.lineTo(r*.8,-r*.55);cx.lineTo(r,r*.3);cx.lineTo(r*.45,r);cx.lineTo(-r*.5,r*.82);cx.lineTo(-r,r*.22);cx.lineTo(-r*.8,-r*.6);cx.closePath();cx.fill();
}

function drawObs4(o){
  const cx2=o.x+o.size/2,cy=o.y+o.size/2,r=o.size/2;
  cx.translate(cx2,cy);cx.rotate(o.rot*Math.PI/180);
  if(o.type==='ghost'){
    cx.shadowColor='rgba(167,139,250,.8)';cx.shadowBlur=22;cx.fillStyle='rgba(167,139,250,.88)';
    cx.beginPath();cx.arc(0,-r*.22,r*.72,Math.PI,2*Math.PI);cx.lineTo(r*.72,r);cx.lineTo(r*.42,r*.7);cx.lineTo(0,r);cx.lineTo(-r*.42,r*.7);cx.lineTo(-r*.72,r);cx.closePath();cx.fill();
    cx.fillStyle='#1a082e';cx.beginPath();cx.ellipse(-r*.2,-r*.28,r*.12,r*.18,0,0,Math.PI*2);cx.fill();cx.beginPath();cx.ellipse(r*.2,-r*.28,r*.12,r*.18,0,0,Math.PI*2);cx.fill();
  } else if(o.type==='skull'){
    cx.shadowColor='rgba(209,213,219,.55)';cx.shadowBlur=14;cx.fillStyle='#d1d5db';
    cx.beginPath();cx.arc(0,-r*.18,r*.72,0,Math.PI*2);cx.fill();
    cx.fillStyle='#111827';cx.beginPath();cx.ellipse(-r*.22,-r*.24,r*.19,r*.22,0,0,Math.PI*2);cx.fill();cx.beginPath();cx.ellipse(r*.22,-r*.24,r*.19,r*.22,0,0,Math.PI*2);cx.fill();
    cx.fillStyle='#9ca3af';cx.fillRect(-r*.52,r*.28,r*1.04,r*.4);
    cx.fillStyle='#f3f4f6';for(let i=0;i<4;i++) cx.fillRect(-r*.4+i*r*.22,r*.3,r*.12,r*.2);
  } else {
    cx.shadowColor='rgba(239,68,68,.7)';cx.shadowBlur=22;cx.fillStyle='#7f1d1d';
    cx.beginPath();cx.ellipse(0,0,r*.8,r,0,0,Math.PI*2);cx.fill();
    cx.fillStyle='#ef4444';cx.beginPath();cx.ellipse(-r*.2,-r*.3,r*.15,r*.22,0,0,Math.PI*2);cx.fill();cx.beginPath();cx.ellipse(r*.2,-r*.3,r*.15,r*.22,0,0,Math.PI*2);cx.fill();
    cx.fillStyle='#b91c1c';
    cx.beginPath();cx.moveTo(-r*.4,-r*.7);cx.lineTo(-r*.2,-r);cx.lineTo(0,-r*.7);cx.fill();
    cx.beginPath();cx.moveTo(r*.4,-r*.7);cx.lineTo(r*.2,-r);cx.lineTo(0,-r*.7);cx.fill();
  }
}

function drawObs5(o){
  const cx2=o.x+o.size/2,cy=o.y+o.size/2,r=o.size/2;
  cx.translate(cx2,cy);cx.rotate(o.rot*Math.PI/180);
  const rg=cx.createRadialGradient(-r*.22,-r*.22,0,0,0,r);
  rg.addColorStop(0,'#9ca3af');rg.addColorStop(0.5,'#78716c');rg.addColorStop(1,'#44403c');
  cx.fillStyle=rg;
  const pts=8;cx.beginPath();
  for(let i=0;i<pts;i++){
    const a=i*Math.PI*2/pts;
    const d=r*(0.58+0.42*Math.sin(i*2.7+o.hue*.08));
    if(i===0)cx.moveTo(Math.cos(a)*d,Math.sin(a)*d);
    else cx.lineTo(Math.cos(a)*d,Math.sin(a)*d);
  }
  cx.closePath();cx.fill();cx.shadowColor='rgba(120,113,108,.5)';cx.shadowBlur=7;
}

function drawObs6(o){
  const cx2=o.x+o.size/2,cy=o.y+o.size/2,r=o.size/2;
  cx.translate(cx2,cy);cx.rotate(o.rot*Math.PI/180);
  
  if(o.type==='sofa'){
    // Sofa Main Body
    cx.fillStyle='#1d4ed8'; cx.fillRect(-r, -r, r*2, r*1.2);
    // Backrest
    cx.fillStyle='#1e40af'; cx.fillRect(-r, -r, r*2, r*0.4);
    // Armrests
    cx.fillStyle='#1e3a8a'; cx.fillRect(-r, -r*0.6, r*0.3, r*1.1); cx.fillRect(r*0.7, -r*0.6, r*0.3, r*1.1);
    // Cushions
    cx.fillStyle='#3b82f6'; cx.fillRect(-r*0.6, -r*0.2, r*0.5, r*0.7); cx.fillRect(r*0.1, -r*0.2, r*0.5, r*0.7);
  } else if(o.type==='tv'){
    // TV Box
    cx.fillStyle='#4b5563'; cx.fillRect(-r, -r, r*2, r*1.8);
    // Screen
    cx.fillStyle='#bae6fd'; cx.fillRect(-r*0.8, -r*0.8, r*1.6, r*1.2);
    // Glow on screen
    cx.fillStyle='rgba(255,255,255,0.3)'; cx.beginPath(); cx.moveTo(-r*0.7, -r*0.7); cx.lineTo(r*0.2, -r*0.7); cx.lineTo(-r*0.4, -r*0.3); cx.fill();
    // Knobs
    cx.fillStyle='#1f2937'; cx.beginPath(); cx.arc(r*0.2, r*0.6, r*0.12, 0, Math.PI*2); cx.fill();
    cx.beginPath(); cx.arc(r*0.6, r*0.6, r*0.12, 0, Math.PI*2); cx.fill();
    // Antennas
    cx.strokeStyle='#9ca3af'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*0.1, -r); cx.lineTo(-r*0.6, -r*1.5); cx.stroke();
    cx.beginPath(); cx.moveTo(r*0.1, -r); cx.lineTo(r*0.6, -r*1.5); cx.stroke();
  } else if(o.type==='fridge'){
    // Main Body
    cx.fillStyle='#e2e8f0'; cx.fillRect(-r*0.7, -r*1.2, r*1.4, r*2.4);
    // Vertical Line (Door)
    cx.strokeStyle='#94a3b8'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(0, -r*1.1); cx.lineTo(0, r*1.1); cx.stroke();
    // Horizontal line for freezer top
    cx.beginPath(); cx.moveTo(-r*0.7, -r*0.4); cx.lineTo(r*0.7, -r*0.4); cx.stroke();
    // Handle
    cx.fillStyle='#475569'; cx.fillRect(r*0.1, -r*0.2, r*0.15, r*0.6);
  } else if(o.type==='chair'){
    // Backrest
    cx.fillStyle='#92400e'; cx.fillRect(-r*0.6, -r, r*1.2, r*0.2);
    cx.fillRect(-r*0.5, -r, r*0.15, r*1); cx.fillRect(r*0.35, -r, r*0.15, r*1);
    // Seat
    cx.fillStyle='#b45309'; cx.fillRect(-r*0.7, 0, r*1.4, r*0.2);
    // Legs
    cx.fillStyle='#78350f'; cx.fillRect(-r*0.6, r*0.2, r*0.15, r*0.8); cx.fillRect(r*0.45, r*0.2, r*0.15, r*0.8);
  } else {
    cx.fillStyle='#94a3b8'; cx.fillRect(-r, -r, r*2, r*2);
  }
}

function drawObs7(o){
  const cx2=o.x+o.size/2,cy=o.y+o.size/2,r=o.size/2;
  cx.translate(cx2,cy);cx.rotate(o.rot*Math.PI/180);
  cx.shadowColor='rgba(148,163,184,.35)';cx.shadowBlur=9;
  if(o.type==='cable'){
    cx.strokeStyle='#374151';cx.lineWidth=r*.35;
    cx.beginPath();cx.moveTo(-r,0);cx.bezierCurveTo(-r*.5,-r,r*.5,r,r,0);cx.stroke();
    cx.strokeStyle='#6b7280';cx.lineWidth=r*.15;
    cx.beginPath();cx.moveTo(-r,0);cx.bezierCurveTo(-r*.5,-r,r*.5,r,r,0);cx.stroke();
  } else if(o.type==='rusty'){
    cx.fillStyle='#92400e';cx.fillRect(-r,-r,r*2,r*2);
    cx.fillStyle='#78350f';cx.fillRect(-r,-r,r*2,r*.28);
    for(let i=0;i<5;i++){cx.fillStyle=`rgba(154,52,18,${.3+i*.1})`;cx.beginPath();cx.arc(-r+i*r*.5,-r+i*r*.28,r*.2,0,Math.PI*2);cx.fill();}
  } else {
    cx.fillStyle='#475569';
    cx.beginPath();cx.moveTo(0,-r);cx.lineTo(r,-r*.5);cx.lineTo(r*.7,r*.3);cx.lineTo(-r*.3,r);cx.lineTo(-r,0);cx.closePath();cx.fill();
    cx.strokeStyle='#64748b';cx.lineWidth=2;cx.beginPath();cx.moveTo(-r*.5,-r*.5);cx.lineTo(r*.5,r*.5);cx.stroke();
  }
}

function drawObsEmoji8(o){
  const emojiMap={bone:'🦴',skeleton:'💀',helmet:'⛑️',slime:'🤢'};
  const em=emojiMap[o.type]||'💀';
  cx.shadowColor=o.type==='slime'?'rgba(34,197,94,.55)':'rgba(185,28,28,.4)';cx.shadowBlur=16;
  cx.font=(o.size*1.35)+'px Arial';cx.textAlign='center';cx.textBaseline='middle';
  cx.fillText(em,o.x+o.size/2,o.y+o.size/2);
}

function drawObs9(o){
  const cx2=o.x+o.size/2,cy=o.y+o.size/2,r=o.size/2;
  cx.translate(cx2,cy);cx.rotate(o.rot*Math.PI/180);
  cx.shadowColor='#7dd3fc';cx.shadowBlur=16;
  if(o.type==='icespike'){
    const ig=cx.createLinearGradient(-r,0,r,0);
    ig.addColorStop(0,'#bae6fd');ig.addColorStop(0.4,'#e0f2fe');ig.addColorStop(1,'#7dd3fc');
    cx.fillStyle=ig;
    cx.beginPath();cx.moveTo(0,-r*1.55);cx.lineTo(r*.42,r*.52);cx.lineTo(0,r*.3);cx.lineTo(-r*.42,r*.52);cx.closePath();cx.fill();
    cx.fillStyle='rgba(255,255,255,.4)';
    cx.beginPath();cx.moveTo(0,-r*1.55);cx.lineTo(r*.06,-r*.32);cx.lineTo(-r*.16,r*.08);cx.closePath();cx.fill();
  } else {
    const ig=cx.createRadialGradient(-r*.2,-r*.2,0,0,0,r);
    ig.addColorStop(0,'#e0f2fe');ig.addColorStop(0.5,'#7dd3fc');ig.addColorStop(1,'#0ea5e9');
    cx.fillStyle=ig;cx.globalAlpha=.88;
    cx.beginPath();cx.moveTo(0,-r);cx.lineTo(r*.82,-r*.6);cx.lineTo(r,r*.42);cx.lineTo(r*.3,r);cx.lineTo(-r*.52,r*.82);cx.lineTo(-r,0);cx.closePath();cx.fill();
    cx.globalAlpha=1;cx.strokeStyle='rgba(255,255,255,.42)';cx.lineWidth=1.5;
    cx.beginPath();cx.moveTo(-r*.32,-r*.4);cx.lineTo(r*.22,r*.32);cx.stroke();
  }
}

function drawObs10(o){
  const cx2=o.x+o.size/2,cy=o.y+o.size/2,r=o.size/2;
  cx.translate(cx2,cy);cx.rotate(o.rot*Math.PI/180);
  cx.shadowColor='#22c55e';cx.shadowBlur=22;
  cx.strokeStyle='#22c55e';cx.lineWidth=2.2;cx.fillStyle='rgba(0,255,70,.12)';
  const shape=o.type==='vec1'?'hex':o.type==='vec2'?'diamond':'cross';
  if(shape==='hex'){
    cx.beginPath();for(let i=0;i<6;i++)cx.lineTo(Math.cos(i*Math.PI/3)*r,Math.sin(i*Math.PI/3)*r);cx.closePath();cx.fill();cx.stroke();
    cx.beginPath();for(let i=0;i<6;i++)cx.lineTo(Math.cos(i*Math.PI/3)*r*.5,Math.sin(i*Math.PI/3)*r*.5);cx.closePath();cx.stroke();
  } else if(shape==='diamond'){
    cx.beginPath();cx.moveTo(0,-r);cx.lineTo(r*.72,0);cx.lineTo(0,r);cx.lineTo(-r*.72,0);cx.closePath();cx.fill();cx.stroke();
    cx.beginPath();cx.moveTo(0,-r*.5);cx.lineTo(r*.4,0);cx.lineTo(0,r*.5);cx.lineTo(-r*.4,0);cx.closePath();cx.stroke();
  } else {
    cx.fillStyle='rgba(0,255,70,.18)';
    cx.fillRect(-r,-r*.3,r*2,r*.6);cx.strokeRect(-r,-r*.3,r*2,r*.6);
    cx.fillRect(-r*.3,-r,r*.6,r*2);cx.strokeRect(-r*.3,-r,r*.6,r*2);
  }
  if(frame%22<3){cx.fillStyle='rgba(0,255,70,.1)';cx.fillRect(-r+(Math.random()-.5)*r,-r+(Math.random()-.5)*r,r*2,r*.1);}
}

