// 臻筑官网 · 首次安装加速。只接受与签名清单、网页和本地分片表完全一致的公开原包。
(() => {
  'use strict'
  const version = '4.6.6'
  const name = 'zhenzhu-' + version + '-win-x64.exe'
  const url = 'https://github.com/likexian2007-cloud/zhenzhu/releases/download/v' + version + '/' + name
  const whole = '809b950f60d886c9b3be85264bf5607798c0f227f686eef17595422b7791ba48'
  const total = 973552422
  const unit = 1048576
  const block = 4 * unit
  const hashes = ["0ed789f67926b8d992a543a27ebca43d8d8eef459d5b583abeb9bbd0c616178a","176732ce2aa245344619bd42e87637301d30eef8f9f482703e7642da1a79c99d","08f1a42d6b747576c2620f9f3d3877eaf777f0d51830169f8df238687f530768","7e2671835e744122f3d853920f68f141f09482214cf13b7fed607bdcedb3d24c","89cd86a494d2103513a01fa6fc3dbb4685262e1aca6a9b87318e1a963cfb872b","875d962471a147b67d74cdc0d0cc95435797390b989810fb7658d20019024dcc","65c4975e51d160ccd515f1e7993b462a83734193e22514561a062861cfc8838b","aab1d907e0a99a6cb52ec23a0d347260754546fe7e99ee8c0c60dd83652af4a3","6f75299170b2a02650ee846a48fc630f24482ccb816a52025b5ee4ff51c6ea2e","83e214d2bc0a87b8307d47b8f9bd67ed77c046b91680b9d73444efe91266ceca","72586244f2b8734d6937e484ec06702085645dcdd1478a708308207518baec75","b5908e69195776601ec8b27576e4e33049488375e8642d5ba869d02320b371bb","3ea48a01d89a5916bf7cd2b366bd1dbaa3fc640a93d080fc944a4b316f47e0f1","2dfd9fce79327345a4de56296b9568c564f68524dc0d671b7f56a1e38971a58e","643030cbe9aca7b1ecebd1c824271a13b38a699e8cf7ebb73deec0a0eb37b656","eedfb08698d1f4571cf59cc9485adb752395fbb9a9df6e33f7a752439bbf6e08","5bccadd16cd399ef0f1977dde0ec164019b21551914a776bcacff3ae99391057","02519cfc824f643810613dffed39c94f0a9a5b622c836600f3c6872dfd843ac2","c43a9e75defba149db49a3865cc3d49f3abd7ee00fe3795c19579bb5ab4f9c94","d1df0b17f6a64ae1b6b4c6a9528f37491950ba781c35ba7569f7d44ef3b7b5f9","f22f5b9195387924b4e94d8aa36b88668bff5d46009df62df9e72962e26f134d","7b00f618ebc7ed887ae0d4074555aff10d4e880ee8bd973412377fa6ea5c0f57","20d0ad0102c304cb46c557e9b2cd42931083960726bda0b33f8f2fa12883546a","07737ed273c3391749875fec918a6246bd6c75d9ea583012d9b8f0609f900af7","188693e630dff4441aba543a22e45f5ef9c66bf32ba4c6d2d5a35613f881e850","c110d7f571bdf1a391a1a65ec96382ee20fb7fae8e57774c46e52cf3b9fd7951","f548d517823ea85a6c35e601f3ed0e697ad046dbbacef1860bc91faa001736f3","d092253c2388da1315bbb21592ef2c5791b743a25e3e9a973e2a15198567e10a","d660165d287d2f16b7b0ed8b13ddaaffcf2391b8f5abd0faa7ce79e58875fa75","ed5f71b2187a3000e9b8f42ae3f309248937179ba5889f1676fddb11436f6441","bde470e224fbe8c0642a1b549b8e7750b8c966a41b6e7c59232cc4200ef4f79b","8283e0463a6327b646bec46161e297d2eefc61ed3a4c3ba5049e177cd151fced","eb55297cd6f46fd8d49a1796d98cf5458349bccce695595946c12e1153d7c8e2","069f0594d463754e05cb2db354011d384fb4a86db20fb0f6e71ba8269cacdbec","9a155be1b01a51fe2f831441aa0c0da1eb1d47a601474597b5a3a8a0164a9a3e","8440837502332dfca4e07144904fc699881159c982562f019817789ec606dc7c","9d772f62c6a9b8a5cf94f027fcaaa996afad2b3e81cef65bcdcbb88190964e11","9a1077c243c4f11741b6a1a631fef469a0b9ef051ccbb127dcb8ed47eedb392b","162eda15596e61129419c15e5c23053d75bb481cdec27a24408a4b4322def222","669097aa6e083747ecabfaed721358db9c34adab982941e0538d7d5cd7422b73","c96e5cc9c0a173951d20b18a045de1772e5927240dc1d86eda41214de6abfd99","ca84cbfc45e770a40e6d271a0f21ddaa46639d3ff40ad244e8fb85cac695d601","8b54fae9eccd70c1532da7b7429d911730d81dd222c5df1e19ed15c4475cb27a","fa4c440348520d5bb485133388cb8e65291963278d21f10f3bcddbc1302b1ced","fb84c266b1cb603ddd86e55331f4f1ce7662c7b5e6d018859cffd579dbbb9097","5d45167dc6b872af95ce78deefc705d2b06788758770c0d5573ee422f1b82c86","5ef9632950f9b8a360b310cb4f14875d911099a722d6ec623a81cc714fd270c9","d1efb4426235be20cc66f0892d1627f94817c1eb64418c53a60fbce4bc23e7e4","9d98171d32df217dee284a11c719d0e3876913f89190e88536cf84d6bf2e965e","b0bb5c6d6ecb35c89b9334477bfaed6fad45bac823ebc1d2f3ac8d639c0307ce","d798e27e131c191e2a0d5c0453b46398804bc7e2bfe0cd5eeee13f1a36d49102","c44c3d0e1526c36432b90e9ecdcd5462485d9f6a38bd70db45988a8906f984dc","4090f8f7d4e948930718e4c0b87e4af45d3c6b577abc712dbda6105b0a217823","c003fe8ff76e807513dae0e2c5179543f24f52e0a3c249a1644bb0ca730b7eaf","a20fd63e2a7b328ce2ed37aa491813a4e55f599118b29015a447f61706b0b992","f8b165354f34bae3659b102cf80c8c2b95b23ae78488c015ca27f07a182084af","b2a66e9582580d08879f0d248c8e249aa9e46ec6b5614ccfe650376cbefc2201","7d3811e63cadd1d0c342e9ce04bee1526dbd14aa7962a4ada1548a0e4e6b0316","40e292a12cdec37dfac25e4f380e2e66a38822efb16c34a31a320e5ea88d3cf7","0b70fa0e498725de40955e828b4c20dc21cebe49a0927b79f2d741534109d878","9f12e06bfd54972c559a457a50d32c3c1c357edac0d8496ee38dc1896a27d843","7bd755e4c9200655ee6487059f2ce18c0b12ca99ce46680167f392fe6d24b97a","aedc6d97ea218d3271f8ce2e5ecf8d3a01c2b5b2b88899801427d366ff64da95","0c8097629623defb5c9da610f130587a311538f00c2edf23081e797302a1b085","7149e38d28771d3adccd80b7284feef9b157fd743ca2e03f2e717258528501b6","519d731038ead0b446d805685d30afd7c756d0e5c1c5e9353d40480706312129","55baa03153b268987a78a21920530b8681a03e63ba722f237dc6143cddca57c9","0c232ae7734d11f243a59de3e5253451f225f9cf0bb52c26fffa2994ebb4b020","0331c972430a064094095e523d018ae327791f227d0d61ff482e5498c449bc11","07d93ff223d0d4a0b9f8a4a4db13ae2a52a205e5a1f761d7235b51e0e3e364a4","2676a185cfcc12ecaee3a12167b099b292b0db0270cd15567c28335c6ee3cf27","0e6bc802d88ce5411d5e2f4302e24902b4caec3885c880b8a4152896374dfc83","6b2c618f16cb474a29cb9f1ba21ac6b3ab576463bd7e0075e9d9de094f3e5fe0","d54dac05d0a1ec6ac6e70db2c33e70c6bf2cfad016c8209a3cdcbbd0d35fefcf","bd746c5d2ceca887ab1cc2d4ebce8f454927c40de3de85c4ea035a00804124a3","e782844974a2f2b7744b12400487f12d18a7ee8cfec78a7ffc6bdcbcf074f79b","71a31589a8b2e6de2fedf7221121c4fb089d0fba83a4cb70365ddfb9c43542fc","08406c81953cc108d9f0a7fdfe74f0bf112152f390a2fab3cb26553f33d8be89","89a3693ceb28b4de40b46aeac0c40ca6c56d539f70736018479f217468774c24","12ad0a1df6ccddbb1bcf791b14d301a50f072ec08ceb3f3b25de050b754072a4","133cba7c70f00d67e8b1d2da95be194bc7be985b5b64bd026a182b15dc229832","dfdbd18d1016b8912ff8e916fb778d4c2e05b1721bf0119692156a683747f00d","9419bc39dbec0ee787865bd0b356ddd44f8bca5293e6eb131688f65cbb4f7e2f","63f2924856eabcb75c5e0d9385cc60a2892a4aba69abfac8d1bebca4928fa2f4","a587154f0de646c563887f4fc4c7e949194d100f49fefb7b929f4f66d6571734","ad7d9d402d80d8a8f9b079064455ac40c48158059105cf7fcf9f19291400644a","7a70b9a670cb760ded599cedebedee719547ff32abe86489ab7e8d4af55397a6","26c68baa92577b6d8737034a85f1d70bae2afc047879fcf9c7f9a4d453e5b4d0","c2fbb93067cda403c5009a9183c58d0aa70cfe5cda18dc5ba2e6064412b09242","d1a2e76f2c8709f1cac67274d3318ff5e3c074f8c0f6319285c01f5878d57d77","4034b682711075f8573c1f400b240dcfb39e0ff2012b736db58f1973d7a43071","a9aae5acd4bda78182d1f2701df6fd781b0ae860ef53789db3dba814a3128dd5","900d0c5ee8d026a116879c531366b79260507d9a2627bd6586e52f940576c9ea","24e530bda7ecc29b6046cbedf8522a7a5b51f1dd8463fa3588650e1c97f8a430","72a37f447c350897e1c6e7205b2dc8e84d49f4965e22a0673030ab14dfb1a885","7a3aca909e43f6455539aade7fae541b9fc212f87bbf44d5129546f42d69b009","b7a8e5b1b75bf1dafe9d22ae8950c740e800e214dcce26c10aa9642ec32ca101","6ebb47a4c1d82a59e431d950ac35be37e809f334de316f498e2c3eaf0ba917e2","6abeab67ca765951c38dc258e0c3eece7e20813af149a0a9980108ef717b22a4","3e23d7ac14ba9701b8ce22faf4156c2bf158012976a53f434f9b76ffc767071d","81c3e5eb01eeb38ec0786134deca719b2fa1712651c9bbc4436c2705f3eed510","9b77ba45f9c3084ffd3c948979dd7c9faac4e7709b7680271e545382051a4627","c3ec144541182b0c90bd608dfac308aef267c45c1202763b29521c2335f77827","bdf8a60f9e85d6a5c2777cbbc6ee2da96c71afd0a1cc7be40a5a9ae66845a14c","76ccdfe0be68c5192929d2643810ced38fbb9b6c26576f1947bf6152d842c161","17732dd75d02f3bf01df773ce132e9fb371d0e93e4b6b9fc5bb84a7ccf936bc3","314fce047f27aa5b8b516d2732a7b424494c1264f2b8e7755cdcda5fa492e7db","3209f6360d5b595936b07d167a0ed5e9eb1724227d14a0f37d5ef08c7ccc1eb7","03a4e5beb012fa596b5bb722362ab6cf2ee4cdb99367dd319216cafcfafdc965","461d055f06a4ce64fcb0ac2c0887afd46d64deae302f0c2f97fe07fffa3f3cce","c98ea3c9d89ef84971d4da665c1f9292d60ba7d1b768d71e60b97a5cdb57ff30","250afd0daa6bd1ea976447a9aaa031436475e1d5efac057f39ea374413e7b382","4407d1b607330c624f360c233784cc39fc33e2d8e03effe9433ba8a5ff02830b","ce2b61c23c9d38398679933eb554a8844315c22adec6ba6936da54ad0e397614","c2e716f385a5cbba64ee57906c71eea6cb06a49cb431c85d2620dc05d569449a","47c96a8179196f82efa22e22fe521cc0c57cc8214a7abf2512b8c26dd67769a8","3ad83231bc953fae0e465eda99184680f70c88aa236dcdbf4dfdbe7c88c15b75","5d3ac295173835b0caa6b03b9328b81a46ae62498bdf6e2ba5397b3700fabcc3","ab076eaaf21af1c9aebcd395945b8a6f2ce9717f7d76dd4f6803221c511836b7","e36320a443ea4b401ba3e4c3f6e5c541749db40e1747261d84ab6694ef424a81","6064919ffe850935433784de0a47922f85f48f324802b4cd5805436245a4c3a0","753adca1076a1f0a023f346931fb85f2558ecb307f3a02df68659aa3b4a71627","f43b4c967e180e76879e04727233dcfa25f396196a5aad9882f3fa464f458dfd","4793deecc502d9d3f50d0ae6acfab197cc36c4c9f2138393a0c1bb4e3f9f9a34","07b7e1d186c3fd588aa0b60614b8c2320a6f03c1aa30e39b8a109e1b1a8896af","ccfc8fd174c8333294c40abd53e6f561e56ab0df65bd2f431ce1db00cccbfa6b","fd3f4621ea190f84f38aeac0e1da193a54eecdc8b3b35c37cde998f35b33d1dc","059afe57400b1f9f22304e8ae72c39f371399c11a170ed44f0906116118a41ac","e40294904ceebaa8f9d43b326e8b216fe36378b78eb723b20d40d92038eb07d9","f70664222af91d1f463fae845acb140c61811f43f56491f8fbf4d490bf06481e","36be951fe002ad40de27b283336d639d84d72c3f61afb5694b216eb04f9e9498","574c7ea197263297462aa74a0d7cdcc6f9b6d021eec5f0f1001f267df8ca269d","b80b21399bfbea8fb0ab28c4a17d84d0808420d9e1046a5c52f6a048560e2704","87bb984afb17a0d759ba91c0e3d554de534bcc88f11da941b78f02b7f08cc7c3","13749d9278719323eba3bd21f520d4acae7f395ebe175b770ea2413c807d17a8","860f2b952afb9f07dc12b37135b64ca7252e4b7545d6d382e35705d2bef93905","ac82ec8436ea32aa5c0839a6c245443cc196937f9dd0b34005fd6a27dbf3fa25","82133234ad04cb7dc7773c428d33dae52f990f07c55c69076f9a24d8ceefaa00","77be2c8adb065268752710b91264309f11ac21d7835d8c995571c33efb61edee","9a0065f1f6b8ad64bb4f315b3aa24d076eee204c0f0f8ff2ba5a4d4cd7357d49","1a3a48491bc128629b007060f93dd78454794e01ebe05bd95c9a5287fa5aa7aa","2aecb8cbb091c65d9333897408077d583292de306a10fde6b2167e40a8348aa1","7e5ea9ce4eb9683adab9c93267be2de0571059a3d6f11f80617685ac3759a27a","ea713d882ec8705d43c982fc8023205ed412edd8e7136c7a1b92f2fc5a9adfce","9a55f6c2d4546b170003b8cba3969d042a5343522919822b1cdd30dd4611deec","d826802bc0039e4bcd6549ae9775672212670531853d7766ace9ef0b5cd01351","dffb2af1487bde44fb2e198ccae71dd65cde183f62627e35906a2b10d7d3df5f","7ea1cac828abc84b419ad12c86c4d45e4c07ec89823cc8b8ef8a528bb530bb16","79558f28fedeb64d8eed002ecf2a3fbb54bff242c6682d32025dff58f2788cfc","37f18f47bed08b86c16942becdba2a9b5e9f575f72e1361f8429da64de2fc68f","29b87d9dc96f76f895bfc845a1978884b5667e7ddfd6da59f3275cde75bcb747","a809d87b972892acbcffdbc058c198dc9940364b8f1bca087fac3df67b77564d","6621ad0063a7992dbcc90c4d55c70d92f7cde72a3313531d3074a6b0b48e83ce","4abc5e1c6fac476c6bce9d22c7b1e1263d1e6ac49f4095491c0d9006546b6bc5","27b938e8e40b8d4d13963a5df3d8a0db93203972bb627c9ad1be29492e4a17b4","e57047a8ddd32c7d40b559452e1403236804aa05ed86e41f03233270316c8642","a0668cdfe56268cbdf38cbbada0aea31aad56029279a00038c53c7a591a2fb35","503c4f2e90799ba11a0dfd56c1a8dfb59b812395c364db0e5eb9994d58c8dd99","b9bfdebc2fde5e32fd0965eacfe1207bcc33522b3a194b71c3462640af2c4be0","f378bba2c8645145c29e0198a39152338a1ebc661004d2dd9028e7e60ebe8e2a","1e43f6ece5efacf9ff43d850f152923cf8a4a8c32c97f6e630f215eb33992d48","907a0aae18a1f2aadc027d346f884e3351bb925bd942ab431b6347ad296d6cbc","5108d5a4a85ff49f72ec47f774a0fbb4580d60d92cb31c4dff0d9b79760338db","d3f024e8c1bc473e9807f0e2c9a39d1bce75cf3eaf008841a872dfb6a9c9cb4b","f1205e4bc751c70ff00672a79fa8d38d6a6d572edf57f0f07fd2e4a8fce3fb13","b45439d62802de05ed913fd13e696b1bd812af9c7d053ef7c266b8bd2fc5a247","536c58a9bffaa0e7c1fc30a442b00009266f57842585fd5e2ffee92f26f959f8","197c652a61f6dcd8ceda6f9ec29059d4517ce1662dc887c4ecf986192c964c3e","990c3130732a5939afa6354efce5d16af5015b108017a6edf9d6b3e4981945a9","d60b7fa4adfe572b76064642089335a430d0c0103e30fecb4a6d8a3d69bb016a","9cf674aa8717e1c21b8c3bf3e856e298afccb6063cb075544551c967c572b7d2","d506c7f85156fb1f604f98476203b59f05a2cd6b8375ac413ce49bf0ff4544ca","b0442e66b9bd17f82f2af7c108fff7ca5624ac0654f8b6fb4552a99b89ed091c","464ed91c94493def5c1c92b000b089b4d61035793f37680f3fec7b4196eda531","0bb0a69e819dfaa83fa5717199de816344c0336edf43e40633fd8d3e50f171b7","f9c929b7bfb462444870f455ac4a8bd8e6ebc6b8a1c72bc61bca1789862ccb6b","119c3edd5cc4d8b6554d5130bfa680b917ba08ad45661dd4eebf66da9d93d45a","18c1a1ec312a5913e23caac1bef54684967eb8b929d7e9b222ed2a2af2ca991c","dbc2460f0c2ecfb8df889eff8dd6f0fb3db18869375ee73751ea474ffc976d12","20b59f4ce36b2b8c000a27d26cef74e04fcbfbef13fac454049124e816f9d72c","02f862fe78c39a13265b2dc11af71e69903da7663e90a9d15f9a4ed29e77ef5f","e3b97a830ff0f0e09b016d42fe227e8cd72b6d9482f1a6b6eb52980fc4d450c5","56a78d72995fd0cc0266f3b14feefda87cb7483378e39c69262ec6affd998e8e","3d9c1abf931e278508d1752027499de453432d5ab0fd06c8127f7c8d6c0b432c","e578317474cca4251a056dc2039151168b60246c6a486f962aa1db83bf41e24d","cbac2362401899cc9cfaaf779d504b2342715dd3b81558fdae74e562683c89c3","ce08b046b77f4cedbb3a6673ff73a7a783c5f6111b18e7341dd142f77f5bb76f","5a44cd98eb489b196ee1f33376303a421d5becb2c5bc81de8100938163f9b99d","0dbf62c14077996fc4062386a11b557eb5233791c65a524939ff9c57f68c69a0","940b324ad4202a214623f290f80412881a8be6c0873274be1c3c5d851a8951b7","a2c718b196817cdad5301c20e643189de82df783a5fdc0fa4bb38ced833d7575","16a74c72fc8903647af9aec62c06a6e4b556eb057fc15371af73569fd4c936cf","b9451fc5a4ba621e63b8782b844749bb6fa4e6b3da5e55016ceaeceb42c3ebc2","c4d0de7d50f1946c7a567d4f5d3fb202d257f06e175a8ee013dab32fa3bea10f","6166533833f8b0930c9387f86380d26588f671c28bef1481dafaf991a2ae8041","e5dc14ed15e8b15122d5a29538b9f925def9063055d559608a2aaa16e118eb34","2c1f4f06e99c9ca43096be88490b2f044c280f5834182051ace853fffdf38970","b078d9e3dfdc4faf947e60ade01d9f0ea5bd72991252f8a36b873ff595d8d9e8","330f603cd89a2c6d5cdf084567e4a64c59df0345087efb5e2df9608efd53de8b","9eada26d9383219d40dcf81368bdb4bebea430cff0c85dddd94d83293fcb1286","86df9d7d9c2ad376b4ee6184db7d95e7361ec81d5c79886c828710b48865979d","26fb3c967735c56bb16dba40fc74647b3c5fc8acb9fe6597807666c89835848b","469a6f52f5a52bb4f0cca0dab1d1ffaf8d1248f67dbd81f045d4ed78541bf98d","ef3a9e16ac56fdf2d2eb2d38a551056476260c116b43e9ce94a2ab2eab614b08","1e65e1cf0ea769e5a9d662d934143f16f82429f8203d14f930ab49b899b9a8cd","0d4a5e9c4a7373e67115335b7d7d22407797f90f4230fdc1ccbab4fe9e2defc7","a7509758a0cb75f97f19d6d95df9ff0b66f50d778486aa87962ea9943aafce02","6c09df9def0eef9e347e7f3727720dc7dc42cefaa20ca23146a3da34c1a14452","c2e697ceea3de28ee498c7670f91f4c2bd0437b68203aae2df2a4b60e9e09557","b7cffb7a264ae7fbfb676038da55a7e269c81b60d7c3beecca1678ef705a14be","bb545e686cd2e40881d3369b1e426f428a405b98783e8d7a7651d55027d43845","5f71355f840e0aeeb56b8b4967d06c2365e06082e1566076b464d94771ec15f2","cbba6296ec87b700777e1908cecfd3e5c07b3d3e587ac3bd3d20e07cc7876ebb","02823f26a5b1f87d28df081214b7c045e99bdb2c316cfa1ff4845384990f29bd","fead24dedfceff1f83480202c91ca813fed10da497bd9b425e05569a64bd3560","73ad67daa2b60a96c46297b8744d7445a686bc8fd09917743f2fd2d1914d5d51","3f66de829c0a62170f5e1d0d47472f4f9d5dd43fc3a7bfaf883c73b1f661957e","662e630aca4242e615b4618baaeb4abb3ce7e16f59402a42e119811875f31e9c","87a9d9f15a322cf0865abb9b31e075957709325fc7fd9e2a6e357e6ef72bff7e","bec853eec62b26d628e15930752eb93fc2abf4504a7605650c0348fcd1b8f3c9","b58c9d81fbc4985181e7092a187981c07347a239bab6bb86664322da2dd6c5dd","19be773268e8ac53dd933888762327d506f81ff613b93ccedbc01788fa46a150","62c0e042550da4074a432efe8a8849c50b2a54b10263c6211449a43cd050ade1","43b4443b57701199b876ae33abaa844577a0f07429a58f36eba59e99bec221e5","c027e6723e9dd25d59845efd492c423a7a7ba42cd8b41dcc34a09f4426b67734","b544f57649c8fc8928b210d71ce3e26ed53dc6927907f0d2637593fa1265177a","8b971d48d8e19126e633c366aad44abea28dcf0fac19a4d43925bb988b7146c9","64865a7ed10a6170056ca505c364a3b3ea39c8375ff501ac85b03d22fd8213cd","8d6a69dae212fff4bb45f696d745a0452495833e45bca0bc9a7bd8d7a3736404","e9c5c7186a295ab1f3c66c7700a07a4a678ba8043aa683b65d6064dcd97f2d4e","76699602a918726c9599fa4b29e578a861d571d95915396667caa91670e3ae8d","4209e684abf023d091e7a1877ac1d3a9f2739edea63ca3b563c207bcd359d52f","f02f7113c08796312482e7eb84e9bf1fe6fe7593fd4464bbaec96a295f74c8e1"]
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

  // 仅在本机比较 4.6.6 的公开文件。文件名、内容和结果均不发往网络。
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
        if (!/\.exe$/i.test(file.name)) return report('请选择臻筑 4.6.6 的 .exe 文件。请勿运行压缩包、差分数据或自行修改扩展名。')
        if (!file.size) return report('文件为空，请勿运行。请从上方对应的 Windows 入口重新下载。')
        const head = new Uint8Array(await file.slice(0, 2).arrayBuffer())
        const hasHeader = head[0] === 77 && head[1] === 90
        if (!hasHeader && file.size < block) return report('文件缺少 Windows 程序头，请勿运行。请从官网重新下载，避免把网页另存为程序。')
        const mismatch = '文件与臻筑 4.6.6 公开版本不符。请先确认版本和下载进度，勿运行不明文件。'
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
          return report('与官方 4.6.6 安装包部分匹配，原文件请勿运行。可复用 ' + reusable.size + ' / ' + hashes.length + ' 个分片。')
        }
        report('Windows x64 4.6.6 完整安装包。' + matched)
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
