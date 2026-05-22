import Link from 'next/link';
import styles from './footer.module.css'; 

// Nên đổi tên hàm thành Footer để đồng bộ với nội dung và dễ quản lý
export default function Footer() {
  return ( 
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <p><strong>© 2026 HASAKI - Kim Duyen</strong></p>
        <p>Mã số sinh viên: 2024123456 | Lớp: Công nghệ thông tin</p>
        <p>Địa chỉ: Quận 12, TP. Hồ Chí Minh | Hotline: 0123.456.789</p>
        <p>Dự án thực hành lập trình Web với Next.js</p>
      </div>
    </footer>
  );
}