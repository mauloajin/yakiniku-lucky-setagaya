import "./google-name.css";
import './globals.css';
import {site} from './data';
const originalMetadata = {
 metadataBase:new URL(site),
 verification:{google:'ayHXvvh7MAYyEd0yabm5xYrI98qeN_1bfcLkvUPkbrM'},
 title:'焼肉 ラッキー｜梅ヶ丘駅徒歩1分・九州産A5和牛の焼肉',
 description:'梅ヶ丘駅南口徒歩約1分の焼肉 ラッキー。九州産A5和牛、ザブトンや赤身ロース、国産レモンのサワーをカウンターとテーブルで。電話03-5799-4729。営業時間・予約・アクセスを日本語と英語でご案内。',
 alternates:{canonical:site+'/'},robots:{index:true,follow:true},
 openGraph:{type:'website',locale:'ja_JP',siteName:'焼肉 ラッキー',url:site+'/',title:'焼肉 ラッキー｜梅ヶ丘の和牛焼肉',description:'梅ヶ丘駅南口徒歩約1分。九州産A5和牛と、焼きたてを味わうひととき。',images:[{url:'/images/hero.jpg',width:1440,height:1800,alt:'梅ヶ丘 焼肉 ラッキーの焼き上がったお肉'}]},
 twitter:{card:'summary_large_image',title:'焼肉 ラッキー',images:['/images/hero.jpg']}
};
export default function RootLayout({children}){return <html lang="ja"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"焼肉 ラッキー｜世田谷梅ヶ丘 和牛焼肉", openGraph:{...originalMetadata.openGraph,title:"焼肉 ラッキー｜世田谷梅ヶ丘 和牛焼肉"},twitter:{...originalMetadata.twitter,title:"焼肉 ラッキー｜世田谷梅ヶ丘 和牛焼肉"}};
