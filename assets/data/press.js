/* ============================================================
   MEDIA COVERAGE / PRESS, third-party coverage & recognition.
   Each entry: pub, date, headline, type, context, event, link, img
   Rendered newest -> oldest (script.js buildPress, sorted by dateKey).

   FORENSIC CHRONOLOGY (dates reconstructed from primary evidence,
   not guessed; cross-checked against the Journey timeline in events.js):
   - Safed Bhalu .......... Upcoming (documentary, not yet released)
   - HABS / ANI ........... Aug 2024  (ANI URL slug "...20240812..." = 12 Aug 2024)
   - Barah X Barah ........ May 2024  (theatrical release; TOI review + Telegraph feature)
   - Summer of '77 ........ Apr 2024  (HT URL ts 1712415483898 = 6 Apr 2024; TheWeek 2024/04/06)
   - G20 Delhi Police ..... Sep 2023  (Indian Express, ahead of the Sept 2023 G20 summit)
   - Abhikalpan ........... Feb 2020  (BHU Faculty of Social Sciences fest, Feb)
   - Intl. Yoga Day (NCC).. Jun 2019  (Intl Day of Yoga = 21 Jun; BHU NCC tenure)
   - Spandan 2019 ......... Feb 2019  (BHU inter-faculty fest; events.js Feb 2019)
   - 34th AIU YF .......... Jan 2019  (LNMU Darbhanga; TOI "BHUites shine in LNMU youth fest")
   - 33rd AIU YF .......... Jan 2018  (Guwahati; events.js Jan 2018)
   - Spandan 2018 ......... Mar 2018  (Amar Ujala "spandan-start-from-12-march" = 12 Mar 2018)
   ============================================================ */
