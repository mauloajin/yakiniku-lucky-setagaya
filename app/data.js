export const site = 'https://yakiniku-lucky-setagaya.vercel.app';
export const name = "焼肉 ラッキー｜世田谷梅ヶ丘 和牛焼肉";
export const address = '東京都世田谷区梅丘1丁目24−13 アーバン梅丘';
export const phone = '03-5799-4729';
export const map = 'https://www.google.com/maps?cid=7648206837671988827';
export const tabelog = 'https://tabelog.com/tokyo/A1318/A131812/13292593/';
export const instagram = 'https://www.instagram.com/lucky_yakiniku_ryouri/';
export const faq = [
['お店はどこにありますか？',`${address}の1階です。小田急線・梅ヶ丘駅南口から徒歩約1分。緑の看板が目印です。`],
['営業時間と定休日を教えてください。','火〜金17:00〜23:00、土・日・祝日16:00〜23:00。ラストオーダー22:30、月曜定休です。連休の場合は連休翌日が休みとなります。臨時の営業案内は公式Instagramをご確認ください。'],
['予約はどうすればよいですか？','03-5799-4729へ直接お電話ください。InstagramのDMでは予約を受け付けていません。'],
['どのような料理を楽しめますか？','九州産A5ランクの和牛を使った焼肉とホルモン。ザブトン、赤身ロース、赤タンなどをご用意しています。'],
['一人でも利用できますか？','カウンター席があり、お一人様からご利用いただけます。テーブル席もございます。'],
['個室や喫煙席はありますか？','個室はありません。店内は全席禁煙です。'],
['支払い方法と駐車場について教えてください。','PayPayをご利用いただけます。クレジットカード・電子マネーはご利用いただけません。専用駐車場はありません。'],
['子供と一緒に利用できますか？','お子様連れでご利用いただけます。お子様用の椅子はありませんので、必要に応じて事前にお電話でご相談ください。'],
['Where is Yakiniku Lucky?','The restaurant is on the ground floor of Urban Umegaoka, 1-24-13 Umegaoka, Setagaya-ku, Tokyo 154-0022. It is about a one-minute walk from the south exit of Umegaoka Station on the Odakyu Line.'],
['How can I make a reservation?','Please call +81 3-5799-4729 directly. Reservations are not accepted through Instagram direct messages.'],
];
const areas=['梅ヶ丘','梅ケ丘','梅丘','梅ヶ丘駅','梅ヶ丘駅南口','豪徳寺','山下','世田谷代田','東松原','羽根木','松原','世田谷区梅丘','世田谷区','東京世田谷','東京都'];
const topics=["焼肉 ラッキー｜世田谷梅ヶ丘 和牛焼肉",'焼肉ラッキー','焼肉','和牛焼肉','九州産和牛','A5ランク和牛','ホルモン','赤身ロース','ザブトン','赤タン','レモンサワー','電話予約','営業時間','焼肉アクセス'];
export const jpKeywords=areas.flatMap(a=>topics.map(t=>`${a} ${t}`));
const enAreas=['Umegaoka','Umegaoka Station','Umegaoka south exit','Umegaoka Setagaya','Gotokuji area','Yamashita area','Setagaya Daita area','Higashi Matsubara area','Hanegi area','Matsubara area','Setagaya','Setagaya Tokyo','Tokyo','Odakyu Line','Urban Umegaoka'];
const enTopics=['Yakiniku Lucky','Japanese barbecue','yakiniku restaurant','wagyu barbecue','Kyushu wagyu','A5 wagyu','horumon','beef loin','zabuton beef','beef tongue','lemon sour','phone reservations','opening hours','restaurant directions'];
export const enKeywords=enAreas.flatMap(a=>enTopics.map(t=>`${t} · ${a}`));
