/* STE Ready - Filipino (gramatika, talasalitaan, pag-unawa sa binasa). */
(function (B) {
  'use strict';
  var BOTH = B.LV.BOTH, STE = B.LV.STE, u = B.u;
  var R = [];
  function f(levels, topic, q, a, w, exp) { R.push([levels, topic, q, a, w, exp]); }

  /* ---- Bahagi ng pananalita ---- */
  f(STE, 'Pangngalan', 'Alin ang pangngalang pantangi?', 'Maynila', ['lungsod', 'ilog', 'bundok'], 'Ang pangngalang pantangi ay tiyak na ngalan ng tao, lugar o bagay at nagsisimula sa malaking titik.');
  f(STE, 'Pangngalan', 'Alin ang pangngalang pambalana?', 'aso', ['Rizal', 'Pilipinas', 'Mayon'], 'Ang pambalana ay pangkalahatang ngalan.');
  f(STE, 'Pangngalan', 'Ang "pamilya" at "kawan" ay mga halimbawa ng pangngalang:', 'Lansakan', ['Pantangi', 'Basal', 'Tahas'], 'Ang lansakan ay tumutukoy sa grupo.');
  f(STE, 'Pangngalan', 'Alin ang pangngalang basal (hindi nahahawakan)?', 'kabutihan', ['mesa', 'aklat', 'puno'], 'Ang basal ay ngalan ng bagay na nadarama o naiisip lamang.');
  f(STE, 'Panghalip', 'Anong panghalip ang angkop: "____ ay masipag mag-aral." (tumutukoy sa isang batang babae)', 'Siya', ['Kami', 'Kayo', 'Sila'], 'Ang "siya" ay para sa isang tao.');
  f(STE, 'Panghalip', 'Anong panghalip ang angkop: "____ ay pupunta sa palengke." (ako at ang aking nanay, hindi kasama ang kausap)', 'Kami', ['Tayo', 'Sila', 'Ikaw'], '"Kami" ay hindi kasama ang kausap; "tayo" ay kasama.');
  f(STE, 'Panghalip', 'Alin ang panghalip na pamatlig?', 'ito', ['ako', 'sino', 'kanino'], 'Ang ito, iyan, iyon ay tumuturo sa bagay.');
  f(STE, 'Pang-uri', 'Alin ang pang-uri sa pangungusap: "Ang bulaklak ay mabango."?', 'mabango', ['bulaklak', 'ang', 'ay'], 'Ang pang-uri ay naglalarawan sa pangngalan.');
  f(STE, 'Pang-uri', 'Anong antas ng pang-uri ang "mas matangkad si Ben kaysa kay Carlo"?', 'Pahambing', ['Lantay', 'Pasukdol', 'Pamaraan'], 'Ang pahambing ay naghahambing ng dalawang bagay o tao.');
  f(STE, 'Pang-uri', 'Anong antas ng pang-uri ang "pinakamataas ang Bundok Apo sa Pilipinas"?', 'Pasukdol', ['Lantay', 'Pahambing', 'Patalinghaga'], 'Ang pasukdol ay nagpapakita ng pinakamataas na antas.');
  f(STE, 'Pandiwa', 'Alin ang pandiwa sa pangungusap: "Kumain si Ana ng mangga."?', 'Kumain', ['Ana', 'mangga', 'ng'], 'Ang pandiwa ay salitang nagsasaad ng kilos.');
  f(STE, 'Pandiwa', 'Anong aspekto ng pandiwa ang "kumakain"?', 'Pangkasalukuyan (imperpektibo)', ['Pangnagdaan (perpektibo)', 'Panghinaharap (kontemplatibo)', 'Pawatas'], 'Ang kilos ay nagaganap pa.');
  f(STE, 'Pandiwa', 'Anong aspekto ng pandiwa ang "kakain"?', 'Panghinaharap (kontemplatibo)', ['Pangnagdaan (perpektibo)', 'Pangkasalukuyan (imperpektibo)', 'Pawatas'], 'Ang kilos ay gagawin pa lamang.');
  f(STE, 'Pandiwa', 'Anong aspekto ng pandiwa ang "naglaro"?', 'Pangnagdaan (perpektibo)', ['Pangkasalukuyan (imperpektibo)', 'Panghinaharap (kontemplatibo)', 'Pawatas'], 'Tapos na ang kilos.');
  f(STE, 'Pang-abay', 'Alin ang pang-abay sa pangungusap: "Mabilis na tumakbo ang bata."?', 'Mabilis', ['bata', 'tumakbo', 'ang'], 'Ang pang-abay ay naglalarawan sa pandiwa (paano tumakbo).');
  f(STE, 'Pang-abay', 'Anong uri ng pang-abay ang "bukas" sa "Aalis kami bukas."?', 'Pamanahon', ['Panlunan', 'Pamaraan', 'Pang-agam'], 'Ang pang-abay na pamanahon ay nagsasabi kung kailan.');
  f(STE, 'Pang-abay', 'Anong uri ng pang-abay ang "sa palengke" sa "Namili si Nanay sa palengke."?', 'Panlunan', ['Pamanahon', 'Pamaraan', 'Pang-agam'], 'Ang panlunan ay nagsasabi kung saan.');
  f(STE, 'Pangatnig', 'Piliin ang angkop na pangatnig: "Gusto kong maglaro, ____ may pasok pa ako bukas."', 'ngunit', ['at', 'kaya', 'dahil'], 'Ang "ngunit" ay nagpapahayag ng pagtutol.');
  f(STE, 'Pangatnig', 'Piliin ang angkop na pangatnig: "Umulan nang malakas, ____ nagkaroon ng baha."', 'kaya', ['ngunit', 'o', 'kung'], 'Ang "kaya" ay nagpapakita ng bunga.');
  f(STE, 'Pang-ukol', 'Piliin ang angkop na pang-ukol: "Ang regalo ay ____ kay Lola."', 'para', ['ng', 'at', 'ay'], 'Ang "para kay" ay pang-ukol na nagpapahayag ng pinag-uukulan.');
  f(STE, 'Pangungusap', 'Anong uri ng pangungusap batay sa gamit ang "Naku, ang ganda ng bahaghari!"?', 'Padamdam', ['Pasalaysay', 'Patanong', 'Pautos'], 'Ang padamdam ay nagpapahayag ng matinding damdamin.');
  f(STE, 'Pangungusap', 'Anong uri ng pangungusap batay sa gamit ang "Pakisara ang pinto."?', 'Pautos', ['Patanong', 'Pasalaysay', 'Padamdam'], 'Ang pautos ay nag-uutos o nakikiusap.');
  f(STE, 'Pangungusap', 'Anong uri ng pangungusap batay sa gamit ang "Saan ka nakatira?"?', 'Patanong', ['Pautos', 'Pasalaysay', 'Pakiusap'], 'Nagtatanong ito kaya may tandang pananong (?).');
  f(STE, 'Kailanan', 'Ano ang kailanan ng pangngalang "mga aklat"?', 'Maramihan', ['Isahan', 'Dalawahan', 'Lansakan'], 'Ang "mga" ay panandang pangmaramihan.');
  f(STE, 'Kasarian', 'Ano ang kasarian ng "guro"?', 'Di-tiyak', ['Pambabae', 'Panlalaki', 'Walang kasarian'], 'Maaaring babae o lalaki ang guro.');

  /* ---- Panlapi at kayarian ng salita ---- */
  f(STE, 'Panlapi', 'Ano ang unlapi sa salitang "magbasa"?', 'mag-', ['-um-', '-in-', '-an'], 'Ang unlapi ay nasa unahan ng salitang-ugat.');
  f(STE, 'Panlapi', 'Ano ang hulapi sa salitang "kaibigan"?', '-an', ['ka-', '-in-', 'mag-'], 'Ang ka- ay unlapi; ang -an ay hulapi.');
  f(STE, 'Panlapi', 'Alin ang may gitlapi?', 'sumulat', ['magsulat', 'sulatan', 'pagsulat'], 'Ang -um- ay nasa gitna: s-um-ulat.');
  f(STE, 'Kayarian', 'Anong kayarian ng salita ang "bahay"?', 'Payak', ['Maylapi', 'Inuulit', 'Tambalan'], 'Ang payak ay salitang-ugat lamang.');
  f(STE, 'Kayarian', 'Anong kayarian ng salita ang "araw-araw"?', 'Inuulit', ['Payak', 'Maylapi', 'Tambalan'], 'Inuulit ang buong salita.');
  f(STE, 'Kayarian', 'Anong kayarian ng salita ang "hanapbuhay"?', 'Tambalan', ['Payak', 'Maylapi', 'Inuulit'], 'Dalawang salitang pinagsama: hanap + buhay.');
  f(STE, 'Kayarian', 'Anong kayarian ng salita ang "masaya"?', 'Maylapi', ['Payak', 'Inuulit', 'Tambalan'], 'May unlapi: ma- + saya.');

  /* ---- Sawikain at salawikain ---- */
  f(STE, 'Sawikain', 'Ano ang ibig sabihin ng "balat-sibuyas"?', 'Madaling masaktan ang damdamin', ['Matapang', 'Maitim', 'Mahilig kumain ng sibuyas'], 'Madaling umiyak o magtampo ang taong balat-sibuyas.');
  f(STE, 'Sawikain', 'Ano ang ibig sabihin ng "ilaw ng tahanan"?', 'Ina', ['Ama', 'Lolo', 'Kapitbahay'], 'Ang ina ang nagbibigay-liwanag at init sa tahanan.');
  f(STE, 'Sawikain', 'Ano ang ibig sabihin ng "haligi ng tahanan"?', 'Ama', ['Ina', 'Kapatid', 'Bisita'], 'Ang ama ang tinuturing na sandigan ng pamilya.');
  f(STE, 'Sawikain', 'Ano ang ibig sabihin ng "bukas-palad"?', 'Matulungin o mapagbigay', ['Gutom', 'Tamad', 'Madamot'], 'Ang bukas-palad ay laging handang tumulong.');
  f(STE, 'Sawikain', 'Ano ang ibig sabihin ng "nagsusunog ng kilay"?', 'Nag-aaral nang mabuti', ['Naglulutong gulay', 'Naglalaro', 'Natutulog nang mahaba'], 'Pagpupuyat sa pag-aaral.');
  f(STE, 'Sawikain', 'Ano ang ibig sabihin ng "butas ang bulsa"?', 'Walang pera', ['Maraming pera', 'Punit ang damit', 'Mahilig mamili'], 'Wala nang laman ang bulsa.');
  f(STE, 'Sawikain', 'Ano ang ibig sabihin ng "bahag ang buntot"?', 'Duwag', ['Matapang', 'Mabilis', 'Malakas'], 'Parang asong nakabahag ang buntot sa takot.');
  f(STE, 'Sawikain', 'Ano ang ibig sabihin ng "pusong-bato"?', 'Walang awa', ['Mapagmahal', 'Masayahin', 'Matatakutin'], 'Matigas ang loob at hindi marunong maawa.');
  f(STE, 'Salawikain', 'Ano ang kahulugan ng "Kung may tiyaga, may nilaga"?', 'Ang pagtitiyaga ay may magandang gantimpala.', ['Dapat kumain ng nilaga araw-araw.', 'Huwag magtrabaho.', 'Mabuti ang maghintay lamang.'], 'Ang masikap ay aani ng bunga.');
  f(STE, 'Salawikain', 'Ano ang kahulugan ng "Ang hindi lumingon sa pinanggalingan ay hindi makararating sa paroroonan"?', 'Dapat tandaan ang pinagmulan at magpasalamat sa tumulong.', ['Huwag lumingon habang naglalakad.', 'Mas mabuting maglakbay nang malayo.', 'Dapat laging nakatingin sa likod.'], 'Tungkol ito sa utang na loob at pagpapahalaga sa pinagmulan.');
  f(STE, 'Salawikain', 'Ano ang aral ng "Pag may isinuksok, may madudukot"?', 'Magtipid at mag-ipon para may magagamit sa oras ng pangangailangan.', ['Magtago ng pagkain sa bulsa.', 'Huwag mag-ipon.', 'Maghanap ng sasandalan.'], 'Ang pag-iimpok ay may silbi.');
  f(STE, 'Salawikain', 'Ano ang aral ng "Ang taong nagigipit, sa patalim kumakapit"?', 'Ang taong desperado ay maaaring gumawa ng masama o mapanganib na bagay.', ['Dapat laging may patalim.', 'Mabuting kumapit sa kaibigan.', 'Magluto gamit ang patalim.'], 'Kapag walang malapitan, nagagawa ang hindi dapat.');

  /* ---- Wika at kasaysayan ---- */
  f(STE, 'Wika', 'Anong buwan ipinagdiriwang ang Buwan ng Wikang Pambansa?', 'Agosto', ['Hunyo', 'Disyembre', 'Marso'], 'Ipinagdiriwang ito tuwing Agosto.');
  f(STE, 'Wika', 'Sino ang tinaguriang "Ama ng Wikang Pambansa"?', 'Manuel L. Quezon', ['Jose Rizal', 'Andres Bonifacio', 'Emilio Aguinaldo'], 'Si Pangulong Quezon ang nagtaguyod ng pambansang wika.');
  f(STE, 'Wika', 'Ano ang sinaunang sistema ng pagsulat ng mga Pilipino?', 'Baybayin', ['Alpabetong Romano', 'Hiragana', 'Hanzi'], 'Ang Baybayin ay ginamit bago dumating ang mga Espanyol.');
  f(STE, 'Wika', 'Ilan ang titik ng Baybayin (3 patinig at 14 katinig)?', '17', ['20', '28', '15'], '3 + 14 = 17.');
  f(STE, 'Kuwento', 'Ang lugar at panahon kung saan nangyayari ang kuwento ay tinatawag na:', 'Tagpuan', ['Tauhan', 'Banghay', 'Tema'], 'Ang tagpuan ay ang setting.');
  f(STE, 'Kuwento', 'Ang mga gumaganap sa kuwento ay tinatawag na:', 'Tauhan', ['Tagpuan', 'Suliranin', 'Wakas'], 'Sila ang gumaganap at gumagawa ng mga kilos sa kuwento.');
  f(STE, 'Kuwento', 'Ano ang tawag sa pinakamataas na bahagi ng kuwento, kung saan pinakamatindi ang tunggalian?', 'Kasukdulan', ['Simula', 'Wakas', 'Pagpapakilala'], 'Dito pinakamatindi ang tagpo bago ang kakalasan.');

  /* ---- Pag-unawa sa binasa ---- */
  var T1 = 'Basahin: "Tuwing umaga, nagdidilig ng halaman si Lola Ines. Itinanim niya ang mga ito mula pa noong bata si Nanay. Ngayon, puno na ng gumamela, santan at rosas ang kanilang bakuran. Ayon kay Lola, ang pag-aalaga sa mga halaman ay parang pag-aalaga sa pamilya."';
  f(STE, 'Pag-unawa', T1 + ' -- Ano ang ginagawa ni Lola Ines tuwing umaga?', 'Nagdidilig ng halaman', ['Nagluluto ng almusal', 'Namamasyal', 'Nagbabasa ng aklat'], 'Nasa unang pangungusap ang sagot.');
  f(STE, 'Pag-unawa', T1 + ' -- Ano ang gustong ipahiwatig ni Lola sa paghahambing niya?', 'Kailangan ng tiyaga at pagmamahal ang pag-aalaga.', ['Ayaw niya ng halaman.', 'Mas mahalaga ang halaman kaysa pamilya.', 'Hindi dapat magdilig.'], 'Inihahambing niya ito sa pag-aalaga sa pamilya.');
  var T2 = 'Basahin: "Sa isang baryo, nagtulungan ang mga mamamayan nang masira ng bagyo ang tulay. Nagdala ng kahoy ang mga lalaki, naghanda ng pagkain ang mga babae, at nagbuhat ng mga pako ang mga bata. Sa loob ng tatlong araw, naayos nila ang tulay."';
  f(STE, 'Pag-unawa', T2 + ' -- Anong katangian ang ipinakita ng mga taga-baryo?', 'Bayanihan o pagtutulungan', ['Pagiging madamot', 'Katamaran', 'Takot'], 'Lahat ay nag-ambag para ayusin ang tulay.');
  f(STE, 'Pag-unawa', T2 + ' -- Ano ang sanhi ng pagkasira ng tulay?', 'Bagyo', ['Lindol', 'Sunog', 'Baha na gawa ng tao'], 'Sinabi sa unang pangungusap na bagyo ang sumira rito.');
  var T3 = 'Basahin: "Mahalaga ang pagbabasa ng aklat araw-araw. Nadaragdagan nito ang ating kaalaman at nahahasa ang ating isip. Higit sa lahat, natututo tayong umunawa sa damdamin ng ibang tao."';
  f(STE, 'Pag-unawa', T3 + ' -- Ano ang pangunahing diwa ng talata?', 'Mahalaga ang araw-araw na pagbabasa.', ['Mahal ang aklat.', 'Ayaw ng mga bata magbasa.', 'Bawal magbasa sa gabi.'], 'Ito ang unang pangungusap at pinatutunayan ng mga kasunod.');

  B.addHand('filipino', 'fl', R);

  /* ---- generators ---- */
  var SINGKAHULUGAN = [
    ['maganda', 'marikit'], ['matalino', 'marunong'], ['mabilis', 'matulin'], ['masaya', 'maligaya'], ['mahirap', 'dukha'], ['bahay', 'tahanan'],
    ['matapang', 'magiting'], ['galit', 'poot'], ['tulong', 'saklolo'], ['pangarap', 'mithiin'], ['tahimik', 'payapa'],
    ['malungkot', 'nalulumbay'], ['lungsod', 'siyudad'], ['guro', 'maestro']
  ];
  var KASALUNGAT = [
    ['mataas', 'mababa'], ['malaki', 'maliit'], ['mabilis', 'mabagal'], ['masaya', 'malungkot'], ['malinis', 'marumi'], ['mainit', 'malamig'],
    ['mahaba', 'maikli'], ['magaan', 'mabigat'], ['matapang', 'duwag'], ['mayaman', 'mahirap'], ['matamis', 'mapait'], ['maaga', 'huli'],
    ['tama', 'mali'], ['buhay', 'patay'], ['liwanag', 'dilim'], ['matalino', 'mangmang'], ['masipag', 'tamad'], ['bago', 'luma'], ['malapit', 'malayo'],
    ['malambot', 'matigas'], ['simula', 'wakas'], ['lakas', 'hina'], ['tagumpay', 'kabiguan']
  ];
  var BILANG = [
    ['isa', '1'], ['sampu', '10'], ['dalawampu', '20'], ['limampu', '50'], ['isang daan', '100'], ['isang libo', '1000'], ['labindalawa', '12'], ['labinlima', '15'], ['tatlumpu', '30'], ['apatnapu', '40']
  ];
  var BUWAN = [['Enero', 'unang buwan'], ['Pebrero', 'ikalawang buwan'], ['Marso', 'ikatlong buwan'], ['Abril', 'ikaapat na buwan'], ['Mayo', 'ikalimang buwan'], ['Hunyo', 'ikaanim na buwan'], ['Hulyo', 'ikapitong buwan'], ['Agosto', 'ikawalong buwan'], ['Setyembre', 'ikasiyam na buwan'], ['Oktubre', 'ikasampung buwan'], ['Nobyembre', 'ikalabing-isang buwan'], ['Disyembre', 'ikalabindalawang buwan']];

  B.addGen('filipino', [
    u.pairGen(STE, 'filipino', 'Talasalitaan', SINGKAHULUGAN, function (p) { return 'Alin ang kasingkahulugan ng "' + p[0] + '"?'; }, function (p) { return 'Ang "' + p[0] + '" at "' + p[1] + '" ay magkasingkahulugan.'; }),
    u.pairGen(STE, 'filipino', 'Talasalitaan', KASALUNGAT, function (p) { return 'Alin ang kasalungat ng "' + p[0] + '"?'; }, function (p) { return 'Ang kasalungat ng "' + p[0] + '" ay "' + p[1] + '".'; }),
    u.pairGen(STE, 'filipino', 'Bilang', BILANG, function (p) { return 'Ano ang bilang na "' + p[0] + '"?'; }, function (p) { return p[0] + ' = ' + p[1] + '.'; }),
    u.pairGen(STE, 'filipino', 'Buwan', BUWAN, function (p) { return 'Ang buwan ng ' + p[0] + ' ay ang:'; }, function (p) { return p[0] + ' ang ' + p[1] + ' ng taon.'; })
  ]);
})(window.STEBank);
