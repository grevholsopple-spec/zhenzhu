// 臻筑官网 · 首次安装加速。只接受与签名清单、网页和本地分片表完全一致的公开原包。
(() => {
  'use strict'
  const version = '4.0.0'
  const name = 'zhenzhu-' + version + '-win-x64.exe'
  const url = 'https://github.com/grevholsopple-spec/zhenzhu/releases/download/v' + version + '/' + name
  const whole = '1498a73fbb30f67fbf00768c0b6deb903aaa7d69e4ff2eaf35d6fb6e17f64038'
  const total = 973452925
  const unit = 1048576
  const block = 4 * unit
  const hashes = ["97273f8a475cc49026cbe0e4e6defbc8e263afc662bd7b220d01bb879056a0b4","272c4c22c019748ae744194c68defd6c9075e3e65563bc2b3f546602bd8f2d58","5fe271785fa7853aef613a9da5d7015d446244dae8773804a89f4b56150e9771","b2d464f227fecde6fc6fdf61d3c1332b0abe23953d520abb61fcbd69d8602302","942a79965f7b5285a3d1160f093f021a0ca34fcf106a3610875e05dfcc6ed84c","bdc7ac7a32efb4134c498add40f5d96bd7909c2bd67a4b303c67c9bd29814bff","979d69f64c3560c482f0c54e7351cb8876b935d1fcb93acb2b7ee9b456bc9a40","a9b9901e8123e064347b4b2ff18c49f57fe5b4ef30139057a95b60ffbf34191c","9b51ff8ddc9d7edb231918186c2198741da07f3808492a3ff2ba522d34f489d5","fcaa08c9032fe02609fb26a9225e1090ddcaedb5b5a5f3949565a4b7ccaf7946","8cf2be69adbc000a90ada7a1914875e89ab90ae8e4afc3f8457db5d0e8092a5c","42273b784b3c5acc35e4b089831d6a0b3ebe3329ff2ed6ac505d01535119670d","099e94c62017296c67da54c18fbc750109e53f4b32a36eb10841caa2f397947d","f08329994cbddaefc69b40cf17d040533fb16dc31217fa086240df5877cdd6d4","d67374387b8778d6a5641edd48fe1046f77ae4275102161fe759c941ddf9cba6","4605c398e4cdb7d95ad84087796bdb9371bb188bd045c4fb2aea3b7d57cfb0e2","6636d6ea88cc7297b66ad11bd016af8a9867c03006a08b7978dfd1c4feed1228","99a54713d6431bbf29867d6f8a8d9ed82e077f61c8cbb428c7002e01ce8facdb","3429726200f9ce58e391d455715bac2ad608406e8b2beea09f76d49bf0d090b5","8e93b07558108f69c53d153534058baa8cc27aa025747b56ba45415fa84dd066","d83516c2c790d9d699f67c30e8bc539286f48c8f5545b8872b5c2669db37805b","7a856ab2d5a6030604228c4a71759637c9276a6286e934cabce842a937d9c575","91744d4073facf3eb62e8c296c55465a683ef4ee708ed732b48d03acd8051a8d","253c7c040a2702ecbb281661b553cace742a1ffeff462473e563132404c7bffd","019708e234077acc1ee97c261b64f07d82f0062c756bb04ebfc7f59a17aa1587","92aa306f0bce58731c4b03a1dcdb795660f89442db8c77b2f720af941d399ff4","11246d5ce373d11f432c0a123dd5ee939ed183d0c7ac2785a3baa80b5aa7c4b0","1bede81e00d4859ce63cbaa71435817701744e2d71b670b447f34ce2bc17f00e","dd1bafd55b1f6fec6cc069dc9ca37479279621b3ab4a20c7b640a5755bae07e7","fe4038aea1b80a93892d243d1cf04827a564f6e59a6be2d26fafad129d8375eb","d9090513a3d8c8c06c9771655b4543e7e6050c64fc9dd0ccda59a942399c67e8","dd109e1d589eddec05ec01185afae96267f28352577048e25e3a127adb0fc8fa","27812b49c4a5c2cde43c645e0f45ae1cb3532bdeec99a714a74223b6aaa1a36a","d0e53471e7160686c79fcf916e8e95e31b7700a32e30fc737b92ba5dffd924be","9b371635aef2c5650bb114cb3ba4dc7fededd57ec1267a0934cc938c23f02d67","575b282a0d6e7967e560421fc08fe6966dd1fdde6c261b498fc160ba59584aee","017ab372f1e71b305384b84fdb23fa6992890e3118dff83186fe0e2f71cf54b8","131640a62878903d86907bf8d90389de8692eb2e810d05d2aa1b7fbe6874e1a3","540aa2527c83271bbc5b7e3abc89f05e888eb8e8f544f6d587aaaf7203fff3a1","548fc6fbab8c172e0b370bd21a36336b277eb5bfc6d0f086c996c4c070023231","a90c27561a89319b285df5a0f353709cbd3c74369f53a41e09eeb0fd71f05ff9","d16c3471617768735b952605ad8b0bca535b1f268420f6f4d425e67aca44dad2","99bed5273c986e0fc4edbdd294dfee5497a12492394816dcabbc4b933cce7105","f29a044445367192af73d5cc448f125ad4f101a6e5a33f3d152a20dbed142a27","cae3634ba024e2ab9f6b8bfc708df7b3bc1f9a57146d48c9ffab8529aaebad49","9c0955ffb789c0aae581d1344251d958e4e6bba38b4b3a3ed7fa381212ae70f2","e608d628ab5c9b2cdc2d87e6efe5e08811d752aa3bc715beb09f307565580689","4662cd0624c6128883d40254f781c36249cc70e98c46c6d9d008160f09219d21","4bfd2d7e88d4a80b0a5894a578b336f1e72235da5379e64a7e251d40d19f93ae","1c2d6908db5af117c6a50448d74742594e01a55ae1d49a4aeac5833cc550a6b4","e74c080946af5d86405f41e8d16f2679d91972ee478f52de1120d618f12c1aa8","dd3addf052ec45734d693602eb4d999e44b8852f5d029bfda023c32e3d224b67","9b81606b2eca9f37c2639ff6c83847250fdfbc7d607c2c0f3df7f93d1d2eb950","476eedbb53d5c7cf96cba9a684e4300cc5cbac764e64e2e48e91a6f3512842d8","5839a3eb744ee7c850eaed838b5f038d3dfb2ec4c915693e034aded1a79bacc4","ea000db04cf3a6c7b6771f4abd30909fb19f2fbf1dfec3fa7dfee841de344914","08bb9dc15b6f364903df66f2d547cb2bf65732fb95896ecb3120b76d44cf1177","ae2e9d400215642996a51cc35c8669d16ee565ddf6d050508de1bd201cea1696","5d62e9bf8ec303244c0b064389f107744d26a87c1f76fc3fc9e0f46a34b0b3ab","141f32f8ce03b00cdf9cf6907ce851e2bc852c1fe176fa34a91178bc47192f4a","132f201480fc9008d899e2d04f72d1f371bb2234272c72c2ad3557f6fea09497","362ccb2a1674b892a2c6dc9312dd664072cb4601852c11bcdb69759fa2d79979","5033b519b80d498c2628ba33eeb480ae9307d954ad32cdbea6fd5dfd61ee1c34","b68f6376ff7393e9d701944a614e8dcd7f2948825ff82c2a42ba99d827940e99","d75539d32544f90c5da8f02469a292b359e21e7ffed5e716660b6cf9009e6c1c","9a5e28ecf5cd75f7a18bbdadf7bbd50754e84e717816e0eecd94b33ccac31c6d","115f60e522200f7a874750b2f763898b05ad0e1bb1b082c9baa4b3fa5dc06606","45f43eb4ed01818bea1ca9d766bc3155cf32b6312c0f496900aa947180fc5887","4a2931eb705ee5fd42d8ebf70a263ba798d34673370103265aba3eebe4c00172","958bb45e1e1090e92fe5c63b3347fffbe2e0bfbaa0a157c96c7ca8d8f774c981","5413ce1adcc1a45ba6fa6edaa07d0a5928f04a7c9e3ab0793fa72b6471755b06","a2e57cec67a065bb63901376201cb9b2c0fc1bb35a52fa904f11dd89eb06b05c","177da0a932720254924c62592f65faaf0a4d35406a63975aa22efddaa4032d3b","f4448499e369e591d4820bbc2dfb2810755cfc36b92e1f3cd951cd4c434b26f9","645dcbcefff133fa1101cc9a57bdf6e16755e0cdc0c4926ade11677562796fca","0506d70adff813b5c5c69f4520a29ce44cd483bf2d8c62a3f12f8ad03ea08e72","e16806844124c1b91ae2bf31a155e6dda8cfe716ad435bbf12e370e00f5091d7","45c84aff8cf382b4160e4e6a94bf7bdd132f01868d4c7b608b84f6d15a066045","d2f976ff0ff7e0215dd5ff1e0d707b482fd784a5100623fd9db32029d7ce7a2a","685cf1d47b13c6d367f50b702b8a6096d7870ee42655072e792b964452aac19b","2378f4281ed09f2694622edb1ad7bb289b74397c9151abd82d739b9d4a318181","10989f26072dc0eca28c9eaf67476db6e1904ffe7434bc3051d0d60f2a67ae85","b5c4b5ddf64ccb08f331eb38d1b5113c0e5900c7605d6a69d47cceb74a3307b4","b7dd9d2858e77d54491302140b8f4c27723b7189d20ab81e3e55189c250c4298","483de5f7d01a78804e8f53f17a0317b3e89b8b0c13eeb19fd8d9a12309781761","60fb044c3488097df41bb16ca8001bf3e916a7afbe3dac156733931da8d3435d","865350717db16067c4dde191d20c4b98dbb9b57aab8db8d35b15ec36cc95f1d8","2d5e6f2ca8e5c97b227f23681b3d9a8f1a1d50e3ee4867ddeefd1757bad34c1c","5937699a8b0613b41b50285669a703dafd2843886e1eb9208c4082628be47b91","748b7a2719dae9eba10bf3b915a94edcb78cbf502c7ebdaac70182e62b947e2d","c1991941226c3d5127b47e3efbcaa9aa9e927ec52ceb7fa72fdb6aafd4eaaf73","645650e444363bc566eeecb35886b37314b83bd5a99c811871e6c6ff618816f0","2b0bd774ccecb26ac6e4f6271003eb5a8ffafd1c4bdf38949059065795511d4b","f030898d11e5a3627f72e0778af70dcf390774d8ed82e18b8297304f6d600425","aa4a83b1c785925acf07b696c39095a83ba99b53986ae2d44dbed7e2f936435c","4148fae2efedca92566440ee314d1de62193ba2a3857667cb3b1aab71e8ea3c3","0f21d5998578cfab691953a804e5cee627449cd22db07f0d9609a5e4a37af045","d1e7c23855554ff2b3ec4e26d8a9a81698181f33b09ab4f7d6c1b9b0459cd740","8e3a7f4a456b59a54bb3f1ccd15a52c43880ad9b0e11704741fd02463029aaf6","3a3531ab8015a1ca880fc6e0c1211ea082c50e2bc4ee47f76d4b2b0602d50eeb","a5ba933379d1c7c014187ee3b25fe9fa1b6e3d0e09de7309249034614e728c81","2f7557fa98ed96cab761d550e222673666bc4bc56113f5679df7d57694c65469","f358ed1f7b48bde10414bbb4bc2a13e73a14976a94f5a810db1ad2cfed561c05","82b2d6a952ae184a762c1028b61e674f6406cb84d36911fc3ac96d838e318948","9a478a9fc85d9354d307ae8afe1ed1588abd7d4fc263792ba45073651d3d5404","2ee61a77b1cc384fe656f3f2ca048ec0d7ea31e1c929d67616d09b09c6308f56","5b804c1dc3a6e17fbe0acc6ce0807ee5be0add1c38c9ded8025cf17118d5a9f3","69d5edb6197439a1a110981b852f183481f0be395f5978628d61a73219dadf8f","17ed89b6d3cd042364deab702301caa0a86e6e0ba9cd01a8d1c531f6a4f8f233","f068cf927ad1f70ebb160fe0c5aa125f232e5bdcd2ae6ef74fa6899bbd2756d9","6975d26a2a0cbf4ae14c53bd455fbf4aa2746315a77d4b6c96459f4576bf58ea","896c07ec793720e3f792be45061bcf293149163466bfcd232e1fa691fb71d95f","4cf26218c0106645c95e7e1be0e6bce06880b315e6ab08e6fbd71a8839ba8df3","a3420da6609cdedd07c84ecb152a758b262e08eda825a59caaa5f9672c939c49","0db76a66ea49fce79d01fa2cda6b69d8724a9bd3032baeb3b6f0a15081ea036b","03827867e89058d0de73533d55496270546b2594092e31094bd44e4231ae32ec","db739e807932278eb0a12dc378873fab4c2d4a4cb0612f92f00f96d44ffcc953","cbafcb8e9e1f0d2457b2a16313037fe9f619d0d18cf7017ab1d4ed9c462f2f2e","4bc7458d358f85920cbca127eae08d9d69664b2114438e048a32cf5479ce5145","ed7c079d3d2dc2111a9ea195f6064684b2131f15dc4c6bd0282cfe02b9dbbaa3","93a657560c7cb205cd00ce5f3bcb8090869cb2bbd310426c1339c3f167205141","6f1e6c36659292f9e7a81203e70a9f968590b1568d9452c01bbe8d8f86f9202a","c966832d95c8212c69900f803be2d60ed455a9da29ed4551f3084d60363cb55d","694d7d67771bdc637a341c0f78af09ec562c60a66014ed63d6ac3f1e6923da59","8122fa3a09553a5085286fbbd36bd628a40dd3e0eb00e43bd8db84658fcdea20","241aca3d0adb20915818a3c62fe3ca3486daf929087da1d5bcc784839032e228","b04221ce49216fdca084b1c234ee3c11e09da76c1f51b73d218425252df04123","29af8e90b16872e3fd38e17f1df78b4387df10ac8cdb743e9eaa9cf466d2bc3c","888319f37614cc15f835fe17574b19ef9ade86b8e857153192f7bb87d5a01b34","142091f28913ca006596ebd06ffb4682c1323a6a4261918b67255742f2f07514","33cac7e5b684cbb8a51a7eaba60bda8419666bf621c705be4d4564c5b91dfb1f","064a4127480b173296b4c4594db394df20b512de757e65153e051a9adf72e553","f01c92fe47bc9e67fea601af58bb0698ab4ad600f2daf4376254b56d35337e9a","c83ca7a5579442569b59e21e88d95914b59928ea4e26b4eea92db273e595e8e0","e4f9381ab2a77e58009aed264201f4f8e79fd410eca3148e1fb5bcb63f1f52d5","c8814c03000761b59b8caef9daa14398e73f2e736614e53e08867e37f884fd90","a571d916ab5540a81fda7ba84479fa8f77e30c4bed9788a16cea1b35f7ffebcd","3cf9bbacfc4750f4e7ae6a8f9558dc73a043911151a937953847a5f7906e5263","7bcc38f8c7a9d2684dc90d40fec24bc5de1653d50b1a525ca855cad8c0ad3ef3","b6ee3c392c814731682620b2655d8f0a83c0ea367c41aa6c1b4fe648827ce75a","f2c74e8373dd07886f1b92eb39fd0f55c23805a2b06d436b2f875696662176f6","982bfd906e2615b6517da7cc53dbf6f3892660044edc3fb41d2340706f45d317","971e83810ac325b1a2283612264176c9b9e4398df4afb8e867e1aeff0d79f340","217d9e4070c1cdd8df2f12d9577774d6db1e94d82d1c73a1bef41d4ffe9dc8dd","81e6f57fcfa5480eb8bccf59b191040b52d9c2ea4c07dbefae3c9ec9ef7d685b","17707c091be598e57bc31266e54be8a4bf686b0dee099295d9d3516f0d39663e","4f7a8fd40f22696e26411d0aae95ee44661d88e82119c15203c6f9fd158ae284","0f579ee2dddc5e1af7da29fe1378b844c0ed1003055bd13d9aba8e3b2b0ab069","68489c6f281492f0be252fa0357115ab472e4daba8357b1f13a8adb9fbce1017","f222de0592ad01ede2d77c2f88faeaae9fb159e56fe66182de83dbc47bebe306","7363b5d0289987736c1a90962c6b09bfd7a0200c446cca0b39fd535c3c7d7878","8c01ea85127a408c7d61ee036f5280c080bd4a6eaead793ce13cd3cc4ed7c9d0","1ed3f935c1921bcb15cb07aeded4fce88439f0a3a3bf4691872f1c759fb4f109","f30cc1f082470599b559f5ec6aa2f5f3e6cd8064742d8da09bf28b7e8b8cd795","4e189827651d80de2b1a4a9b1e6c9aa77d30a901abb5511f6ae3d0f262bc8c33","489842749d5c10998ff9c9eb242585dd0448bde4ab41c5cc5abf70313940b1da","5ddcb820fe4946dd0c66aafe0c954fc4c434622381aa6dab3f9fb0f034c9613f","82ea72f0596717c0e29098d19122ebef959f40d3d11fa99c709e2668180f7783","b70737c3288a97ced32187fe6681ca4566b61eafa6990e300753e7ae4742992c","1d13439599df7597cefb102bb96574ca3333178e5a59744bb9b83d132f9d0870","4e548fba7acf4c06f8bb9a8b96a02f7d84a6846cdf8a379b916c72de4f264ec8","79c4ec35d9a9bac3c4ad31b9aa2d9e4fa83fcafeb149826f58585c72d94ec42e","ed96a8df64e5dbf32915f1915976762b63fc9f2bcc69ced0c2aa5b36aba59f8b","5250e20fc834c884092811fa2450b0451cebef77cd8420395662116e79823e97","06a09c4f26577c9074b1ad090ee065dcdc6bfea36b48fc42d640a1f3ead1bd50","bdba323e2dcc007ad267579f7d4f3f014a1f064c7adefd15c6a4e3157ce04d5f","8f77c604bfcfec0dd26de0e38b48e538bb68ae0d1245916c8313cb6316a2e30e","7bb2126cb4073cbb26a8e8467f6f425038f4d545516327d72e26540e309c81a1","8319f66791a5604fd95b373e8ffdc01ec881281c48a5bde2996d92236336d081","ce64bd41baf78ced84d515008dee09f8c8d9fbcf817a064b08b7308549f680ee","2fbb87c7f828a97d1fb86378ea2d161b8c528c2377f42abfc2eb59df3aecc02b","6e7520f85cac23afdd9d2c01f400d21514aec61037bab4db41f68fc4b2f0762f","536fc60989e1b0cdf0f9c86407866e71098afa8d25eb513c970e25de03a7de4c","38e7a23341dd26626ea1553dc6ee98ae22130bf5515c3dd07e85b9866e044bc0","a85d453d5d1dad4f5b6617a446d6981c9decaa60914432d9eab0d6defec5b521","d1715a5b4cdec7715d23c4959f1b3eaea4bd60d84b46a2960c1e67d1dff5927d","2ebc431a6d0d300e4ebbec77c7b092723bd501b71aaca7d2e6c29f7132e6b655","51e9781aab6236bfa51f825dbcfaf6af9936ed62f942047da21315a1e1b8c13a","ae168d7ff3971f9c14739396d6cf3cfecdc68ac614628fe17615e59984b952e3","7d595a7d906a1bfd2286cec2128a70d0480490be5e9e5ff9a50cc1e4bc9d9545","bbe19408852f438185e77c3c21fa31e834d1d52c93e72e4f0871df82aa56a93a","44465ef48813a439a90868a0babcb7a4ca93e5f383a9bcbce47799c60a4aa336","cd2a94b2a57dfdcd94e7950080176aca82c6293a06035bdb17734650a251bd51","3165034c3bdf02ad95477446e09027e3469e4013c288f0bcb3359798ce1e027f","a63f5fbb2201c2d1860123a77cd79190463084e80a8fbf826682c67d9d7bdcd4","a24021c679d106a0ced696279a1c39eb629cd1000bc7f0a9fbe74868cc5febd4","40751fddfe82880733f995471b791ffd282fd7c4798fadebdd63b3736c6e5201","d91283ae71218b412e44298dbc4a248fe071579cbe4789f6bcfee514f774fe28","189f81dbd60296339dfec269217632b62d79dba438a4c46787e3e51cda373c6c","e55bd8a5f0461cd3a8f581f1c976b522d0d74ad5645a77a36c01242c246f4d38","d07445ad23dd3c49bb2aebb840acb5a3517cda6a7efd8c07bed287af147abfa3","9816979d8d95be03b5bcfc10ec1e885f89b5d7711d093e0cffa2345c61531d66","de7c8c159c4e23a5917577cb64521340cbf4ba7aafd9365b761b66f1cedaf04b","6e5b34a8ab0f145223093a59df1f19d689c106ac1d18a96aa8fb22dac70c426c","602969965afa113506620c634a450b995cc44cb185af7839fca0758e4403eb80","2917e8ad5f38f111c150b4af71b2de53c529e8622b646d5888ba799c1075474f","60d9c236de35b9573e6c0530823a7dd4c4855ebdc39d1c81d48318d50a8c1547","f4086c7e8b416241d9f276a257ddd87e3de4d872ba475e2ec2afe2c98bef4726","d17df948b8db673d88ca61d86af2f6272adc68ab2e4fbcdfe057104800f7a380","bf0b5aaf2b2e19e7e504dc4efa1aed07102b87f190a731a303f414d10d9f971f","2e74f3a0767d6d343b297ef867b7a26caad163d978fa9ebab6eab8e2f424b530","7eda2f401a689ec475363353489ce626e724a5f03cfaa2e370102037feda0d9a","84d46ecad70abd05127004f96e448cf91b8677d92aabd4297b767101d0286b52","0c856b8dc787c8d78b96cf8c42dfd588ce0505262d8b808e5e34f0ff1891a1a7","58a04d92587148f31b7961a85fcba57d461f9ff0ce416251c8f700ce45994c30","7f72c2794b7cf2a4c06ea7001cc5d297e6ea4c3ea9a35ddf50b6d0b44ef5e544","8d4ac97fb86e16ac739e137af6863da28ab0d556e54440738a5fcee1c6ce3e4c","eab18f98e9bb1cb964e4446b7b843d041999c91469327ad4045597bf1d6b8bef","7c74d9be724702db005e0dcb8b43ffc6b37e3db90dbdd315aceed3e081673469","4da7fa78b86c9eb7bb356e13e66081ac0226058d167d2b70033070d3db89f7aa","1c0c8098d7fe0b6fbd356815e259d78ff733aeebce07e66057c19669fee96bcb","3774313ba496e7e0f6e00b8699c0646c0b536d0c3c0cde9adcf549cf50110f46","7435497140297d34b63964b8a6fd92bdeef6cd8e44226c65e595b7c58f81336f","71987cb1deb32dd12281dc043c4795ad6e1e36cb1517808f0ebc6cd59f522971","0e482debc2632faef5fa18ddd9e15b68dccab34deb68710942c42984583a9813","fb87b03a5c5554b30d8a974c3d3d2dc80788ba245b896aa83303cf0e2af1caba","e39e78c3ed9c1bd0dc2d2129706484f64f80dc071abb03b34d37a20367e86de8","9642a97a8f73ac6b9234049e396aa8c6a5d05939696fb144788075096825b869","e072a7c0e16ffda05ba3db3ea2ab1bf102bf745ea45072a9949aba955281413e","88bf418d49ef507840162af138c1b4f8dc3bf8557c084cf8b62c5146be57da0e","be30804338d824e9e8b6c9e74a8b5a2e2aadd5e395eb2ffce83802894096d0ee","8496db4dd6902691c6c6d501fafeb6a335520076b7a8fb5d0c777773c10f75d0","c3609a99f8a674177183e3d7d6ea2f53b867c19de99cd20d28d3471a625c4802","2ee6413cab57c33e0b14a7f4d5c2a1acf709165492b90539ea1bcc15388e1f60","4c5fa7d8970c35172d93cf25b71244cec85da58f53cca0085fc83593b92f4152","23f1f4037aea3f9550b407f82ef538132150a1e2a7f22d76db781b534f61b607","e06cde47b0e3a0c6ebd34775b27a04826a6d884bdec0ecf9c77f49c83f00724a","aac4552745685f0d631819c682b8e926c7e0073f83c3616971b12c5c8ee55290","64eccabd216b25888fd98c07b781956d793d105cb13dddd0ed7fac042e067cab","49a12ba13920249a57b66812c38a90d02c1678f60fab8260b96d55e0b7dbada9","96818a2a279c66b721a6c1209706cc2dd4e207b786245704094028557aced34b","d0e53a12e8604941bd44fe39d5697c68944937cb36c93a58baf380a4fbda719f","c8efe69ad3b963fd03d23d4110a90894e4b386a130bc7b3891ad9a0948cba0d7"]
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

  // 仅在本机比较 4.0.0 的公开文件。文件名、内容和结果均不发往网络。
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
        if (!/\.exe$/i.test(file.name)) return report('请选择臻筑 4.0.0 的 .exe 文件。请勿运行压缩包、差分数据或自行修改扩展名。')
        if (!file.size) return report('文件为空，请勿运行。请从上方对应的 Windows 入口重新下载。')
        const head = new Uint8Array(await file.slice(0, 2).arrayBuffer())
        const hasHeader = head[0] === 77 && head[1] === 90
        if (!hasHeader && file.size < block) return report('文件缺少 Windows 程序头，请勿运行。请从官网重新下载，避免把网页另存为程序。')
        const mismatch = '文件与臻筑 4.0.0 公开版本不符。请先确认版本和下载进度，勿运行不明文件。'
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
          return report('与官方 4.0.0 安装包部分匹配，原文件请勿运行。可复用 ' + reusable.size + ' / ' + hashes.length + ' 个分片。')
        }
        report('Windows x64 4.0.0 完整安装包。' + matched)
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
