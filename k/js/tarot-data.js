const tarotData = [
    // --- MAJOR ARCANA (22 Lá Ẩn Chính) ---
    {
        id: 0,
        name: "The Fool",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_00_Fool.jpg",
        message: "Một khởi đầu mới đầy hứa hẹn đang chờ đợi bạn. Hãy dũng cảm bước đi, tin tưởng vào trực giác và đón nhận những cơ hội bất ngờ với một tâm hồn rộng mở."
    },
    {
        id: 1,
        name: "The Magician",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_01_Magician.jpg",
        message: "Bạn có đầy đủ kỹ năng và nguồn lực để đạt được mục tiêu. Đây là thời điểm vàng để hành động và biến những ý tưởng thành hiện thực."
    },
    {
        id: 2,
        name: "The High Priestess",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_02_High_Priestess.jpg",
        message: "Hãy lắng nghe tiếng nói bên trong. Trực giác của bạn đang mách bảo những điều quan trọng mà lý trí có thể đang bỏ qua. Hãy kiên nhẫn và quan sát."
    },
    {
        id: 3,
        name: "The Empress",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_03_Empress.jpg",
        message: "Sự sáng tạo và trù phú đang đến với bạn. Hãy nuôi dưỡng những ý tưởng của mình, chăm sóc bản thân và tận hưởng vẻ đẹp của cuộc sống xung quanh."
    },
    {
        id: 4,
        name: "The Emperor",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_04_Emperor.jpg",
        message: "Đã đến lúc thiết lập trật tự và kỷ luật. Hãy kiên định, quyết đoán và xây dựng nền tảng vững chắc cho những kế hoạch dài hạn của bạn."
    },
    {
        id: 5,
        name: "The Hierophant",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_05_Hierophant.jpg",
        message: "Hãy tìm kiếm sự khôn ngoan từ những giá trị truyền thống hoặc một người thầy. Đôi khi con đường đã được kiểm chứng là con đường tốt nhất."
    },
    {
        id: 6,
        name: "The Lovers",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_06_Lovers.jpg",
        message: "Một quyết định quan trọng về tình cảm hoặc sự hợp tác đang đến. Hãy lựa chọn bằng cả trái tim và sự thống nhất giữa các giá trị của bản thân."
    },
    {
        id: 7,
        name: "The Chariot",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_07_Chariot.jpg",
        message: "Sự quyết tâm và ý chí mạnh mẽ sẽ dẫn bạn đến chiến thắng. Đừng để bất cứ điều gì cản bước tiến của bạn, hãy tập trung vào mục tiêu."
    },
    {
        id: 8,
        name: "Strength",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_08_Strength.jpg",
        message: "Sức mạnh thực sự không đến từ cơ bắp mà từ lòng trắc ẩn và sự kiên nhẫn. Hãy đối mặt với thử thách bằng sự dịu dàng nhưng kiên định."
    },
    {
        id: 9,
        name: "The Hermit",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_09_Hermit.jpg",
        message: "Hãy dành thời gian tĩnh lặng để suy ngẫm. Câu trả lời bạn tìm kiếm không nằm ở bên ngoài, mà đang nằm sâu bên trong chính bạn."
    },
    {
        id: 10,
        name: "Wheel of Fortune",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_10_Wheel_of_Fortune.jpg",
        message: "Vòng xoay số phận đang chuyển động. Hãy chấp nhận sự thay đổi, vì nó là tất yếu và sẽ mang lại những cơ hội mới tốt đẹp hơn."
    },
    {
        id: 11,
        name: "Justice",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_11_Justice.jpg",
        message: "Sự thật sẽ được phơi bày. Hãy hành động công bằng và chịu trách nhiệm cho những lựa chọn của mình. Nhân quả luôn công minh."
    },
    {
        id: 12,
        name: "The Hanged Man",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_12_Hanged_Man.jpg",
        message: "Đôi khi cần phải dừng lại và nhìn mọi việc ở một góc độ khác. Sự hy sinh hoặc buông bỏ hiện tại sẽ mang lại sự giác ngộ lớn hơn."
    },
    {
        id: 13,
        name: "Death",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_13_Death.jpg",
        message: "Đừng sợ hãi, đây là dấu hiệu của sự kết thúc một chu kỳ cũ để mở ra một cánh cửa mới. Hãy buông bỏ những gì không còn phục vụ bạn."
    },
    {
        id: 14,
        name: "Temperance",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_14_Temperance.jpg",
        message: "Hãy tìm kiếm sự cân bằng và điều độ. Kiên nhẫn và hòa hợp các yếu tố đối lập sẽ giúp bạn tìm thấy sự bình yên trong tâm hồn."
    },
    {
        id: 15,
        name: "The Devil",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_15_Devil.jpg",
        message: "Bạn đang bị ràng buộc bởi những thói quen xấu hoặc suy nghĩ tiêu cực. Hãy nhận ra rằng sợi xích đó lỏng lẻo hơn bạn nghĩ, hãy tự giải phóng mình."
    },
    {
        id: 16,
        name: "The Tower",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_16_Tower.jpg",
        message: "Một sự thay đổi đột ngột có thể làm rung chuyển nền tảng của bạn. Dù đau đớn, nó cần thiết để phá bỏ những điều giả tạo và xây dựng lại sự thật."
    },
    {
        id: 17,
        name: "The Star",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_17_Star.jpg",
        message: "Hy vọng và niềm tin đang được thắp sáng. Sau cơn mưa trời lại sáng, hãy giữ vững niềm tin vào tương lai tươi sáng đang chờ đón."
    },
    {
        id: 18,
        name: "The Moon",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_18_Moon.jpg",
        message: "Mọi thứ không như vẻ bề ngoài. Hãy tin vào trực giác của bạn để nhìn xuyên qua màn sương của sự ảo tưởng và nỗi sợ hãi."
    },
    {
        id: 19,
        name: "The Sun",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_19_Sun.jpg",
        message: "Niềm vui, thành công và sự rạng rỡ đang ở bên bạn. Mọi thứ đang diễn ra vô cùng thuận lợi, hãy tận hưởng khoảnh khắc hạnh phúc này."
    },
    {
        id: 20,
        name: "Judgement",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_20_Judgement.jpg",
        message: "Một giai đoạn thức tỉnh và tái sinh. Hãy lắng nghe tiếng gọi từ nội tâm, tha thứ cho quá khứ và bước sang một chương mới của cuộc đời."
    },
    {
        id: 21,
        name: "The World",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_21_World.jpg",
        message: "Sự hoàn thành và trọn vẹn. Bạn đã đi hết một hành trình dài và đạt được thành tựu xứng đáng. Hãy tận hưởng cảm giác viên mãn này."
    },

    // --- MINOR ARCANA: WANDS (Gậy - Lửa) ---
    {
        id: 22,
        name: "Ace of Wands",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wands01.jpg",
        message: "Một tia lửa cảm hứng mới đang bùng cháy. Đây là lúc để bắt đầu một dự án đam mê hoặc nắm bắt một cơ hội đầy năng lượng."
    },
    {
        id: 23,
        name: "Two of Wands",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wands02.jpg",
        message: "Bạn đang nắm giữ thế giới trong tay. Hãy lập kế hoạch cho tương lai và dám bước ra khỏi vùng an toàn để khám phá những chân trời mới."
    },
    {
        id: 24,
        name: "Three of Wands",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wands03.jpg",
        message: "Tầm nhìn của bạn đang mở rộng. Những nỗ lực ban đầu đang bắt đầu đơm hoa kết trái, hãy kiên nhẫn chờ đợi những con tàu mang thành công trở về."
    },
    {
        id: 25,
        name: "Four of Wands",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wands04.jpg",
        message: "Thời điểm của niềm vui, ăn mừng và sự ổn định. Hãy tận hưởng hạnh phúc bên gia đình và những người thân yêu."
    },
    {
        id: 26,
        name: "Five of Wands",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wands05.jpg",
        message: "Có sự cạnh tranh hoặc xung đột nhỏ đang diễn ra. Đừng lo lắng, sự cọ xát này sẽ giúp bạn rèn giũa và khẳng định bản thân."
    },
    {
        id: 27,
        name: "Six of Wands",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wands06.jpg",
        message: "Chiến thắng và vinh quang! Bạn đang được công nhận cho những nỗ lực của mình. Hãy tự hào nhưng đừng ngủ quên trên chiến thắng."
    },
    {
        id: 28,
        name: "Seven of Wands",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wands07.jpg",
        message: "Bạn đang ở thế phòng thủ. Hãy kiên định bảo vệ lập trường và niềm tin của mình, dù có nhiều áp lực từ bên ngoài."
    },
    {
        id: 29,
        name: "Eight of Wands",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wands08.jpg",
        message: "Mọi thứ đang diễn ra với tốc độ chóng mặt. Tin tức tốt lành đang đến hoặc một chuyến đi bất ngờ đang chờ đợi bạn."
    },
    {
        id: 30,
        name: "Nine of Wands",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wands09.jpg",
        message: "Bạn đã mệt mỏi nhưng đừng bỏ cuộc. Chỉ còn một chút nữa thôi là đến đích. Hãy kiên cường bảo vệ những gì bạn đã xây dựng."
    },
    {
        id: 31,
        name: "Ten of Wands",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wands10.jpg",
        message: "Bạn đang gánh vác quá nhiều trách nhiệm. Hãy học cách chia sẻ công việc hoặc buông bỏ bớt những gánh nặng không cần thiết."
    },
    {
        id: 32,
        name: "Page of Wands",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wands11.jpg",
        message: "Một tin tức thú vị hoặc một ý tưởng sáng tạo đang đến. Hãy đón nhận nó với sự nhiệt huyết và tò mò của tuổi trẻ."
    },
    {
        id: 33,
        name: "Knight of Wands",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wands12.jpg",
        message: "Hành động ngay lập tức! Sự tự tin và năng lượng bùng nổ sẽ giúp bạn chinh phục mục tiêu, nhưng hãy cẩn thận đừng quá bốc đồng."
    },
    {
        id: 34,
        name: "Queen of Wands",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wands13.jpg",
        message: "Hãy tỏa sáng với sự tự tin và quyến rũ của bạn. Bạn có khả năng truyền cảm hứng và dẫn dắt người khác bằng sự ấm áp của mình."
    },
    {
        id: 35,
        name: "King of Wands",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wands14.jpg",
        message: "Tầm nhìn xa và khả năng lãnh đạo là chìa khóa. Hãy dẫn dắt dự án hoặc cuộc đời mình với sự quyết đoán và đam mê cháy bỏng."
    },

    // --- MINOR ARCANA: CUPS (Cốc - Nước) ---
    {
        id: 36,
        name: "Ace of Cups",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cups01.jpg",
        message: "Một khởi đầu mới trong tình cảm. Trái tim bạn đang tràn đầy cảm xúc, hãy mở lòng đón nhận tình yêu và sự kết nối."
    },
    {
        id: 37,
        name: "Two of Cups",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cups02.jpg",
        message: "Sự kết nối sâu sắc giữa hai tâm hồn. Một mối quan hệ đối tác hoặc tình yêu đang thăng hoa dựa trên sự tôn trọng và thấu hiểu."
    },
    {
        id: 38,
        name: "Three of Cups",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cups03.jpg",
        message: "Thời gian để vui chơi và tụ họp bạn bè. Hãy nâng ly chúc mừng cho tình bạn và những niềm vui giản đơn trong cuộc sống."
    },
    {
        id: 39,
        name: "Four of Cups",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cups04.jpg",
        message: "Bạn đang cảm thấy thờ ơ hoặc chán nản. Đừng mải nhìn vào những gì đã mất mà bỏ lỡ cơ hội tuyệt vời đang được đưa đến ngay trước mắt."
    },
    {
        id: 40,
        name: "Five of Cups",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cups05.jpg",
        message: "Sự mất mát và hối tiếc là không thể tránh khỏi. Nhưng hãy nhìn xem, vẫn còn hai chiếc cốc đầy phía sau. Đừng tuyệt vọng."
    },
    {
        id: 41,
        name: "Six of Cups",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cups06.jpg",
        message: "Những ký ức ngọt ngào từ quá khứ ùa về. Hãy tìm lại niềm vui thuần khiết và sự ngây thơ của đứa trẻ bên trong bạn."
    },
    {
        id: 42,
        name: "Seven of Cups",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cups07.jpg",
        message: "Có quá nhiều lựa chọn và ảo tưởng trước mắt. Hãy tỉnh táo để phân biệt đâu là cơ hội thực sự, đâu chỉ là giấc mơ hão huyền."
    },
    {
        id: 43,
        name: "Eight of Cups",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cups08.jpg",
        message: "Đã đến lúc rời bỏ những gì không còn mang lại hạnh phúc. Một hành trình tìm kiếm ý nghĩa sâu sắc hơn đang chờ đợi bạn."
    },
    {
        id: 44,
        name: "Nine of Cups",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cups09.jpg",
        message: "Lá bài của sự ước nguyện. Những gì bạn mong muốn đang trở thành hiện thực. Hãy tận hưởng sự hài lòng và sung túc về cảm xúc."
    },
    {
        id: 45,
        name: "Ten of Cups",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cups10.jpg",
        message: "Hạnh phúc viên mãn. Một gia đình hòa thuận, tình yêu bền vững và sự bình yên trong tâm hồn là kho báu lớn nhất."
    },
    {
        id: 46,
        name: "Page of Cups",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cups11.jpg",
        message: "Một tin nhắn tình cảm hoặc một cơ hội sáng tạo đang đến. Hãy lắng nghe trực giác và để trái tim dẫn lối."
    },
    {
        id: 47,
        name: "Knight of Cups",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cups12.jpg",
        message: "Một lời mời lãng mạn hoặc một người mang đến cảm xúc mới lạ. Hãy để sự lãng mạn và trí tưởng tượng bay bổng."
    },
    {
        id: 48,
        name: "Queen of Cups",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cups13.jpg",
        message: "Sự thấu cảm và trực giác nhạy bén. Hãy chăm sóc cảm xúc của bản thân và người khác bằng sự dịu dàng và lòng trắc ẩn."
    },
    {
        id: 49,
        name: "King of Cups",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cups14.jpg",
        message: "Sự cân bằng giữa cảm xúc và lý trí. Hãy kiểm soát cảm xúc của mình và đối xử với mọi người bằng sự rộng lượng và ngoại giao."
    },

    // --- MINOR ARCANA: SWORDS (Kiếm - Khí) ---
    {
        id: 50,
        name: "Ace of Swords",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Swords01.jpg",
        message: "Một ý tưởng đột phá hoặc một sự thật được phơi bày. Tư duy sắc bén sẽ giúp bạn cắt đứt những rắc rối và tìm ra giải pháp."
    },
    {
        id: 51,
        name: "Two of Swords",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Swords02.jpg",
        message: "Bạn đang đứng trước ngã ba đường và từ chối nhìn vào sự thật. Hãy tháo băng bịt mắt và đưa ra quyết định bằng lý trí."
    },
    {
        id: 52,
        name: "Three of Swords",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Swords03.jpg",
        message: "Nỗi đau lòng và sự tổn thương là điều khó tránh khỏi. Hãy cho phép mình được buồn để chữa lành, cơn mưa nào rồi cũng sẽ tạnh."
    },
    {
        id: 53,
        name: "Four of Swords",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Swords04.jpg",
        message: "Đã đến lúc nghỉ ngơi. Hãy rút lui khỏi những ồn ào, tĩnh tâm và hồi phục năng lượng trước khi quay lại cuộc chiến."
    },
    {
        id: 54,
        name: "Five of Swords",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Swords05.jpg",
        message: "Một chiến thắng nhưng cái giá phải trả quá đắt. Hãy xem xét liệu việc tranh cãi thắng thua có thực sự đáng để đánh đổi các mối quan hệ không."
    },
    {
        id: 55,
        name: "Six of Swords",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Swords06.jpg",
        message: "Bạn đang rời bỏ vùng nước động để đến nơi bình yên hơn. Dù lòng còn nặng trĩu, hãy tin rằng tương lai phía trước sẽ tốt đẹp hơn."
    },
    {
        id: 56,
        name: "Seven of Swords",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Swords07.jpg",
        message: "Cẩn thận với sự lừa dối hoặc chiến thuật không minh bạch. Đôi khi bạn cần khôn khéo và kín đáo để đạt được mục tiêu."
    },
    {
        id: 57,
        name: "Eight of Swords",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Swords08.jpg",
        message: "Bạn cảm thấy bế tắc, nhưng thực ra những rào cản đó do chính tâm trí bạn tạo ra. Hãy mở mắt ra, lối thoát ngay trước mặt."
    },
    {
        id: 58,
        name: "Nine of Swords",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Swords09.jpg",
        message: "Những lo lắng và ác mộng đang làm phiền bạn. Đừng để nỗi sợ hãi trong tâm trí lấn át thực tế, mọi chuyện không tồi tệ như bạn nghĩ đâu."
    },
    {
        id: 59,
        name: "Ten of Swords",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Swords10.jpg",
        message: "Một sự kết thúc đau đớn nhưng dứt khoát. Bạn đã chạm đáy, và từ đây, con đường duy nhất là đi lên. Bình minh đang đến."
    },
    {
        id: 60,
        name: "Page of Swords",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Swords11.jpg",
        message: "Hãy tò mò và quan sát. Một thông tin quan trọng đang đến, hãy dùng trí tuệ sắc bén để phân tích tình hình."
    },
    {
        id: 61,
        name: "Knight of Swords",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Swords12.jpg",
        message: "Hành động nhanh chóng và quyết đoán. Hãy lao về phía trước với tư duy logic, nhưng cẩn thận đừng quá gay gắt với người khác."
    },
    {
        id: 62,
        name: "Queen of Swords",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Swords13.jpg",
        message: "Sự độc lập và trí tuệ sắc sảo. Hãy dùng sự thật và lý trí để giải quyết vấn đề, đừng để cảm xúc làm mờ mắt."
    },
    {
        id: 63,
        name: "King of Swords",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Swords14.jpg",
        message: "Quyền lực của trí tuệ và sự công bằng. Hãy đưa ra quyết định dựa trên sự thật khách quan và đạo đức."
    },

    // --- MINOR ARCANA: PENTACLES (Tiền - Đất) ---
    {
        id: 64,
        name: "Ace of Pentacles",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pents01.jpg",
        message: "Một cơ hội tài chính hoặc công việc mới đầy hứa hẹn. Hạt giống của sự thịnh vượng đã được gieo, hãy chăm sóc nó."
    },
    {
        id: 65,
        name: "Two of Pentacles",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pents02.jpg",
        message: "Bạn đang cố gắng cân bằng nhiều thứ cùng lúc. Hãy linh hoạt và uyển chuyển để giữ mọi thứ trong tầm kiểm soát."
    },
    {
        id: 66,
        name: "Three of Pentacles",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pents03.jpg",
        message: "Sự hợp tác và làm việc nhóm sẽ mang lại thành công. Hãy trân trọng kỹ năng của người khác và cùng nhau xây dựng điều tuyệt vời."
    },
    {
        id: 67,
        name: "Four of Pentacles",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pents04.jpg",
        message: "Bạn đang giữ chặt tài sản của mình vì cảm giác bất an. Tiết kiệm là tốt, nhưng đừng để lòng tham khiến bạn trở nên keo kiệt và cô độc."
    },
    {
        id: 68,
        name: "Five of Pentacles",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pents05.jpg",
        message: "Thời điểm khó khăn về vật chất hoặc cảm thấy bị bỏ rơi. Đừng ngại tìm kiếm sự giúp đỡ, cánh cửa hy vọng vẫn luôn mở ở gần đó."
    },
    {
        id: 69,
        name: "Six of Pentacles",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pents06.jpg",
        message: "Sự cho đi và nhận lại. Nếu bạn dư dả, hãy chia sẻ. Nếu bạn khó khăn, hãy mở lòng đón nhận sự giúp đỡ. Cân bằng là chìa khóa."
    },
    {
        id: 70,
        name: "Seven of Pentacles",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pents07.jpg",
        message: "Đã đến lúc dừng lại và đánh giá thành quả. Hãy kiên nhẫn, những gì bạn gieo trồng đang phát triển, đừng vội vàng thu hoạch sớm."
    },
    {
        id: 71,
        name: "Eight of Pentacles",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pents08.jpg",
        message: "Sự chăm chỉ và rèn luyện kỹ năng. Hãy tập trung vào chi tiết và nỗ lực hoàn thiện bản thân, thành công sẽ đến từ sự tỉ mỉ."
    },
    {
        id: 72,
        name: "Nine of Pentacles",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pents09.jpg",
        message: "Sự độc lập, sung túc và tự tin. Bạn đã làm việc chăm chỉ và giờ là lúc tận hưởng thành quả ngọt ngào trong khu vườn của riêng mình."
    },
    {
        id: 73,
        name: "Ten of Pentacles",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pents10.jpg",
        message: "Sự thịnh vượng bền vững và di sản gia đình. Bạn không chỉ có đủ đầy vật chất mà còn có nền tảng vững chắc cho thế hệ sau."
    },
    {
        id: 74,
        name: "Page of Pentacles",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pents11.jpg",
        message: "Một cơ hội học tập hoặc tin tức tốt về tài chính. Hãy giữ thái độ khiêm tốn, ham học hỏi và thực tế."
    },
    {
        id: 75,
        name: "Knight of Pentacles",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pents12.jpg",
        message: "Sự chăm chỉ, đáng tin cậy và kiên định. Dù tiến độ có thể chậm, nhưng bạn đang đi đúng hướng và chắc chắn sẽ đến đích."
    },
    {
        id: 76,
        name: "Queen of Pentacles",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pents13.jpg",
        message: "Sự nuôi dưỡng và thực tế. Hãy chăm sóc bản thân và gia đình, đồng thời quản lý tài chính một cách khôn ngoan và ấm áp."
    },
    {
        id: 77,
        name: "King of Pentacles",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pents14.jpg",
        message: "Đỉnh cao của sự thành công và giàu có. Hãy sử dụng nguồn lực của mình để tạo ra giá trị bền vững và hỗ trợ cộng đồng."
    }
];