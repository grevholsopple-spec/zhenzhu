// 臻筑官网 · 首次安装加速。只接受与签名清单、网页和本地分片表完全一致的公开原包。
(() => {
  'use strict'
  const version = '3.0.2'
  const name = 'zhenzhu-' + version + '-win-x64.exe'
  const url = 'https://github.com/grevholsopple-spec/zhenzhu/releases/download/v' + version + '/' + name
  const whole = '769a39ae26c9fe8f27e94e169b0e5049f77bcfcf49719e6cd3cd4296d62e08f4'
  const total = 973432839
  const unit = 1048576
  const block = 4 * unit
  const hashes = ["d93f244f1bfed16d41c024bc15e820977070f4e68a6e9b8f4634148f124f5303","b63767589f357da4c22832c90a16f8b5ed18f5d20854fcd9ee8840badd432422","da82e917f367cb16500907b2a2fa02a8bf6d4e8d5503fbc7a4e8df784e7ccdba","c0fa931047be8abf755105b0f35ccf46916183fca85404f8756f001c9ff8b621","cc7b7895231eb25403417c9505935c4cc477e2fdf7b5f5520ab73b9b7119182f","c11118417ca78d51fce8d1e6b98a3b2480193b79e0013caa1dd4e59d98db753e","2adbb634f44939ea0c5e55832ba6d6463ac5657f7ffdc36fdbd995f60203f633","f6d36fe220aad21c7b34baf92ae294651075e637af10b74bac8278a633e96035","4daab09b9830033ac5f00c7206f5cbb6794703b2fa7ce9dd8d81222b29bb7ddd","747cf22a409ac55561975368620c274fa661e60b6bdeec259faee51661c0aae0","29057dd21e64951005e8ae907e5d3d4032d3130ac49766786174372a9b92a588","eee0733fbeda53ceeef6d674c34eb0afd27bc46873aa40ac4163851ae9386698","13ef4a0cd5278009cee4dadcee0f15c6f9e7f5858c7f57974e7d9a36e6526ea2","cbbc3a58871dd3f3cca0afa3fbf0ed3989a207ee7c56db751607cc6ef918d559","3b0ad8b41f5eaa141e5a0e2673faaf5702e41cadab83289f6edbe457ded28290","f6b2abf1f8e49cabc7eebc4215d3380234abd573189da729fb63a9c871e1764a","f95482d159602ab1fbbd55300dc00b5122969273de95f2fbbe841c98263174d0","69496e6d2a6c02d4495c5555b790066721ee2879d9316d4bbfb927fbf895fc86","52ea2dc31bff16e902f04983702ccb40c3c0ad596b0f29e56b04056581d49e7f","70248577811440239f52a582dc3e210faafee14b040e67b6d0c6fa3f60ba6db3","5769a39fbf681b126b227c1e3ab0fc2922f7387af23bcc579ec1c0c0688d3bc5","a22d09ff137c770ee9a5efa2ce6b1e90fdae63a399cc62079d32a28ad40e4319","e45ff100c8ecbaec7fe3d6b4708497bd993c441edeadbf5e017617fc44831384","854ea79c3a79cb7b23ff40d5f16639862a1d5a3f6e2af11a57e9215e95cb4e1e","f2dcf47fe6c0b2dcd5280d8cb4645510b7d54fbf0cc755f9a3ee14bfbf3d6bbd","655c48854a2efe1518aaa1f5e895739e36134c47e57dedd5175e1df2146540a7","fa149e146c2dcb720c3813f490d610b0c054e9bc86f35039fcf3a3b6bee55c3f","a9c6d99a9de649140be12b0ec0adecc6b64d74165336096184c17412084ca9b9","39d221e37ef3b37412af2e38500de23fcc4abe6c357e68a7eae6713405932dbb","59217e9f0a574bb4f7a3cd3e6e20b8f55ce1003bce15a73d894dfc1c7b1dca75","03de26344387bbc9efd269469dd8fd39ca2132c165eb4d9118f827fd1c82f0d8","42298e2b29539eec54df3e1ce01d94f1f9b1d478b8cffe78707290514eca130d","37b6dc396168b3c5263dcf7455a4f9081a5d68413f3b6423f66c90ca9b898054","07db36d033629d117152ff8481c2daaaed11987344b783558335a447a74edeb8","c599249120445c20375532d6cf942af80a1873eff65dd12d484bb5bee0283093","ec59041b7410f288893286b0cdc179643cd51aa06368a37215bf2ca0bdf8ec72","a2c134a7aa049739f0c067ac19e33c7691a5efca38d6f3cdfb5b5ee1d42b9805","b40fffe5a03ccb7f9f6c465b59c0c5c2adb9ae3233c35fcfe4e4f3c99f978c94","e914f188f88eb398785b00631a45e487af678c35441c96bf0f3d557b6a27600f","9c905d96f9da86918109e4c1d13c4f9375e6418db79eeee4189aa9ef424eff07","d3d1ff6355df5a3a922b291f6dfc2c455c782674ac1072a24fd9a464f961b58c","39fbd5935ee85304241145652b302c556a2413d19f69e63bfe52b5c7003bc3d2","7b638738b81be14e3e99a7c353ee23953c297af514a67901e60498dd0d6540f1","be86f92a6745506e177f01537fa95895e7ef71c93e5781737d8eb568c7744146","d74698fc4206d5309275b0fb95ac3cfa88c725669d51a873618f45a74d59f262","274d2c6fa809ec208bf556243e8da8b1d5a8bd2d27ac39a10b9e70a82416c36a","77732b1ff6c67f7bf94fc8088bd2ee56475e1f84c96805f2c754b10163b055a4","66ed8a20b5ef186afe149a2a99794aa92e42935533872cc8b67cdacfe07b85a8","7ddcec54faaa45c9b18bdcdaa89a0987f5e1cfc38b34d15e9fbed756091660f9","7149578d8a1bacda8e8afdbf08bf4e08ad2b56872812f6081e2d9656a2cb0d97","da89cc47d347ee2f0968b257a85853555c69c6e59e1d552b078c956be9610a12","3934e44cb29ba7f2d31a6f208d040c93903efc3c217d77da54b23d6a22fe975c","727c431d6bf9b0e022a49c57db80ad37b4da1e07dcc89c38a71e258aaee16959","e1008a0f4463ceb05c76b3b7310760b59246d2eb923080be5c5693abb7b3d153","1eef621873df8a311e26a792ab86db9d5d1e6005f8315ff2aff766d1cf48cb3a","445cc7a4216fe2cd0c6625674c82a866d13eb8c558adbdd567828870e74c0b36","7cef5c98ef26fb3a3c9aea18604dbf0d03d921719810bab801acd383547f9870","28e560cc48571648e3accd3c13576a07f72ae0b3b7fa181b7c8d125697d991fa","8cf48cefacd9c7a8082766590fb91e5a339de2caf71db2214956aa1e22185d8d","5e3538c7a0de8c39e8030859ea9db676ef070465588d2c31209ee264b9f66262","ce92550fd614a7a6bb840c10532acbadecee6ab25845b504c5892db17435299a","00b1c458e5f0328c399299960ccedf58820e8025f4b31589f6e817c46c589f91","a656e9bee166b6becd89095ef9ddb28e9b7513b8564e88dc326ad299706b22e3","df508ee75b5fc4baaf32f35e18374e644b4a08f187d0aacdc4c904a9f6611fd7","acff06d18aa40d25ff4a8713ea96f203c290faa3bc12f8aea9a5600499fbf7bd","70b72546ab8f36687ee000c5a3d4eb439e894faa4062465d3d878811169053d6","7f7bc76978558201b5af1b7b067b51489fc3670d6894af173842b29ee78d0740","f5877bc78c38d5c7fb90d4b912aac032b500599f943a09b993f140475d830b6f","e2ee1984c263cd8418c55c5d0eddc1cc56925a4b69d8c45c449177dd52fea852","37a960d1b5d3ab1fd516e3cf03d2504dd1a759971a9e9782b0b037977d814551","b27fae14099b1ce96f2ac3dcc81063e216417ab010d4519874a8c8c28b0f4fec","be166b3b2c1fc849a51713bfc8f384adb6656f38ceabd39f3f9dc6d7cc12a8da","42c2611ff1258a2af5233ee988dc8f47e39d453b8fcbb9ff9d9b32003d02485d","d6996c899568fa94c9495a3816721709dcfa2a213d6748b25b98570de2641d2e","b10a529160efdd328ca7727bfce6c781ba8b91d9c27974564c39f47bbb50ef8d","0483e735bb73990ad3107fbc8081881815c43f520ffff63aebdff56fc78f6aae","5138e660108aad0bc0b5f5afa4b88ca9bfb37f4c6c80984d347062f62a270fa6","224bb8187a667f000bd423a6718a877a9619ef5d2ecd6ab239a6eae7a86f0a6a","cb93d14bd8ddb7de5d339551de27a0bdee07e1f508a2b7bc9b527e5bc5cc7a1e","b963ffa3786ead182931beba92e0eba96dcaf2dc1940ca46fc182ae9e6bf31d5","89ed8c17125452a0ae729c087a8bc5c740b173e475b96343d6463fc4c52cae06","da8a54dffecad61c61d9d57ac6205c50bb6243096638e62d8bee734fbf6f9c35","c8770a7f8f5395f2ad5e220dd3222e18a7ae77d96b7467ba2a6464e161e21d9b","52e93f959bc195f240b7c9f159b9c4e9eb50645ce7e8f703aae238ca2f8cd8d6","cf7750dd51299fd394bde8836d31e5da0eaeb58ef59434fb59aec02b317835f5","ce1c9853789719cdd59406b0f9bc5f4394622f74ca0503e0450483f5a1666a55","63849e7656f395393bf5690c0e3432405e55639d7da8bd9af4982756963bc0f9","5e64ba2effbe446f77677c37959a2132cbd7f2b473d06e4290100bf2e96a640f","b6f163aaf97e772b18c1dc6ba3cdd4adfcb0810f49fcc8f4b582629fa065e649","23598c55f3a36aca285a906074ea105840de260a5d7986993d3d2482d77ffcd3","a4e57faaf8ed339f4cfc4a1e90c5371a92ed121bbe8e5ddf744765a7d1a46687","c81c8467d729d43b9964793766f6dcb92b41a8eb45c861210eed28e4179b84e9","88cc0e245a5f90e1cee4315a65c52868488a25b6068762539c85b6ab9ef3c501","be7ffb74e5ac33f4c7bc63cbdae872de354c4a1218eb106d60f13fcc8edafd2b","6739f03ce0153814aebfa0d58f95ef454c6248c2d42d7f7f9c69faaec86f4fde","5a218be8421074aed63d86d318169da4273300db64ccdf9c1ded5d4e3bf599ce","ca88416cec2ccffef9abacf858a20feff0506ff76ee66e9ed904f178c12020d9","8980ea96cf78eacfdf21082b195a3a58f5a6d00a36520786444b704513ba55c5","f6aea9ccf72dabb4182024175bdf77f9a55341ed9e280971e5acf40af249df6b","63e2eac8e514e56628ada239b7bf4d06283e29fd3fc359676bac713aaba7c95d","bb03819c265eafdcd83de24e33336d3a2c18d3e1e6b9dc71d230c47788aff600","58f0b86176c37aa580aab68ba85a25713c087837d1657bb36b21c369261c3cd4","52659f1ed01a48ddc4caa60d80ca32f165f9fa50b617af816dfa76805459d344","a486c82a5b39c49fd28c3371a35e07ec348a56013147469ecd29a96441a585f2","838824c6f05f4a05a3d602cae7ab617e3255fe9a20b1da4c15279394f25ccac8","3fabd2575a75370f038ea05cee3c23915a3e30b4d90093a26b80ca9f338a0534","89751823eed10747798230583572f4e53a0e0df9d04a4ea735da6921d882ac01","fea989f0371da5caf41886bb4bac246fe95545a863e881e02d8a6b775151dcb9","0404ed8984e3887a00f2595d408a0afd476417ad8281552bdba43650d6a78a24","2684c1963b1c9a18ad29a8b3a454ff7bac30050d8f8b89f9bf3bd1d13c0edca0","4f7bdb8ed1b8a5b770b7cbeb57dd78fe951f2f3ba54b2ab94ff08e928286efad","114d0b7a9f256739d67184b02e97d8d19b89b227676d0e06004c1bb63065cb75","ab51fd1926d1672072a8166910197896322e23e49d443f438db98d17ea0abf8c","2a027ac1f8034f116fbf68e5e9995679712df0c04c4a9e5548ea5d5a6ff93410","e2bf50434e1cc3666710cbbc5267a29e3416769799abae11e13b0d12dcddfb76","c6a2050c5ba2d7b818642507bda40682406adc6948f1596b930086b5d41cadf5","eef87f61470810e51c44bacd0ea91c7a219f1aad3422ff246c7e918cdef6ab22","ad7863039ee8fdf559e0ea1b37463007fc57235ffb9b132dff7e42ce9b20ad6b","e6e82fb50c055acb63b6e14b6be2a53999dd313a3cddf69818e57d166e856e78","9324bf4c8be9d7ea41d1998989b2ee631fdfb401432d0719502a7784fc9cc7b7","7b228eff0bf89b5779ad5ffd557243f4f6bdf499a939c9baa96279ae8d3cb0e5","469eec153bfa67cd5c2026cdd8cc6d9660d1066bd919bdf2a1b127cad9bf4707","e7cc066334e676750d06373100112d5198642db373a83374c3cd1b3920caf90a","130f841bdb59945c8baf01ae8786f5606508b9ae26b134107770f4d80041972e","adbb1ff6fb5f75d96a3bd4744604ee114bd585562d8c6798638abe03a661e4a5","b8e5b781513617628b9ac8446e5fd539cf4312097af812966620497794479240","80a2c4834e6c37359c52b7bd27eeee377caad3b079c7d54f1d904abb4cffcd53","e926ba8ec3a8fba4f72cd3e7cc86e75a8f5b46487e2129be0862e4440f4968e7","48b08048cfde039dd8bae97fe8d5bcd3a95d19c3e998621fb6e78fd7aecaff7b","6c05c857fcdb2e152d7dfb53fab42096c24d0a70bf006e797fd2368f0a6c7e5e","20e8b2c40ec58b6c20f47884ecc52e1298b9a39020583dc1043c94b18e00ea0e","6fddbcc67b8f0272e8e72e8b992faf0914a0b5153dcac9838117088c9e051303","ed47e9f1d0523ae549bbbc273593daf4f9031eb869c1985925733b1ead228709","8176fb4dabec93679b53df7146102996bfbceedab801b296ea3b286c434ad42a","be321a96f0903dce426bcecd0cadc9284b569a00ceae728b5dff07859f3ccdd6","d861a1cda77e8acbe462e8f0207c31cee9831b872265a730530d9861bfa5828d","b501ab8cb3e5bef994b5bc054bb62acfaaf282350bdab2e2f506cac657cda447","8e5defcb8dc1b1df46cc14beff859547081960be86ad9fa33ab33cabb82e1d9f","bec6ab661f7e7b1df7bf63f20503bbf1f79ef61473378fae87ee2fbd25ca7052","510db39df0232fcbc1c658f911ef58a34de557ba632f67af6a05fcb29d5bfd1e","2174e7243c0acc3d27415fee4a73c6cef5b9cc1d7ed3578da833bbd0bead2a94","d8f0a6b3643ed7a3d06ef40ab4b0204c256849a1538b90fbe5bd09d47d4ee64b","98098b5ce9cd4d14897fd025dd1fc1f35ed938d210b09f06f6c3c0291c63704a","8801837c965b85ce49872b84e3e2fb54dcd97e2a6f3c8afe5980e09c2ccf824c","54b9ef7a6de07dd89ca524b06a8266b965fa62f7dfe8e23ad28eab41a3f8e06c","20f4d8d8b96bef57efc8f9158cabc65e197c5b1ecf1b3a65adc56877cd1f6dd5","1a3c0c936a645f54c3ad5dbccb24256f7cad5290ddd6825fbdeef2b25f8a1919","f6ab19f2f9817659da62983e63095602a737bfe70cac4691df5ced305a701bed","29a03371c6c619e87179452b367963ad53f76932fce0ce6fb432428ac9acc56a","8348e9c0c79bd108874bb006ee5a07e34519bd9c4d0624e0970899ca00f5a6e0","ceab3c024988a1c91327ddc79e4bc8a9902fd43e83d4b98d413d39ac4b612e4c","5f92d4142930c9cdc7a97cb43f8730c2f2039fc9c2f53fb0e2eb7888e147ad6e","5c4149da1a25566125e44266a4cc2a755933f6a1fb3382d99307dace64464e35","8f2dc095343e4df36faeb9a72d4e83e28bc8ebdbdaf9e06fad5e5c4b03ffb890","cb9bd505e322c4685e8063abaa485828654544b1cf0985d1e2114ac425bafa02","9afd7db55f945a21db494c41a142ab66abefcdbe0e4740dd83d270172180596b","2cfb3462155cb5036f67b6274182a8fb8095aca41e44a81feaa2a4ddc21d3dcb","76071c1e30f7a86adae1ec98c111a66c85d6a804e799e8722efc10457264fe3d","6643776d1985cc1d04344bca3aa6e43613638cc2e72241471a51f56ec18edefb","04226241dabef903ac4dd93d90252784cffe1bfff033d820c292e2ac9bdde3cd","238ca0aa9d089b400b37490e3198388ac7542df1ddee27a86e6171f1f5668eac","eb6f077113b2ffd79ca056842be51e8268ffef3a7ca8893ed5b7901db8061890","cd6b439ab13e95a7900af07e952c8b043fa271a2b063bd548c1873966121c21e","577044dbc9a2b60e9545cb19114d3a07f95b7a8d3786f5ddf91421244982ff98","1a3465cbb3af4c74943f9ba33ad7e41d855131766402a3742df87ef1716a7837","ffd0a8ae0e20f6d227b5fa6913088e14372533f860980a671fbe528e335bc232","618781a35c5b9dce5740926b41ea1948b6f3cba9a01af258762feb54ea56754b","ed3f9ee27e08bdac04f8c6de27ec479a844c56ae6215ae15a0724a1510509590","06e2a9034d5867accfbdfb4abdf7e5d694de74a5ae5bd43b04ae937ef7d19cc0","2c17113294af19342bed96d2697d977b2d43b13ce3987eb52c3bdc4d84c631cd","038b590ceeef5a88b242be18a23b4163a6ab364f65027caaf243b7a63312f6e5","e7ce607554868a4e88ee91c0583da23a27fd5784f3f885fa82653467d2d62fae","f5c20442fce099052496a4792ffcd43bf670929d7041d8c5f5947e9f39829ec5","60185a2838a19edf4dd11bedfd62c7a815c90d6de9815d57bd313f93bbc1ce19","6342981a1c59675a26cf3ed09d426a0cc8a5c98a9bfb353e7719fc793d88f5f1","313b98f82757a1c5f122cbd43587e58cb3675eb2fa9102d5747404982a6597aa","fa3521b3d50f6cc66a18195587f63929bb3701681400b809a540339a6fab0a39","c4648f8289d6bd38b07d3d19e713c68d14cfcce64b191c6dc53ae3a1e30f8a81","423762e0e9a9d1715afe0d4331c749b9b9d1dae38a1ad3cc93e111ae4d3019f2","dad60ce69b561a0e6d2d0eb3d5f4a19d66a8403771ce90d6da4800ca1eafa4c5","fe16131dca485262855dca8625965a06db7bbce94de8f4688450e78c9af00d9f","cc82123ae000f31e53e20917d155e05ca7209cbcbf13437a42fb63007e6dd2e0","bb4fca3a0a2d7a6722f1815c5ddc18784228a760cbf89759949b86abfa331fd3","9a6bf064700b967ec6811f01740cceba0fdbd2d5ba19ba86df3e40e7e7f870f2","64e16e1966f69e02d2a78bea017f31d514c3e1553508c521fcb07f1d7a490769","40b9eac955ffa2fb249dd3df949c9bc222f4e97bd903b2d20e0f131c42e30c84","bc191d6896621133912ff540c4feff0715c44b24eb4fcbec981494d4d9a09a34","7856e0d230a9b6ef3ed4977ff951627308756d7b4c508ca7fc380a2f410b362f","85a08eb2aab3c7e48dadd0fe962684914ecac09265a9fae9fa718c9035ab9b02","a39fd27834c88bf1ee69b77db48f5b4f2d6a21cb315fb27644a8c6bac1fe5e1d","b641d530b6e01e2850074e71dee1984c39e0da41610a6e80cd42d95f71b6bbef","7a1fe2090371ca139b6d3d2058f4cd2b835b1f27c847ea31b9508fbafcb204b5","89416ab0aefc6a9a2a91426700a759ce4643bf5033825082efea4e358d1d5bfc","398844757d97904162b22ea3f38497717697578925d58cd714153e9d4489716d","1272b6541254871359befd7674763d656bd3e462247a3d53d70343639318ebc0","df623a835027e3a3dfe35e73e97593a47289b2d1bfb4b44aee3eff7476ddca24","d36d5cf2da3026d7d5f06c856034153507943f6c86597f8fcf613efe16829413","1a787764f940e6320d3b1898e13b577d2846e59ceb6d634a55f7998066cb9504","7a58eaeba3edbd8444556b555187e8b1c2b60da99eba2ae0ae814e60a726c879","a855ed5916b24493fa646ec5f556de0c0637fbead7a6d5e64ec883741636cfcf","d3e618d8de8bce7234ac3d926a311cb7a08bd2137af4a6b9c3f88a1f4c49e837","b161517aed24171eb4708292ffe9b8df313b793549d2d9588e3402eb19e2551f","dc1429b5dafeaa54c6517f590e0c3c4802fbe73fdabda95e5b337d4d174d7df1","c1550d018677c8c8b01ad338abf24ab683ce863533de32aebb1880e5b8ab140a","523fba30274b932208473b36a1bc36608da534f265e92ab3c99af8f599d2db37","33be39337ccfe7691942e06333fb7ef860ed1ee5bfa3be0fdaf8818415db2126","b0e9c4daed2b7b1824cfe52464acc5103986892e9ae4d088fa8041816a44aecd","5d472000b04a2f022c037724c5448b6c91121db8fdc616b46a681348c73aebb1","0d79eb8e0e3bbeaea6f58b2cd6c25fb7060fb05475e8853401e319cb12cedf28","dd7e7a4c7dc9f4a274c64fd7a99a334d54400027bfaf6800b5b5b9e75d626c98","ef84a2731e4f68fbc8e5e1759d81e26d1339c30aaf4d826afba30bef34743b6d","06884befabeb03dc5920c888d5d0482115ed721f48bc1846a8636843b78880a6","77616658504b2c921d17dab609cf9f2a7d8420c3ad177cd6e8d8759ed5564293","b5b814a71e24db1f60afbde40fbcf55e5705b04d82e7034788513c17871c2ee9","f88d95ef1f092229cf09ab1a695c37833f820d4b202f1dcd8514696c95900e74","529bb026ab775fc3159722c6dae3f9e15cfc722574c838a8a137f74055fad49c","f8a18813d4dca515d12230aab150d7a9e8cdb79bdca11793ab8e02de55cac96f","aa732a162d2b235cf07ce278726b372d5c57468582cd014be8f19ebb9c97d198","2213e054e8ba3aa6155720abec93e2963243a71ed1c67b337462932620db8327","334d94bf91bde677a3f7c718a918af59f01393fee174ea23bfda5afafb90e5f2","8121642e5d29468dbcc673de068a29691d02ecb74ce16768ebf8ab20fdb6fa38","9679cdf830d8f817533e15c7323968e7dbeefed3d3dc230636397b3f65fd88fe","557c5133bc94e88721330307418f8e442e60531b06d460f1159f9b450325f7f3","7c2658ccac3fb47fe4ec2104e0e6ec24897fd2a89e1011c6a0e17e7b228cc269","a24ea358101fdf2996e376586dc4331aec2dff01b19b85ae1b7e1cc198629d10","a2aa0f150070aa73b40590dcf06857e9de9d33a37a7cd012a4954bec7b58310a","a0c13f5d006ebaa96664aef2885583faf2d7bb7f4d622cbafc25e902ad9a5e1a","9f2b9ab6e96f5ca68c825984985f6fdfb71c6925103af86f327c995bb5f5bdea","855a4f540ab777adfbf06bff560dbd2bfe03c2a0f39c15d51e1876b9acbf26a5","7041c836fba309b59c3d21b306b95a501b0ab249e5958fa0356d84d85c334548","91c753dd5210d27dd54552ff33668514114945a0c3c43c431f6018f8c8e512b0","8cad8e23c90a3d0051cd2f830704c95c976290599806085805c24fa578f70c28","0354a43c54070ca06fa901dd7ff57f5284f5ef77182d691062615910c63ef4ad"]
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

  // 仅在本机比较 3.0.2 的公开文件。文件名、内容和结果均不发往网络。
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
        if (!/\.exe$/i.test(file.name)) return report('请选择臻筑 3.0.2 的 .exe 文件。请勿运行压缩包、差分数据或自行修改扩展名。')
        if (!file.size) return report('文件为空，请勿运行。请从上方对应的 Windows 入口重新下载。')
        const head = new Uint8Array(await file.slice(0, 2).arrayBuffer())
        const hasHeader = head[0] === 77 && head[1] === 90
        if (!hasHeader && file.size < block) return report('文件缺少 Windows 程序头，请勿运行。请从官网重新下载，避免把网页另存为程序。')
        const mismatch = '文件与臻筑 3.0.2 公开版本不符。请先确认版本和下载进度，勿运行不明文件。'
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
          return report('与官方 3.0.2 安装包部分匹配，原文件请勿运行。可复用 ' + reusable.size + ' / ' + hashes.length + ' 个分片。')
        }
        report('Windows x64 3.0.2 完整安装包。' + matched)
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
