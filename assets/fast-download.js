// 臻筑官网 · 首次安装加速。只接受与签名清单、网页和本地分片表完全一致的公开原包。
(() => {
  'use strict'
  const version = '3.0.1'
  const name = 'zhenzhu-' + version + '-win-x64.exe'
  const url = 'https://github.com/grevholsopple-spec/zhenzhu/releases/download/v' + version + '/' + name
  const whole = 'c238d8f7df796ccaa1ccd562926a07f42757945287abd694964dc3e033c05221'
  const total = 973315810
  const unit = 1048576
  const block = 4 * unit
  const hashes = ["531b4e5fe084405d05d87dba61ac731ee7e7026a75bc87f1a090533a829a00cc","649063042b2a66e61d8effd14c1c41fd09fd28d3baaf4512c3e9f8589559029b","badfda906486509def0dc55948cab83371050623135dde7e451cb159c1e92e71","ba4bfb951a91b759ae7d12f145296b35339ab16c2e32d35be35ffa0fee45a93f","466fc82f02b71ad41ecdb2585d5537a33dfc17fb61f43e6bd9b60e6a317e050c","66f688a7f1856f057b64d70a7f6a7622dd01e6947aaee218b377ac53649643eb","b15decf383b96e2e638896948b7f5a68fc528f0aac29b1dabb2ad9c24b082eef","6c836af502f985acd388997bf31f8a3528797d2e2f47b581ee760c1693183337","5f05f4f4d193980e5a7f3addea5691dc16ccb273508fff477c490e1bbd0369e7","6a38c2bc6529bdacc001f8325b7abdb72211f6c6db9291dfa295d94d77186636","6cea13b37d4a06c945489b14767a8e300aeeadac30d82e38de0eb2932df7c762","25e82e674a51bfd339fb839400725cc04ba936fc1dd81e57bfa1831e9b4bc445","e39475f59f2c5cda072a861496122407657a34dde6a4d46aa5a4809de0edbf8d","962f814665de048fd1264175b622a11972cb9760af5f358846ef3243f4d75150","91326e36513add975ac8aeefe9534a572cb5041781e08dad1bf1b57651eb879a","fedce38d48179194fde949200605891771c2b3521ccff87eefaad38daa2902ca","40804bc7c1ae5fa7623340297e56d40a06e16c3cb74a39beaed9997449e11997","ae5d58b32a61a15a39c652442356ad9ffa8bd4ab6e93d8165256538c8912677d","2c3b98b9db17cd9f091202231ea5d475817c0af678ecd3fa4b7a941ae4f35e6b","e05a51057f1b9582ceb8a77383326e7a20b3afc7e09d1412e9129efffcf9b12a","b4c45d91738fd44e19625e6ab272d366e996166a3f37aa77449984c133deea4d","c949950bbf21b07bec4d725a3a2c23c9f6de31d534320e16282c941171789de6","f11609f91f70463f4e2dd8b7442cb8c01364703ee5ce3d9996feb470ae7ac263","0be6d137f3f2236e961e434cf5180cf0e9862e391bfd936ed8a57eea2010e6ad","fc96ba989103ab73e7ca2581e05ca3d91b9192d7bbe4541c7a31608ab15d415d","0ccd96350281abb45e0ec2eb0fe0da52a0d18718a5bb5078a9369c3250ab3a3a","9c69785e73dacd820f6a1b1f384945a513a46e4c0bc984a49af5a4f91e82f9e7","f04a4f39d8af790a73925e9de9343c8bc6a56eb0b050eb9cb15aab63037037b1","7f625e624cd935e071aa08bb4d91162415e46d6129c84122f030cb60c1230bd7","87de4040f3bbd7fb1c1f01b91edadad3ea30b2694bf78d258bcbf0a22a288091","73de158fa6f2dc6a7cf4bcc1398dd19d88951f056946a4db1dab91d1b90f5420","99f92143bb6cd0e2b1f6d8c0f8985f47ddaffceb9e315b1a138d960579777f5b","951d317c0b1548e3fbe254911214d06da41d29bb2094ac64277b6d1c6cf86231","dcedc46c416bea2caf1711be6da3cbb9fa8abf1fc4b9a9f165009defc3ad0d37","fea1392ba0a32b36931630d60574d1d5a7d21f4da02bd0b6012af3a33ed404b9","8efbe18505bf5a9a119870acb52bb7ee5194bd01126ef3ea54d23981a0317bff","3fff39757f8b3c4bffa2998b8631920da0d0234a7a99e311ce98e4a7e1d8aa27","1317f159b8c88077858cf299ce4d653344a83b236ee55942e3b59d5bad5402ab","963012bd3e9023f59cd3f30912fe7a9de3eaff975eabb28b689d375e9b1228d4","62401419d257ae784c3072a7ceb910496c824c2e061b6c85f258d59e636863a3","2efa7477400a01ba771891f9114cc3e9362a48bc52a58838e9556352a099cdd3","698ea9a1a7fb5ccb04924f8efadfb4fd1c1c7403eea47bf0445bb9d1b8b203a1","ac838fbdfacb442b4f49a05fb68921243ddd5cade0062781dd87a41823179fa3","6477bdaf685c5751b121983d87a0be73e24eadcc0bc596a7ec4cd5ddb6776912","fad444eb3bd57585451c84f906136965d96ec30222fcd25e5f038df0aa131c09","72f6a7fdd619044644df789adba2b9e086134243ab7887e0dee1edba934441b0","813f3998114d5023e6e6ad64da6175333bbef432b1ded656671d93b3dac3251b","f37bb93a8c8a1ac468523f859bc93fe49ccd4a8a688205e9a5a7d427135c1898","e60e90488b5a69fd439ce0efb31abe78132194733f5a8bcbd46bde9d2c8e3818","31d903b5234f6642e8372e0035acc559c147895a930062c541a90f3ca88a76e1","90ed7e26c749fa7be471aea51ab4dfe2634b31aa1aa4f1a40a13e4d8991cde70","4fd7f3ebcb9a08999e11fb7a24c7d9c0831da7abf036e72c34163a877abf8f1f","44921f2e1ea7a40ba3e2f2891337ab4114899c357ad398edd85f0657b862f511","cc6a289104916b05bb6bc5dee59efd0c60c4a609d22259853c84b25223c2ceac","c3e922dabbb048b551a97576e8257b9047f9b83882ac0e267e7fb88dc968f892","780a09f6190ed7882e568e93c6d84e5a800943c8e9747db8645127ffdba928a9","b39b6822193d5ccfac430de537181dba68a93a48d270f6342628f3e68ff8b171","2804998a20b34d85a292a0dbbdc779bececd2a64868c20d9d47397332c69d522","cb03bee2afad91492f096e09e4d949fa3b3d15c19efabac0eca6bbf9568359a0","f0cd565d5289071cf6758f6eb983a61ed1c125603ab67d239204ab3847766241","7b34f1abcc39d7d776d3d815ecb08d7634b534cbf267c28725b45afd73689cdf","6de8e8462a54c90d7ee337d91cc647da9df4fe7295cbb719500ff038bd6025f6","98c5c6f6d4cef8246f8413b190e3e07281e69a0e0555ad6fd190c24cc60c07b5","c4646b2c3f9ef4727de6335c694837280869f3040a004b3784758dd44b3f75e2","2f9392d5a6506187ab45809c03ba65f2ed5f9e5bf570e4c5aff591f4cffa5512","184afa414a370f2cb62d3b11799b558fd22d56036a3b601390f8690cee517d24","69f9fb7344855e2a60762f05bf9587012a701858ceb182e23e534b08e7197fe4","925e9caa84b50f42502692a8b6c7d5cc2abc3df783c2a90a30afad51ed9e132c","a4e88e2bdb127ae325ff40a1dd9afde7f6f162e33db14fb3a2357b63d9c8c936","6413d109866432a3913f20654edad0da13117a08d204000951ad89f947285389","b9bb53cce70d0a7b82ee1006de660b068ce81d0cbac0fb6885fc513bcd590386","a1a2cf1ede063c6c52928b2b6947187742e2768ad9d5b2f6a148b59150cc0456","2194b0a1bd797a0acf6da4580e6df13eb6bbc35eed1d64b8901f692d2d0e31fe","03cd2d9791268819c7bdf5f9259f958febc833e238dc76b74c918e958581ce10","12f09a3af737ec084b703854956e735e4bea9fb23cdcddebd5848f4e97cd1691","0228444b2762a7014495d57748e3d432b210ac5de5a29a92f5246138232fd394","5244fab38e6eb495e8af999b1096a0a7a916eed25b3929ae2308fda76dc3d88a","625ffa3bc0c7c66914acb563b4804a4462d30ff370e13519bbdbc09c2fd1096e","d96c0bcee3f1f7e6e32780a20a6d3a190092d11c366ca19011c707ff0be0fa8c","9f5355974e8d411848890a56652effab9024c2654db603ce0351ea83ab519c07","f23816797ace061ec50603234b3e48912b60713c1c790321e29dc497cc084efc","2f1a6b9199ea7749e693da0b6a3813f78984bebd5aa82f2de34414696beab6c3","2e3270ea0ad3c180185c02354dbd43df4ac2b2fe7211bcf985aa7dd3cb53ad9e","11e3bc05477c34cb6cdf74980425972656cf420505864b41a7539004ea3a8ee0","f779b3a571b30e12257825fa1f8ed26af5eae3c632d22a324d573bd8af68b8fc","1d7964106b1abfd9b2ef12aa37dcaa2dfe8e3c9535610718a77f5f3c9ca02ce5","f971351ccccd6a7b79ef8545dd3eaa8e1ff2619710ed88206109d137050c03aa","382ae75e9e2c9e70c8cb3e9754e0633d5afaddc3ead9060cf78f6156d070f268","4e7cc5efd9d6d1d6958c3512dff625b4c4ae12056a0a31f8ba901c47696d433f","901f61e9039dd3d1c7b4324b3cf41feb1562afc198c459fdde41f54968ceeb92","48b06f02a62245c6b314b335e0a772635a2f2b470f3f2d0cc2d3a28b23036298","9e09134333557aa38f96870638b7154ebb90624b89a30f2d59a45eba213ba9bc","a799764b05f155aa32d6f08689d67241d23bde8e28b98fd46798f0b951bc9d7f","7ee5717b76b9bf9df24b0cda478dc986e0fc0d28d435b08103dd8da061978868","c9cf2b38dd10ac2647877a5cb44517aecdf656efc50b4d3428c522aca293f151","67992440d5c9a7f04acd640513fad1416beb4caa95a0202b0427bd43a79b9d06","75fd19fb2b6b86494e4bfc38a3f5302b887d05b165130af30deb3eba1d18171d","5dba61730065688f4de74c8e1bb996cc7b688668c7c16e8888fcbe757a406fa3","dedc01121940a88ec2d7849afbf9421b5f7a6a37dc481df8e357fb22f48db16d","f6aa833bab9139244f7e67251aec9532658325addbabba70b71e89a6d26deb62","2b8be73ef0eb9cc0524bbb774f714a4758d36b4e525b9d482a226559f27a12bf","bc564f206b0884c64be7f7d08eb8e87a7d042f16cd84ab4ae52ada32b69e5ced","0ae14b51d44d17e1021507fd6d99af637fce6dc19c207853b8b5ce2b9409659a","df1f708d55eebd1afee5265ce41e93e4df4d4585f5a2a16133a03f061c1e9059","480814a77c744f41cf8b6dc9e58a8a4dbb88ad7dfe028e706521410f97adae73","76d9f899d0a74ac87f63b3d4c63c7ea1188b673e02d2c34912fa436cce7276ab","d117ef50b18e44098a59a8c9d78c35fb63cbe0f1c753a153b31ebf8ef089e339","4020dd4d513ad7dcdd0361b8360325924518337581faf8336a9108374f9e6a48","e3620729b60492d01aa9c46bc10e9b2a5f384ef389af661b11c66357269fab1e","68de26ef6718940fcb9a34f932a41a5d1a51448da5ef3d73f8ee168907ef9f63","132b3c034181df22a6116e361031d3744ff2c9541857609deef106f9f846ed84","57a936473423fe4f5a111b19b930b24f29514b7c4842e0ab82069c7793b81bee","aabed9791ce261ad0c9b99b0d2489254f465a1a469ac6e02a4e3742a00c29b0e","85100eed3c4ac58ff9b238cb6567ab6479a642ecde168c598fb18116399952a9","e3df53db8c4f7c52e8a8d0d15c892aa4658a461d9734af15dbbaa79ead305229","ac6d65e5891b1ebb94311e31f8c97730d96e628adb4673bacf56ae9134e4627a","39fdbb2df331df6133637dcb4d0a19e3869a31a3c32552fa2abc2940b277a58a","7e4774057f7a4802f0238f47d69fd16ce89d9f3168e04b323415f9289a44965c","0d01f3100539ab4848e1600424268dd8c4b7e24a54a8997bf976e8ecafcfd8a5","bd29bf35f05e9bf61856274e6fd43ba6452e3a8f9ba058310641977821201dfd","e5b426ebe7f74b1f421b16e1ebe1f6d3b99d027aea9ae3a7ac6e64f0ec3c44b8","bbb5040a46dc68fbde786b183d555a3cf0b4d8f5ffa3b9112f5f6b89dcd93aa6","7838dee7408585439aa79a1c833957279e5fa3205bd5cef253e3e15b802975a4","94c782cbc789993fda04235554963aa6a7e74c1f7bcc4e8864a471a27a2419b8","94106a8c43fa8b955ad93b5e86324d1838daba221cc154ff0301718b002cacf1","8896b094ab5674f78f0203851e4bb01a2c82af4dc9de17df3519663ff80066f6","c00324a8798712194fa501c12d250b2ac33385927c25264679df8341b34c45ee","f297a9de4adb0ee21d64d63f718147fdfad86cac9b1272a8f45ee0cf0ffe46a7","48e31350316961f0587258b244a1f5fb93a99fd54b46cb50cbd6be8cfeda38b1","0ca6b597dd616950e6826c55f52f95d8126a7843984af37979084232576828c5","a3de8906d605265eb8fceb103c0654ea1193f5e4fa0a08dc10bc3525a4942620","fa4959abf890e1f19ded72bb7d003576bcdc85cc813dc08c3df0c54de6538e76","c97da1b978671c94abb64cadcca8bd902aabc34ec6a333c7edd8d6ad57975515","f99f7b50b218ed6664e4b95e2ceb7583008d162a94a606f0ce9e1672e3db7d14","f8ad437f5755d421ddb9e9debd647dcc9f13e23418a3ed91ed19b16348916ac4","df316f7ccf7d7220ed39eeb6908cbd9e3d17266b8533bc67daa6bed94071b06b","4ac5acc30d2541fa9856baccc7b7a0286246bba608cb55fec399f257ce02a8e0","ca95a82de704c86e42033c0ecb4a5e934c99cc5828ef5420240787e5d34c7047","f6a9208ccccfec41fe10ee9ec86cf3251fe8001f07028e4d479229c8aecbff98","abc8f4ed9860f0ea3083cf9ba442ebd904342ce1eb75f680d6ad3eb81f6c32f4","3edfd72dcaa4ba55376f23600a0526b5fe4ebd3ece4b7a2a4ab39d028261dbc1","8e7bd717064a82eb3347ab789bf5cb179a2260614184f9bfc9347a045caa0b2a","b4a840321e6699a759425576940b6d50d6e543e217080570c69e31685c4f0504","46f51854961ef64c1878e89933d44fc96bb5bdcad64a2ced30569c309d4b1841","e008402e70fa10cf1e4d0d5a50be6a00d5c4438c36906b1755cb6bc5459acbca","9ccd7ce549f0a8a47ffc8f8978289cf5aa665aefbff59d594c22c32de503753d","e6dce9f2a35c3ec4040799991443a0b5a0373db60b329ec1ebc2dbebaeb6ee78","edb14f2380f171e899ff2edcfbc57b204786e45baf5bf63bf042d023cef9e76d","7e3c3b7f375cfe7067c70a5cb8b76830aac0b9b1447f2366ff03fbc619191bc9","7e5fbdfc5f0a0dd972558dea5dbc2037da05caa5d6086c7a9f4f34aa403383c7","c3844756735294f987130d3e8f56e7047338f570898e7972ecadc9dce2c9288d","78d6aa198e90616028931a724f5e88056244ad09ee790f10aa7739a764227da1","07ed900b0732baa0fd18b2e61b2e64779484474a6b696258a08b1d2368d82233","7cf1e8b871bce3d7590b41077e25fa8ef6d772c497ab81e620148c8bc0fa90df","ff784b0e8693d50cece877cba95497a0fc44a36074482ea219344ac2ddb8fa1d","c36040c1ed1d8320c4b241750cab8752f33a1ab2a14776aa15830d895a27392a","283125344eff024460d62f00796c0df2eb389f157b6ea252955255ec2d8d4857","b6ce57a633b4ddf63db0c081683a186256fc17ef4be2aa78e84fd2087ce8a8f2","8da9a1dc1db1262a42a62ef2b78d60c5223eb33dfc52fb2e6b612719e0627831","3a52865f37f30b1af9b472801be28fd35696bca5bbdbe1535779145569674711","57cb3a2d3a977f8ca6eb0a2679022d5eb441e1f5371ebcb89be7ed5ad30eb26c","dca2765c971c1533019ef9954597bb8492446abe1f2113341adce9fd95071031","d53dacccda54cc7b4c4845654d277954cff30b3d5a2d6216fd7e05e002c3fa0a","4fa9e87b235918a017d2794f513b0b698d5bd7ef87e1f832ce375f049893fcea","3d5f38521af07a8477bf9d81ca8b9ad4113a12be940d47dfb2ee472c17da88bb","0b0b773b3dc563466340dfbb7e2f99c3caeb48d918b421bc519d1c459a7dacee","30078564635cb8b002c0df1291e3cceff43712d7266ed2af45a15889389d9a37","2db83ae539dbe3b0ba42a06240595e4e52bf037e9413916992f6b963c0614c0b","053c33b3e2d7b352b1cd90b03ac23a4b5076a8ad2c3299ee8856f0f9010a6ea7","868d15ea24af4af071394c9a2a9bad2ac21bc13128bd905ed37afc5c50667077","88661ddd49d4c9eaa88340e4fd3dc43fbb49bcc7606fae16b455f2d73b2749ec","7b603e5cb474d7f6b244380deae061d67b2cedd9420cdf5c9f9084d65c6befe6","e712aee4b23b809686f6b7b814a7e92711516a4278831fb4bed99fb1e06cc505","14377e007f921c340e9e99e06a81e92b43376c9edf9900e52f7a156de8b7bd29","069bd2b5ba5d31f269c517f070fb02992a72cee63edd5ca072cb600bcf501501","db80553785c298eb14a4900f23d32fcd4b759dee3e4ee91f0922b1d71941f16b","8d6305816d7e4338ae6b2b3e13a697f06199ba2b73ac9093390406320c497c12","20bf2b783d8ed8463d856f86c891a0e7afdb9bb7735496eb1ae2ef250168ecb5","6606b119bd81ff740564c737cce299ffc4f31a19dbb10e857573a63b829f6178","12177daf5916ff0bdfa86d1b1ab511f5f55c8dfdeb08f560c2d8aa6d03c9770a","9a5385b93c9b4f59d0c0906ea9268a9d12d91b941e152a596b0a135c87cecfa9","11364c52519317c3fee479580ced58c9905f138dec3aa77a6887c858c30d0fe1","2e2e09bc23601c3806fb141e780ab1ad57ca1b1be42f6dccae109ed1b20ffd25","38e66ace2c1da45d68616895c5d967f450393e6bca3661c899e94ab3b9a73ba9","ce4d851aba982f561d3b64c794697e0c38f9645ae9a19d88a6790166f6e80dcc","234e481781044b192b58c882c6455cd5184187fde4a9fcf263b4502ebca976ff","e08b14707e23171e549e636e380efb0c8113df550194de740323b53c749a5f01","063364b82c73ace78445e537e7139ba30eaf7af6e242d2765a17da7578c9ff64","9b224d186fc8cd392aaec7a5a5decdf8327dcce262a774002f8cfde0686a0865","ac2de7683882ef1f036b87b69ea888afd98f1ab4875c018450e0bc7bf8dca38a","7d52d5a2d91ce138da1c0fc89ac5e6f8da782e8c12461dc6b530fd05e58965a7","aeaaebf49baa25513067c15b673bf1806fdfbada4d497c3f036cebf233d4cb12","22458116e5e57ddf30d9639cba5204b52b43c38474052317ad003d773d7b614c","74446bcfb58d2826db34177b356e5cf9dcf07108beec4d2c209de60bc299ff45","f82f2e00be4b79f177df327374dac810f32f9e547420f3173fd94302bea46243","340843d693d1acc0aa093905abba4735fad37d243ba0f6c0eee42e26c5ebb8d4","7ba337b2af2a68f431be0ffeec05cbbb1c432dd47f30168ec6d4f853e02f1432","1261181d6f281b7b1f0b5f01a6c921c3d26a6b4f7dbbf8f27b71abea11ca5e77","4a6b602ac77f48f97f5783ce20f34a86d180d3809a2caba828b28c73d8b58805","1299edeaf81d66ffd41ebd9d5167ef3ec3d5198736a453e83b9453589fe0b804","1cd5a5d883b4a14ac89cf1282464e23a947d72f24bc472688e61529b18e705b2","f11a12578bafd6c2670647c33a977a5f57803a4aff1d9eb96cd663bed1322af8","e34157cbd821bccb3643a8c545ba974a0f9ce5e6dfab486554759a9672bd6df3","9f1ca9cc71a2d921878d02feb9f213f915cb6a5e27cf28d2f4631ee270e033ca","2278bd75d3480f3cd45e8b8e6e1e7bdb49ef4d9799a2f3bdece5a504d5e8e781","aeab5fd06bf42f30c33d2ac22a9441af05ee9fcd5cfabfbed19743f4fc43afae","f7d32d90eb35645659dc17a1c7a6f664ddad198a77d894326df08032b560758e","1faf91711d6f8575d13d4ffa979ebb0493c74baf29d8e1d60cce7d329c71cf16","1c755a6dcc3ebe458770e52d673e3bdbcbb40cd998718e15db0b8db82de3b099","08097ae24ef15b4fb05dd755ba8604e4309d5215e1d0a6e81e3bbba8536f3c62","0348e98e4b8126ac0e018fae569ee5400a0a70211972e8a965491aaf162f267f","27ef31621a35c706cb9059b8e9f92c6f3e7f06fff15eff28a1e40d3da130b138","1e7bfedb7505add69e103e2a6195d0b2b84ada7ae885b465ff258cbed998f588","1b019616445d1686a9ffdb0b72638f0e865ba6e6037ccee418fe1e4f019d3585","6b1a1e0aba4a239711f97ed371f44fc5412d141b045962e6f4703cb0100c06b3","e57b1c18473fe0ac7f75e9425751766c504c24956b0f73370957f27d3c14d23a","a6b55b31c77d9fba05db1e410d5d5aa8073598a502df8fee4a5c9a6e607fa5a6","899ba80fc9e0019ac49a2d1bd7feb4eec97d1b20ccfe8fb83018ecc9ace5f3e1","204bef9930082c4e2fff56aa3135c30aed742a2e8041969b77685db3bc5cf551","09d0803a29e64b0b7a1a22cc6dfe1f0249bb8448ea64ba213769fffcf0356a16","e388f43898cd04f093d54b19fb4e093d3a90b7582d1790d008e2649d88e45a1a","2fd2776dd0ef0707e2cf158d0e8094052e8f59f3a62b353fe473a73391fa591e","3d740aad187f2e4d17f9b07cd02bbfb78376c99afdf0dbe4b54b0019b5ff3fcf","a0d7ad6ceeda0cc3ff382abe0128f2401c1064a614caf6b986075af8679144ad","b5c237982a034e716e34ab5259001c89550e4fe790c32e97929ab997f4c70cdb","0d3ba1516a2fb98b7c985eb6cecb9f1c78767e35c69d2975ae06b5448a512b20","ab7f4215d82ea866c40956aaaf642c4b20fa52f650403cd791fa95cec9bbba4d","2ff57ee113e65c5383b844e0083e3f391b459c07926bce0db1ea52da88cfb5d9","dae5882bbb380403f330e7798055b84bc63d74dd16b1e41a3b676271fe0ce190","a1b446b5378b38045e0e7c29487c4136431478c8e005b8090b0660078a111a19","c2eb671cd20c94c6d7a2332e2b6f4f8769a0290226da06ff0f9f033172f7b473","d5349f62d232481bfd3bf95c00570b2965c306eb658938cb119d8c2575dab814","d8dab1274d7581db32d1dacf0ae2621fd0304fc043724dfb9a1f773094047a34"]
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

  // 仅在本机比较 3.0.1 的公开文件。文件名、内容和结果均不发往网络。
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
        if (!/\.exe$/i.test(file.name)) return report('请选择臻筑 3.0.1 的 .exe 文件。请勿运行压缩包、差分数据或自行修改扩展名。')
        if (!file.size) return report('文件为空，请勿运行。请从上方对应的 Windows 入口重新下载。')
        const head = new Uint8Array(await file.slice(0, 2).arrayBuffer())
        const hasHeader = head[0] === 77 && head[1] === 90
        if (!hasHeader && file.size < block) return report('文件缺少 Windows 程序头，请勿运行。请从官网重新下载，避免把网页另存为程序。')
        const mismatch = '文件与臻筑 3.0.1 公开版本不符。请先确认版本和下载进度，勿运行不明文件。'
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
          return report('与官方 3.0.1 安装包部分匹配，原文件请勿运行。可复用 ' + reusable.size + ' / ' + hashes.length + ' 个分片。')
        }
        report('Windows x64 3.0.1 完整安装包。' + matched)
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
