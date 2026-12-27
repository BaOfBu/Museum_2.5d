// ============================================================================
// PAINTINGS - the only file you need to edit to change the exhibition.
//
// To ADD a painting:
//   1. (optional) drop an image into public/assets/paintings/<id>.png
//      - if no image exists, a generated placeholder is used
//   2. append one entry to the PAINTINGS array below.
//
// The painting is automatically hung on the next free wall slot
// (see src/data/slots.ts). The counter, "seen" badges and the final
// letter all adapt to the list length automatically.
//
// `pages` is an array of dialogue screens. Each string is one "page"
// shown in the RPG-style dialogue box. Click to advance to the next
// page; on the last page, click closes the modal.
// ============================================================================

export interface PaintingData {
  id: string;
  title: string;
  /** File name in public/assets/paintings/ (optional; placeholder if missing) */
  image?: string;
  /** Dialogue pages. Each string is one "screen" of text in the modal. */
  pages: string[];
  /** If true, this painting doesn't count toward the letter unlock. */
  placeholder?: boolean;
}

export const PAINTINGS: PaintingData[] = [
  {
    id: 'p01',
    title: 'Khởi nguồn',
    image: 'p01.jpg',
    pages: [
      'Chiến dịch Xuân Tình Nguyện khởi nguồn từ mùa xuân năm 2005 tại Trường Đại học Khoa học Xã hội và Nhân văn (ĐHQG TP.HCM) nhằm hỗ trợ sinh viên khó khăn không về quê ăn Tết. Đây là hoạt động tình nguyện dịp Tết Nguyên đán giúp chăm lo đời sống vật chất, tinh thần cho các nhóm yếu thế và rèn luyện tinh thần cống hiến của tuổi trẻ.',
      'Sang giai đoạn 2006-2008, mô hình được mở rộng từ quy mô cấp trường sang liên tịch cấp khu vực. Để lan tỏa ý nghĩa, vào năm 2009, Hội Sinh viên TP. HCM đã nhân rộng thành chiến dịch chung cho toàn thành phố, chính thức bắt đầu Chiến dịch Xuân tình nguyện lần thứ nhất.',
    ],
  },
  {
    id: 'p02',
    title: 'Hơn 2 thập kỷ',
    image: 'p02.jpg',
    pages: [
      'Trải qua hơn 2 thập kỷ, Chiến dịch Xuân Tình nguyện đã không ngừng lớn mạnh về cả quy mô lẫn chiều sâu. Riêng trong Chiến dịch Xuân Tình nguyện lần thứ 18 năm 2026, chiến dịch đã trao tặng hơn 21.000 chiếc bánh chưng, bánh tét nghĩa tình, gửi trao những phần quà Tết ấm áp đến 4.000 bệnh nhi, bệnh nhân nghèo đang điều trị tại các bệnh viện và 23.102 suất quà cho học sinh, sinh viên có hoàn cảnh khó khăn.',
      'Chiến dịch cũng triển khai 6 chương trình Hành trình của niềm tin tại các cơ sở cai nghiện; tổ chức 13 hoạt động chăm lo cho 210 sinh viên Lào, Campuchia với tổng giá trị 160 triệu đồng; tổ chức 2.480 buổi tuyên truyền chuyên đề về phòng cháy chữa cháy, an toàn giao thông, phòng chống tội phạm... Đằng sau mỗi con số không chỉ là những công trình hay phần quà được trao đi, mà còn là hàng trăm nghìn giờ sẻ chia, là nụ cười của người ở lại và niềm hạnh phúc của những trái tim trẻ biết sống vì cộng đồng.',
    ],
  },
  {
    id: 'p03',
    title: 'Xuân Tự Hào',
    image: 'p03.jpg',
    pages: [
      'Để mùa xuân hôm nay được nở hoa trong hòa bình, không thể quên những thế hệ đi trước đã ngã xuống vì độc lập, tự do. "Xuân Tự Hào" đưa các chiến sĩ tìm về với cội nguồn thông qua các hoạt động hành trình đến địa chỉ đỏ, dâng hương tưởng niệm, thăm hỏi Mẹ Việt Nam Anh hùng và gia đình chính sách. Bức tranh là lời nhắc nhở về đạo lý "uống nước nhớ nguồn", hun đúc niềm tự hào dân tộc để mỗi bước chân tình nguyện thêm vững vàng, trách nhiệm với quê hương, đất nước.',
    ],
  },
  {
    id: 'p04',
    title: 'Xuân Chiến Sĩ',
    image: 'p04.jpg',
    pages: [
      'Nơi biên cương, hải đảo hay những điểm trực gác thầm lặng, luôn có những người lính gác lại niềm vui đoàn tụ để giữ bình yên cho mùa xuân đất nước. "Xuân Chiến Sĩ" mang hơi ấm hậu phương đến gần hơn với tiền tuyến qua những phần quà xuân, chương trình giao lưu văn nghệ và các công trình sẻ chia cùng lực lượng vũ trang. Đây là nhịp cầu thắt chặt tình quân – dân cá nước, tiếp thêm động lực để những người lính chắc tay súng bảo vệ Tổ quốc.',
    ],
  },
  {
    id: 'p05',
    title: 'Xuân Sẻ Chia',
    image: 'p05.jpg',
    pages: [
      '"Xuân Sẻ Chia" là trái tim ấm áp nhất của chiến dịch, hướng thẳng về những người lao động xa quê, bệnh nhân nghèo, trẻ em có hoàn cảnh đặc biệt và các mái ấm, nhà mở. Những chiếc bánh chưng xanh gói bằng cả tấm lòng, những phần quà nhu yếu phẩm hay bữa cơm tất niên sớm đều mang một thông điệp duy nhất: "Tết này, bạn không cô đơn." Mỗi sự san sẻ dù nhỏ bé cũng góp phần thắp lên một đốm lửa ấm giữa phố thị rộn ràng.',
    ],
  },
  {
    id: 'p06',
    title: 'Tết Văn Minh',
    image: 'p06.jpg',
    pages: [
      'Một mùa xuân trọn vẹn không chỉ ấm áp tình người mà còn rạng rỡ bởi nếp sống đẹp. "Tết Văn Minh" đưa hình ảnh người trẻ đến gần hơn với nhịp sống đô thị qua những hành động thiết thực: giữ gìn an toàn giao thông, tuyên truyền nếp sống văn hóa nơi công cộng, phòng chống tệ nạn và bài trừ mê tín dị đoan dịp lễ Tết. Mỗi lời nhắc nhở nhẹ nhàng, mỗi góc phố được chỉnh trang khang trang chính là cách tuổi trẻ góp phần giữ cho thành phố những ngày đầu năm thêm bình yên, văn minh và đáng sống.',
    ],
  },
  {
    id: 'p07',
    title: 'Bức tranh 7',
    image: 'p07.jpg',
    pages: ['Nội dung sẽ được cập nhật sau.'],
    placeholder: true,
  },
  {
    id: 'p08',
    title: 'Bức tranh 8',
    image: 'p08.jpg',
    pages: ['Nội dung sẽ được cập nhật sau.'],
    placeholder: true,
  },
];