window.PRESS = [
  { pub:"The Times of India", date:"May 2024", headline:"Barah X Barah, film review", type:"Film Coverage", context:"A national review of the feature film Barah X Barah, in which I appear as an actor.", event:"Barah X Barah", link:"https://timesofindia.indiatimes.com/entertainment/hindi/movie-reviews/barah-x-barah/movie-review/110365559.cms", img:"media/press/press-03.jpg" },
  { pub:"The Telegraph", date:"May 2024", headline:"“A telling comment on Modi’s Varanasi”, Barah X Barah", type:"Film Coverage", context:"A feature on Barah X Barah and its portrait of my home city, Varanasi.", event:"Barah X Barah", link:"https://www.telegraphindia.com/india/in-photos-of-the-dead-reflection-of-changes-barah-x-barah-a-telling-comment-on-modis-varanasi/cid/2029146", img:"media/press/press-04.jpg" },
  { pub:"The Times of India", date:"Apr 2024", headline:"On the JNU shoot of Sudhir Mishra’s ‘Summer of 77’", type:"Web Series Coverage", context:"National coverage of the SonyLIV web series shot at JNU, in which I act.", event:"Summer of 77", link:"https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/jnusu-students-have-no-issue-with-the-shoot-their-issue-is-with-the-admin/articleshow/109118259.cms", img:"media/press/press-19.jpg" },
  { pub:"Hindustan Times / The Week", date:"Apr 2024", headline:"Web series on the Emergency shot on JNU campus", type:"Web Series Coverage", context:"Coverage of Sudhir Mishra’s ‘Summer of 77’ (SonyLIV), the series I act in, shot on my campus.", event:"Summer of 77", link:"https://www.hindustantimes.com/entertainment/web-series/jnu-students-union-disrupts-shooting-of-web-series-on-emergency-period-in-india-on-campus-101712415483898.html", img:"media/press/press-20.jpg" },
  { pub:"The Indian Express", date:"Sep 2023", headline:"Theatre-based training for 647 traffic cops on G-20 duty", type:"Print & Digital News", context:"Coverage of the G20 communication training I led for the Delhi Police through theatre.", event:"G20 Delhi Police Training", link:"https://indianexpress.com/article/cities/delhi/speaking-to-dignitaries-tackling-grievances-training-for-647-traffic-women-cops-on-g-20-duty-8903034/", img:"media/press/press-21.jpg" },
  { pub:"ANI / The News Mill", date:"Aug 2024", headline:"JNU kickstarts Anti-Ragging Week observance", type:"Digital News", context:"News-agency coverage of the anti-ragging week street-theatre campaign (HABS) that I wrote and directed.", event:"HABS, Anti-Ragging Week", link:"https://www.aninews.in/news/national/general-news/jnu-kickstarts-observance-of-anti-ragging-week-will-continue-till-august-1820240812182339/", img:"media/press/press-14.jpg" },
  { pub:"The Times of India", date:"Jan 2019", headline:"“BHUites shine in LNMU youth fest”", type:"Festival Coverage", context:"Print coverage of the AIU East-Zone Inter-University Youth Festival, where I directed and performed for BHU.", event:"34th AIU Youth Festival", link:"https://timesofindia.indiatimes.com/city/patna/bhuites-shine-in-lnmu-youth-fest/articleshow/67425786.cms", img:"media/press/press-10.jpg" },
  { pub:"Regional Press", date:"Jan 2019", headline:"AIU Inter-University Youth Festival, theatre wins", type:"Festival Coverage", context:"Festival press from the 34th AIU East-Zone Youth Festival.", event:"34th AIU Youth Festival", link:"", img:"media/press/press-11.jpg" },
  { pub:"Regional Press", date:"Jan 2019", headline:"AIU Inter-University Youth Festival coverage", type:"Festival Coverage", context:"Print coverage of BHU’s theatre contingent.", event:"34th AIU Youth Festival", link:"", img:"media/press/press-12.jpg" },
  { pub:"Regional Press", date:"Jan 2018", headline:"33rd AIU East-Zone Youth Festival", type:"Festival Coverage", context:"Festival press from the AIU East-Zone Youth Festival, Guwahati.", event:"33rd AIU Youth Festival", link:"", img:"media/press/press-05.jpg" },
  { pub:"Regional Press", date:"Jan 2018", headline:"Inter-University Youth Festival, stage highlights", type:"Festival Coverage", context:"Print coverage of the 33rd AIU Youth Festival.", event:"33rd AIU Youth Festival", link:"", img:"media/press/press-07.jpg" },
  { pub:"Amar Ujala", date:"Mar 2018", headline:"BHU Spandan, annual youth festival", type:"Festival Coverage", context:"Coverage of BHU’s Spandan festival, where my faculty won the theatre events.", event:"Spandan, BHU", link:"https://www.amarujala.com/uttar-pradesh/varanasi/bhu-youth-festival-spandan-winner-is-arts-faculty-again?pageId=1", img:"media/press/press-17.jpg" },
  { pub:"Regional Press", date:"Feb 2019", headline:"BHU Spandan University Festival", type:"Festival Coverage", context:"Coverage of the Spandan inter-faculty festival, BHU.", event:"Spandan, BHU", link:"", img:"media/press/press-18.jpg" },
  { pub:"Faculty Press", date:"Feb 2020", headline:"Abhikalpan, Faculty of Social Sciences festival", type:"Festival Coverage", context:"Coverage of BHU’s Abhikalpan festival.", event:"Abhikalpan, BHU", link:"", img:"media/press/press-01.jpg" },
  { pub:"Film Press", date:"Upcoming", headline:"Safed Bhalu, documentary", type:"Documentary Coverage", context:"Coverage of the documentary Safed Bhalu (dir. Prof. Nilambuj Singh).", event:"Safed Bhalu", link:"", img:"media/press/press-15.jpg" },
  { pub:"NCC Press", date:"Jun 2019", headline:"International Yoga Day, NCC performance", type:"Event Coverage", context:"Coverage of an International Yoga Day performance and observance.", event:"International Yoga Day (NCC)", link:"", img:"media/press/press-13.jpg" }
];
