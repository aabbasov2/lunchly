import React from "react";

type Locale = "et" | "en" | "ru";
const copy = {
 et: {
  nav:["Restoran","Peoruumid","Catering","Kontakt"],cta:"Küsi pakkumist",tag:"Grill-restoran · Kehra",
  title:"Hea toit. Head hetked.",sub:"Grill-restoran Kehras, peod meie saalides ja catering sinu ettevõttele.",
  intro:"Elav tuli. Päris maitse.",introText:"Söegrill, Kaukaasia maitsed ja hea seltskond. Tule perega sööma, tähista meie juures või kutsu Fizuli oma sündmusele.",
  explore:"Avasta restoran",events:"Planeeri sündmust",welcome:"Tere tulemast Fizulisse",
  about:"Fizuli on pererestoran Kehras, kus köögi südameks on grill. Meie toidus kohtuvad Kaukaasia grillitraditsioonid ja tuttavad lemmikud. Grillroogade kõrval pakume pastasid, tänavatoitu, suupisteid ja roogi lastele.",
  food:"Restorani menüü",foodText:"Grillroad, pastad, burgerid, tänavatoit, suupisted ja valik lastele. Kehtiva menüü, hindade ja allergeenide info saad meie meeskonnalt.",
  rooms:"Sinu pidu. Meie juures.",roomsText:"Vali oma seltskonnale sobiv saal ja saada päring. Kuupäeva, menüü ja tingimused kinnitame koos sinuga.",
  small:"Väike saal",large:"Peasaal",guest:"külalist",smallDesc:"Perepidudeks, sünnipäevadeks ja väiksema seltskonnaga tähistamiseks.",largeDesc:"Suurema seltskonna pidudeks ja ühisteks sündmusteks Fizulis.",
  free:"Fizuli toitlustuse tellimisel on saali kasutamine 6 tunniks tasuta: väikeses saalis alates 20 külalisest ja suures saalis alates 35 külalisest. Toitlustus on tasuline.",
  rent:"Ainult saali rent",regular:"Muul ajal, ka pühapäeval",peak:"Reedel alates 17.00 ja kogu laupäev",
  catering:"Catering sinu sündmusele.",cateringText:"Pidu meie saalis, banketimenüü kaasa või catering tööüritusele. Räägi oma plaanist ja koostame personaalse pakkumise.",
  coffee:"Kohvipaus",lunch:"Lõuna",day:"Terve päeva catering",snacks:"Suupisted / furšett",
  coffeeText:"Kohv, tee ja vesi koos magusate küpsetiste ning soolaste suupistetega. Sisu ja serveerimise aja lepime kokku sinu ürituse järgi.",
  lunchText:"Pearoog, lisand, värske salat, magustoit, leib, vesi, kohv ja tee. Menüü ning serveerimise aja lepime kokku vastavalt üritusele.",
  dayText:"Hommikune kohvipaus, lõunasöök ja pärastlõunane paus üheks tervikuks sobitatuna sinu päevakavaga.",
  snacksText:"Soolased ampsud, korvikesed, profitroolid, bruschetta’d ja puuviljad. Koostame valiku külaliste arvu ja sündmuse järgi.",
  contact:"Kohtumiseni Fizulis.",contactText:"Laud õhtuks, pidu lähedastega või catering sinu sündmusele — võta meiega ühendust.",
  address:"Kose mnt 2b, Kehra, Eesti",hours:"Lahtiolekuajad",mon:"Esmaspäev–neljapäev",fri:"Reede",sat:"Laupäev",sun:"Pühapäev",
  ask:"Küsi pakkumist",call:"Helista",menuNote:"Menüü sisu, hinnad ja allergeenide info täpsustamiseks võta ühendust meie meeskonnaga.",
  privacy:"Privaatsustingimused",restaurant:"Restoran",why:"Hea toit toob inimesed kokku.",restaurantLead:"Tule rahulikule õhtusöögile, võta sõbrad burgerit sööma või leia perega oma uus lemmik.",
  booking:"Broneeringud ja päringud",map:"Vaata kaarti ↗",rights:"Kõik õigused kaitstud",price:"€/tund",
  privacyText:"Fizuli kasutab päringuvormi kaudu saadetud nime, ettevõtte nime, kontaktandmeid ja sündmuse andmeid päringule vastamiseks ning sündmuse kokkuleppimiseks. Ära lisa teiste inimeste nimesid ega terviseandmeid. Küsimuste, juurdepääsu või kustutamise soovi korral kirjuta info@fizuli.ee. Kaart laaditakse Google’i teenusest alles sinu valikul."
 },
 en: {
  nav:["Restaurant","Event rooms","Catering","Contact"],cta:"Request an offer",tag:"Grill restaurant · Kehra",
  title:"Good food. Good moments.",sub:"A grill restaurant in Kehra, celebrations in our event rooms and catering for your business.",
  intro:"Live fire. Real flavour.",introText:"Charcoal grill, Caucasian flavours and good company. Join us for a meal, celebrate at Fizuli or bring us to your event.",
  explore:"Discover the restaurant",events:"Plan your event",welcome:"Welcome to Fizuli",
  about:"Fizuli is a family restaurant in Kehra with the grill at the heart of its kitchen. Our food brings together Caucasian grilling traditions and familiar favourites. Alongside grilled dishes, we serve pasta, street food, snacks and meals for children.",
  food:"Restaurant menu",foodText:"Grilled dishes, pasta, burgers, street food, snacks and options for children. Contact our team for the current menu, prices and allergen information.",
  rooms:"Your celebration. Our place.",roomsText:"Choose the room that suits your group and send us an enquiry. We will confirm the date, menu and details together.",
  small:"Small room",large:"Main room",guest:"guests",smallDesc:"For family celebrations, birthdays and smaller gatherings.",largeDesc:"For larger celebrations and get-togethers at Fizuli.",
  free:"When you order catering from Fizuli, room use is free for six hours: from 20 guests in the small room and from 35 guests in the main room. Food is charged separately.",
  rent:"Room hire only",regular:"Other times, including Sunday",peak:"Friday from 17:00 and all day Saturday",
  catering:"Catering for your event.",cateringText:"Celebrate in our room, order a banquet menu to go or arrange catering for a work event. Tell us what you have in mind and we’ll prepare a tailored offer.",
  coffee:"Coffee break",lunch:"Lunch",day:"Full-day catering",snacks:"Finger food",
  coffeeText:"Coffee, tea and water with sweet pastries and savoury snacks. We’ll agree the selection and serving time around your event.",
  lunchText:"A main course, side, fresh salad, dessert, bread, water, coffee and tea. We’ll agree the menu and serving time to suit your event.",
  dayText:"A morning coffee break, lunch and an afternoon break, coordinated around your conference or training schedule.",
  snacksText:"Savoury bites, tartlets, profiteroles, bruschetta and fruit. We’ll build a selection around your guest count and event.",
  contact:"See you at Fizuli.",contactText:"A table for tonight, a celebration with loved ones or catering for your event — get in touch.",
  address:"Kose mnt 2b, Kehra, Estonia",hours:"Opening hours",mon:"Monday–Thursday",fri:"Friday",sat:"Saturday",sun:"Sunday",
  ask:"Request an offer",call:"Call us",menuNote:"Contact our team for current menu details, prices and allergen information.",
  privacy:"Privacy",restaurant:"Restaurant",why:"Good food brings people together.",restaurantLead:"Come for a relaxed dinner, bring friends for burgers or find a new family favourite.",
  booking:"Reservations and enquiries",map:"View map ↗",rights:"All rights reserved",price:"€/hour",
  privacyText:"Fizuli uses the name, company name, contact details and event details submitted through an enquiry to respond and arrange the event. Do not include other people’s names or health information. For questions, access or deletion requests, email info@fizuli.ee. Google Maps is loaded only when you choose to open it."
 },
 ru: {
  nav:["Ресторан","Банкетные залы","Кейтеринг","Контакты"],cta:"Запросить предложение",tag:"Гриль-ресторан · Кехра",
  title:"Вкусная еда. Хорошие моменты.",sub:"Гриль-ресторан в Кехра, праздники в наших залах и кейтеринг для вашей компании.",
  intro:"Живой огонь. Настоящий вкус.",introText:"Угольный гриль, кавказские вкусы и приятная компания. Приходите всей семьёй, отмечайте праздник в Fizuli или пригласите нас на своё мероприятие.",
  explore:"О ресторане",events:"Планировать событие",welcome:"Добро пожаловать в Fizuli",
  about:"Fizuli — семейный ресторан в Кехра, сердце кухни которого — гриль. В нашей еде встречаются кавказские традиции приготовления на огне и знакомые любимые блюда. Помимо гриля, мы предлагаем пасту, уличную еду, закуски и блюда для детей.",
  food:"Меню ресторана",foodText:"Блюда на гриле, паста, бургеры, уличная еда, закуски и блюда для детей. Актуальное меню, цены и информацию об аллергенах уточняйте у нашей команды.",
  rooms:"Ваш праздник. У нас.",roomsText:"Выберите зал для вашей компании и отправьте запрос. Дату, меню и условия мы подтвердим вместе с вами.",
  small:"Малый зал",large:"Главный зал",guest:"гостей",smallDesc:"Для семейных праздников, дней рождения и небольших встреч.",largeDesc:"Для больших праздников и мероприятий в Fizuli.",
  free:"При заказе питания в Fizuli зал предоставляется бесплатно на 6 часов: от 20 гостей в малом зале и от 35 гостей в главном зале. Питание оплачивается отдельно.",
  rent:"Только аренда зала",regular:"В остальное время, включая воскресенье",peak:"В пятницу с 17:00 и всю субботу",
  catering:"Кейтеринг для вашего события.",cateringText:"Праздник в нашем зале, банкетное меню с собой или кейтеринг для рабочего мероприятия. Расскажите о планах — подготовим предложение.",
  coffee:"Кофе-брейк",lunch:"Обед",day:"Кейтеринг на весь день",snacks:"Закуски / фуршет",
  coffeeText:"Кофе, чай и вода, сладкая выпечка и солёные закуски. Состав и время подачи согласуем под ваше мероприятие.",
  lunchText:"Основное блюдо, гарнир, свежий салат, десерт, хлеб, вода, кофе и чай. Меню и время подачи согласуем заранее.",
  dayText:"Утренний кофе-брейк, обед и дневной перерыв, согласованные с расписанием конференции или обучения.",
  snacksText:"Солёные закуски, тарталетки, профитроли, брускетты и фрукты. Подберём набор с учётом числа гостей и формата события.",
  contact:"До встречи в Fizuli.",contactText:"Столик на вечер, праздник с близкими или кейтеринг для вашего события — свяжитесь с нами.",
  address:"Kose mnt 2b, Kehra, Эстония",hours:"Часы работы",mon:"Понедельник–четверг",fri:"Пятница",sat:"Суббота",sun:"Воскресенье",
  ask:"Запросить предложение",call:"Позвонить",menuNote:"Актуальное меню, цены и информацию об аллергенах уточняйте у нашей команды.",
  privacy:"Конфиденциальность",restaurant:"Ресторан",why:"Хорошая еда объединяет людей.",restaurantLead:"Приходите на спокойный ужин, зовите друзей на бургеры или найдите новое семейное любимое блюдо.",
  booking:"Бронирование и запросы",map:"Открыть карту ↗",rights:"Все права защищены",price:"€/час",
  privacyText:"Fizuli использует имя, название компании, контактные данные и сведения о мероприятии из запроса, чтобы ответить и согласовать событие. Не указывайте имена других людей и медицинские данные. По вопросам доступа или удаления напишите info@fizuli.ee. Google Maps загружается только по вашему выбору."
 }
};
const routes = ["restoran","peoruumid","catering","kontakt","privacy"];
function pathFor(locale:Locale, route:string){return locale==="et"?(route==="home"?"/":"/"+route):(route==="home"?"/"+locale:"/"+locale+"/"+route)}
function Header({locale,t}:{locale:Locale,t:typeof copy.et}) {
 return <><header className="site-header"><a className="brand" href={pathFor(locale,"home")}><img src="/logo.png" alt="Fizuli"/><span>FIZULI</span></a><nav className="nav-links">{routes.slice(0,4).map((r,i)=><a key={r} href={pathFor(locale,r)}>{t.nav[i]}</a>)}</nav><div className="header-right"><div className="langs">{(["et","en","ru"] as Locale[]).map(l=><a key={l} href={pathFor(l,"home")} aria-current={locale===l?"true":undefined}>{l.toUpperCase()}</a>)}</div><a className="header-cta" href={pathFor(locale,"kontakt")}>{t.cta}</a></div></header><nav className="mobile-nav">{routes.slice(0,4).map((r,i)=><a key={r} href={pathFor(locale,r)}>{t.nav[i]}</a>)}</nav></>;
}
function Footer({locale,t}:{locale:Locale,t:typeof copy.et}) {
 return <footer className="site-footer"><div className="footer-grid"><div><h3>FIZULI</h3><p>{t.sub}</p><p>{t.address}</p></div><div><h4>{t.booking}</h4><p><a href="tel:+37256399572">+372 5639 9572</a><br/><a href="mailto:info@fizuli.ee">info@fizuli.ee</a></p></div><div><h4>{t.nav[0]}</h4><p>{t.hours}<br/>11:00–21:00 · 11:00–23:00<br/>12:00–23:00 · 12:00–21:00</p><a href={pathFor(locale,"privacy")}>{t.privacy}</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} FIZULI · {t.rights}</span><span>KEHRA, ESTONIA</span></div></footer>;
}
function CTA({locale,t}:{locale:Locale,t:typeof copy.et}){return <section className="contact-band"><div><h2>{t.contact}</h2><p>{t.contactText}</p></div><a className="button-outline" href={pathFor(locale,"kontakt")}>{t.cta} ↗</a></section>}
function Home({locale,t}:{locale:Locale,t:typeof copy.et}){
 return <><section className="hero"><div className="hero-copy"><span className="eyebrow">{t.tag}</span><h1>{t.title.split(".")[0]}.<br/><em>{t.title.split(".").slice(1).join(".").trim()}</em></h1><p>{t.sub}</p><div className="hero-actions"><a className="button-dark" href={pathFor(locale,"restoran")}>{t.explore} ↗</a><a className="button-outline" href={pathFor(locale,"peoruumid")}>{t.events}</a></div></div><div className="hero-image" role="img" aria-label="Fizuli grill food"/></section><section className="section"><div className="intro-grid"><div className="intro-image"/><div className="intro-copy"><span className="kicker">{t.welcome}</span><h2>{t.intro}</h2><p className="lead">{t.introText}</p><p>{t.about}</p><a className="text-link" href={pathFor(locale,"restoran")}>{t.explore} ↗</a></div></div></section><section className="section dark-section"><span className="kicker">{t.tag}</span><h2>{t.why}</h2><p className="lead">{t.foodText}</p><div className="cards"><article className="info-card"><span className="number">01</span><div><h3>{t.food}</h3><p>{t.foodText}</p></div></article><article className="info-card"><span className="number">02</span><div><h3>{t.rooms}</h3><p>{t.roomsText}</p></div></article><article className="info-card"><span className="number">03</span><div><h3>{t.catering}</h3><p>{t.cateringText}</p></div></article></div></section></>;
}
function Restaurant({locale,t}:{locale:Locale,t:typeof copy.et}){
 return <><section className="page-hero"><span className="eyebrow">{t.tag}</span><h1>{t.intro}</h1><p>{t.restaurantLead} {t.about}</p></section><section className="section"><div className="intro-grid"><div className="intro-image"/><div><span className="kicker">{t.food}</span><h2>{t.why}</h2><p className="body-copy">{t.foodText}</p><div className="menu-note">{t.menuNote}</div><p><a className="text-link" href="mailto:info@fizuli.ee?subject=Restaurant%20menu">{t.ask} ↗</a></p></div></div></section></>;
}
function Rooms({locale,t}:{locale:Locale,t:typeof copy.et}){
 return <><section className="page-hero"><span className="eyebrow">{t.nav[1]}</span><h1>{t.rooms}</h1><p>{t.roomsText}</p></section><section className="section"><div className="rooms"><article className="room-card"><div className="room-photo"/><div className="room-content"><span className="capacity">20–27 {t.guest}</span><h3>{t.small}</h3><p>{t.smallDesc}</p><p>{t.free}</p><div className="room-prices"><div>{t.regular}<strong>35 {t.price}</strong></div><div>{t.peak}<strong>100 {t.price}</strong></div></div></div></article><article className="room-card"><div className="room-photo"/><div className="room-content"><span className="capacity">35–50 {t.guest}</span><h3>{t.large}</h3><p>{t.largeDesc}</p><p>{t.free}</p><div className="room-prices"><div>{t.regular}<strong>75 {t.price}</strong></div><div>{t.peak}<strong>150 {t.price}</strong></div></div></div></article></div><div className="menu-note" style={{marginTop:24}}>{t.rent}: {t.regular} · {t.peak}. {t.free}</div></section></>;
}
function Catering({locale,t}:{locale:Locale,t:typeof copy.et}){
 const items=[[t.coffee,t.coffeeText],[t.lunch,t.lunchText],[t.day,t.dayText],[t.snacks,t.snacksText]];
 return <><section className="page-hero catering-page-hero"><div><span className="eyebrow">FIZULI CATERING</span><h1>{t.catering}</h1><p>{t.cateringText}</p></div><figure className="catering-hero-photo"><img src="/assets/catering-coffee-portrait.png" alt="Buffet table with savoury bites, pastries and fruit" width="1122" height="1402" fetchPriority="high"/><figcaption>Illustrative image</figcaption></figure></section><section className="section"><div className="section-head"><div><span className="kicker">EVENTS · MEETINGS · CELEBRATIONS</span><h2>{t.catering}</h2></div><p className="body-copy">{t.cateringText}</p></div><div className="catering-grid">{items.map(([name,desc],i)=><article className="catering-item" key={name}><span className="kicker">0{i+1} / FIZULI</span><h3>{name}</h3><p>{desc}</p></article>)}</div><p className="menu-note" style={{marginTop:24}}>{t.menuNote}</p></section></>;
}
function Contact({locale,t}:{locale:Locale,t:typeof copy.et}){
 return <><section className="page-hero"><span className="eyebrow">{t.booking}</span><h1>{t.contact}</h1><p>{t.contactText}</p></section><section className="section"><div className="intro-grid"><div><span className="kicker">{t.booking}</span><h2>Fizuli<br/>{t.tag}</h2><p className="body-copy">{t.address}</p><p><a className="text-link" href="tel:+37256399572">+372 5639 9572 ↗</a><br/><a className="text-link" href="mailto:info@fizuli.ee">info@fizuli.ee ↗</a></p><a className="button-dark" href="https://www.google.com/maps/search/?api=1&query=Fizuli+Kose+mnt+2b+Kehra" target="_blank" rel="noreferrer">{t.map}</a></div><div><span className="kicker">{t.hours}</span><h2>{t.hours}</h2><div className="hours"><div><span>{t.mon}</span><strong>11:00–21:00</strong></div><div><span>{t.fri}</span><strong>11:00–23:00</strong></div><div><span>{t.sat}</span><strong>12:00–23:00</strong></div><div><span>{t.sun}</span><strong>12:00–21:00</strong></div></div></div></div></section></>;
}
function Privacy({locale,t}:{locale:Locale,t:typeof copy.et}){return <><section className="page-hero"><span className="eyebrow">FIZULI</span><h1>{t.privacy}</h1></section><section className="section"><p className="body-copy">{t.privacyText}</p><p><a href="mailto:info@fizuli.ee">info@fizuli.ee</a></p></section></>}
export default function FizuliSite({slug=[]}:{slug?:string[]}){
 const locale:Locale=slug[0]==="en"?"en":slug[0]==="ru"?"ru":"et";
 const route=slug[0]==="en"||slug[0]==="ru"?(slug[1]||"home"):(slug[0]||"home");
 const t=copy[locale];
 let page:React.ReactNode;
 if(route==="restoran"||route==="restaurant") page=<Restaurant locale={locale} t={t}/>;
 else if(route==="peoruumid"||route==="rooms") page=<Rooms locale={locale} t={t}/>;
 else if(route==="catering") page=<Catering locale={locale} t={t}/>;
 else if(route==="kontakt"||route==="contact") page=<Contact locale={locale} t={t}/>;
 else if(route==="privacy") page=<Privacy locale={locale} t={t}/>;
 else page=<Home locale={locale} t={t}/>;
 return <div className="site-shell"><Header locale={locale} t={t}/>{page}<Footer locale={locale} t={t}/></div>;
}
