// Sprites del jugador, formas, enemigos, recursos y Fichi.

const SP={};
const pTop=["...rrrrr....","..rrrrrrr...","..rrrrrrrrrr","..hsssssh...","..sksssks...","..sssssss...","...bbbbb....",".sbbbyybbs..",".sbbbbbbbs..","..bbbbbbb..."];
SP.p0=chr([...pTop,"..nn...nn...","..kk...kk..."]);
SP.p1=chr([...pTop,"...nn.nn....","...kk..kk..."]);
SP.cometa=chr([".....c......","....ccc.....","....cwc.....","...ccwcc....","...cbbbc....","..cbbbbbc...",".ccbwbwbcc..","cccbbbbbccc.","cc.rr.rr.cc.","...o...o....","...y...y...."]);
SP.dragon=chr(["..kkkkkk....","..krrrrrrrr.","..kssssk.rr.","..sksksk....","...ssss.....",".wwwwwwww...","swwwkwwwws..","s.wwwwww.s..","...wkwww....","..kk..kk....","..ss..ss...."]);
SP.topo=chr(["...yyyyy....","..yyyyyyy...","..ttttttt...",".ttkttktt...",".ttttttttt..","..ttpppt....",".tttwwwttt..","tt.ttttt.tt.","...ttttt....","..tt...tt..."]);
SP.grua=chr(["....zz......","....ee......","..zzzzzz....",".zzcczzccz..",".zzcczzccz..",".zzzzzzzzz..","..zeeeeez...","..z.zz.z....",".z..zz..z...",".z......z...","..z....z...."]);
SP.pinball=chr(["...zzzz....","..zwwzzz...",".zwzzzzzz..",".zzkzzkzz..",".zzzzzzzz..",".zzzkkzzz..","..zzzzzz...","...zzzz...."]);
SP.bolido=chr(["..kk..kk...","..rrrrrr...",".krrccrrk..",".krrccrrk..","..rrrrrr...","..ryyyyr...","..rrrrrr...",".krrrrrrk..",".krroorrk..","..o....o..."]);
SP.ninja=chr(["..kkkkkk...",".kkkkkkkp..",".kkwkkwkpp.","..kkkkkk...",".mkkkkkkm..","mkkkmmkkkm.","..kkkkkk...","..kk..kk...","..ee..ee..."]);
SP.dj=chr(["..kkkkkk....",".k.pppp.k...","kk.ssss.kk..","kk.sksk.kk..","...ssss.....","..pppppp....",".spkwwkps...",".spwkkwps...","..pppppp....","..nn..nn....","..kk..kk...."]);
SP.pizza=chr(["...wwww.....","..wwwwww....","..wwwwww....","..ssssss....","..sksksk....","..hhhhhh....",".wwwwwwwoo..","swwwwwwoyo..","..wwwwwooo..","..nn..nn....","..kk..kk...."]);
SP.mecha=chr(["...eeee.....","..elcclle...","..elllle....",".zzzzzzzz...","zlzzeezzlz..","zlzzzzzzlz..","zz.zzzz.zz..","...zzzz.....","..ll..ll....",".eee..eee..."]);
// enemies
SP.bug0=chr(["..k....k....","...k..k.....","..gggggg....",".gwkggwkg...",".gggggggg...","gdgggggggd..",".gdgggggdg..","..g.g.g.g..."]);
SP.bug1=chr(["..k....k....","...k..k.....","..gggggg....",".gwkggwkg...",".gggggggg...","gdgggggggd..",".gdgggggdg..","...g.g.g.g.."]);
SP.turret=chr(["....ee......","...ezze.....","..eeeeee....",".erryyrre...",".errkkrre...",".eeeeeeee...","..ezzzze....",".eeeeeeee..."]);
SP.inv0=chr(["...cccc.....","..cccccc....",".ccmccmcc...",".cccccccc...","..c.cc.c....",".c.c..c.c..."]);
SP.inv1=chr(["...cccc.....","..cccccc....",".ccmccmcc...",".cccccccc...","..c.cc.c....","..c....c...."]);
SP.slime=chr(["....yyyy....","..yyyyyyyy..",".yyokyyokyy.",".yyyyyyyyyy.","yyyyoooyyyyy","yyyyyyyyyyyy",".oooooooooo."]);
SP.mini=chr(["..yyyy..",".yokyok.","yyyyyyyy",".oooooo."]);
SP.claw=chr(["..zzzzzz....","...ezze.....","..zzeezz....",".zz.ee.zz...",".z..kk..z...",".z.krrk.z...","..z.kk.z...."]);
SP.ghost=chr(["...mmmmm....","..mmmmmmm...",".mmwkmwkmm..",".mmmmmmmmm..",".mmpmmmpmm..",".mmmmmmmmm..",".m.mm.mm.m.."]);
SP.ball=chr(["...zzzz.....","..zwzzzz....",".zwzzzzzz...",".zkzzzzkz...",".zzrzzrzz...",".zzzkkzzz...","..zzzzzz....","...zzzz....."]);
SP.gold=chr(["..y.yy.y....","..yyyyyy....",".yykyykyy...",".yyyyyyyy...","..ywwwwy....","...yyyy.....","..oyyyyo....","..oo..oo...."]);
// resources 8x8
const RES={
 F:{n:'Ficha',s:["..yyyy..",".yyooyy.","yyoyyoyy","yoykkyoy","yoykkyoy","yyoyyoyy",".yyooyy.","..yyyy.."]},
 C:{n:'Chip',s:[".z.z.z..","zggggggz",".gdyydg.","zgdyydgz",".gddddg.","zggggggz",".z.z.z.."]},
 K:{n:'Cable',s:["zz......","zzz.....",".erb....","..rbb...","...brr..","....brr.",".....rbz","......zz"]},
 B:{n:'Botón',s:["........","..rrrr..",".rpwrrr.",".rrrrrr.","ekrrrrke","eeeeeeee",".eeeeee."]},
 P:{n:'Píxel',s:["..mmmm..",".mppppm.","mpwppppm","mppppppm","mppppppm","mppppppm",".mppppm.","..mmmm.."]},
 T:{n:'Ticket',s:["........","oooooooo","oyyyyyyo",".ykykyy.","oyyyyyyo","oooooooo"]},
 R:{n:'Resorte',s:["zzzzzz..",".lllll..","zzzzzz..",".lllll..","zzzzzz..",".lllll..","zzzzzz.."]},
 V:{n:'Cristal CRT',s:["..cccc..",".cwwccc.","cwcccccb","cccccccb","ccccccbb",".ccccbb.","..bbbb.."]},
};
const RK=Object.keys(RES);
for(const k of RK){RES[k].c=outline(mk(RES[k].s));RES[k].url=RES[k].c.toDataURL()}
SP.heart=mk([".rr.rr..","rwrrrrr.","rrrrrrr.",".rrrrr..","..rrr...","...r...."]);
SP.heartE=mk([".ee.ee..","e..e..e.","e.....e.",".e...e..","..e.e...","...e...."]);
SP.shield=mk([".cccc.","cwcccc","cccccc",".cccc.","..cc.."]);
SP.joy=chr(["....rr......","...rwrr.....","...rrrr.....","....kk......","....kk......","....kk......",".eeeeeeee...","elllllllle..","elyllllble..",".eeeeeeee..."]);
SP.mimicA=chr(["kkkkkkkkkk","kppppppppk","keeeeeeeek","kennnnnnek","kennnnnnek","kennnnnnek","keeeeeeeek","kekrkykcek","keeeeeeeek","keeeeeeeek"]);
SP.mimicB=chr(["kkkkkkkkkk","kppppppppk","keeeeeeeek","kerknnkrek","kennnnnnek","kewkwkwkek","kenwkwknek","kekrkykcek","keeeeeeeek","kek....kek"]);
SP.speaker=chr(["eeeeeeeee","ekkkkkkke","ekzzzzzke","ekzkkkzke","ekzkwkzke","ekzkkkzke","ekzzzzzke","ekkkzkkke","ekkzkzkke","eeeeeeeee"]);
SP.pixelon=chr(["..pp..mm...","..pp..mm...","mm..pppp...","mm..pwkp...","..ppppkp.mm","..pp..pp.mm","mm..mm.....","mm..mm....."]);
SP.moleE=chr(["...tttt.....","..tttttt....",".ttkttktt...",".tttppttt...",".ttwwwwtt...","tt.tttt.tt..","..tttttt...."]);
SP.ladron=chr(["..gggg......",".ggggggg....","..hssss.....","..skssk.....","..ssss......",".ooooooyy...","soooooyyy...","..oooo.yy...","..nn..nn....","..kk..kk...."]);
SP.bombilla=chr(["...yyyy.....","..yywwyy....","..ywyyyy....","..yyyyyy....","...yyyy.....","...zzzz.....","...llll.....","...zzzz.....","....kk......"]);
SP.worm=chr(["..oooooo....",".oyyyyyyo...",".oykyykyo...",".oyyyyyyo...",".oyrrrryo...","..oooooo...."]);
const FICHI0=outline(mk(["....yyyy....","..yyooooyy..",".yoyyyyyyoy.",".oywwyywwyo.","yoywkyywkyoy","yoyyyyyyyyoy","yoyyyyyyyyoy","yoyyykkyyyoy",".oyyyyyyyyo.",".yoyyyyyyoy.","..yyooooyy..","....yyyy...."]));
const FICHI1=outline(mk(["....yyyy....","..yyooooyy..",".yoyyyyyyoy.",".oywwyywwyo.","yoywkyywkyoy","yoyyyyyyyyoy","yoyykkkkyyoy","yoyykrrkyyoy",".oyyykkyyyo.",".yoyyyyyyoy.","..yyooooyy..","....yyyy...."]));
