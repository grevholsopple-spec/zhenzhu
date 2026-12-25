// 臻筑官网 · 首次安装加速。只接受与签名清单、网页和本地分片表完全一致的公开原包。
(() => {
  'use strict'
  const version = '3.0.0'
  const name = 'zhenzhu-' + version + '-win-x64.exe'
  const url = 'https://github.com/grevholsopple-spec/zhenzhu/releases/download/v' + version + '/' + name
  const whole = '0d727ec3c0a210d5638a0464c02cb477b0dce79015bedb3c702e7c230ef60449'
  const total = 973132066
  const unit = 1048576
  const block = 4 * unit
  const hashes = ["ddab18a7500d9997bb2ba372ce5f14c38dff6500ed9229939cf7906bbe688bb8","e07c00110f23098451294b95028608ab7e2eaae68b1926a8650b48a89b3000b6","44aaade7ce2c747f49c8f4ab169388ae253000584c1ee631b47bc901429cbac4","32c5dd0efc8081799fdbfaccb9b0eb0546032a60aaf3b8342f1b4dd170734645","ed431bc1419722c62a580d137c9d73eff0b0bac029fa88e3b62a966cda96b028","531762776f51bcba6cd94e49dfe3d0cb290096795ead03791aad6d3b0d58458e","3f78a0e2a688b8387e531843d9ff75b80a61190cad08ac1cce25db254d94332c","e1a99be9c74e05bf7997686a85495a81c2e8600bc26ce32d605c661ab45866d9","aa8976df9c78906d6eb9a6b592e3b061a7279da07d8f121562682a0382e20526","963679874bda17091a766212966040f5481a6e03937cf7b2b992326d1438f672","b2dea80960522f72514c32f64ef74a4bc51c446789da22ab4a503eb7e56d0e8b","00d9cee7c096e94fcefba758a56747c683150e2c1715dfd9e6e1d4da3d3ab751","b18740630df4ced6c3f9533a486369aa21fdebcdecd73184d24b26534aaad0aa","1e0b6cecc84c4fbb8c318012296025567aac62a4bc9952736e7089936bfc03c6","d28962a6735b7eefa84fde4ccd975598ea1ee46c6a5b9afd8c04cf8710c8e7b2","f82a48687c51ea80936181a85ac663db6a5398eb9ce0a6cb4cee1f438dc0a95c","7493707b0d0895f92c630c644e5af2d8c75508f3d8e6dce0709a604ce088b048","3eb8a3a8b70509b7ee1e589591bd11a33196da806b36d841f39980ceccd20db8","cf50c93245f706fb7b9afcb40f484bea227e25e92d72ae5dd0c038fe0e784fd6","7afb67d3c91bdc4b345f3a2e489dd6174258f728dfd99155157ea07c05c4a281","d15f1623cd1daa5c3e8f6867775365e2458092908857456de406bb8975c3f9e2","923b77543fd23ab099e4a4d9f23f1bd5bc3da15f9e18b73d85902fea1a176db6","5f5cdcdd8f6c0e49ac6d93e528db7886c57b47fc67c5cefe90caf2d7525b17d0","a15bc98d973ab1440888c1fa80b8097bdd83cf29ca4ecbfce24c18fa0e09b41b","c00fa1a49dd1649b5077ef78092276fc67363673261cdbd13bf4c5ea1b6c7717","b48670d48048781dadcf8c9e116fa980a03e06eab722a1c07a8a2dc74d951847","82ff1546abf94282788036e5c76d20cb321a43ff23262e8d8048f9e8c8a25b24","2d4c3acdab303c095b1794d261bde007f9e879197c9367f5b7a640973564d75c","15f60e3f0e482a345d28d0d57365cb141ac6dfdd4d6ea04c0ae8eca26a5ac739","8422449d493e30cb72949a1a8f9a2d2daf87e63b4d02a7371ca08b4b21e60164","d47f528af62d44d1a7af88668d55504bec7182738ba4597c579044b9d530310b","fb7b34a16eab83557c2f048652f969badb08fda20c31d431b99a1cde591918cb","9f59d543d52ccea5600059ccd35d4c595957c68273f4d0f570d3231d7bb771a5","b5c9616d9fd63e3ffa0d3ed56871b776ff70a508095fcbee784462354ae8affe","e549513a361cd99765c159835a2be14cf25e0a84c042c214a6f3022cb2c59f0c","d114b9733b4013988ddc84c273e0fdd3f375134a8e4ff03df240811facbf91ff","67fa9b8a88618b5ea270d6f8367d8febdb321a7828e9adcca43593e9b98bc961","da653e8cc48666fe08fc7e0cfdf38ae309199b0a77d043dfab62cf7cd58fac3f","fd1b80497947d185193ba8bfa93a864f9b8f33d7509fd41d3a7305f811f862e0","a1280faa0407f5d713d9d3c378434eab5e9abe5fb4fd717cac662f2bfe560dfa","ee4c3e805490a1fa9fd4c9e0c42d82bd0c147702b88445acf3e48c1a361a0cbe","84b58672d9ef13b77d27876dc75fd3ca0ea75672e1cef87eeb42d12e9db104ed","bf6744b0ce3a07f2aeeec6419c8730c166310f0537a81ad0d6d6603b61cca460","7df0944c2dd9af0239db55fd6e8eea68f4cab3f2886cf27c0939c8e250066285","73a861e0c5eeb6191a11325d4b46c9b7d423aaefef761c2cc13b7a49ccdfa88b","1b224298b796f7013ec0cd6b9fd10f2ba7b3f6578d313bd0f5b6397dacf392da","d2ac1f810ff16055836d757edcc8817f474cf6a8fbdcc6a8e4e9c652ab2aae52","dbdec49a54936a5757e9f764a8f333610c5f7068bb3fc7ae5d52b3f8f1b1270e","bce0a0c19c93c50a56858a05b3c597905cc39467b69fde6e232340babc68c1c4","a289819be670a7ae60fc41a0433d7f234a76ca741384d9ea28dcab573e8e4f6e","98c2f1f89fc5fe24b9b559eda4980688e9203ff4df75240523d6654a76755d28","b101d430fbad176ca3ba887b606a25b3c736a9cb705f56e0f4232a35e27c8099","8593d657bc693e1f8df07f7a110e6d593efd9d0fdee5ff881860a97952871d0d","26fb2832f843fe7f82e78fbd5753808eb17d5412cf6eeba796986ebd1672dc78","9ba94efb84c913ac966a9519b91ee87243d45fae197aed2dbaad7e37f8f68d9b","fd53feb047b171ad34e8568ba5fd4818111fda5e795470c4b6c4735ff967fb16","1978fd5702cb0c908e2c1566eeb5e3deb72696ecad8a98a3991385d1f96c0a78","b71086e67d471f72649a6533e54fc03604a88e65a54e5801fd46a951fbc7177e","3eec5b8db49ba1f350b47802b62cc9adf5d05e9adab51cdde46d96aad0939194","d4ba4152fe16e7a081d49b92dc32cb1d3a2975633f8b882b27e9dd6a1d0dcd5f","a0ec42591e67bdcb923260d8325cd42b893b9156ae570999ab3799e63e2ac60d","0c638490ba8f0b0059cbbbeb6c222aaf3c441443b146b872f28b65b4b563a272","ea00b1e6fc858187ab073567a516514c6d110e383f6becb767310c85df3b9212","0a3ae40c390f508c622d703c1383ca33d773b67372778e6851bc8705aa48ac52","213f50b0e849e873944529ef36be79389e8d8f8f6a23a24fdfa3bf16fdaea239","f7db3b7ad4427c3771399ae930c3abd2a53095d87bc8a4bd11ec3238fe051553","262876ee126b9637e4fc5695b250da6e6961f07fe27a24183e962b44087a9b61","ec168eeda5c121c0c6c3c61d27468579224f4d3768631d34535cc096b574246c","f17960b6393cbe879c1f076f2af54148c7c588817fc608dd247c3aaddbfe9d5d","7c315619b3a97dc86a36db44ab6d01b9359314acb4bf5840b987adbe63f089a9","6447d5a99a37be6534fc5d9e8a1ec62d3c978d05394f61dfe29312da523d235e","02f7b12dd29f1a73476ae5a57ea7a68c8f38ad305587c91746a3fb43d10ec76a","91ab73973c2b278d1dcb87d581f79d3a39dfff8074774884bf0bac06e56253b5","1c4c48827ab2e49520c2afe7b4114a1b4690e9c3f0fb38a83e639b7f72567b98","5c0c369e36d5268ccb82525c6fa4c35bb5c65dea14ac74ae5d8f0ed0244d9336","031567b618e0b8ad8839d53da3f449a84cd1b6002bbb4dbd0728ad5ec2f620a0","1afb1208ecb369defab04c592e8023a7f1761c2e39e66511c00cb60c99e0ad61","24a4cbc3ff8c59f646dac980d6747c0ca51b3e79395a67e555680c1cf19c7c72","a8d416b30cfade0f8b3bd6b7953f8d294f1992ec6c11e445d16cb963034a2232","d2febf70d9ecea934e851d9533731416b32a4d525ba6478e39e1d5346fe4e964","6dff8243cab6f09077784360a5123a6d95711c31e9f315af6257e177598cdcbc","4007c3e163aef895a346e255524ae625410e49cf08b16b159461f19cbcfe5576","9ac52b0ae22a04d3588dd3dfebdba4e19b59252aba7c7726dd1de170da4bf6c6","cc89ab5c810fa1ff8aa56e47e844a3c474c98480014d369bc9b43c17507e680b","9f66c04fdd7ee7ab83bc3aee1008bc6699f2da39375368ff22f3e44431cdfc37","f5e6d3f394f0be3baf3ec76c6982d716ea72c8bb9ded433aa318f23c1b3e10ea","7a63163f25ed579741e926e527ab4e48e27c5717663b0c2091ae44e09d186fcf","37a557d0a6f72f52f7b2b69c5b16366374884bd4cab03dead3525540f21f6ede","b29ee169e0530cb82463ea42c21fc1bea0e7649a6e881b6ae466b58a853785bd","38b63188dfcba74c141ec89711acf02c6d70ea7f0d013670f50ec221635b1b57","52ed52afe6ef4b9207c63e104981e9a81510dec068a647922baedd410994ad33","6859e39769b24cd83801dfe73315081ac3890af095cda85bb3d8793d2bc233fd","5321a212849cbd1cd613d11e0280b7da0731e67bfcf41b5459af2a9c2042a542","8f99d41ba26305e81fd104abbab7bf51cd56c734a0710651a5e6478256623d5c","7ee153d752b839bb585bd6045230ea926d79b14d3a1c2c90e619e0cea18102a6","123f3edb301387fe81b4e4f7a67d812d05fc291d90a6b1586b04a34218f6ae44","b3e583d13c7cfcec744d16e530ba55c152ec85cb635c513f2cd5ee7343641501","b18b8721541e3e10f98aaaa814f42ec28bc58f73392e233561800f5649d824ee","ad92b94c6cb6ead2fc412b8c7127001ee5ee91764c4d36265b1ee48474bff3e8","42b0782f355672ba1bfba9c88567d7849deb8f15e34bcae9894ebfa45043f76d","360f7a7fd7d1b50fb939a3ac55c816dc4f1128feb988ce74edf83e9f32e5222f","aa29d2476eaa684a9cf6b4be69c0a96d3a5390c07cd1944ebecbf69cc95c7a3b","6e2640bbcea7204e97046ed8d40fa73218e048de8750c84bbd29f2e47b1ecd72","e893acb85ff6dc5cc1727c07441cf5644eafd1e4420387df4f422ade4635a6f8","b408e9e8023db7fbe7bc71ff41ab09a197464daeb6b56e9b2acf532fdef5f8d5","a3ce0965c55bb3ca0bf5a4ca8f54b073d3571bb02d242ed14dd498eaa86fe2b6","b5b00b5acbaceda10f190ad8ce11e2eaa296b1a3cc34ebf880997664b28f8be5","fd85fee976d79afb147bf1066fe16f0e9e17ebe28d9927c76e6552565a31987b","b0717cd0295180a542e82a2268170f2ecda8c4c3e56d0cb02a61d507ddc61d33","c90ddacc7922befdb98a07881b87c40fdd5ab36c2fb3d492b7d42cf1425114c2","fbb6b8800e7d0b3cd6dda510d7c9efc949cceedf4fa88596cb56bc803d6f63af","f9311bc838879536c05a14e60ebf0e066cdb51de8356379206622408f5130d8a","46f036156df49956ad0e656d72246f5b39272ab29c630a142e117e5a70827b1e","35add37016bdf67e6b00c529df65e659e10ea4e853f3d8278232072ab8f3c360","04ba289922a0c995a96c914769d0115c3b1f26f275c8244fdaf3c347f4def6ef","0b7b7227377f53fd920d35c55ba05fb4f1b3d249c5a9095160c29f39b54a9109","89dfd0d0218021e73679287984c14269af7585a366b636a8b26e10f3fc2e7b3c","80b3597d8ff039ca444f6ed8bcb53d39377c09680f9d4e2f9a87822330b5bb8d","6f9ca48ecc24b2535a02ddc970350d7182f8254aae97901d1b4dac75c0577187","7e4e095c9fb9e80029f1fd44dc54a3e62f9d1b9dbf8eb9b5c6323ea1e9312f85","57b81b23643274cd8df777d5153965037e9287d4f7c8167c8706b832b5cf94e6","16babc786bbf34a9f24da406cce9811f45051b5a1ffc33421d3e72d16ba1268b","017fd217eb09dc627cb297868a5b0b80a61fc94d223e1cd812626b5b8cc8c872","6da92a4860d326549c94ae39c9c7d4c256f3ad9cea32ce59fbe4f6b4c692c931","9bbc73e30ae4b9f219419ce85b71c264df8b3209235c9d455e90528e2e344547","d2b1b793178ea359758d707669fca4b1614cbcac8dcd3779b6a71123d9898413","9ebbeded22850d5dee213c8266f141e7cf996833f5dc22565c03a1d341f6bdf4","beab1bb38ed44ac0b27ed8d34640c1a8c5c8d80e1a3a1791437f8ff472422871","503297a6efbe4ba3e965a81c0ee407ed8477a881418fc1d9c59e9c84d9d39850","3e3366e14c4550f1f2d71f5d0c0d53a5d48cc6ef412ca6e50e7d63caab4e333b","09744a6617a4f8b716e2f335be1dd3f2b2eb7e16799b9efa82a3f0e91a647b13","feb2fd898a4e6a6cce0beaca5f3f6c8bd3f9f116ea07ed837448253e8aada12e","bce97b8c980e10b21e046148533ea94cecc959fabb26456c1fda7e65401ee5bc","a2f8a4b875a65a59f6c86082139ec65fa6aca6e6809b25cdb9386c92b69150a8","f2c9e2da705b3489a5610d27e68daf292d5c84510a534f40a399a735c6384c56","af36c81452690e151a0f21a314dc1fb6b5efbe3699c9c504422fe55b09f7125b","908c5dfdb1be97ba51b71d94e0b3150740c73cd2204ae0beb7ffd82985500baf","1ce654a22a51d5665c24c919117df31a45def4d152853e3ab81c1879cdac23f9","f01279ebda10060ad93f5041d2048e4e42c1d4cf17561c42d373cb621df1b87f","b5e2681ca282efc99c32b41b92841a6bc014a51f578f98b42105198efbce03ff","573776f4ffe5b3b53f38dc9e1a4bd75ea3cedfe6fd3524cc090424bd4bbf280d","cf70c0b8373ea1624326e9bf86a705657f85dd38eb53dca55c7ddfcd2a88ac9b","3672839dc0af7f89c93cf102639e30e5fc5ad31d63bb8839525827665e2dcf71","219329c564725b955c3ea35d560bb65a4882225a1acaa598fac75989601fbdf0","2f495f344008fd8ffd7f114d851a7be008d721ba008fd208fbc9cd7f56f1a747","0a2819a89256e236cb83e863fc7ce0efb8f9410346d70792b476449713537fc8","3dc61aa6b5467b15478140cee4e06d791884e50c8c50454a2f3f8887969cc7bc","ba964181055cf004e8b030d66af766ecea202a6adde2912820b686c3cbbfde67","cfe75ce30079c1539194436b3e6a0a506a7a7e90b1030d5c5c4230d994d86eb0","0f77c92d65e12b5c026577b6788cbab76f6abee169e3bdfbf9255aaf6c861606","6c382bbe5e009c292c1a187cc21041347ae2c799e3cc67bc8ff0be30cab483e3","449d9f6e6c79609c7ab46cd05dc6f5455288007b35b81632bd213bc83a5f7dd6","c666288045f1b6907d291cdcac7dda2e6248d3d2e6c9a217e4a594925af96e6a","a6deac27f5e77e887919d70eae669795bd5a516876e9a0922c9f3ec5ab89087e","84c890f41bd6ec4ebf57b95c48301b8a4e2af0937ca4525119786610196cf0e1","f4f812daa73ecb2cb2be078046d7898babd3281f9d6f45ea638f11c7e9b02321","6a66d0c0fc7c583adbecdd98f06e5c40b5344d52296fc2b26497c23436b47b4c","e6387950e2aba762eedcd6e2e60652de128155860117fd4fd59c2fd2034c406e","b0e61171367d024e1af6eac77609219bc8bb9e21cd08c26e350cdac6970d051c","ee11d73d91e9fd46a2f1e49389dc57984cea131f2aff3451388a08420348a638","93341f1ed491c7bcc87df221823302d2ede02fb5f3bdf22910452765029e9691","3eeb7c66e76048af8432d7dddea929ac499520e9dfb91e7d3a9bf54cf3048a3b","1e86f59d975e1d1abad9218408a6150970839c4de0ca54a9c9b2f3c858d583e9","b5c69ca1dd291d815b97f4d9d2e1c4b5892c266e1c32fb9e2272a15befe711e0","18419a27ac4ef9399ba47cd9ecce94f60d99a9029b20ad17e55d6e2f159c6e51","c0a370741236229137a2665af6352a3faef2a096cf03704997cf1bd85cc51795","99fd4667d45fef38bb911659d107c8f0893e9ffe28d6203a46a86105110fe17f","83557bed9a37abb092297ac3bdf426f9ec143ac67ba411203bcd53bf5e26a72f","9f7b61a4749e580f7fd8f0f7d5019279c76d72c542a63b2fcd615c1c4a1e4850","d6109504a1273bd65f1c8a55bf6c854e75f5980e00a8f3c503a2d88ec95193df","d1f70a75d31b0e33fde766dba9950fdcb69ddaacd0f3d676f959f8a90f313ce2","19531ae73fdba835bca990e367c839aebcb6691bf8abad1c59a924e92ab85069","226f821bf69349243346175aa5d117c19e03216257273204931fb99d04feafc2","9dc8bd7c593fc7bc393bc014e32960369cfb4b6ea2caa62a1fae3d2bde7d8303","4ab4bebfcfb5d5056eda834bb5d025d9af3f87a47f6e747d563fcdaafa9655a6","5932660e06c770dd238c00351b52b1ee20961d10bdfb4d5fd8d2e8e984f658b9","66d54dc329238a7402184b7c6539f5db1699b3a83c6b093c577279e88f010874","ed7bd847e74bfd1cf82db6c1aa479df4c28ff096f4b9b9eb31cfa51a000533ed","7c6cf200d6b1d2ea05788a3b49969f842f65ddad81b95e3adeed4252fe4ee842","d0df0d34c87b8ba67c86414e80a63c3e0a368cd0c9004f3dd194cc5b48ea6c01","02066779805238ec50f29d8da7283d2d13150eb7fd4ba99f78a1cb789fb12557","d6023bd24977e9e688b15e52f149c66cd381bbeb7b1d9c214c8a5c23f6bb4ac7","3d15c538fc79af91f9644123e5fbf6cd0e7cc47a0b0ccce2561b8c74ea8ddce6","cf4237c88e68044dcfa6e57fae701ade3efe5832640588b17d80ae3bf7f0643b","0a74ba864bd568ead6490e1cef2edc7aa57588a66dd92ecd1db5e1dcff93d6e3","c2ab4f75563e8f1a15853181229a6c4d06787f488e40264b0f53450bf450851f","bde9140dfffc9929efb1376f5147588186a6318449281e7e4389cd30c416c448","4ee8e3b001f67269e74af5a1236da32c65efa33230a9dfba2bbe3d70d2a328f9","a218b8214334268944a4e3303b647ff1a634f85eb6a2c48eda215330fa0b60e8","50836aaa5f5405648bb66a6d36d19053bf63872d948cdd7ef6e7ce5d9db052e0","dc6ee6d57dcf2070d8ebec3d0f56872ce47611ea5c630c372ddd08d91d6bb8b7","eb2fee0984b5b3c5b07f817f6ef78b6daa7d1eb992c1e89d32a037b5abe0e393","50b340842b331ec396fd08f930d5ef09a1aa3ac7f97e2493379f8f9ad9c58463","6e34cad539a3798276d524d397a79001f288b9fde21fb0354468f2acf73031d5","b72458cc59a6cd7ac7ff421f040da2cf8fca0c51c654ccf499f12655eac8781a","0b15ec6e4f97d9b9d367b06f95abe97c0ad4c604a50b4f9584d1f1125e28c0d3","13c6400650a64709d5d9f0c76e7e12368cff365a6a7c3dd40db49f413dab18c0","7ed2a6aaa7b64adce4e48ab62f863c979f914a1a2d60685d2f31385ea693d91b","f97c746717f1e308a725e9aa1681b99433dad3baf5fea618f40d8da34fa6fe41","43256949c22388fe71cf480c57458463d8c3d655d8266e48dcf9e7fae2f8bc93","207923514c356d9d8f6a27b9095d9addd3f41837781fbdd4e91ae99c95dc94f2","9965cbd7a641055c77a3e97f4bfa56ff84e7e2d1ad1067006e520052a63a5f98","aa5c90918630eac3d6732158d99bde4fdf7dfc51e60c9a61da11e70acad1c0b6","2bd9daaccdcccd06ad50448a60d8178b9b05f7b10173037190c9316121d13c44","6e5e9544abc9ae52a259cc5754c5006191059efd0fd9bbd206de662c48e6c0c9","517662113d9479c83344e8f120efaaff5af51311f324d42ce64e389dd0c8c3d7","0905ae122af9a2b634d2a0612671a621796b4bf87544e7d92030823401c5c8de","e90fb4a2a2c34bb553a82afaa871ba6da4eb1745806b1191b49957abe9b029da","74d459a61bb2f282f402e2670e88c8082e1ab5c6715dbd45cb5f22fa700ebb2b","b3900945d301f94bcdaf002cae9a7e2168e04515ee998c28e10d7e17a811a907","5313b53eddeee6adfcdd14830c28618df2aabee1bbf5acad1d6318b094091700","b47d89a1e7d3f42bc7b171c994b1686df6bfee479a31843a79bcee799db27d20","4ecf074b11c5e74ffbcee77d9998e429a8fdee61fc29d61d3f95455e12cd4a41","6da874a3025655268fb9ff4faedc75e50bae199823364019521f9329d92a313f","8e77dd0310e4028f3e8114c0249531c0f8f17fa1b75fcc8a0bece04053f5399c","0f3981f024c87018dc063f17d80546ac2ba67bd5548124f7a20cae4ee22bbe94","bcc24dc2ef9899cc1d7eb6929e86669e7f83f266564b351333e31664881914c9","20a92bfc13ea30f2a385def0105e48768dc572117ed5135f7827985b6616624d","49e741c34c83f394115be95847e3faa725d1d5e25f4dda21631fd9642f832465","4c15d735aeed0b56d226462231a2475c1ee3f4d772662cb42c565899ef0fc0a0","d9526d28d53add10ac945dfcac428b03a9d9cd6c74b3d444fa041425a1e0ddd5","9458c7130f7a126db97e33b7f327b0b0358dfd1b37e607588a8102967cb9dc3b","00a8df5a46c91c111d922d70f5c2bd28720653aac1895e2b62466de57311f613","8a6fe92c5e02d24b3b0e948bec5bc7c86efb02195b03299078ecebf18c7051a6","757e3cdc3e5c075b12197100078482cba05bf050ddf0df15e53e4af7a92eac7f","c2e8d4772c4bf08ae23f42973ab07a88a3bedf82bb88b077fd25ad96508318ad","55ceb524b24ed9a57c8266c8ac647adca5d8ec285663db1ced175b169e2bd6b1","6061884eab1aa124bd3b4cc72f03333738b5c500c781e7e27d44ee94f7495705","e4f01c53076171773d285503171ac21faffb69f39f3c7f570ac628fa72e2fb56","afb7d893587facb83504aa275683d4b815f32ad860fa99ec3a45569f77cdad2d","0df47cb5442d5b617a62a424de6b45f53ac4bd7c1fd3695ce296ddab1494a36c","720d5d0e602796a1d9d62a87f5563fa29095f96256bb4140c482506c0b03c045","0001ffe507ace84f6a6da768a417052ae1e9c0ec44868c7938f8f3543bd14aca"]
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

  // 仅在本机比较 3.0.0 的公开文件。文件名、内容和结果均不发往网络。
  let candidate, resumeRepair, task, objectUrl, paused = false, checking = false
  const repair = el('repair'), repairBox = el('repair-box')
  function setupFileCheck() {
    const input = el('file'), result = el('result')
    if (!input || !result || !window.crypto?.subtle || !Blob.prototype.arrayBuffer ||
        hashes.length !== Math.ceil(total / block)) return
    el('check').hidden = false
    el('fallback').hidden = true
    const updateHash = '36ef8aa48fc7b65814f111402792c16474ec98cf76c5ab61a3774cfed65d63f5'
    const report = text => { result.textContent = text }
    input.onchange = async () => {
      const file = input.files[0]
      if (!file || task || checking) return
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
        if (!/\.exe$/i.test(file.name)) return report('请选择臻筑 3.0.0 的 .exe 文件。请勿运行压缩包、差分数据或自行修改扩展名。')
        if (!file.size) return report('文件为空，请勿运行。请从上方对应的 Windows 入口重新下载。')
        const head = new Uint8Array(await file.slice(0, 2).arrayBuffer())
        const hasHeader = head[0] === 77 && head[1] === 90
        if (!hasHeader && file.size < block) return report('文件缺少 Windows 程序头，请勿运行。请从官网重新下载，避免把网页另存为程序。')
        const mismatch = '文件与臻筑 3.0.0 公开版本不符。请先确认版本和下载进度，勿运行不明文件。'
        const matched = '与官网发布的文件一致。若仍有弹窗，请记录文件名和弹窗前的操作，联系技术支持。'
        if (file.size === 10276352) {
          const sum = new Uint8Array(await crypto.subtle.digest('SHA-256', await file.arrayBuffer()))
          if (Array.from(sum, x => x.toString(16).padStart(2, '0')).join('') !== updateHash) return report(mismatch)
          return report('Windows 3.0.0 差分更新工具，仅供已有旧版的电脑使用。' + matched)
        }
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
        if (intact < total) {
          if (!intact || !repair?.onclick || !repairBox || !current() || task || objectUrl) return report(mismatch)
          candidate = { file, reusable }
          repairBox.hidden = false
          repair.textContent = '修复安装包 · 约 ' + Math.max(0.1, Math.ceil((total - intact) / unit * 10) / 10) + ' MiB'
          return report('与官方 3.0.0 安装包部分匹配，原文件请勿运行。可复用 ' + reusable.size + ' / ' + hashes.length + ' 个分片。')
        }
        report('Windows x64 3.0.0 完整安装包。' + matched)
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
