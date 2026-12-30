// 臻筑官网 · 首次安装加速。只接受与签名清单、网页和本地分片表完全一致的公开原包。
(() => {
  'use strict'
  const version = '4.3.0'
  const name = 'zhenzhu-' + version + '-win-x64.exe'
  const url = 'https://github.com/grevholsopple-spec/zhenzhu/releases/download/v' + version + '/' + name
  const whole = '1082c1867e581ab4b6b9a64c4bf4ccad82fc1cd6bb52cc4c2a3e6a16220e505d'
  const total = 973571393
  const unit = 1048576
  const block = 4 * unit
  const hashes = ["a15d360ed0af83b56fe82535fbc51f4574df7f51e2f4dc35ab2dcedd2311d27e","0a21eecebe24bc7f0e67138395b6fb4902799c4ed45d8098704c3f884f4b5726","1d1f76bddc4b2bfafbb21dee723aba84976f19d7a4914d6a2fa81f3ce2adae20","b14bedab576c72d138004ec8a7e2f4eeb8d930420c6be683e4c745bbde0c1222","ae819592ef0732fa4ef9cb3ed4670c220c94997a919d65254f178b0b4c836090","82ff60e23f0388ce4330aecb8a14a3768d129cfd9701f3c53627060983f7aeb3","858b72cb6020973ce41cd0d5bf21d497013123739f6b2f6814a49a05bb40cd0b","2498014ec941d4eb71fd0cbfaac317d5e3c9f7d4c94f7eac46e5d1338d0ca224","bdca44146df812efabb26c0f638373346e8d6831e5fe4487b7d5ce41bed79bdf","f4a9bff0a394ca24134fb587a37091173fed5a5fc90146523fe5dfe3f7d84d7d","145a4711244f1b0f92427fc9f324eab7bd57bd7dd8f9b35b5d51c16163f2e3cf","6016ac4b04c1c54090707c422970ff9768e259e866075cf00df25c968b8aee38","4bc92bee0a9d6c13d703e87d542e2f796cb3fbf9f5c609444af4d297c93094f3","acbb70be728248c8023fb02f507db922735e6d11d26cc83d72c040f59957fea4","2c04a0827c6c008242f0c4e97f2c3dbe4775a503ee67a926e2680ada720ce4c6","6851239159c23f10e65574d2b77619ad3234d7f902bee6a8ce0c7a52e2c421eb","dad51f40a490b916b18bdf8110299c545594fd074dde1a74f7ae617db767a7fa","fbcace771a2a1fcac69a5ca2d3c499b3ed503cc458f7db76d2780288bbccdcff","d58ec80d79e5a4e467bc6a5db0640f0ea4f3a3ed3bf069ed1bca94c483247fb7","419f01e2e0ad58d2bba591ec102fa1a6b864e2a8a2251424682f88e638619fc6","4a60248f9b952fe10442255785d939810a52e450b3de6f15814f8042d3f9a88b","efa9bba6bd007783c935b26c94b370aaed796dd9afb6e630a02060fe92c3f3f8","2d656d7b9dc8b0ae0ff9caa4d85d775cf4c9fefadf0a3544d7915413f66ff4d6","11d0b8061223fa87727d2a2c1a0fd424b9f1af92c82c1b114046b985e1b6afc0","55699f483108db8eaa9914417b8559092bc0ff9e24ceaf32a281701e04cef789","f8b8d8147e82e5a22576a737228d85d483329f2cc671b0685941973c0f454347","c7211bdfbc3621c4c8c412e1edef22c91b1490c9bcaace46e615732db4c1bc36","72a1d1e280e882ff158079a73cb967ebca3f46e7cb71b5d03fd4aada847c3793","05e876f34c8406d9aa202b009002433436edb60914d273a71d1bb46937544f08","6fc46a1af79639fa801d41a04df038fdf6d163e00ecd97306e1df4b538a338bd","7f1ae95813dc219d1c0d674ea5809b2defbf00c7b522abcbf299d1c4394e1bf4","ac2a36e6c3d358329dd4dd8d8006a7efe3e341ec2b2244153e22b09de27748f0","195ebc921cb2b1d5f59fe105897cbd887bef9752523a1b30b8f94a1b850854e4","2ed6e4a2976a8b01a108085e78273f38b96f77df5db2b8888e5800ef320532e4","481c542032a5a6e96e2c8cd62522070349dbc8e642f34e5f5a6b570a00ce11d0","f15dcc075f71eb09774153624665c246ac1f16b71731a8f06ae3134a002073a5","140042818c78bfebcc64430c626b06edc5c86d09b071009ffe9c191316e28e2f","252e96feb793e2161ea421e66eee87db66594c75361f242ff33bf62267fe529a","ef5b61b0db3c9ea38e8981317dc5a4392d321db61ee7335d0207a0e378b3cbb0","79099ba045885b966d1591dc75725ccebc02e1fa90ad1414133280bed482f094","56317ab7899f276e03b7f1f8d2ef431ec4e4dd4468a6831178e8f0e4a0f21c63","c8b8e2a20c350b3672d7adedc146e5983fdb43a2eac7255a9a020379a646c92b","e9882945a52fdcdd781997afc8215ccd4a790aa3e6e945857cefe4be2c85f30f","fefd5811e7b711da0ef911d7bb546df3acd331e6ef3e6115b0a790ee746cff2a","20095a6c575ed2261de6db7b292f27b0aed4d9ebdd09211fb438bf9ad7c0e0c2","c0795945e599c6291bbe46861f806ac492431f4145d474562d3f9ed8364f1ca0","65a41ed0820fe1448f5b5daf82dd8ec308e2d7a69012342bc4e080c3a6f536d6","cd30815b8741a2a26bcc904e64c7e8c2a387d076af49f3b8924274f5a83662da","84c6cb2dad0e174feb3a2abada50fdfbc859240ab669ef89463e90fcf93da50e","954bf346c2d0fe73aa475fd90919fd64d7e36601387ad17e0e4172e4a7cfadf0","9f926c6a4df90ade851882b0e6a2fcece1b84dd2f1918ad0639eb4bb93cde74d","a13f9c85301a29a94e6d3a154c0e816d6bd4772b46288760ed4029df15cd2968","477f044271b7d68932e7d503c4ccce2f9f5a88622b7d288b3c2c5f5dcc18d255","de5e488f0536dd5dfcd1f1f23241db98efce8fe98037e07671de2c10b6da4c94","22d8591e380777f9b872d3c25ef9c91531e97a74a47814980b2a36d6075f56ed","8cf4613ed5c9663fa98f6a8d6835de7455d5a96414fc953756d609cf1a1daa6e","58d11916463e3ea3df1f1a4543278deebf1b8bc376d6204689f235a6ec1a3701","7b4070a5fcec90f49f0f627d0c6e58c5772c7af10c430694a801388698251252","b50bdff73f661d2670b2bb035dd659cb41ea5250a5a503c7dbde6a9b9a4c964d","bba9b8320d07295109684bf97dc46f0821ecce1243f73ab811639ab95db9e3b6","e97cbe89684116f9466f154e26cef5959989ec77bfc6b20e3c6f8029ae59079e","e0f3b51cb0997adbefa0c26b113273f7599664bdab46c2b160813458aa21ab36","b965c5b1a9556082f24a8a46659f42f747789d8bb8bd1a0a1e8e514cbb51ddcd","dd101d59245145896ed0ac129d46ea85ca211c00b3301bf97155a830de1a79d3","cf10f13f1131b879b03d7a11bf32164cc5d7f55cf4137a06caa82648af018460","f55ec046df32eb8a8396b5e0c443638860fc1972e2a1a6360bde751e3ec198d4","fb2560b3a5afcef49e4835bfdd0b3c4fadf93fcba25301eaff86124078af75ed","1eb8e4ec48fb2f0a95d62d1f559555ea43cb6b426bfb083f904754e17ba6dd1c","31a854f381c1ac8e985b98f9790c886ae80587f8c73c7b2aa03063b36733ba1c","5320a0ab8d41f2404dc65c0e6ca852619e5cc8b98f8bec9d76000a9ba109ffe8","b952aa222c63d12003959cb13cabbbeca0ca4a5d924aa864db2a3dfbf6fe7414","8da8fd9bd4ed3ae0795788d1e483b4fcfc48922defbcbf6646790265196e0896","64ab56b417b12ba679e372307f6e71a2e88f1c84b92b1891048ea9929d76683d","693ca7e8b9c531b73e401535c819882adada1ee19a15a5fe92d0525ddf25f1af","909c3e03856d270f3470d3011bae07cf922d784d9552f59fa11730c51a52a3ff","9afa498eeaecd89d42fdb6c9660eb4edfd9086023db03b5c538105c88c4149b4","b466174be4d3b6fe71887db0bc1158b0a7ac73e2254b1b7421748fc894054277","278aaff1771296649dd728ae7231958e2afd153ed07226131b09a9c908c2ac0a","27a0b3b548fa81f146b2769091590e8621aa12e508e9efd4762501effc0ba7e8","e917a48388d4d751bde84bb5b2cf0aed3d579b130a06f833e7d3fceaa97c7f09","0c833f50a206bdbde227c2026d119cb6c7c6b118c4cd9cca01434cf43df903cd","aa21382d239ac8893a17479adb0cc2ebb9bcb59776162463d2f0e01ce8afb7ef","7a005daa924851a7f0a9da5d70de0cda49e8b0c27e3aaed3000c026177008c33","a75dd58be3325c8cbfa65a47697a2def0465e25484dd0cbaccf033fa11357bba","478b974f3fde4f08fa068df1454562329f61c52f04b51a0b9b5c82a1596502da","7fba7be6c71e41b7453ce6ffb2e7b8612582dda711e61f240d2623a584fd1c53","adbdd10c9bedad9562b80e5fb442c259fd4945a373228b7c9bee359980ae0734","76c3408e3cfe62acdd711bcac2332d8e571b86adaaed9509658990d7e2a4b04c","9e41c45713dc5baf1008403a39888d5d8e5c4d6c39fb1bd3994bcfcb8e3bcc17","9344b524912ec00ffc5f0e618cdc863c0d6e6e3f99ec0c5239c99a4bf2566438","66ca5a107c678598d4cc6ce92080a0014460ee751e8ced1b923d4e1ecae20edb","eff2c39e8c3e62b28b7227c5a9bb1274a40f8fa3169fc0c3d1a0f76890dfdfbc","84436668f74b5290924d9bd1ee9b18ad32c4544b6f715b72346274d0f55a7fbc","40da29a729cc7fc2a9208a1035681d775d74468c02afcb5da1c1b2cd66d8de8c","8ba3993fcb0e6b4e733e8c2c5da70d4dcc5f537fb51487bec7d203e624667425","55086e3ed9219549ff57031efba5cb07e6ecba76cbbb9edc7eaa4a27de283055","dba85d56a608670330e03fad9f0568949421ac3af3b8454150ba5d91b3fa8e28","f762a9464591cabe1f44fe7a86b0f4d6f96778359cb4ed41af81bb46247d17d7","e6f926ac2f7539d7f8f7082a38fd409bfe742bc56b28bc3298631b70d89128e5","43ee8c26d2cb985bbc250c7397436870b8bc60c164c3f0c5af269040eabda380","b546523a07cdf11ab26dd153f381e989bc63d1cae7c8fae7c4a39f18f2283447","3102228ef943ed9b5f5df9a827c0f4254b4a335d444ac377a9ffd56430185f03","987ea77141e925d8c8894573996865e35892e43bd4d2bfaaddeaaa833c720bfb","e080b2bed6532bb044461c0c8a639b055a037e9e30f0cb25acaa6384609a6354","bc3d4a4d337d7105adedd3439c5e56cd4eac483bfcd4c705183a42f3c548d546","49fc7e8bb2f3a9846911c8356d57e735416dbbdbf13beff274438849e8ac5646","f605fdee68ab9a6d8a275db01e399d9db8b5380b318c522e9f64fc00574794f7","574c05c1cdcea767add9c25113e176981e86af07b3092012cd14d0e4e15d2f09","9e8e4e96ad0d4c05e057632fea5dd20b3489650b1a892c63f0659377267b4451","7f362c298abc2f97e636a2395ca5c4ee8022998f66be26ee04cf7a5f5b327ef1","8cb67a84e71969cf9f4d59319bb22c80be55b183f054fffacc07fb043563b3be","f592680dbca3f1fa7ab39d580a8ac600aaf96b13c93104ed4a700835e6ef8160","3d01b621581ad9fa7eb21ba8e5ad1b3358b38fcd2a1769c811848c85aa7157cb","4888e58ee1ed4a8ca1fbf57c7d8ec5bb20d5e5ed124778fa0c0bb57c5d376e08","e90a81f94952798be3f4f24280df4d820fefe7aa6bc2bafcb7ecd4fd78fcc934","0638d0a6a98beb6ad94de515520ad09b7a53d8866ae84b61c9956777fdb703e9","f753668845f95dd0bd8185eed9be1d8f0c1fabd7e9b036ff336fff612e0b1bac","e6cc98455907321145dc89a0d2966585dec5b69a21062aba8a50705ff3bd9fdf","616a7d90ef07fbdbd76fea8a23c114278118a6870facd275fab157e03602d4f5","d7ce068bf50339a1c552ea335f51e30382bc0705a5a5890713bfcebe0044b219","4a0fade20ce5bd2245c4bc830d83a83004224a71a3519b8968724d3df4b52325","5b568bb791520f5c4dfb4a42ffd3ba0756108578183e53f1569d33d0f1ef364a","01bc237b4d0b41019c4c5f7b0ae86d059c9f4d4f96e022b61aba7bef2f9922fd","2de9d0a87afd17c5044cf70d8700ad8453b729080431f819d6afbf42c39152c0","665778ac2f5f0801bed9bd360fc373bae3e49dfcd554771856470ef32fcb7da6","8765d951893cab24c65ccef4585cdbd3f08c3088a47e38acbfb6ac513bb67d57","bbd5f83e67b62af8bc0392966ed1d4615c8f973ee6f4a59100bacc3ceb156b1a","5404d45b5b7b959d5140436b7edcfb049a929f36956796351fdddcac132ce722","0b01efb351e10bcdbe3faaea0bf0f390cc18df9de5787561c1131a0b90193cb0","90d40de33835196ee6f46d5b8a67490e30fea225ca5523b701017e58dcd70c89","2946da21dc3c2cd489e8a1b5c4b1d08aed6f9e202b1b5cd206a1831096da62d5","9121f35b875bb387fa2a5fbe9b88b0196f2e519a232d72ce0fd6d7a317d33e88","058babbf8b811a5c11a33ea7550667e02a9af56f9266a0d9660d79374312c8aa","4a9b46f17a42bc056e1847254ae13062d315a9439daba3c2ac09b2b6ac3f869e","1c8fdfc8dbadf1d524ddb91eec800bcbedc1059405156dced7cf5d565c8f6434","b5bdcef63edad12ccc39ed9185438d3dd11c883150db41625d61e035d9c9a758","f7f95805303a41c2929cba944594141e32ebc562c23d4f73924de195db3b1043","343f275468225ec4544c344cabcf198792b640ca57350a198d083100415041d3","ff11a4fb1a7aca760482a52f4ddfe55f8f05bc0cc19a3191cb357649aeac0cb5","4f11018e2f9eeee9dc9b2d18ed2e0105b97fdbff7e6bd0fb25680d85e4263195","7fc189abcaa886e3fea68f3a9823d1703f932b8f63d6838747802f3d99350148","e5007d906f5110615146a406eb1f0fd4d41828f1dd8f21bc6a1bc8bfba0f5111","6dfc0b30a3f3f1b050af97b90866853b8c30b1f636b5a8af0fc1e43c14563967","be8c9a58414c90aa9fd15a21fefc866461623253ac42394d7c8eb682911721ff","31a81305a86f06c12c0d6ae546dfa2c4a20d81ffde63063b0e7a0db3d33f3f3c","908c8fb2cdaad7b3e34bb6c4d1271926b03e5311f1b65d06491a0f2a88ab60ae","886c26a52b3b883c62bac4f6cfbc24654dbcd6879cdb43450902903c86c1c5fc","dda837ad1c44afc7e00e7a05193c9ac995210b98c953539844fd6fbe8edbe18f","c4c7eebd40aa05a02cd710ab337988dc8b063f2125cdc99601391f13842120c9","54663e4e104f3464ef8412dec23b94a97deb4303e590e28154ef7d208b87ee84","2eecd058f1efa9e551b910e8c53326c62b9901acedde0652dc77341d97ea4d2b","5c0fd4d988b6084513212a39a036aff42847a3f60969e2b67c126fc00dfcd3d4","fcf03b75b96216bb67ced0c7d695eda4ba5a14fe42fb3117b2bb79dedb3f107d","64bad68272e1b91d62f149caac6a7e022fdadd86639c0ccd60cd1b3f6390e4b2","4e42566ec2c6ec3780ce106a9b815527cb2da05bc0bcd74b1e059143d20334e6","204b0b83efa811906b7c072891b49436198260a8c7891cf81955c8015ecfa500","5c6759e7da2b6ea99e421b93db8817ba285b70188382cd532c713611103d8f24","b85142918137de1c201c1c281dd4a82f5c2aa570f27b9081135af1c0b9fe41e0","19b7be9f5b649c18dd2698f3477595cde9dd7ecf04e7ef3504c66044ba138cd3","5fc1184b6e7710c14076a8ac19ce0b732e5d28aebffa80a03bcd5f644fb2a1b6","542f300b21f82674ba3080a6f42e596323c2ccf69af3f544536d25c712eb555e","c732dcd55c7577ca11555a65f15deba39f0f90cbff3b8e60c11792074305759c","3a06ee6cd61a1a64f777f7581a37e53c7225ee3304e30cddf6aea45be404c6b7","44b3c24b6e50cf7505cf11880f38d6eb4bc89641b41a4bec717447c3695f9b92","feb10728ca88d227edda14e06b1a0bc370b2436112aafe21fcf0f8c56f97e35f","bb2766d38a3a1a4bd42018f44599962c2466d2e94ddb97b3078a90bb2826bee1","e203b77bfa5927d226dd0042918c2bab98c5e4f86fb55ad2b20e2ef51e60fc2a","69fa6e0b4cd691519225155f7c2613a9ec8e1352c0ba4b01239a6fcfde764e77","876b9de3520cc2fa41760a24d3a2d6f72ce662a5dab2e3d49d6c34711326e4fe","bfcaab3771b691babb8fcd7ac6f43dac080092ec804880fc2c08c9eae3e5d93a","461023176673713dda40f1b3a95c9453a80ab00a60ce1e23e66b8249fcbecc8a","30ff996068efbb2a46726dfae3f7a88bebcc8ca658ec6aa2523078422ce55e4b","c17e7732ea757049d2d8edb467a53e2c179a464dba5b6cef765dc1d7395d46a6","58c0b6ecd676202e37e13cc74fb84523da59c69f19fd32826c4836b4c479b6ce","dd97a3c09671ed5b737a2c4001d5c5dada7af3033c49c76217ea1a493fcd4ecd","40a55817bf5b929abdbcdabb4d5e6aace3fb0c82ea377381250f0ff6a5077e47","c925459fb72ea659de7856256eda92f335b1db82618c7fbd2a5146203332f316","33d2b5292b0cced31c7b7d4a0f6f9fa756ef7130d189a5d19c525b7580bf8c02","5ea2f6a645a57603713879296785dbe021e64c65606adc1947d455993c5c39a9","6dcaba40ebc8ab81a388bc3d23b32d50d88db5786e810bd99d538a0762b56e06","f31b540849c1f2ab20203661e1041ac73fbfcd29fcbb88badfc3d70cd2dcc2ef","276da07d1bc9b5f43fe83b8b77685b23b419b220e252d6369ddd7be181b604ac","28732564ec245c27c90f066e4efb8d82029e5d12ce9848d29d9767c1daf37f96","12d859807248ee295b80f304932f6db1b248c232106e4adfa4e3dbe197762ce6","20a15bcab65b776f0a7d589bb7752ff5f5d32a719108eec159ea541a6f7cbefd","3189fef7f5d585cfeca80d2dcb771063f5ff038867139e19062bea28bbcedf35","eb423d1516105afeaa585a706a0bc08d47af9443a8fdb0af3565a8ea941c437a","5ab27fd6d6f9a55c8863da0352b59cae048ed35529d6a800a1930165417efdbc","48ef40cc3cc4e4c4920e8d0d0b91a7015779ef681bd9deb8f4712c144420e204","2eeb0dd8f672a12672c9383461491f2fab6df84093848fc2b4823f34316ab9e9","633db6945c36728da0f8727e15a0b860c3f842e5d5f16d99ca27ddcda7850332","1b80254d01a54d795d25c41e2c98881cbb169e7b8d9953e1617355394677782c","ccd7011bbe6c220775ceeef60ce7c630094e533acd5727581b3a66ca8c2d047a","56646951d0508e955b55695ae95df4ba54ff10c2bb8a9d5fc452bf81d70a2763","dde76ccef0ecf11f7357352cd091a13b1f5afcf337e8bb8c57e676f4ac5a5c50","8643485bb8b1d3f6cb3a4916a8009e0c2d764502ec7b5d91b0c5d5c0179321cc","088b428f3013bb70db8d5024910357bca5dffa5af17dd1644c1ad1beff980df5","2a28ca3b2e294832128793f2d29e11a0e7472b18067d1c86de3c13b665d44148","d95e2ee884ad298076247f2699dcdd96b10f98207da44061494746a925416be4","4e675a235408f87380e7cc0d30d0af2527ba0ec16c145d09378da0bdfcbe5f89","ba2ad4248037eb942f85b0238551665e597c3e22143191fde08a19897811e208","5aa88022c30378bbc5b491286ff5f8355107244d72f6dead31e763204f2ad3fb","e9ed54a5532034c07902bcfbf3ad1e5ae27d62c1cfb884af0458f9c4273e151d","16d07e2b2091c1b2fdf9a66777e0c0e40b97c7795b1bcbad97389d89c43a030e","6c1079b3b8e957622b9f9b0b2afc3c7f72b26d3f9d8ec63403b36701959a1722","de57864d122b4ad1950e31aeded961685ccb3428aebfde27ee3b86513105b2c0","4ba98862081bbd98c026666176888d76cb838952b2ced497ce0b55836da3531a","46892b1eb9501fa766ecc874ddd63bd294317d0c200136ea727500d2724d456b","6968e4f5ac34a993674d83def2b334335c47ebe13ea36d8f9ae22bc103c68ccb","fede761c4e6a0f43168d5b2a2e84c03131dda8e35d58e02c5c7cf025658ccc94","5f990d8f03e91daa54e05058918442f291b1783d972eec538cdcd490fdbf70cb","7a2c21b0f7697222bd973c5ea94654547e3c1472fc6512161fecc92d0ad516d1","2341f73ebfbb78c5801a213a4fdbab57e24a3621044ec2dc1043460b588561bb","cd377d1fe51d7eb0f58daacf88a31f8103ca4694b52a4e310ee43a546b9b17c0","af85c6c303fa96ca473809d1923f3052baa2aca70f80416dc495290d526b43f8","b9ec44bebda95378864e601864c976ee7d5ebd0e5ea5e84d070d760d5c71ac1c","7216aaadace5be43de30459eec6025a3016eba1d291ee024c17f51544a6699ea","6a706a43200f8b2285b823563389b162377989964de891d49321434dfa005c56","5887071d713e1f3e1a8fd8a86eec1fc2554b2d4dc15f82827d23df170e6709db","49cc6794dae8e2e8533d8ec40cc5ea0dcbf3387762c0854b9d8064f182398d1e","9f58eee58282e7d16342dec8eee40af94303d8c14239f06efd9fd898edadcd44","0c06597f0342943455d57f7c6bc90e74daedaf4f0279869c62b0c42315ed43cc","ba81aebe1261285feee747905c561dfb41933a69f33e913d86e8df189c717125","af861c4082d5efae750bd1f06722da67ddb6a90b081cec1b0916818a44b3bec8","8cc78b6f451d0b3dc5e43c1a2f5f4704b3405ba4af3342131d1c97f3f319eada","80ab968f00e4c81f53cbf9d37c58a21c5467b511ae75a4c0036780270ac49e77","08d15e1bfc4643a4d9760b0a838e660c715e9ce34a96df1f31f2785f118af08e","28b268f8c0fd5edb96ae696e64c5cf98d845e414160271c74e7c51b6a024c50a","51e850b697be615131e0e958ef9e43fa23ad3634e3a73a0df7501ef0ba9d73e6","32b84585df35b88adb76ae4ac0e719b331acd45b71f9023062ce8c3b28359667","46168bf4a9f378e15dc0ab014751797e5ea2c7c9d1a14c90369e5fa802b28f4f","412848f0d2b113d4f7b9bb95edd66e7c28cf2f1db5b3c66bc3a60ae538af1e00","aa8c137457184e9822bee2a8996ad3bf5a09978187f53186fc704b6152094fc3"]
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

  // 仅在本机比较 4.3.0 的公开文件。文件名、内容和结果均不发往网络。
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
        if (!/\.exe$/i.test(file.name)) return report('请选择臻筑 4.3.0 的 .exe 文件。请勿运行压缩包、差分数据或自行修改扩展名。')
        if (!file.size) return report('文件为空，请勿运行。请从上方对应的 Windows 入口重新下载。')
        const head = new Uint8Array(await file.slice(0, 2).arrayBuffer())
        const hasHeader = head[0] === 77 && head[1] === 90
        if (!hasHeader && file.size < block) return report('文件缺少 Windows 程序头，请勿运行。请从官网重新下载，避免把网页另存为程序。')
        const mismatch = '文件与臻筑 4.3.0 公开版本不符。请先确认版本和下载进度，勿运行不明文件。'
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
          return report('与官方 4.3.0 安装包部分匹配，原文件请勿运行。可复用 ' + reusable.size + ' / ' + hashes.length + ' 个分片。')
        }
        report('Windows x64 4.3.0 完整安装包。' + matched)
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
