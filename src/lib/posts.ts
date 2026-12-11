export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  tag: string;
  blocks: Block[];
};

export const POSTS: Post[] = [
  {
    slug: "5-dieu-can-kiem-tra-truoc-khi-dat-coc-nha-pho",
    title: "5 điều cần kiểm tra trước khi đặt cọc nhà phố",
    excerpt: "Sổ hồng, quy hoạch, thế chấp, diện tích thực tế và điều khoản giấy cọc – kiểm tra đủ trước khi xuống tiền.",
    date: "2026-12-05",
    tag: "Người mua",
    blocks: [
      { type: "p", text: "Đặt cọc là bước ràng buộc đầu tiên trong giao dịch nhà phố. Dành thời gian kiểm tra kỹ sẽ giúp bạn tránh rủi ro về sau." },
      { type: "h2", text: "Danh sách cần kiểm tra" },
      {
        type: "ul",
        items: [
          "Sổ hồng chính chủ, đối chiếu căn cước với người đứng tên.",
          "Quy hoạch, lộ giới và tình trạng thế chấp ngân hàng.",
          "Đo lại diện tích thực tế so với diện tích trên sổ.",
          "Hỏi hàng xóm về ngập nước, tiếng ồn và an ninh khu vực.",
          "Ghi rõ điều kiện đặt cọc, thời hạn công chứng và trách nhiệm hai bên vào giấy cọc.",
        ],
      },
      { type: "p", text: "Nếu cần hỗ trợ kiểm tra pháp lý, hãy liên hệ để được tư vấn trước khi đặt cọc." },
    ],
  },
  {
    slug: "cach-dinh-gia-nha-pho-de-ban-nhanh",
    title: "Cách định giá nhà phố để bán nhanh mà không hớ",
    excerpt: "So sánh với giao dịch thực tế cùng tuyến đường và đặt giá sát thị trường ngay từ tuần đầu.",
    date: "2026-12-07",
    tag: "Chủ nhà",
    blocks: [
      { type: "p", text: "Giá chào quá cao khiến tin đăng ít người xem, giá quá thấp thì thiệt cho chủ nhà. Định giá đúng ngay từ đầu giúp bán nhanh và đủ giá." },
      { type: "h2", text: "Các bước định giá" },
      {
        type: "ul",
        items: [
          "So sánh với các căn đã giao dịch trong cùng tuyến đường, không chỉ giá chào.",
          "Điều chỉnh theo chiều ngang, hẻm hay mặt tiền, số tầng và pháp lý.",
          "Đặt giá sát thị trường ngay từ đầu vì tuần đầu đăng tin có nhiều khách quan tâm nhất.",
        ],
      },
    ],
  },
  {
    slug: "vi-sao-nha-pho-quan-7-giu-duoc-suc-hut",
    title: "Vì sao nhà phố Quận 7 giữ được sức hút",
    excerpt: "Hạ tầng đồng bộ, tiện ích đầy đủ và khả năng cho thuê tốt làm nên thanh khoản của nhà phố Quận 7.",
    date: "2026-12-09",
    tag: "Thị trường",
    blocks: [
      { type: "p", text: "Quận 7 có hạ tầng đồng bộ, trường học, bệnh viện và khu đô thị Phú Mỹ Hưng. Nhà phố ở đây vừa phù hợp để ở, vừa dễ cho thuê làm cửa hàng hoặc văn phòng nhỏ." },
      { type: "h2", text: "Lợi thế nổi bật" },
      {
        type: "ul",
        items: ["Giao thông kết nối trung tâm và các quận lân cận.", "Tiện ích sống đầy đủ trong bán kính ngắn.", "Nhu cầu thuê ổn định, thanh khoản tương đối tốt."],
      },
      { type: "p", text: "Kết quả thực tế còn phụ thuộc vị trí, pháp lý và mức giá của từng căn." },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
}
