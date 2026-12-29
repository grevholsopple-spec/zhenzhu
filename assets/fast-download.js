// 臻筑官网 · 首次安装加速。只接受与签名清单、网页和本地分片表完全一致的公开原包。
(() => {
  'use strict'
  const version = '4.2.0'
  const name = 'zhenzhu-' + version + '-win-x64.exe'
  const url = 'https://github.com/grevholsopple-spec/zhenzhu/releases/download/v' + version + '/' + name
  const whole = '0280674c1577e3d033f871e353e85d91b034c4785e728c849831156840456b96'
  const total = 973540810
  const unit = 1048576
  const block = 4 * unit
  const hashes = ["f09d3be6af13ed5e480f522cfb1240a1fbd077f979cbd8cff56a2ea4282b8419","a089f156978d64a099d9766c76caa06c04d1494fdb6463c859c264ccfe8e51d1","4a0cf4143a00bd9a107a17b5e171b3f82bd10e295422ef4cbb9452ca817359e8","3d91db4dac5677fbf2a259104c8174564e5f799e2ce4e786fc6c19541379aafe","47ba4888d87b56abb600775a0f1001aaabaa5aafed05a49ac71a64c415f245af","2d3f7f993cca9e455d7f94bab4f0ae53e722dc2d3b028251229130e9dbdbac6e","8eec0e508ed84241ded1ef716b2c50297ef190d17949bfd0f5d6e22684646eb7","67ac2b80ab1986ca47180c208f0726c31fbb8f8c646e249d007870c3ee125a51","db83cff0b52cc610c84062536bdb33c168705c03ef868c0c21e52e3679c81c64","292d18a6cb90d433fdc90d25383479aad4233e834188ec6ee8ed65e2687b6260","683d2a1cd0188c5d533411d4a38642ba72289d574e78f33dd0de9800a2e43cd2","f4d6713cabedcd0599d9868a60ecce1ef8a2587381d41e15f03bf3aee4e05e45","a06648dc5d897803bc5eee30a1a4ba92a0a9f85f46d970ebc76b8e49c6f9fe06","8067a330c582f758abd8c53bfc07157326cce17b8042e1348be18ce10be03f7a","7454b0125e7c886ec0a99a05a0dad9719a8a8f45dba1a69d8c02ee2149fc9e20","c4b3c29ab922ee1f1126930be870c92a1bb248a09e0514ebc8159174eababe1a","fdc707a8b29aebcf2574b59bd4b4570a6a2b08398077dfed90f2cf066ba2fc99","485868148687e159e4ea950cf216f12062b7a4a9d511ce52b83de04793a0d516","b5d962084794961e0471b3126e43d1895e461349c89b95235f0abc61807ace8d","b84b63b193ecea79629b2b8b6f21a159dba07f5516242d427427eafdba3ae0ad","7765235b36c9adadc08516877423df281a13259271e8ddd59a4d145337f51099","7efbd917ddefc267e99fd53bdb6350a3d5e2f8c6ed83c98d676a8bf6f1f2835f","fb368ed280281ffa3786e7801736252c412c865ee850a8aa86ea208c94bd552b","7728a937b217cf8cc23d7ed7a047388f07f7209d4b51b879da26ab33049a1a6a","24fe2f8bdbaa407ad202142d02204223bce12e2eebb599ad5b646467c13d9bc8","7ef378e71c7afabe0a6f7908f3983d3aabda7f336ff5a0846d172d6fc0689cbe","3e86a69d9ab2cebf9f4f95da23cfcb192d44fda1b91faef0af4beefdf54dbc7a","32d9129c20c171ad45916f9caaba6e262f0f9c3e937188599227ed86e9926ead","7f8002aa1e049fd624ab7bfd009af88923c8ee90580101459d4d8103f7d66303","234ef1cb4d08f84d6abc90ede309ab23635e8f418052ed3ba2c2c5564024ab6e","3500ebd19227b2cc10c535395f673d62903b59f3428db05e237066ec8c07f618","11734ee1c41b335c644f0524a460a3a8f2f3c8620909aa154d779cf4af294ddb","d97bd9a9e67d52c339f2d55f9ea13764bda4edf13b316d2d158ff841d8d00db7","93501d9936d9d4887719e3302b777b5d5ff2cebca0c262b7a5741953bc3c1aa1","0cba092283ccdce71178be238861f6643cfbd6d5f54fb514dbf5e74df8132bce","bc20903cd6de7737a0a1ea8ddb5804982645099e5d99c315e80b4259d597fa23","1e6dbf2ed3c57a9917d83c433e760b2efa7b25b2482dbfabf835cb60646d416f","23cc049879eec187a9a00e0f59514ad6a8c5ce02234f96728f98c744692ff68f","401119149a91af58128c2e0b91abb0e9ac0c7fb5a57147f2bcc904015f135728","fb0d7b294ab32614296c2836f5b6282a3e2b3c53cf51b811d279eb80044b87d9","9dc3013d49e46428932a7b6b862a3f5becb98fe3705fd76414d5cc50784b9170","66be912834187d7e6958d86028e555c968b3e51f2baf545bbc33c5b95d156f1b","2b9791fbda40a34fffbe3f8762458a4e288350d439aac7a9a5e204d0f664cc13","ff589615c5faf81f3e079baf837086da3a97d8248311ad1f39b35ccb6eeb7d37","ae29247bb7ecbdc8be0ec39a273a134a8e2e4b652d726a46673b9edbd1deffa6","72d98248be8b4a57bd06a9c0569eddea7084455c03cd7e6ba4c771c938342f05","633d7ad1cdc215197355a5e9a662b20579a9579e72beb17ab228641a6e1659e6","a0b36f892606d420e78c93cf0f6fb7a018715039e4a4a22f22b766a42347bf78","5083c82ad29e5d6acae2f9166fd15a07785f9526bfbcfa37772ffdcabf961123","bbe9dc69eb52067bc6e5a6a70bce84519b04310172eb507f753f0a470db67f65","120588d7604c6971444d58fbcff56e1c52e0ac946771b745d4e06bc2e83ace20","85ea863928163840e18dcbc015c471f9e093e3c35fc4e21c130f8803f2e26b9a","5d837b228dca5952e5a99247cec0ae1ee8e684f00084051b0d88f38dfaafa2e7","480917d8857fe342242be0086759a439fa1443ac7c5badacd9c1f5cf752481b9","a983a59deb2e551cec5ec77e58d2f230dafe18347cdb976e3020e23e496b033f","41c0b5491f2dfac9026c651c66e112592cab075e3eda5691d96fab9ef1744cc5","f239221dcaac2e3ba0f1d05d6d8751299fa91edfa283bf04358eb72d2e437503","f3b0e12ba2d10417fdcc24466bfd52c235ce508c8888a3ae283cb031c88b798f","ba593f513d357ac053dcfdd1f1ee23090975d5c451142d18b44183bd079b368d","7ce80fcf234a9484ef4ec78a091e2b54baa931c8c2b3d643852ca6e9e69bc11c","81d86022cc2b01cdb8cef98ae41c92d419d7446f0b6357d9b7ef538f272d17e2","e44c50e9bdbc671acd7a546be8c8b2b68c4e9e91adf199ce7a7987effd016d04","aa76037332a21b09c5aaab2bfa52281e9f211339071a4bd8e2249386caa3b11a","f29d496669aa2fd9166a6b492bb2ab42a081d2cc612d53e2fc190d0e9fb594b1","12baa112dcc3f194f6eea731563cfc8e9446622c7243bdd9cc687dd27a85a057","dbb6a67cc96b860eaeae219e8a99dd4cc705fc7652e83feaceb37f2582d6c0e2","88920552094251b3bc698a5680ea37cd49e1260cdae86c8dce8371787db0bda3","a7096995609e599a7c14c76414be1241723efa67ca7867d4757a6235eade3a1e","11ef2d47698b09acfee43c1fbfa97829e668f891e7a8e15ea6ed7fcdad2ae4f0","a59c293e18640a7f0ce48f3902b3ec77ef81d162d3dffa229f3087fd5dc493c9","3ab655a7f26db6f807a4a5ae53e6a9775ffa0f72fc3e49c3e66e48371d64ec19","0d5b98bedd18fbaf1e86bd29a5508e9a3d22ecec8eb45783e1e34ba08e7afbaa","d41aed0ec6a8bde8c85262b60c6084598380dd696754a484017d06357a439a76","76d5fc6a824a6b48cb3d61e87ae2b2ef4a2435ffb92748584b80fa3d99def658","cbba9f4447e9f7ad5f20808b6d2e3b86c1b3e403608e58d5de23e3042d6408a3","236afb9a48a06332d4571c946cd5f720c8cf2489c4c755d97b8c617d2fc1a20e","25846358b8c0168bd09118f622baea055277ee0684b60de291c97ec62fc4a32e","351801eef953d2d87d53e873c2ddec0a6d58a962d10ad7410c99795c45091e1d","1ae44f85a99185ac43575777a012518a0f4d01e631691cfb390c411919997144","146219138d3a71fc780680a0f274ab95653ae79402871f801b8cb99a75d327ab","2818a5b3a5ead318910fc98592f574b4f06a05c35ead1ef6bef1713d6ee4d1a6","1ff312c30ad8516001dd75fa5b183f0167e3ba6e4ecd51b651f1459bfb39af4a","c8579354308791a2871d6163d4777cdfeb9c65e3eb7b7ac02c267e086b514857","d4435e4551738d73869c9ef788803764cefaed0fa697f58ebd4c36e27a84a451","e0472f26bd852088da9d87884d6c06a77e2f6257d4d925a6e39fd532955c3541","4bc74081d16d50b1b09d544eca21a1c605a1c18d7548db681dd91a3ab38cdcab","450ef4c1e14b98f213b4774587d22910004a1a3c321a9d1ee9d55f1558322ec1","f5f14f5c2cf3f2dfc2b343b0f34aa588ad777dbbc9095d289d4e4fa4ba761229","753e997c87993060c4dee8a5b087292b803ea892823e52fd07817d04077a633a","dee07f1986f47e18ffda92cc89b5d52ed9e04124fdf0790cde386c464c94db7b","4dcf6962d6dba0ced6761de313b4f6939370aafeeb31bd84d1eb3dc6ae57b631","be46a3f023a149a925619101d63a2d70d077839d773e25d4eca1c21d6ef00044","ec7d3b3f74a5c893ae1ddab2f39df5ded58cd0eb4ef800634c369aed702d0a71","980c96bbe73629ccaf273bbfd34fee89979dfd4917bf5b6fca3fd149893877c3","6732d008d3b30eea50f3aeed5b91316fcce4c74cc868fa472d3aea704ae49e6d","e7f8699aaab0baa5f336d263ee80b50e1af510b0b1de5264d703250286ea8c4d","74cf378d045943f8553e7e62abe2c6196efbf4d7d6c67dacac5f52e71e5ac9bf","8d2cafcac717f919accd21dadfc73fb63b45ba40679db2c35d418740a2e7fa5c","9cb4f41f1bcf1b812279ad6cacc43948ba76e4dc3646c2f9d7e47e172089dde6","155fcb7bb7f40685f31fb0c6a6b4d339d60427b77bf6a608e4c7feb4e50b3fa5","c3b74e786581d44dbfd88a4ef90f032aa26cb67310644b777de7534725cb3a81","d152ffcc37c66f3244e8430acf4b796f3a4fef72186e210be275b0832f093954","f37c8af4350a3b6447bc3242e2c85e89ea8c15d498e3c83cb6f402c60b34a395","1ee9346a773ed8613cc0dfba76de6198362a3ece7175530b33083d472419ca63","37a583c6c5607b28ded011228964a852a983ed2767403ae34f0bd63ecf91ddca","170cbcec273c86af5da074ca7fb63fe34372463b8d9ec3e0b178608ccaf3d8d3","d91ed998d150db1348a6f4d05b4e6b8be9f72708293a940e4fac3372f3e1014c","fc257255ce8f9bdc9c4be357fcc6e02b3081ea6a515b155074551b66ca7541ef","3a7dbc6da5ddb411a64c60d3a8ecd5c51e44732c22011a6155ee4543db175617","2bcb8a223ec9987f59ba1a7289f5fd36d0d0a820c21bf24b85d593079ef7a95e","879bc5e6f4b9bae18c54db4de7705e2e0c54e3f44f47c4fd7b320f0c78f0b56d","05bd9560ac4d693088afa47528a7f375744b9264df1aff041f6c5e6878da409a","5cd615fdc4254d94e8bf73d8c112ff47b531f67fd3ff651d48b759518acb15e7","2041e6904b148eab077a9a6dc8fe2b0bb8fb985bb6400bd32b991e27de34c0f6","040e88e587beea278292648da130144edc4b61a5ae941a241f14a0dd2145c7b7","8dcfc28a12cd320f5350faa89bcf006c669b821a6bb8388404a1c4ef9079293c","c69c4013e96a984a8f5f73e2e0f6220ca886d826a6c61fa207975d666738e3b6","012b44aaaebe4d2f83e63b1a5d264d34322e3d844af1f65548418c4d8bf04208","c03f2bee943d41ea26b2eabc624743710eec353dc604cb2843400c4d907b872b","a0514d57369f237a46213b70145331058bf07eb11014c83e49036397833e6632","36da5d486f51d43342a5076190faec09584db89149c4918ecf39c85f7d2a7523","f7f9553ebb8b24eaaef24600950f60938ff3af7fa4a7f906e474c84fe45345f8","8ecfbc015d56475c8065766db7de58847ce63be6443537042840b48ec14a605a","ead4cd73660d73c05f7582a4b9c574a07e4a3fa7e7f7a89e1b3bc510d4dd1d0c","716d3606d17a95de995af4f90c0c9027a978011f68baeb76bbc52992e6fc8632","570a63125026b59c1923b3e93e870bbc59424dbc0e2ffd27d1a93dfaa8c9ae4b","13be83535b28b4599c19ba47c3da0c0b8f359f297aff3d966954ec844e5b9fc3","52700011a98ffcc615a4eee9396712c71e08083e776a50b772cfc4bc42fe7b71","c000a5f67d9594a7fe39a5570eab2f9a2fac359d44c47f7ff5957ca97c4383f1","6a283d36380a98efda40b01e6c4d21f6e62b75586b75a63b7b33824426bc4bf8","e838bf28610b28e437572c923bee3b7b5a0542cac158c426020f58e8c7de5d35","780a515d06c5a7887a344c7377c7de753a09e840ff48749d7b1efaa89816fbd0","091c4ed8dba3209f5a9b94ceca8d126aa6ee5488954f2a6ebd1f0964bcf7b6d6","c8c48f5510ade037a288ae66fb66030ba64a5688b4859dd4440df18911af015e","3190a9c3f5f1d0d4ee3f65c601872c3552bdd6198a0b5c63c4af4d4aa6c65457","85eae3200ef9c2b0a792dcb390e432a3cb871f4017b326fea8f7533c901001cd","ee41a33410167117f906052bcca1df450be07542a36901c289b56499a8490945","20422614ad7f102d4bcd1722cf667af2b579c186b57dcfe9d2d6b2010c5d24cf","b9bdeef0bcd6fd530f7865917f9c5b92c90e096045d4dbce51919368974cc613","8dd5e0a6731d8ea1fcfce65047ac62d28d5096d16c6b8257670cea9372ea499f","80eccdc24c5c945eb376980056f170f23e5a792c94413397d853aaceb1f1b7c7","e9ee931ca4d39514f9ccf537bdd6a0681bf5f544a249ff15b21c7a24fd73078d","2b09ffe161f8b31b504c06918916f39f7533f9f63271ebf9db00268400c2e6d4","d1096487c7b90426346bbbc0994b5be5e77adcd3172b5f40fbf6e1318bcf61e1","8d0883c00a4269a1928b7d60d0dadcb5153832b75912b309bc199a107fcc0a6d","43f7250451683e3db045f246b7b945db5c746aaccdb0b0831508461b7c27f90a","4d3e60b583713332da1fbbed656fa55bc373d26e59e0e2a0a97dfb2c122b1c98","935e5db22f77a19c5fe5011d5d01dba084d59d6acf302b0825152c3993c4d2e3","b7e50c49605322760f0b8e6717763c649c4fbb050412279336f2a7daabcb037b","071d057be9464b25cf119543d6df42bc80332ab24aa6f9af7ff2c378fe0057be","17fd19ef93d865fddccc39569d241201b821d0b6f66df1d0901adc5e4169ee53","2adeb63da7ce91eadd370015645b33997eeb9e5273eb7bdb77923b893c6a7cb5","b62066f63868caf76c6b83d2d23c93ad8b562e39196b9e227e706a37713008d7","8a6b352533f06e8c20551eb66edc773d897b13d72e8326e770d7f4450d8485ea","2bc63f2ee96ff4c1750ddc8c483d2cc496a69e701a68b704be21495c7916de79","77c9e5d679b48be9a863b85ae16bc031989c464d8bd5a6c9dcb8d68b885e5d6e","c613fba8aff135ba342193ff4c1c290937c63860090b153c8b61f00d18520111","b67e0d56178506313d6d1a9970df21b84abc9d42311cf7865e62e5a5ab937a8a","fde341c118f2bb76b35f7b1584b89f0da1c23abb46704a42d735b07493d4f9ba","fa1c0c3e0a2d5cb8dc734dcd9e42c7433f2f29fc7a9bd18cd1f71d1c7c112997","3bd98e5067721b636840d0083ffcd8f15fabf4524efd7f1a6885a3949323ce66","e3b0fc83f552be2a7ba5c65d46a33f474c31a9ce7f8e982ad62a17d6b27ebc18","c40ebf76051fa93a6f1211e4f297ff5156fa603778050114da21e51df8bfabe0","d3343599f6660df3335266a6f872233b508f0043ce7036ef0215fd83f5c2807b","458b5a22ca0b223486b34be860944a9bca19f4005ea4f0a06b5d7de2cad55600","852f2769e9002427a2fcbe0bc499504665105a4c47c04af520bca30038b378d9","2ce21e074b8531dcf8c60fde9d9f18c6ffdd1e364aae93ab5ca576bb42bbea8e","04a5c143ed00ae7718ab6d7a3fab19979191f1a8845015b3ce37350fab3918e2","82d4ae5479fba7316f510cc2d8318d33460fb42210790a6d8f48fa1d5ce4ba0b","eb8ca477f55a21b284e85ce8b286fb78239bcbe6efc796631e513cbb1aa3fadc","5ec665a84093df6a8f9469ea05087a346ad5b6e22f6a4319a4937876ebb8f0b4","591ecd695c71fee200beb0ca0bc5fe14031860bca9f936cd6caf8acea325c85c","33085c12e82c490068a2c1c6f3651f1880bd7b54aa26de186f3c467dfe1fe31e","7841a455165bbb0e97818fb231c64897722f42400ffdf50bb3ff19ed40d5606b","c42c37cc88bb529a8cc11d52c3ef742bb9d5157796996f16a90b7efeb3db1f00","04d428b7885ace592c475adab7d0d73e7f81b8be1ada7d3d2ccc5010949baacc","7076a19a9ddaab462936b12785ebd5290d386ba762f0c45cef3770856cd8fb07","28df33024152b9f3387f71d26c0e5fc3a980ac059202da5e4714a0a4888c3ef0","311432c25d29a24086ee1d6ca497e120c24eac877c62559baeb8b4015f29f74d","68051e7740f8cc5111b998e8e4ea52dfc9eb9af259f9a46646d15e6b85c6d312","aa3ea19d419292c699464f445db60dd39c392edf011b8fffa7078715250a5abf","ca0ef12317761a84ccfced9aa8cbe054b9e9463d10b051c8e95abb7bf5dc9bd6","a2675a24636262d39f2a5d436316f05c6f571abe7a35822ae3dc0aa688c91e26","93c7566635b1fffc872fd45e2df17eb52cc1e86376eb7d5aa70d459cc51f3c7e","263f94ecd8e86f03e78ecd9d1cb6d10a2bcf80eca5b47767ec4cc790403fe1dd","12335a97b121034c8178b792044efa7878ef2f9da6d4c7498efca63f36a590bb","f6503d217daed4b655135647fdd9717efa56cc2ccab6eca8e0f81713f9179b5e","53d88e05e9774603c1adf2ed074c55eb08e8edc48fceb220afd1a645235b3194","36701473992da96fe15de231ac59cf6ba0f55ccb9996dd826cec6e7ad3b3f778","97c46d0f70caf3d1db57e60e2eeaf643d0ada6af379c1764d09ca468b85b9b6f","ece8154d06a956db4809b42c5556bf8e60e4a926b2cc0a42c2850703a32af67b","653978e874667772c7c1732f4dbfcc6d9bfd35e2f4278f1fe29d50954413368f","ebd2405c9aec1547cce4d4f64d5213e829ad2474b67bd0927c3f41a3fd36d2e1","fb2ca2b3fb052856e6bdac3bdb871003e3c0eed632fe991bb28d5e05a9a27b23","0d668ea790e41190dd8e35d84ba011d9098bdf0baff40f629cbd83f16cb30ec2","e7a95ecfd1114613d7188cf08406e760489a949f37f6c3457dc6a292324ba391","a1a8c4e50d5f2e072436e99012f24fc826a127e7520585b92c7c604d7cbcfa75","753c609e88a0a25ad11cc885c5f2c618f91e4330797e41c16ad45df59f7734ae","561a22adec7e93bcc69e4159f91237636293d458ee8188d283963d611e2d906a","1baa77b9fc99b8c11e3501437bd680bbd8a8d56b48368a2f623650d71ff98ac2","ab4ae1263f412a5777b3582cf0c1414d5fa1c863b17ea829c441c8b7a8405868","d5e30aa12e60c819598638d860aa2d39385c704d4e72049d5b134a4064762aea","f2ac87ce1134ed7dc18fd25e406193a5b3b6fa4ac1a0713b962f37371502496d","213e7b1bc4f90a013b18de6a0d126f22f2cb201035add03c1e737d16be565b85","79c82ead625303ca4e100389fb7ffaa63111fc02f5c92859d87d4645a8b4aac8","f58f8cd3366c8c81e8a97e4e9d692d874de83b5eaa2aeff44e6f1a44d6919203","0bfb674799ffc251f3d8e9d3b5bbef9740148b48d9bef01eceb1017e852902d4","d03a3e696e013d30409afe71da17eb840654af7019adcb9fb58dba5309dbae2c","0f96f398c342831565bd525a2ec4da33d871f1a8b87f0b83a31b484430076cc5","797f2f02a900da5e7369e45ee455cf308cb03aa1119d57da33f0326df3217f39","2fd0e84ac9ce5a602c87b742b9c0b9ad92a2ab41ec171983944401ebb1bcbd52","3b9d4a654352102708d325e6a2142f44548910feeee76550acdfd052b95c4c51","615cfa8f2d78e0ea446213adc4393f220bec7fb0c1ed933d8a6a07c0663a57b0","108863ff364e002d54d202c354b722c5ae1547e0683339844a0f177307d84f80","8a75c173a27fcdf3fc4b4032a051692005569b06888c9d92cd29a1de07e62662","0afecfb38639117b4f95402eb9dab7e85563677ea10401c2c834092936a8c0ac","82d3eba83f1f2b338903e5175e2a9c504958b9d17fe894ef3401dc0c2e0ba75b","b7255b4efe81a9a77757c80821c6753e4db0da3f73c6098f56f2fc743b53a6c6","5f26313db3fd3c59ae23c9a40e0fb9166ce973924bc0d74bcc2ed9c87f180352","d7b2d6c062667334d1ece0dc2355ef7103e4e7be82152dd08e690d805ed618d9","cd017067fdb56def973030973ccb7b4b009741f31d700b03b787023ca85f4574","8a9060d3df857a3c71a23eed65a07fa9fd21927c2261611bb0fce5e2561cdbdd","3f57fd19e7bb74a77ee0d7871c753d7a948f5d2dc456ab21bd9709e0aff769b6","e5950f49aade8602d16ed9e07130df33941fd8a528ed3d5c7394f93f01171311","f37908f401539727eabeeb3f2f6791a6360d851c5f0832c481af1b1afef1fd5e","bbf5de0a86d077b3070e6e6ae3b1b19a5f1a4a3b4abd1e523406a345f2202400","55a81bdba38beea73673d079cb74f4864b06f9d18e83c340fdfae6a43341025a","f431e29244fe109879fcfdd71acb101794dd769234ae12baf0afde651ad84786","a1c65c818a2dbbd338d2b372740d68e5ab93cdef464da8091f3b696aaeed291f","423fb387c0a8e6f3545a2796358906dce3331ffa322ce072fb0f5ad10f3eb319","d8f76bb3b4157ac0c299747ab8bd4a8845965f0ec3984ad71a4f1d2034c95684","01a08d1c3842d7c07128cc042ab5cd71e03b70b78fc52579e1fd9b7363c72c3f","6b57f9ca9e7aa2d11bcfa8aef29740f4d295f01c222a3dfa21377ab9c6618e11"]
  const dbName = 'zhenzhu-installer-' + whole
  const el = id => document.getElementById('fast-' + id)
  const start = el('start'), meter = el('progress'), panel = el('panel'), status = el('status')
  const clear = el('clear'), save = el('save'), stop = el('stop')
  const primary = document.querySelector('a[data-zz-update-download]')
  const current = () => primary.href === url && document.querySelector('[data-zz-sha]').textContent.trim().toLowerCase() === whole
  const length = i => Math.min(block, total - i * block)
  function setupPlatforms() {
    const win = el('windows'), mac = el('macos')
    if (!win || !mac) return
    const apple = /mac/i.test(navigator.userAgentData?.platform || navigator.platform || navigator.userAgent)
    const select = isMac => {
      win.setAttribute('aria-pressed', String(!isMac))
      mac.setAttribute('aria-pressed', String(isMac))
      document.querySelectorAll('[data-windows-only]').forEach(p => { p.hidden = isMac })
      document.getElementById('macos-info').hidden = !isMac
    }
    let isMac = apple
    function route() {
      if (location.hash === '#macos') isMac = true
      if (location.hash === '#windows') isMac = false
      select(isMac)
    }
    for (const button of [win, mac]) {
      button.disabled = false
      button.onclick = () => {
        isMac = button === mac
        select(isMac)
        history.replaceState(null, '', isMac ? '#macos' : '#windows')
      }
    }
    window.addEventListener('hashchange', route)
    route()
  }

  // 仅在本机比较 4.2.0 的公开文件。文件名、内容和结果均不发往网络。
  let candidate, resumeRepair, task, objectUrl, paused = false, checking = false
  const repair = el('repair'), repairBox = el('repair-box')
  function setupFileCheck() {
    const input = el('file'), result = el('result')
    if (!input || !result || !window.crypto?.subtle || !Blob.prototype.arrayBuffer ||
        hashes.length !== Math.ceil(total / block)) return
    el('check').hidden = false
    el('fallback').hidden = true
    const report = text => { result.textContent = text }
    input.onchange = async () => {
      const file = input.files[0]
      if (!file || task || checking) return
      if (!current()) return report('官网版本已变化，请刷新后再校验。')
      input.value = ''
      checking = input.disabled = true
      if (start) {
        start.disabled = true
        if (resumeRepair) start.textContent = '加速下载 Windows 版'
      }
      candidate = resumeRepair = undefined
      if (repairBox) repairBox.hidden = true
      try {
        if (/\.(dmg|pkg|app)$/i.test(file.name)) return report('这是 Mac 文件扩展名。请在 Windows 电脑上下载 .exe 安装包，切勿改名运行。')
        if (/\.(crdownload|part|download)$/i.test(file.name)) return report('文件还在下载中，请等待浏览器显示下载完成。')
        if (!/\.exe$/i.test(file.name)) return report('请选择臻筑 4.2.0 的 .exe 文件。请勿运行压缩包、差分数据或自行修改扩展名。')
        if (!file.size) return report('文件为空，请勿运行。请从上方对应的 Windows 入口重新下载。')
        const head = new Uint8Array(await file.slice(0, 2).arrayBuffer())
        const hasHeader = head[0] === 77 && head[1] === 90
        if (!hasHeader && file.size < block) return report('文件缺少 Windows 程序头，请勿运行。请从官网重新下载，避免把网页另存为程序。')
        const mismatch = '文件与臻筑 4.2.0 公开版本不符。请先确认版本和下载进度，勿运行不明文件。'
        const matched = '与官网发布的文件一致。若仍有弹窗，请记录文件名和弹窗前的操作，联系技术支持。'
        if (file.size < block || file.size > total) return report(mismatch)
        const reusable = new Set()
        let intact = 0
        for (let i = 0; i < hashes.length && i * block < file.size; i++) {
          if (i % 10 === 0) report('正在本机校验安装包… ' + Math.floor(i * 100 / hashes.length) + '%')
          if (await valid(file.slice(i * block, (i + 1) * block), i)) {
            reusable.add(i)
            intact += length(i)
          }
        }
        if (!current()) return report('官网版本已变化，请刷新后再校验。')
        if (intact < total) {
          if (!intact || !repair?.onclick || !repairBox || !current() || task || objectUrl) return report(mismatch)
          candidate = { file, reusable }
          repairBox.hidden = false
          repair.textContent = '修复安装包 · 约 ' + Math.max(0.1, Math.ceil((total - intact) / unit * 10) / 10) + ' MiB'
          return report('与官方 4.2.0 安装包部分匹配，原文件请勿运行。可复用 ' + reusable.size + ' / ' + hashes.length + ' 个分片。')
        }
        report('Windows x64 4.2.0 完整安装包。' + matched)
      } catch {
        report('无法读取文件。请等待下载完成，关闭占用文件的程序后重试。')
      } finally {
        checking = input.disabled = false
        if (start) start.disabled = false
      }
    }
  }

  setupPlatforms()
  setupFileCheck()
  if (!start || !primary || !window.indexedDB || !navigator.locks || !window.crypto?.subtle ||
      !window.AbortController || !window.ReadableStream || hashes.length !== Math.ceil(total / block)) return

  const message = s => { status.textContent = s }
  const decoded = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))
  function fail(reason) { throw new Error(reason) }
  async function timed(signal, ms, fn) {
    signal.throwIfAborted()
    const controller = new AbortController()
    const abort = () => controller.abort()
    signal.addEventListener('abort', abort, { once: true })
    let timer = setTimeout(abort, ms)
    const touch = () => { clearTimeout(timer); timer = setTimeout(abort, ms) }
    try { return await fn(controller.signal, touch) }
    finally { clearTimeout(timer); signal.removeEventListener('abort', abort) }
  }
  async function verifyRelease(signal) {
    const manifest = await timed(signal, 12000, async s => {
      const r = await fetch('platforms/first-install.json?t=' + Date.now(), {
        redirect: 'error', credentials: 'omit', cache: 'no-store', signal: s
      })
      if (!r.ok) fail('manifest')
      return r.json()
    })
    if (manifest.version !== version || manifest.installerUrl !== url || manifest.sha256 !== whole ||
        !/^[\w-]{86}$/.test(manifest.sig) || !current()) fail('manifest')
    const key = await crypto.subtle.importKey('raw', decoded('0Af4aXSTTFtOejA0dxnt8NtDGikW4JsZWLrp1d3uACA='), 'Ed25519', false, ['verify'])
    const text = 'zhenzhu-first-install/v1\nversion=' + version + '\nurl=' + url + '\nsha256=' + whole
    if (!await crypto.subtle.verify('Ed25519', key, decoded(manifest.sig), new TextEncoder().encode(text))) fail('manifest')
  }
  function openStore() {
    return new Promise((resolve, reject) => {
      const q = indexedDB.open(dbName, 1)
      q.onupgradeneeded = () => q.result.createObjectStore('parts')
      q.onerror = () => reject(new Error('storage'))
      q.onsuccess = () => resolve(q.result)
    })
  }
  function access(db, action, key, value) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction('parts', action === 'get' ? 'readonly' : 'readwrite')
      const store = tx.objectStore('parts')
      const req = action === 'put' ? store.put(value, key) : action === 'get' ? store.get(key) : store.clear()
      tx.oncomplete = () => resolve(req.result)
      tx.onabort = () => reject(new Error('storage'))
    })
  }
  async function valid(data, i) {
    if (!(data instanceof Blob) || data.size !== length(i)) return false
    const sum = new Uint8Array(await crypto.subtle.digest('SHA-256', await data.arrayBuffer()))
    return Array.from(sum, x => x.toString(16).padStart(2, '0')).join('') === hashes[i]
  }
  // 每次最多合并四个相邻分片。收到完整分片就先校验、落盘，不等整段结束。
  async function downloadGroup(first, last, signal, commit) {
    const endOfGroup = Math.min(total, last * block)
    let pos = first * block, bytes = new Uint8Array(length(first)), attempt = 0
    let small = false
    while (pos < endOfGroup) {
      signal.throwIfAborted()
      const end = small ? Math.min(endOfGroup, (Math.floor(pos / block) + 1) * block) - 1 : endOfGroup - 1
      try {
        await timed(signal, 24000 + 6000 * attempt, async (s, touch) => {
          const response = await fetch('https://gh-proxy.com/' + url, {
            headers: { Range: 'bytes=' + pos + '-' + end }, redirect: 'error',
            cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: s
          })
          if (response.status === 429) { await response.body?.cancel(); fail('busy') }
          if (response.status >= 500 || response.status === 408) { await response.body?.cancel(); fail('retry') }
          if (response.status !== 206 || response.headers.get('Content-Range') !== 'bytes ' + pos + '-' + end + '/' + total) {
            await response.body?.cancel()
            fail('range')
          }
          const reader = response.body.getReader()
          try {
            for (;;) {
              const { done, value } = await reader.read()
              if (done) break
              if (value.byteLength) touch()
              if (pos + value.byteLength > end + 1) fail('range')
              let offset = 0
              while (offset < value.byteLength) {
                signal.throwIfAborted()
                const i = Math.floor(pos / block), used = pos % block
                const take = Math.min(bytes.length - used, value.byteLength - offset)
                bytes.set(value.subarray(offset, offset + take), used)
                pos += take
                offset += take
                if (used + take === bytes.length) {
                  try { await commit(i, new Blob([bytes])) } catch (e) { fail(e.message === 'integrity' ? 'integrity' : 'storage') }
                  attempt = 0
                  if (pos < endOfGroup) bytes = new Uint8Array(length(i + 1))
                }
              }
            }
          } finally { await reader.cancel().catch(() => {}) }
          if (pos !== end + 1) fail('truncated')
        })
      } catch (error) {
        if (signal.aborted || ['integrity', 'storage', 'busy', 'range'].includes(error.message) || attempt >= 3) throw error
        if (pos === end + 1) continue
        small = true
        attempt++
        message('线路波动，正在从断点重试（' + attempt + '/3）…')
        await new Promise(resolve => setTimeout(resolve, 800 * attempt))
      }
    }
  }

  function refresh() {
    const active = current()
    start.hidden = !active || !!task || !!objectUrl
    el('note').hidden = !active
    if (!active && el('check')) {
      el('check').hidden = true
      el('fallback').hidden = false
      el('fallback').textContent = '官网版本已变化，请刷新后再校验。'
    }
    if (!active || objectUrl) candidate = resumeRepair = undefined
    if (repairBox) repairBox.hidden = !candidate || !!task
    if (!active && (task || objectUrl)) {
      task?.abort()
      if (objectUrl) URL.revokeObjectURL(objectUrl)
      objectUrl = null
      save.hidden = true
      message('官网版本已变化，请刷新后使用最新下载入口。')
    }
  }
  new MutationObserver(refresh).observe(primary, { attributes: true, attributeFilter: ['href'] })
  stop.onclick = () => { paused = true; task?.abort() }
  clear.onclick = async () => {
    clear.disabled = true
    try {
      await navigator.locks.request(dbName, { ifAvailable: true }, async lock => {
        if (!lock) return message('其他标签页正在下载，请先暂停。')
        const db = await openStore()
        try { await access(db, 'clear') } finally { db.close() }
        meter.value = 0
        resumeRepair = undefined
        start.textContent = '加速下载'
        message('已清除本机的安装包分片。')
        clear.hidden = true
      })
    } catch { message('当前浏览器无法清除临时分片。') }
    finally { clear.disabled = false }
  }

  async function transfer(lock, controller, source) {
    if (!lock) fail('duplicate')
    const { signal } = controller
    try { await verifyRelease(signal) } catch { fail('manifest') }
    signal.throwIfAborted()
    const db = await openStore()
    const result = new Array(hashes.length)
    let cursor = 0, received = 0, fromNetwork = 0, problem
    const began = performance.now()
    try {
      message(source ? '正在重新校验可复用的本机分片…' : '正在检查已下载的分片…')
      const report = (i, blob) => {
        result[i] = blob
        received += blob.size
        meter.value = received
        const speed = fromNetwork / unit / Math.max(1, (performance.now() - began) / 1000)
        message('已校验 ' + Math.floor(received / total * 100) + '% · ' + Math.round(received / unit) + ' / ' +
          Math.round(total / unit) + ' MiB' + (fromNetwork ? ' · ' + speed.toFixed(1) + ' MiB/s' : ''))
      }
      async function commit(i, blob) {
        if (!await valid(blob, i)) fail('integrity')
        signal.throwIfAborted()
        try {
          await access(db, 'put', i, blob)
          blob = await access(db, 'get', i)
        } catch { fail('storage') }
        if (!await valid(blob, i)) fail('integrity')
        fromNetwork += blob.size
        report(i, blob)
      }
      // 先逐片复核上次的本地缓存。断点前已验证的数据不用再次经过网络。
      const queue = []
      for (let i = 0; i < hashes.length; i++) {
        signal.throwIfAborted()
        if (source?.reusable.has(i)) {
          // 只保留重新校验过的不可变快照。原文件变化时停止，不降级为完整下载。
          let part
          try { part = new Blob([await source.file.slice(i * block, (i + 1) * block).arrayBuffer()]) }
          catch { fail('changed') }
          if (!await valid(part, i)) fail('changed')
          report(i, part)
          continue
        }
        const cached = await access(db, 'get', i)
        if (await valid(cached, i)) report(i, cached)
        else {
          const prev = queue[queue.length - 1]
          if (prev && prev.end === i && i - prev.begin < 4) prev.end++
          else queue.push({ begin: i, end: i + 1 })
        }
      }
      if (queue.length) message('正在连接加速线路，已校验 ' + Math.round(received / unit) + ' MiB…')
      async function worker() {
        try {
          while (cursor < queue.length) {
            signal.throwIfAborted()
            const group = queue[cursor++]
            await downloadGroup(group.begin, group.end, signal, commit)
          }
        } catch (e) { problem ??= e; controller.abort() }
      }
      await Promise.all(Array.from({ length: 4 }, worker))
      if (problem) throw problem
      signal.throwIfAborted()
      if (received !== total || !current()) fail('integrity')
      message('分片已校验，正在确认官网版本…')
      try { await verifyRelease(signal) } catch { fail('manifest') }
      signal.throwIfAborted()
      // 用文件引用拼装，避免给整个安装包分配连续的内存缓冲区。
      const file = new Blob(result, { type: 'application/octet-stream' })
      if (file.size !== total || !current()) fail('integrity')
      objectUrl = URL.createObjectURL(file)
      save.href = objectUrl
      save.download = name
      save.hidden = false
      if (source) el('result').textContent = '修复完成，全部分片已通过校验。请使用新保存的 Windows 安装包。'
      message((source ? '修复完成。' : '') + '已校验全部分片。若浏览器没有开始保存，请点击「保存安装包」。')
      try { save.click() } catch { /* 可手动保存 */ }
      try { await access(db, 'clear') } catch { clear.hidden = false }
    } finally { db.close() }
  }
  async function begin(source) {
    if (checking || task || objectUrl || !current()) return
    task = new AbortController()
    resumeRepair = source
    if (repairBox) repairBox.hidden = true
    if (el('file')) el('file').disabled = true
    paused = false
    start.hidden = clear.hidden = true
    panel.hidden = stop.hidden = false
    meter.max = total
    meter.value = 0
    if (source) panel.scrollIntoView({ block: 'center' })
    message('正在核对官网签名和安装包版本…')
    const active = task
    try { await navigator.locks.request(dbName, { ifAvailable: true }, lock => transfer(lock, active, source)) }
    catch (e) {
      const errors = {
        changed: '原文件已更改或无法读取。修复已停止，请重新选择文件进行校验。',
        manifest: '未能核实当前版本和签名，请刷新后重试或使用 GitHub 直连。',
        busy: '加速线路繁忙，请稍后继续或使用 GitHub 直连。',
        duplicate: '已有网页在下载，请切回原标签页。',
        storage: '本机缓存空间不足或不可用，请清除临时分片或使用 GitHub 直连。',
        integrity: '分片校验不符，已停止下载。请改用 GitHub 直连。',
        range: '当前线路不支持分段下载，请改用 GitHub 直连。'
      }
      message(!current() ? '官网版本已变化，请刷新后重新下载。' : paused ? '已暂停，继续时会复用已校验的分片。' :
        errors[e.message] || '下载中断，联网后可继续，或使用 GitHub 直连。')
      if (e.message === 'changed') {
        candidate = resumeRepair = undefined
        el('result').textContent = errors.changed
      }
      start.textContent = resumeRepair ? '继续修复' : '继续加速下载'
      clear.hidden = e.message === 'duplicate'
    } finally {
      task = null
      stop.hidden = true
      if (el('file')) el('file').disabled = false
      refresh()
    }
  }
  start.onclick = () => begin(resumeRepair)
  if (repair) repair.onclick = () => { if (candidate) return begin(candidate) }
  refresh()
})()
