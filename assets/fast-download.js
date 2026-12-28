// 臻筑官网 · 首次安装加速。只接受与签名清单、网页和本地分片表完全一致的公开原包。
(() => {
  'use strict'
  const version = '4.1.0'
  const name = 'zhenzhu-' + version + '-win-x64.exe'
  const url = 'https://github.com/grevholsopple-spec/zhenzhu/releases/download/v' + version + '/' + name
  const whole = 'aa1e55f5fa8fc401b5d2bd1781cfae2e473e8f05be5046590758e6650f01ae64'
  const total = 973468698
  const unit = 1048576
  const block = 4 * unit
  const hashes = ["379a4d1db0615e9654269e1072f623d3a4621bba2dafc7b47652d6e59bdc5452","e0f9f0cd0dce60beeac7e42b9a190918119305c21febc7dc2c2d1f5d8e0baad7","2145acaddd747852a9266c929a2127a308e98ab6f2a1cf987950b96110c8e4ac","8d16788ac43070be4fb919aa23aec951dead1ec07a935f9f502f9f3b32a5a566","632b453a21b16af42adf8958286492d3abf8c4948d7fd76712ffff7332ba5ef4","8749e19f9d875d673443053dab2bcb69990623255462c4babbda886a7fc6ddf4","423156ea690c962b84fdae98ef7b472418a932236ccd590be53773e8bba1cc4c","75adf888e214f94c937b1fd106f6824311e2ee10a32f997d250f5abce5157242","91aebaba27e88255b65f12b7e13b63ba8366a1a48d381c9e0c21029d8194eedf","777353482e759072d0fd33158de92e6b464e1f662547454f75d56b7589def629","6280345d69e3b779295a9435f57ccbe64aeac534c620aa5ce0b38e29e4b2b8f7","347d0c42bff5ff27da53ebd62836f179db6c84e39495350e8b39cbb3c82dd1ac","568761760bec8d34f96e0a51112d62e310ed42561ddf83e0e6e7cbf95f316328","b8568fc5b74968be4101027f6fe3d85958fcce094f147886a270b5d8a6210ba3","8fc29de4f09f7cd474f3d6b113e784364882e64ca69c646a71e0629f4a639239","96dcd457e8c16e092188def7659595039912e5460545df624cc43c113fe3f8a0","4c43c7d2a12027573446fb7a4a4011dd21b30f6cc5b041882f0ad06be47c5890","f5d79adc8a78380ab440dc1bde58ac4027c8e10a13544880a317a1116fc72972","8d03a7fe8321410c6471efe7544453f72dcc507ffa254b25c8fcc2ce99a91026","54e70c7953b08fbe97ac1a90060f6827c777e4bfd1d36d2bd8d6388a8e2d2794","b90ebb6bef7a7507abf04dd1bfde82f74f9b2e2c3bcae1c1beb4837476e1844e","6d73200e1387d713c1abcc737bc5c99ad5fc0841839372f4488c69a13f63f93d","5bccd705c9ee1e088dbdc97366db048879ed1e483293eccadce6bef3fba619c8","dcc78e6c58dc9432da9bb73e047a889f211ea8a602ac1ab28026f4743dfa4f76","3e1cd599e2ad9029158d2b7fa7294fc52db0ce076b26e9df07f4bedb88a70e57","ab136f5c13dae08d9cc35aaecdfe7b8ec25bbda83dad7335319d3b0d0f4bb9b6","e6c01100aebe715aa9dab2e128ca4f64b882ce7ffd9be0946d59b192fae119ec","4aec2356434aed393a167fef882605e64e61a19c6e0aa4d912014cffed5b2c7a","c6e823db436efe0cc1f1f7fbf734f3c1c5e41a6da3e4c5498ddbbfedfc8130fb","2ed2969e0b41bbe3a6b0e8b90d95bdfa879ec173fc7a729fb469c6aaf11a281b","5777ec0d48e3a0f8666a4847f1c5eeb96d20ab77a7222a4de16c4b7d3e5d2206","996a0f993f201ecd943a74090d9d6f759ea503161700a79a37f67426026a6135","383807667a2e19ce19feb8e6f1d817c52bd684d6ded2653fed8e920a73fba7b1","d3f3c522146c92a51a11f8a47f849c4fd87318dcdb32d7c913470d3aa5977002","4e8fb5d6aab66a0b01c7da1c14ce85bdc3cc0b43ed95cb4d6154df8cacf53e13","2654fe1ceb3c8818a1d3ba1dfbe248a7590b17c33b461729d4e9a1c88efe4bfc","38e41351f55c5a33d12bc2f2c6f7b52effa56372aa525bf59bb192bb5e66197e","27f7c37937b6bb3d69f868dc6f27dcefd90ab79d821b117ae2c1be54097ff775","63a4c20d3e6c076a80364c3ed48fff84ab379965882f49543767562c01d30021","3ce0736d1907e8b4f8d9152cb4a1582d3e0f9c1e5d7f8496d55e7b4d39111f14","a1fc673756b00b6fbedbcf13d9106faf0a1c90a7e841185586bb75b9e20c47a0","7c2f497f2d388648b9a60a4c8b3f8cd0012d04800684e943aa0b6097afdb577f","35f4e18705ee21bcd16c654c9f3f83f9921cb07d921496a0a7c46577ce2f21fd","fb38053664475ae7cb6e6ac1ef1daa0306543efb20f415e60993ffda80e06da1","dd8848e9f587192b81bfb56f2acd6526b49d5650a96abc9d852a9761a0372429","34fd0c2518f1888f288cf8b1e80c92d2f60205126ebf648df390ce515c452b9e","21fbf93999efa07005241dd778f1a342b2abab272513d6abe41589da807d914a","cd7596fd992490fe0e038e492d302907169a8ebd5ed2ed0db7d0d41e77bee16b","6da75d7b090ca8d2dacac3ac45a3a6d478f27331eb7acbf021446714005d5341","bbaa227218c32b0a66ba1811c54269f6653f82a3d60cdbe546654d898a5c23f3","0d001a839fbfba14da96c9b18a082c73352d0a42d6d08b7dcc6be847997444fa","69feea55ad356947d8064d78102cb0f327583bcf22a4f75913a110847a3b8e86","8027dc2b765617cc171eee80f01ac8bf0fb6e1f9055792d630a6246ab467baa0","6bf06818bc862e500370b298e5b87b9256a99117ae5da98cf04796ffa8f4b358","ff0b59822c770585aebb6e2ff1ddffd1e840d9ab070700c56e87d50b60aae48a","02d8481055fe9fc4443fad4c595abb5b8bd9a64e14045eca0d3ce8da257dba80","450516e76b84977da919c7808d51443cda9e3243b4c773522ea02fbd526e815a","14138952e2c7cece36c47b563372429212d18f171905dd0f98959b5e471fba3c","9ccc270f6909fe301b4e6670973aabc5db419c35ed96e062719371f215b12193","005bc5a96fbea2e915bcac8c2fe34370f2956e5f1cbc8aa0d75e7902460c66a5","6b2725e459130f1c6a7e28a66a758ab09d0eb0b94ca0ef03edc1a56bea74cc0e","528a71a3f21fda215519fbe777aec105eed4f3dc64887ca803a741c2b808b124","8274c90adfc32e4a3d243b4e87578a76e764b651cb6dd1ae29eebc7af6555899","28b6c3b964f255efc0cf78c98dd636d9bd6df825f40a923cd5806a691dbb40de","07b9a3a7ed4a59fc948b218a51fe5b60c45e45dfab335a88a753519b6bf7bf4d","3a6497c112c736b68686a469009e45104f9c9ec0a047505ac89428dfb5f6fb82","31ec00734f04852edc1490ba116a12cc30b614fe0e3bfd089745c224fee614d0","07edb8b4ab92b4cb5234f32a4b9e98e891056e62ebc348186ff83f9cfa3fd747","5596af16125f3e6e7396735a117aac839e89a46d0f941ab9717c1be00ac8c3ec","ea2b50a262e7a0e834248d0fb12e7e5caf7c0725c3961c6cedcba775248b2e2a","55cbc2a87c055987f14c0dc425623554dbc432bdef6ca61150e039c20e8d29bf","268776495b0b08cc0689f737e9065fb423ce74eb81ba7df6a51af00398dc45c9","d06f8e594037f4da91693d14dc7876e6c566fe103128e84a720bcb82ca2614bc","372b571d5038ad273283ea4103fd64e35f15a6033a4ccec71218b12b0e0467f9","e8a07b4280011a3eb98f4d751a98d411dc2eba3d2ed8d9319d0da13ec8bde711","9d0e0ce66a2bbdfdcd3db89eeef60eae86c0030c6a07299233ae87d6be26b209","33e6fa9c06a2d4b9d7fa5d68ec3fd08efcc1afc04ce288eb9d231cfa64acf280","58a1d55425b3b90c9daf74e566ac19c83128b399f094ef9e460402cee03243d2","4b63317199f11f90c94e94fda9eb6114dab3e36dfcac005fdb19c5ae149a55c0","9834614c22df488b3700ac2a66ca122e9b857ff6236d2c51ebf4c7c6392b36aa","ca7c2d2c063f4915b283abfd53b6910d3a21d3c33ca5979d646f3b7a9f82338c","20e69aedcc3894d1615f20acda4bdf11f5247e1931e3d512a68239801eca6cb4","df5f2c3658c9e1941e313348e4e4d2c7e62d902d9119a0fa64f62b970ff76418","4d4c280c603b02b42ae1748bf7c0924c33d49989b62474f9407f46d58b4f30f4","b1087d6c160dd9087954b8b9c01ebc201e0430556d81e0437d509e62f2834da7","337fa42d9de72cf1e4fd0ce3d2677818c8e134e03fdc08cec50f05735e4af26c","f1728a1054aa91ddad3bfc36c88d2803a19e97a66bb5b341264d7927e24c07c4","939bac94ec4cc8c440e48c8b5271cd1c8865043f6e0cc477f5a9cee125b5e6b7","4d56b093f7b95ff5847b1d639b078a213f084bb7a4a8f7b5e988f821b11900ef","9a11f982484ee3d8411a55d60b294acebeec31c38c48496ffa1ef0fd6a66aabb","3294367df9d0682a8bd41d1de707df32af3603de122a797d3d5b07f447d55f45","8d50df9b7aadeb3025c4dddde68acf3c1529a1a7a6a993f9193258f5d71c09c1","7fa6859389a4eef02f81849a0a148618362a89c4989122cff88300d736f7b149","d52175bb1810c7baa1212035ff3825e7c1364054f06f6e89b8f8b439adffe681","10c3b2db3b32d6861afc35cc65314fcdf922388505c3e0cd1364c1df17fda10f","4307a20d3036da36c7ee8655888e2564b5fd16ebba1be90e0bdefe9225ad592b","894ae00560ad378b697b36cdc8bb77506f67d8f67bc62d621d85d0a57c8e82be","92c5d1f1f65aa7bc190d15771898f6bb1c3a5b8ed0301e3127416760126cd62c","adc2f490122339b9ef6ff9902528affce08dcb220af1db6895b7855c644640ec","6cbf95344a1c67795193f0dfcdfa4ec5de60f3a3505cc3b70edcf5fccdc8112b","775f1e61191abd590d3f0eddcf3a0cf3a1dcc5d60790dd6eae6697f464c64d6d","23ad9a488871432ed9a3f1fc562fb8d68d76ef6cfaebd14903c04a018181cbbe","ee158894bbf5f820a9a0741dc2f329f092ecbc9184b9a327c0c365d97afc52d2","a921d85c99eb9f026efc9120631bef3aea801b44a081c952d7e97aee0dab00f6","5bb96bfbc5cbd51834513877118f1d0a61110ca52ca1c55d40b1752b155bb514","2a4a16a5d4cfc7701a2fdbeb479dee1f64d02479f81566fa30d6af5d15de5ba1","4257b7e8e9dc2379336c17f3cf4ce56cd7400449a81830bd12eb5489e5a48051","8a3db919b0f2124d40bb4e7cc5c7799dc22dbeb39dc2b69cd75bedace726edd7","1712ac9860e06d500ea188e3759ddaeec0bce4f42399408e5520c22bef151238","aa2542fa1b405b85db37a877f0944a74bf704e5a1e03e37a0d56309cd943ba37","e0e0ca11b48204809df901bff5cf652dee7c5c6487be26d23258c2c541fbe94d","0319e8eaa55566d3b14590f7b6af8e265cf3ac7b02202bed0f8213a626f48ac3","9a7f333a0dbd38fb530142e6efd73dd75cbbbb520a9ee9f40af292099a185787","38161e91061d9a235f433e1ccaed6f308a30dc8ada17fbdff1a3b0de5f9ce71e","7f809f2ede831aa67f1f4afce2e66913a76c1211edfa81865244231beb38005e","708f412cb12f0cdc17995002d7348aa056de97876f4a0dfb6e3d8fe1e3d4536f","a4dfef0db4f05a93ed12f388707a4f3a5dcc436f3b9dd9d8a1b000164ecc51e9","406bf916a21a755c3e3435e86c815f4bb05e54b6529495d31c3d3b098eeb6571","f02272f389422431ad8f854da53770ee3b7c96dd98ed113caebecd6736cbd20c","82780821b76d77bc85e429850aae3711d8a1345e567217ed95d0f64483c9fdca","1e60de2adea9e77a6c0f14a6091447a4b2b24ec715db0ce380cb6000bc3472e2","55cc3a9fdf7c506b254ad6374f6a8518365ced8adec674bd5fdeabcce96d5c90","03ab3df1682c51e5f0d027e8abcb423cb7356945ee988677ec48cc1103624cd5","1766dd53599b9a83832a5157bd1c78a69a454105111ead801b30dd0e69165c1a","4da3da1f3428ada7a74902de5da3102da2d32c9cad3aaccdf03b4449b1eb4cb7","3ecc3bff4edf73a79a1de5f66e65b0a0c6bfdb270c948f74aa8b901bc1d07f81","49e5fe9e0ced79590e624e001b39483f4aa8e973113558ce002dd63af670ba6f","61e78e6662de944eca9821fa17e24edeaee756d8cc35b84f1208c55af5808311","833ce68def57a014df006eff8398faf245683f82c4b110562d9438e31a35666f","bde64d0700235152e136335ad11ea68dafdc2c5aa35f5f59affd5b84d446d09c","d993086dff42e2f7ee95772ab34eb12af119e249b752d604f3f8fc6278c25c4b","c9b8addc02d1797a72e0d7f09262ec19427dd2452a7ef84844510494b1372338","a7240cdd80fdd21ae15d428a12842161c9d5b44b2e985927d2d7a2f933424ba9","4dfceac1ed6ccdd9a75cf9c6ac982d782b4ba128b7d3c342495787a113969cf5","89edfdc98aaa7c03a1b51824a01fe3076354b2c7c1d5f00a3f9df4aa9e4775be","913de3bce71afffb124dea1a6c6fe7d9e3a71efa033bc80601f93e20714709fe","483be2a5cc3ed324486f5f7f7593c8c9b3a98aed8eb13c2cb11034b55afda313","6b6092fc7d4c4b1dd90de0c1dd082b6c5afd6e4cd23e8979937fd62abf69bbe9","e4d73bae3ed9a841634571a7df5ad5cd9a9d637a625ca3e8bfeb4665ec33ecda","c9f1b2639af1697d3a643a9a433915c5764485c7af3750c68af809f99456eacb","a403e40184e70b410e06057e49424174dfd41016c16dcdfc20a59bbdc306d934","05c5b61d1aac9936366dec3c7b561db68e640ac630f5611ed69eeb5879cc7d15","1b22a3b52b3b433a29bd63f065353c9e72be83fb22a9236264dc7a2fd2d7fd55","7787aee9f2f238489569aabf5f81267844773a89e93853763a84de9967d3b104","4291227046947486d5edf8981e515fe526ce57dad88911bff75cdfd3b853b555","156d6a331e55667a5d6fff23356c670eb9c980f5cc4b2cbbb0ae6e7025681b36","5077660f1e0909f1719a62160334cb1b1fc29900f68289249f1409e7ce3004ae","f71c9bfdd40b302d0968b920359fe787092dd076069b7ccf1a618ed27fb9e9f0","73e386e7e6053ae83c86cb856c551103447439a64db899b322eb71ebe5dcf14d","62bdb7644392c93f229160066638595fd09c3da92e4e9bfcaf34516fc6820154","e3b5c206ea4af11aef1d080bf4db2a62fd74d821fe7954894fa6cdbbd80e5ff6","31215acb6cad05578afdc5e4395d53fd13d67f9bbf54ec5ca7bf93b489153df2","8918abd0e3074c82b3f74d77fa7f9c1117831e7b1daa9c1ac1bb63fdfefd9e30","da4d60ac00d94e89c535343767d974943a12599e986e79a3381ef74ae33c64a3","4391c03eece53d8aa6b36cbe04a2f4817c614bbb78110976a0b8a574aa8af9a4","1b0046e70a43561ca1f1c56927b12d4fb661aa4ff607cdc99114074b1cc3441b","a7bbbefca803570b6aad648c41eb51563e4dc2a25bbc3da50c9729145af06609","fe3450c0d133a7c7fd33e52626a61ed2c07b7969de291787e99edbb2284cc60c","4b0e565066cf656a6d3fd790eec305d741b5f51952565ba49b2063b164d0fa5a","3b4f3edd139d2d647f6290d27e14b64b62bb36ca31a4e460bb47f01125a13ed8","60384bdc831ea0ba69328865cd50136049905b83a55b125ebb40f208ed04df40","1332ac99c5d10e9a9a16db439422d562e094cc5ec7eafe9f53ba4b283e015749","5d1f2a83e37d1ff49458b58753ab13b26764957331c141cf2573ad0027f8f937","aa1745ef954b884499a0c72f0792badd9eb97cc506ee08488d7a1e4f8752bdcf","ba347908a6840e66a68a54751c01b250db1399708ceec6ed9e9657a7f6f2d607","eb91ccc3d83fcc1c621c84bdc6aaaea95aac75a1c430bea5314919a1d6b72f31","653d14d966c3d44e7ccef13ba6343481fbd7f5ae8a47fadd979de857eb60522f","f5a70af41e288eb3a2f41caa37def4da39d795dcd7bfe163423aa482a7d0f436","b1d5eef412d94b1320f4fd7e1e57386b8edcb3a5bd3363b33def3dcb8c671f10","530d250a04ade00cb28dec513fcd91404f406770e16ff0ece9b570692c8dd13f","342bc9e299451988a8b23db89e560758cd68f5ef577c1ae51078f0c41f5fbb01","a42b1eccf5db29e59d7eff5ca516c0275543119eae2f5920227d7a6504fa5c86","25d53f960cbd7d87f748fa50793ccb1570f97f52e4fdfaaafab874df57e70ec4","807872f49e46b86a38545793d34c195cd41f47fd9b6c9e6842f2cd7977e28150","f1656f94a1b010e4ed0d0e7416b88b2a6c97b65b7009b8f728b3182d3a8bb314","6b01636d27e237d9e51ac663fe281f33b47efd96710f449213fca7ea74469ea7","d9cec7f59907367e43a3369ee5b261548c8493a127e226ab832d1e4e37a32f4a","d91030234a94bc856374c2029e2e03638e7f0b634e2a54b09dc3f9ab185c7203","bf570e70ffebf89087f78e8e63adcd68db4378e5f63121194b2e89d76980840b","b3dd0d3a407e68fa9320b235ff45286096177187f4b3136d88e1b095c6873f3e","dabaf3a023ea6fe9d83a247cfd40cf697550aec057fa5cfc8ffb503392ca96d0","0fb829ab6d718ff5b209852241b9dd5e76efb0b34f9a24805c325da9c9cf3e94","c73f392854839dcb5a38e1b37686b2aac62c899cade3b5fb43f71c2857142ae8","aa791f3fd468f641af5f1b4bd3f836729a5af2026e001bab183beba4d4bcd752","9f5b3cf15593f0d914487760322c0b587d449c5a58ffc25b7455aa09ce0c66fa","263b39f2d445f1f9b0f6ade7cd6027707e13221b8d02c3044e3b3b6fb6d797d2","1e132c12ecc178926978bd469c9f3bdbaf2f8e90c2caabb081344d6a5945a7dc","9c18bddaa921e0fb85f12e25341de48e05de59d5ae7c90d39977932198bb4de2","7977a71dc4d7ce0ee13239901bd5678155d45793afd3a4ded3e5477ba47b293a","4c119cab19bd66ae81216635789b1ca5f330f0ccc0fc07be14a3230273abb98d","1682b02b3800f58f4e2bafcff9476772b91c41a338e0cce4d81c62deae5ecbea","991fe79d4423414c0af4b1a9e60298d3e57284792809a4f0d4a7a98c7cf154fe","5bc11184b33b8f976535768f4101679322467079046378bf3a0818ffb5806bca","c2a119616dcd09f57b72a8fa03b494ff6a2271fc28283285f78c525c4e222c73","45d7f192307daae8f5458e1f002fd54100baea8f1ae5792f310696f4df7be3a2","a2b09817daf34f8338578f2afb0d1efc04609341d68a1ad9b67f610247bd26c3","cc77f16550fdc676f474d225d3a9e0fc265df161f0aab885427467bbdf45520b","450d6a99a346219a5b49e5ac951a6d569b87c6ebfe0927a4a9de9947cac343cf","553c851ebae0e61ed46bc7754f700ab32a3052b0e57536752851e1be1f668319","b8f4103a808ab82987fd07b3156bf8eb6bbf122383eeccb88194d5bb11c8ca02","e640bc10c2c8a3ad0ae4859981bb85d74fa05582be7a0c1b71f8c258b4e60194","515e7d6524ff1cdfa47e8b470fcdc90e78e3068d0abc0525d31b2c0c6290c018","8fbc7569653670a8c87c9df04330c34261a4940b2d6a8790d92f9872256a41ae","28931b5c23f69cc96881400e1deca6463bbfe1ddd740c9f5f118782e8956e9f5","5a443ca55810144bbdd7e28015f4cea9bdb55a5a26a8d24b370a1d82295653a0","d6075495f044d9aa8f68b08836126e7ad1ab035bd75e0570d4f1af473839ac9f","54444032cfa6c9a6c08c2397de935a5198a724ac337c462110182cb3db87a75d","5e9506e62d20268b57b20d0e2a73cae577400b6df147009c7e87a3d8b9b08fcd","eed10f4add927f66203f4882a1d6cd3fe0393a7ee63023ecd304d9a5bd4b58f3","2a7e5e93c54043101a9f0fe2c8079df9c931709ea835f5888098c01623363a0f","a4366323dd3e2390af6be5d817f216c45083e3fc2bcbeccbc03d7ab9a118b137","15e2cad979cd2c984131808f3b73b80f74a8e6731ce0094268e8bb0ae454cafb","484047b2a1d5bae22715fccc0a7ac453e59b81a4388d505fb05d9b49ec654a50","e8dd32db45bdb759db776e3d42309024327d16bac9dd9a06685bb1766346b198","20c9a2106236326f11a70e6267ec5b52939e49fc61c7f81420a36ed9c889c3e4","5a4a60352c5af56982810f500f64a9aa242c4a5e4298874a4c48ab50bfd071f2","4bd7742ab00d1d806445e4ae84754c68a9b675c843c8853af9af3f1f78fd1035","0de38b2f489167f44c33de4ddc401f775127d5ae4fee2bb2133f4d5055fac084","c04c029ec84da69db6af5e652c1b44a2958ac01553fd46cb37caa77eb72be918","ce4a1c175598e7262f9f731a68320a0c11a215df70f4675295a79b243f816666","7d5ce99f6943e404958f03a13b059a4d15e8fa6a86a0eecf2b28f6ece07ffa0c","e39b02c08432d8ac8b69eb017318016d95ff1addeb0dde0d06feff4e6612aa5e","ff5c6d811a025d4c389968d7dde4e0f5b7b8f8ff92750f1437d22ae6bc1fd09e","b62de0ba7bedda4f1375136e4111425d59bd3349363794dc5595f99b308ad02f","e56139a91298ec1b2d763bff65b5c8ae15cd93f7cdeaf7766dac18410cd373e2","1905916da242100dc640d7fccce6286cb49e74a1744d678124e100a097466425","adc5e5807cdb91ff1f2469102c1dd8f0af98c533a93b9f7fce5ee811036a2f22","e6dc76b524bc8bda6fdda5711eeb7fbd0070f5856b92c6e1c29c6decc40dd723","cbf7b2282d86aee53773115bc4513802921ee814ccbcce070cf6df4b7d541ecf","5108094dca74bdbe8dd46c3d0c6d24e252672298d35d819a1510f7c95a47021c","09f4b1ad852b4cd98aec88e18e096a7deabc06c53bf13c37c38ee0d46ca20569","4c9b1b2dca0a980aa1c485de816d7c0ea710e9284d63a5a49c85361fce52902a","4d608ab2e078e51d2c08995525595db9a34c4b9161d46cc4ee82b196e08c8565"]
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

  // 仅在本机比较 4.1.0 的公开文件。文件名、内容和结果均不发往网络。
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
        if (!/\.exe$/i.test(file.name)) return report('请选择臻筑 4.1.0 的 .exe 文件。请勿运行压缩包、差分数据或自行修改扩展名。')
        if (!file.size) return report('文件为空，请勿运行。请从上方对应的 Windows 入口重新下载。')
        const head = new Uint8Array(await file.slice(0, 2).arrayBuffer())
        const hasHeader = head[0] === 77 && head[1] === 90
        if (!hasHeader && file.size < block) return report('文件缺少 Windows 程序头，请勿运行。请从官网重新下载，避免把网页另存为程序。')
        const mismatch = '文件与臻筑 4.1.0 公开版本不符。请先确认版本和下载进度，勿运行不明文件。'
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
          return report('与官方 4.1.0 安装包部分匹配，原文件请勿运行。可复用 ' + reusable.size + ' / ' + hashes.length + ' 个分片。')
        }
        report('Windows x64 4.1.0 完整安装包。' + matched)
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
