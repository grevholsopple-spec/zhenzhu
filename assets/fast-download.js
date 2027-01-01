// 臻筑官网 · 首次安装加速。只接受与签名清单、网页和本地分片表完全一致的公开原包。
(() => {
  'use strict'
  const version = '4.6.9'
  const name = 'zhenzhu-' + version + '-win-x64.exe'
  const url = 'https://github.com/likexian2007-cloud/zhenzhu/releases/download/v' + version + '/' + name
  const whole = '9ca47018f4e3a4b670b3855b903f52722309475153e4fd2a86bc7e1332b04bba'
  const total = 973758325
  const unit = 1048576
  const block = 4 * unit
  const hashes = ["09dd1bd4db9080966f65eb442b99655ed8b5de16a189f1766c56dd7004b7bdb5","a27cac99a98924aaa1a6fc3f3bdf99ca5567363a0acfc10a02150a67ff7856bf","3318a00562a3e761cd81de11eab338d91ca719a37b448b5a26cde97d0b9c8ff2","18b95c8fa5175ab384db7829417ec39b6033aee6ec9d001df4c2f4bbe8e19d6f","d1c8f1031e004b4c79f61f34a06908e67caa5716828679def9162153fa6236f8","70d8336e771045d45d033f5528d6a065ab3197df08ecdc5bc59df492bbda7900","9184620f583e694287db806d912df9d88246f8da7a50d0f8d5ca3fe7400102c0","fa7fca94dcee2d08315fbbbe2374c93555af96cc3b9630676d94682242abced5","ded036350dc8156f9849db3f58e6dc01a11d18e10c24ec14bea07fe96fd68399","43686877cc76cc6b835a6dab876e50ed22621da04de06b83b2c939e844e052d9","d76fb3ed527349c434f4d960b7df8f9297c2ea37262f49ee1e5097c96c1fcbc1","0c8de927d260e241e724a55aab1104a60a8f5ea1e68e8eb16c7eaca2e5ada2bd","cb91f41c15a2b85ecbe530af22d2adbc32e67664e0ad7c9e32fd8441a4e8707e","4b03462d351c6fa8d566cb171586b78ed626a21c5f7fafe3fc73088d4f8da73a","2c729d69e68de2d58805c66ab5137d4b5c001c0445da894d2034529f7c388800","c70dbf74be160cd2919865b5e91aeb7a234404e7242d0f65c075fc8ff3028781","61ddcc3ca933bfeaf0b665f5a918d5405e0fa08ceae2f20334525513306b7ee4","dd0ed036380655cd158183a69a75859467a7956390f09306f2f25aad78f1fae3","e9f8b55740c2f12ae0cf34161b067790b319114ee57e56d445cb837ec1bd1744","f5239356d2105825b0b703a03271787543d4a9b2ee3fa8d6686f4cdc6b3134e7","6d4f0bfd21ed546234a4d816d805c01008fddc3bcf4346aa19cb281379bea4d6","8c5d069cf0cfe88aa28f9dce00bf4e3904669d8d1886df7943b1504345932771","fb4092405ce8b75253bb0a138dd65d2d068a721eb58e194fde8863c115abe104","a4f52bb9cb141a1731a2853937944dafb7ff55b3e7d80592df3b4d8892b49176","ed3921b83891f68107cdd637478d7af64dca134275f1d3dc32318b5958d4432c","5e67fe9fb8fc56d80093d76102e13653af480d72d8239af7e746cff1a44cb4cc","8e92c216b6ae64fce2f0eb8eaa7451eb8f3239bf061b58f1121cd5a4f2fae924","d87d6b4dae1dd018e309d55d4d407b3524f5dd021ec127eafed2f75d4081daf1","e8c58b6d24a74a7957aeb5344832324464a8d8b1dc37847d82cff70d9133a027","cdc9b54621c5b924c600e9a6bca2ef7d6055b33dc53cde6072b66fc369099ca8","57ce5e48a58daf4e6f547c4d178e513f06ed62e2065edeab58c3c4603218399c","d0072b64d2f7c1d0aca12808d546b265d30a9788aec88cb54bd778cc8fea01ca","4198e2bb34832ea08588747e43ab1068f3d665af68848d239f14130de7ba420b","1539488b50a23bce1e404967ffa6339923f5a7b90bbd89ffa2f1d81af1ef033b","7ab516d05ab9fa2712d5c6a0c47780faad7ea46b6a6098ed191de919e1ea0702","bbba1d96c2bed5349b9efa38d2743707dec489d4465d46b5443ca24450fefd53","d10c6bf84a6da90e7af74dfc37b09eab839d64894d6f26bd9b364384aabd1832","9c32cc3cc516b75234be2f41a4cf316f1d7ea7a7417c71eeea0a7004c22b61a9","ad0ae3b531ed3dacffc60433dabbb19b8156086d8985e0b1c86a6b1443ba637b","72a66addedec513c7fbacbe56fe835db0106f364960ca2f582fe0a92fcf11eb8","0927ca3d83cb82036716f28c85cdee020badf428bf85cc642949056471cf9512","17b43ddba957481fb7bf6ecf3e2c260bebd9ec6528d2f3ac24bd4ade0d5ea43e","65c2bca9f24ea5ae7381392762810e2779e0c8ed24f3bb4379246ebfdb555b0a","9f882097028d677a7c73dd2d85112f6f8b4639e3b550723ca67a5a2543885fb4","2080c7e1fad3e751d07d73581a8516f9be95dab603a146efada746d44c1cc427","4336cb4740543d7ba38966f094ca5260caa943cb28ab4a9faee133dc9d55d6eb","5c116851d1c731900959c9c118d321724c30c700f0b4e77b1998fe7297d4f866","02bd902b2ee3910c520f340ae4a99435023961af0a58df6e9c1cda17fb2f4670","c06ee970a3041e9219a757e54b65e44ee9bfcbab2e70d763ce159061b1392220","1bb8c9a67d247373cc46f1a9fcd3e300b62a1640331eb6a809cfd31e1714335a","ed33047f5408c1dfc92f21027e914d6a8a6f40734bdc380eb090eb23b954f19f","0427c44c5dfb4ae52cfc1ff33b27b45f40b6f29c5dc8b5dc02d6999c92837afe","92464a4d92d8bf65492b62cee8a5ba6170d1eebc91782412b74fe89e8b2d7111","0ebbd72b03a87f4cddfeb66b1c52f296bc52972f7bb1f1a1bf323936c87ec09e","2583766036b599831c5863ac5394f6b9c47f1e20151bab05bc3c7cdea6d1a715","ea33b4394e00d643dd1df3a3494ebe7a786199e827941a3ed0260ac4e9073a9c","b95a6e3300daef981acd2a975ab5888d60314eb6f7f56a2d045313dbd6115faf","81db30bc55840f02d86f0e53b51f72cd6e60b257fab201a4d5481590af9caae4","ededb1fbf1d3564b292ea7a5b9f9bd6b677c88745e58b87f782e1777c92ab039","dd0b4013f300f701836eb40a4cf988d791f632b158b79a2306738e2d320ba836","c37bfa3036e9f96243de313280a34bd99c6c1d46bfcaa4d566e9fb6d04557133","b7d176ed5f1785d13bc65b01a60c43a6c9072574b4ff41758a19bac4b90eb388","70a45aa72072f4ba167c701c749badaa84b3266dfe2bd01abedf7f6a8dc5e688","b6fe9e810b4db653410cf4a1d8491ac1d7e69dfb25da8bdc461af8c600f4cafa","15adcffc2061147e1f00761cf9982d3e7b4bf0e14e0c9a13abe3fadae3145f75","a51666871c94e20bcdcafb1612ea21a39fb4617d63a6ef62390f3d6161dc8ef9","88e35c1a33dae540e69062d01a59d250deca1640a46988d0fc471c841768cca3","1de8e05b7f4fbee316b2461c7cda235f8a7da9c1311f10ab957dc82e5a6a179e","073bc914a25947198355f64e7fbd6c979356a23c3e3325ee6dd43fb772c34627","4dad9a61d0413638e22db5ead100e4b1f29d4fcd1f633dd5ead58e50a6912bed","ddd4f69dff2341ee22ecd2b3feaec39bed24db5322c7b36f639c7e8ea9f28d44","44f8bf2e4830ba10a151eaa132459e74f3f22d941bba10ad3a463a16126f75a8","6c624f144577fea6866bc0c66d0275903ae586717e395960ccdcc7c64f45278e","a02ec5ff786e6c21c6e41b62e1eb8ebaa36947920f16af02865459f692c258d2","a4b1c5d5c17bc239ba96b8007898063c2c76c83bda3601221cc4183eb3ef297b","8d387bf46143f713218109a5f92438b59b3d234bed39c9cab37a25b15fea7dc4","2e5e92a51da7140f1fc664483969bc957e129edc48d4cab3890cb7dbc6dc6f0e","823c254a552d652d396418fbf051e2ecb82da738f99d7ef11d17bfdfc3d7b025","d62c4c31492a4ed3448c9402cf4a80178f049e53cef7c419da4fde6b5eaea6ca","d27bd90cd5824b760e54339509ead74435245766538d7903ac6f435c556a005f","65f3b21b5c3e681f7c53d2e568dcbe94719a8224ba1eeffde6f957560cd447e7","a71af5197a69ca9e87969182f74c24a17f75c480220592fd310d8ade5f2401ca","8d169480eadf51b30b5b6afc77ab725e898d534c3163082234084a42ed8e68f4","a8aedcc32570dc61ea6f6678dbd47ac7713150f27fe919f98f3cb281d495ea5d","a831158b2ffebad64a77cfb1c13cf53ba6b7ff9993b46676019438d6eeaa74fa","210f061d94902bf754c678594afa2782347ffe8bca2f3f35685e8d800044d85b","01bc8baddd1095ba204bfea6acc061300d5644bdc9d2030204925f4b4e9f34f0","29a88f21ee948c3fe39efe94ef7d2082688db1c4ec93280a3f6c31219425e9fa","a924ebc1721f90a00425cb09836001cfe6bb5483856349435309fd010094758d","45a9d663190018e622fb0d920fda98fbabfacc4240df194feb1fb263f84df278","63b4e2bdd5e2080bad73f9ee86345eee7d4d81756978aca9c09c331d8ec3a223","648bc24c9b0ee248ae673ae395c861e4c5115109392bb5321866e90f97017f8a","3d9274f7bba0a8e54d0e6b67bef8f87ecb0507977a72f963de525b60b67c3398","a571547af59f169d9ba9c1c898ed40c07532f333c656a7c46ecbc615f921ca67","e6f8bf5aa1d3824310d4ac95a0ad26552030d56a7638f40b0fb9f246ba74ab33","deb183f5924cee7c99411a16d00b705e070a535ca15f28d857fc23f960e3c4da","e9ad915541b1b870fc54fd8e145c027c648ccb9d88164f8147173eccbd32f1b7","6da76dab76fde56114c07e651a7eeefb27860cbe6653ecf0fcb11375dfa2468e","b8f2f3d82478f293c64f5df3e8dc50ac2d1395bf8b3d0e273a490004f9774b41","5d1d576205d0aab86cdfa764b57f0520cb8e42a32b3efcc4750fceeaaa1c3620","1113db08597b3aa60824be64847d986c73bf1940f6b2e5f3f7f346aafd5b8bb9","90c2a442cf86e15dab6dac31562f035ef9ca914a1ab3dfa9b5bde34b8016228c","557b2f5638c049f611d6f9c804b9618d622bdefc0c6af12d69a4e1df9792fbbc","8e4839d92507d27f34021dbfc1e60dfe037bf0eb2efd3da5671fd691861f7559","95b801b24d1827651c8e59c4e039184c8c676229c6f41ccbdc7b5bc72d5b98e9","b922d972e501a0b187804a9b3382388a1cb2a59c59b9dc2594ad1c5ec5d4f2ab","c2ba02c18dbede99896d430f2f1c89b9a39ddc6d1620d6638571c7c87002fb23","d63f9d53c65c138c1a86a6d8c0fcc7f0020f75cc634e1d5367373a2a44beda0c","11e6d84ef8b9bb9f0eec43d6571ec1232b2a1b6f4a99269467cf34a0a9aad6be","38e9519c60640e79a0e889d68b1c8cf7a28db7f9d1f19a7ec1eb446bcd2b20a0","d0f15b9ef6ce3474eb5d1826193f1bcba4250f15f591f414a9cedcca78b6a799","c3ee6534a5e6a66a5ec8f61b62c06cd48aa4c7b07e4ece0b289872465707fe42","667994e64a8072cdaa74aa9ee875a05c6a7339585435d5ec97796297e68d241f","5e8f5b37783e76f9a9139de7d53fb9011ddf55907194400642ff1168ba071423","5071e0859d99c445b4cf4fccc40248f6f2d5c62d55e1a46650b8a6f3b6fd925e","f38b8b93ce0ae6a45c2c6b04ad89020ff2fd1cb0ec38977b3eb7107714f85366","f5bb6a527a3b429456d23a1c9f8d6b7813f3515cede25615a315d7c55bf95975","f152964a5dbe442854c8480f9aaa285a66821c618608b24bc7b58acbfa5f8791","182ef6ffadbdd337c6bc47698c4685d18d6516bd4af4a1bc0cc08a3f326325f6","4acd5924a3df51a9fdd1ed2773bf4e982184f77fe85b641f1326165224ba742c","c80382cf8cf45f503d7955a453baf89419f86734a69f4a6faef0cd2191e1d50d","cc8705095b0662ba4f4d530ba4416824841f884ee393cf923f865b7a96b8649d","277b405dec36513e78fcd9f6f84190dfc54ad9c181ace169395fa57ad693ce67","9b0eda59ff1162d2610d86fb289f9b468db3cf7aa78b501cbe3f6cb7c27ed8ea","14a329baef7abde4141538a76e01493007b4540064cb68bf681b86d7433a3691","cffaa8e0e042477844a30f19c53875b11f5cae6def64f171d2a56b3c9348c290","84bc154e92ee8d0cdf05aec5c96b42053f48f3b76f3cb0bcf8d0c95135595dc0","239f193916dd4ae2c830d61d3d9dc4ce9678d5c541a31d60ea94378a31429c73","3e173632ffef8f102a2ad65b62592766b51edd775cdaad97d44f548d746eea3b","61f3b3a092269c41554f074423bd1d0cc086d542011e85f6f031778b709698b2","89972ecf12e6a190f81b12979c20c77431089dcc05f53be071426314cd592142","dea96ec99f22ebc86293e3a5392365d770f54d3a61b8ce8bbb54904c36d93b2d","c918a6e3945774ef761258672a6d90a9bc3cb13ae36601fb029f3cfa1cddefb4","98e6320ef19ac738f85198ae4e45030d3873604afb04547457cfd33a9bf01e54","73a0eca9a2d31c2345bc237177d23d5ae5855794d610255ee8fc669ce21af511","dfb9427fdb8c7ee748e58c75fa584937cf72b29414c3f2ff05d391d9c3dca775","8cdeed30c0a986a345677a805eeb2f3937a2823da1be12fee16915c188af41a7","8c4332350ca43b3ee92298c5b843f3e1d6ce2f2ef7ff93fb09b96c1b2cdc843c","4894a080c5564c90dbe7737c9197fc0732a65c855ce2a0100a28119e8cd09489","1cf6b0e4e5235a713c637b430deb00fd71d4c21d69d8e3544fa8c2001ca76c66","fc36c00fa6f82d97a7f5bca915ad024ce339edd35d5a4fee4337d962b6aef6ea","7d3100ce62c132231075f3b3e89cd8482da8b3d855a07af4295d2f4cb3818afb","ea4922dbd68c0e510cce24bb2f80dc33854c7bb39d8f12ffdf30211160b74bcf","e4fa606071854690387e3d8aaa7cc1ff0af2944ddaef54b0e492a3b5d0480931","0f6ea0f7b782a0b8bf57aec137731b02f6f164bde1f478f03fe759a364497830","c99e6a9ade265269a43672a05a6e772d70e5007de2e859dcfbf985bca4e7192a","f8f369b81141abc9c6545a9878f23bc22325962d653e11360899bea39b8728b1","889d3419bcd3563637a907dee2b4493ad2bb68edc85ae6f44e9a9e923d1284ae","f42a95bf098e5d5a8d8f4fe105cb7016fe705dda7c52c7ad6dd9ea05c7174f27","25d66b4fdc2b40fb4b431497d81a21cd6f44a700c533614805109f1c660e65f3","82d1ada8fc4afead84873a0163bd632f9b19ebacde7a33d799e3c6303f093bab","c5afe24c43959bd42868d0f41373c3a44a748e55ce0e62b8b8b6680dd41e22d5","ba311ca2ae4bec639993b85f890b6cf53234ba0aa741e243650bed97145702db","44a46617b26676f331d04a503f28e4d1ab352601d10cbb846c6a768a2c071ecf","94d98c1f0192f6d4c915cfdd58fafbe34ea275574210fd4afdf12afd9516489a","4b71a18c0dfcd9b4200bff455b9f41736b78b36a04afa6467e386af3120c2f63","07800d2e834b005fd6ea58244b362328cde352987ce98e69c70e29619fa7a673","8547512c3b86cb045eaa90efaf5aed6e7f5ee98e04f20929bd9aaa4e9af37678","a7cab7c6e11300b4446cb8d12746c8b835f6aa215b11768528203b8da6e6a2cd","7904ee00ded82ab9766299474b010f4ea41a292786d700bf67e594236c533085","5d7c3846b4a467903b6634aa8811292d815408563c1b49643fe295d419765c8d","922d62fb34f8a5403c9629a4b1ce94be789fbc1ed825fe1e6862b99cf172369a","028ed73eea25a32d45f3dc618c402edf1d0cb561f01ddcc5c35a2312f27c9295","3f2daa7f853774ebaa0bb8352a00407f76b240bb96578e274fe002da90fb50f4","3077d12d56a8af43aac84706850a6aaf06a97ef2d8bd912a3eba366d79fb4db4","ef7a93ed38a626105eae66aa74a052ba4c29eaf40e1b1c894207ea961160409c","e336b92d06a68d38538dc732a76176e050bb53751d89a547d7afec244ea371bc","4e892d193c4f5fefe59e56cf23ccd8a79516b93fe569461216489a49d4294ab1","2b981fa5deef531746ed33a25b1b6ad1ecfa74b2307ef075a2cfdc6bfd38d332","b6ceb6fe353e93fff71cae57a41312827acb7997701bdbd5864d8ec86cf7ad1f","575a3bf6a2d557ba4352d7484656fecb510a348237a039da01d49ce7e5bf9d98","0ee1de4c003109fb3c3fe99e410b9f65e95dc04d2368f78c8ad077c50191cdc1","d0194ba941440f34472e2e2a401f70be825f988a0bd74ec91020a5d0554d50d8","94413ffe290ed1645b3e1514added7ced2692617056dfdbc66b7daa88571f375","1c911ced0cf3637474897c8298f5d96c76e9bbb47e9a4657d791108afa7783d5","20b6cd45788fdcc745b4107f16068cc1120349080016b182008bf457f06e8692","1bcb1b30fe61a093f509819ae3b42b159bd88c9532e1df546dacf1742de9931d","5628119dd9c8d75aaa65b86c170211fa17b7c6f62c91683aa2cb5947248aa644","55708eb89976bf1db40349bd57967b4190954d30009d9d4cae8e81cdf93efec2","de08ae177781a82afa4ec00c0d21a054029dadb455e1bbd46b8f2bf8bd63cb33","da53c7ee5553d2705dbb4582578f5721b135fd13cf228286951d1ca3839e3399","1bde9f96402ba11236c5b60c6b40a99d51966d77e4d94def8b1ab3a1c0a27cd9","b230fdf9799e838b98f1bab9b0de66c139148373e4bdd9a82f1ef3049c3fe8fd","b1ea5141e33a8f5c46bf5561d89e87e5559e594722426a611f616c290c1f40a7","86d37a9f01cb1f60f0435b73e7530165530d75774ba93eb871cabaa8d0f86f9e","82f9f3a4621e6eda0e571e7e92de14b271c06fa54049d8a3e1bd585596ad6691","dc85383384e2c917ec9d5bddbcc6ebd181511188721c79146d2135dd9317c594","6efc98f73714a8ac9660c77f36201a3e159a6bbdf2410b6cd792509a9ac609fc","c98d32a5dc4864a000af9750b30c41c7efa07de802882eba1d755719a6916aa5","6a1d88d3c98ff370d125aab619c5abefb99563815539f7e89d460c3ce604a6d3","7ac447c806384db7bebc78ab10d500e7ca3bfeb0993705488dc8ba4f8cd604e8","266cfccb84d7992f71907e909d6b0f1f77896963bdcbc54eeca1c73973ef96d3","b2232114a6e4190d2a1dc4519f63eaa22879b2e63e26605a1351b5b4e99fb07b","e9b0012e18b8ed168173c687353a37cee195b37b7cb0aad0b1dfccd101fbb287","d15109c63467a489e934bee3603f173004135d4c756dff203d2dadc55784ef1f","9f160fc7b070482e3aef20619c593860caffb085ca01db682863f17dcf3f80e2","1d9111cb4437993eca25d71a16ae75f334d65ab8ecaf9b28b41f77676ba4c53f","0cde8a105c40f51c8f08e98dd88ecd85dad03bdc7337d90a25fdb547ae1e4035","58998f5f1b7b09c268059765f2de62162cb33f0a735eeb5d55d13203fd29479a","58488da3376fb2631c026c44628e40fc525024ec4276a978e25c737d31f89eb7","70fe2af7b25c0e9ef310824d9b767cebf5efca58d60499c7aed8a27a0fb54d20","29bee6d51c129ffb661ca7bdfd7d0c4c568cd6c900c8d48e4161a8ab4bde18f4","fbc959486d36133c9f038605d8ea6209620bab92a3900cb21704cf845578385b","d08ff4c9794298b30574b4d9254b14545f98330b7a6b489a2a79827c1542a333","50ec957a66198fa7fd82b386dcb61e4739c76caccbd3b6203bc85f2a0261eebf","84ae4a47d11cdf19f7f9e1ab9daa378d9a895ac83bbef4ea65c8940ffab0e81d","037922c8c54cfc06724442bb6aecb025a5df2fdee43139dc599157b7cc03203d","470f95549944a4d04c66773363d09e6c0a3e055fbc38ae14e8d9734d82bdce1f","03c501d723106a720585b8c5c2f8a211c04c1aed1c757e3f446721fa55d8f95b","f6cbbe66d09f86e774720a38899ec86a3a0c03549d8f8ea349b8b3fa0156aaba","19fa870a40b1f68bf6f8c4188955650e445b10d57278c6395bbd492fc3aa028f","70d95de128505fcba10860a90b042d78ada2326b1c6ad1ddb7eec1f288fca096","74b4e84a3151b4b1fd3305c1f93e168098639e4fa505c13557ceddcbc9487c77","78d62a520b81d517e55c00231058be25dca5843b2846e9625942d1c4407ded8a","2a78599988bbc0a6a47fbb7cd01b7b3dd465144947f86c19871addd22800a7de","4e6aed07f862eafd76af9a46dd134959a34a8828b0a6ea30320078e53da311dc","c8fa9251b66dfc27628d60858546d2fc2238e804729458c038b380668e47b824","142b20a8b60d42063e9c28fc244751e2a30c1182e297f055cf4a89a87886a903","0f3615306cdedee1ca157409a101f933219a90ad24bc6d92f0a05cfec06a0702","b1b43aff18870d34491f9a9646ce20ec6cae4871a0430159fd40e4770dae5bf5","6374075d4e0a57a4aa24c20db7a51667456677927a0625cc2be273cf7b5755c9","fcc6cf01e5fbb2dc1ad571064262ef809dfa48ae6c4d1e15f8fa6844a9183c6e","bff4ccf44ecfa17485e640b51518e3b277f4eff62b2c653b82ab868863ce720b","6d80bf1a067a3ff82be8cc24ac8f27f29951fcd682bc4a578fbe4766c4c38efc","76038aa50a19f16c42a42f3d0b86c0990a21d31a1aa21924a008a8a33d1accba","38ee36bedb5a1773b5b996848242b45db8a333bd19c0d51e3904448e79fe3686","1e72bd706cff53567f2feab7a362a1e39bbba3504ffbfef7688f495caa9ed44d","a3a3a68694b7d1017fb0d4adc059ea12654e6775dd3d46563d024d65c7d62104","651e8808a3b2437a7c4c741171f1ffc4e1f850707445e01f5361ad3afd096b1b","3f4d17c3ec39cd0fbccabb8534ac9a59db141a0b9978cdd8520a20d1fde54c25","10c636bbcf6c95b469c8cd011613d5412c642602f290006363a2b9d072532b87","1992e5c063ece67039361c378ed3720c5efe8405ac01cfee87ec17cf4650b6ba","5115950107e19d7d330927c5f5cc073d5584db0a4e268db6508b2ed536ebd6cc"]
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

  // 仅在本机比较 4.6.9 的公开文件。文件名、内容和结果均不发往网络。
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
        if (!/\.exe$/i.test(file.name)) return report('请选择臻筑 4.6.9 的 .exe 文件。请勿运行压缩包、差分数据或自行修改扩展名。')
        if (!file.size) return report('文件为空，请勿运行。请从上方对应的 Windows 入口重新下载。')
        const head = new Uint8Array(await file.slice(0, 2).arrayBuffer())
        const hasHeader = head[0] === 77 && head[1] === 90
        if (!hasHeader && file.size < block) return report('文件缺少 Windows 程序头，请勿运行。请从官网重新下载，避免把网页另存为程序。')
        const mismatch = '文件与臻筑 4.6.9 公开版本不符。请先确认版本和下载进度，勿运行不明文件。'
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
          return report('与官方 4.6.9 安装包部分匹配，原文件请勿运行。可复用 ' + reusable.size + ' / ' + hashes.length + ' 个分片。')
        }
        report('Windows x64 4.6.9 完整安装包。' + matched)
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
