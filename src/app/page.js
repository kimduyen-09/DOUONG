import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import Header from "./components/header/header";
import Footer from "./components/footer/footer";

export default function Home() {
  const products = [
    { id: 1, name: "Phấn nước (cushion) Yves Saint Laurent (YSL)", img: "/hinh1.png" },
    { id: 2, name: "Kem nền Maybelline Fit Me (tông 110)", img: "/hinh2.png" },
    { id: 3, name: "Bộ dưỡng da SK-II Pitera Set", img: "/hinh3.png" },
    { id: 4, name: "Máy rửa mặt sóng âm (kiểu Foreo Luna)", img: "/hinh4.png" },
    { id: 5, name: "Sữa rửa mặt Cetaphil Gentle Skin Cleanser", img: "/hinh5.png" },
    { id: 6, name: "Serum dưỡng sáng da L'Oréal Paris (Melasyl/brightening serum)", img: "/hinh6.png" },
    { id: 7, name: "Nước tẩy trang L'Oréal Paris Micellar Water (cho da dầu/da hỗn hợp)", img: "/hinh7.png" },
    { id: 8, name: "Son dưỡng môi Laneige Lip Glowy Balm (Berry)", img: "/hinh8.png" },
    { id: 9, name: "Mặt nạ chiết xuất từ rau má, rau sam giảm mụn, mờ thâm, cấp ẩm da (Caryophy)", img: "/hinh9.png" },
    { id: 10, name: "Sữa tắm Dove Serum Gluta Hyaluron (kèm quà tặng)", img: "/hinh10.png" },
    { id: 11, name: "Mascara Maybelline Lash Sensational (nâng cong & dày mi)", img: "/hinh11.png" },
    { id: 12, name: "Phấn má hồng Maybelline Fit Me Blush (màu 30 Fierce)", img: "/hinh12.png" },
  ];

  return (
    <div className={styles.container}>
      {/* Chỉ cần gọi Component Header một lần duy nhất ở đây */}
      <Header/>
      
      <main className={styles.productGrid}>
        {products.map((item) => (
          <div key={item.id} className={styles.product}>
            <div className={styles.mainProduct}>
              <div className={styles.imageBox}>
                <Image 
                  src={item.img} 
                  alt={item.name} 
                  width={180} 
                  height={200} 
                  layout="responsive"
                />
              </div>

              <div className={styles.productName}>
                <h5>{item.name}</h5>
              </div>

              <div className={styles.productPrice}>
                <strong className={styles.price}>550.000₫</strong>
                <span className={styles.oldPrice}>850.000₫</span>
              </div>

              <div className={styles.productRemain}>
                <span>🔥 Còn 10 suất</span>
              </div>
            </div>

            <div className={styles.buyButton}>
              <Link href="#">MUA NGAY</Link>
            </div>
          </div>
        ))}
      </main>

        <Footer/>

    </div>
  );
}