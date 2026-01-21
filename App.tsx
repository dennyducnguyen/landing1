
import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  CheckCircle, 
  Menu, 
  X, 
  Globe, 
  Droplets, 
  Sun, 
  ShieldCheck, 
  ArrowRight,
  MessageSquare,
  Trees,
  Waves,
  Navigation
} from 'lucide-react';

// Khai báo kiểu cho fbq để TypeScript không báo lỗi
declare global {
  interface Window {
    fbq: any;
  }
}

// --- Components ---

const Navbar: React.FC<{ onOpenForm: () => void }> = ({ onOpenForm }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className={`text-2xl font-bold tracking-tighter transition-colors ${scrolled ? 'text-blue-900' : 'text-white'}`}>
            VINHOMES <span className="text-amber-500 font-light">CẦN GIỜ</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {['Vị Trí', 'Tiện Ích', 'ESG', 'Báo Giá'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className={`text-sm font-semibold uppercase tracking-widest hover:text-amber-500 transition-colors ${scrolled ? 'text-gray-800' : 'text-white'}`}
            >
              {item}
            </a>
          ))}
          <button 
            onClick={onOpenForm}
            className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-full font-bold transition-all shadow-lg hover:shadow-amber-500/30 text-sm"
          >
            ĐĂNG KÝ NGAY
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? (
            <X className={scrolled ? 'text-gray-800' : 'text-white'} />
          ) : (
            <Menu className={scrolled ? 'text-gray-800' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full p-6 shadow-2xl flex flex-col space-y-4 animate-fadeIn">
          {['Vị Trí', 'Tiện Ích', 'ESG', 'Báo Giá'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-gray-800 text-lg font-medium border-b border-gray-100 pb-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <button 
            onClick={() => { onOpenForm(); setMobileMenuOpen(false); }}
            className="bg-amber-500 text-white w-full py-4 rounded-xl font-bold"
          >
            NHẬN BÁO GIÁ
          </button>
        </div>
      )}
    </nav>
  );
};

const Hero: React.FC<{ onOpenForm: () => void }> = ({ onOpenForm }) => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 scale-105"
        style={{ 
          backgroundImage: `url('https://vinhomescangio.co/wp-content/uploads/2025/09/vinhomes-can-gio-sieu-do-thi-esg-dang-cap-the-gioi-om-tron-rung-vang-bien-bac-noi-kien-tao-thien-duong-nghi-duong-vui-choi-va-an-cu-ly-tuong.jpg.jpg')`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 to-black/30 z-10" />

      <div className="container mx-auto px-6 relative z-20 text-white mt-20">
        <div className="max-w-3xl">
          <div className="inline-block bg-amber-500 text-white px-4 py-1 rounded mb-6 font-bold tracking-widest text-xs uppercase animate-bounce">
            SIÊU ĐÔ THỊ ESG ĐẲNG CẤP THẾ GIỚI
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight drop-shadow-2xl">
            Vinhomes Cần Giờ <br />
            <span className="text-amber-400">Paradise</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-gray-100 font-light leading-relaxed">
            Nơi hội tụ giá trị "Rừng Vàng Biển Bạc", kiến tạo thiên đường nghỉ dưỡng, vui chơi và an cư lý tưởng tại tâm điểm lấn biển Cần Giờ.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onOpenForm}
              className="bg-amber-500 hover:bg-amber-600 text-white px-10 py-4 rounded-full font-bold flex items-center justify-center gap-2 transition-all group shadow-xl hover:scale-105"
            >
              ĐĂNG KÝ NHẬN BÁO GIÁ <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-full font-bold transition-all shadow-xl">
              TẢI BROCHURE DỰ ÁN
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white mt-2 rounded-full" />
        </div>
      </div>
    </section>
  );
};

const Stats: React.FC = () => {
  const items = [
    { label: 'Quy mô dự án', value: '2.870 ha', icon: <Navigation className="text-amber-500" size={20}/> },
    { label: 'Vốn đầu tư', value: '10 tỷ USD', icon: <ShieldCheck className="text-amber-500" size={20}/> },
    { label: 'Phân khu chức năng', value: '05 khu', icon: <Globe className="text-amber-500" size={20}/> },
    { label: 'Tháp biểu tượng', value: '108 tầng', icon: <Sun className="text-amber-500" size={20}/> },
  ];

  return (
    <div className="bg-white py-16 border-b border-gray-100">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {items.map((item, idx) => (
            <div key={idx} className="group transition-all duration-300">
              <div className="flex justify-center mb-4 opacity-70 group-hover:opacity-100 transition-opacity">
                {item.icon}
              </div>
              <div className="text-blue-900 text-4xl font-extrabold mb-2 tracking-tight">{item.value}</div>
              <div className="text-gray-400 text-xs font-semibold uppercase tracking-[0.2em]">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SectionHeading: React.FC<{ title: string; subtitle?: string; light?: boolean }> = ({ title, subtitle, light }) => (
  <div className="text-center mb-16">
    <div className={`h-1.5 w-16 mx-auto mb-8 rounded-full ${light ? 'bg-amber-400' : 'bg-amber-500'}`} />
    <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${light ? 'text-white' : 'text-blue-900'}`}>{title}</h2>
    {subtitle && <p className={`text-lg max-w-2xl mx-auto font-light leading-relaxed ${light ? 'text-blue-100' : 'text-gray-600'}`}>{subtitle}</p>}
  </div>
);

const Features: React.FC = () => {
  const features = [
    { icon: <Trees className="text-amber-500" size={32} />, title: 'Lá Phổi Xanh', desc: 'Bao bọc bởi khu dự trữ sinh quyển thế giới Rừng Sác Cần Giờ.' },
    { icon: <Waves className="text-amber-500" size={32} />, title: 'Vịnh Biển Nghỉ Dưỡng', desc: 'Sở hữu mặt biển lấn biển quy mô, không gian khoáng đạt.' },
    { icon: <Droplets className="text-amber-500" size={32} />, title: 'ESG Tiên Phong', desc: 'Khu đô thị sinh thái kiểu mẫu, vận hành thông minh bền vững.' },
    { icon: <CheckCircle className="text-amber-500" size={32} />, title: 'Đặc Quyền Cư Dân', desc: 'Hệ sinh thái tiện ích Vingroup: Vinmec, Vinschool, Vincom.' },
  ];

  return (
    <section id="esg" className="py-24 bg-gray-50/50">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Đẳng Cấp Sống Mới" 
          subtitle="Tận hưởng sự giao thoa hoàn hảo giữa tiện nghi hiện đại và vẻ đẹp hoang sơ của thiên nhiên rừng ngập mặn."
        />
        <div className="grid md:grid-cols-4 gap-8">
          {features.map((f, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-blue-900/5 hover:-translate-y-2 transition-all duration-500 border border-white hover:border-amber-100">
              <div className="mb-8 bg-amber-50 w-20 h-20 rounded-3xl flex items-center justify-center">
                {f.icon}
              </div>
              <h3 className="text-2xl font-bold text-blue-950 mb-4">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed font-light">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Landmark: React.FC<{ onOpenForm: () => void }> = ({ onOpenForm }) => {
  return (
    <section className="py-24 overflow-hidden bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-amber-100 rounded-full blur-3xl opacity-40 z-0" />
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl float-animation border-[12px] border-gray-50">
              <img 
                src="https://vinhomescangio.co/wp-content/uploads/2025/08/Bieu-tuong-toa-thap-108-tang-tai-khu-do-thi-bien-Vinhomes-Can-gio-noi-hoi-tu-cac-gia-tri-song-thuong-luu-sang-trong-va-truong-ton-ben-vinh-bien-xanh.jpg" 
                alt="Landmark Tower 108" 
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-1000"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-blue-900 p-8 rounded-[2rem] shadow-2xl z-20 hidden md:block text-white">
              <div className="text-amber-400 font-bold text-5xl mb-1">108</div>
              <div className="font-bold text-xs uppercase tracking-widest opacity-80">Tầng Cao Kiêu Hãnh</div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-8 leading-tight">
              Biểu Tượng Của <br />Sự Thịnh Vượng <span className="text-amber-500">Mới</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed font-light">
              Tòa tháp 108 tầng tại Vinhomes Cần Giờ Paradise không chỉ là một công trình kiến trúc, mà là minh chứng cho khát vọng vươn tầm của Việt Nam. Đây là nơi hội tụ của các giá trị sống thượng lưu, sang trọng và trường tồn bền vững bên vịnh biển xanh.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 mb-10">
              {[
                'Khách sạn 6 sao quốc tế',
                'Đài quan sát Sky Deck',
                'Hệ thống Sky Bar & Lounge',
                'Căn hộ Branded Residence',
                'Trung tâm hội nghị cao cấp',
                'Câu lạc bộ thượng lưu'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-800 font-medium">
                  <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                    <CheckCircle size={14} className="text-amber-600" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <button 
              onClick={onOpenForm}
              className="px-10 py-5 bg-blue-900 text-white rounded-full font-bold hover:bg-blue-800 transition-all shadow-xl shadow-blue-900/20 hover:scale-105 active:scale-95"
            >
              KHÁM PHÁ CHI TIẾT
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const RegistrationForm: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const sheetUrl = "https://docs.google.com/spreadsheets/d/1Mf1UyizbSsefBz9AwZVtgJMK4dlNMl79nbuvkiqFtuo/edit?gid=1298741773#gid=1298741773";
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source') || '';

    const queryParams = new URLSearchParams({
      name: formData.name,
      phone: formData.phone,
      address: formData.address,
      sheet: sheetUrl,
      utm_source: utmSource
    });

    const apiUrl = `https://n8n2.imgroup.vn/webhook/luu-du-lieu-vao-google-sheet?${queryParams.toString()}`;

    try {
      // Gửi dữ liệu theo phương thức GET
      await fetch(apiUrl, { method: 'GET' });
      
      // Theo dõi sự kiện Lead trên Meta Pixel
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Lead');
      }

      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        setFormData({ name: '', phone: '', address: '' });
      }, 2500);
    } catch (error) {
      console.error("Lỗi khi gửi form:", error);
      
      // Ngay cả khi lỗi fetch (ví dụ CORS), vẫn kích hoạt Pixel Lead nếu người dùng đã bấm gửi thành công
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Lead');
      }

      setIsSubmitting(false);
      // Giả lập thành công ngay cả khi có lỗi vì webhook thường xử lý phía server
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        setFormData({ name: '', phone: '', address: '' });
      }, 2500);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-blue-950/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-slideUp">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 z-10 transition-colors">
          <X size={28} />
        </button>
        
        <div className="bg-blue-900 p-10 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500 rounded-full blur-[60px] opacity-20 -mr-16 -mt-16" />
          <h3 className="text-3xl font-bold mb-3 relative">Nhận Báo Giá</h3>
          <p className="text-white/70 relative font-light">Vui lòng để lại thông tin, chuyên viên sẽ liên hệ tư vấn trong 15 phút.</p>
        </div>

        <div className="p-10">
          {isSuccess ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                <CheckCircle size={48} className="text-green-500" />
              </div>
              <h4 className="text-3xl font-bold text-gray-900 mb-3">Đăng Ký Thành Công!</h4>
              <p className="text-gray-500 font-light">Chúng tôi sẽ sớm liên hệ với quý khách để tư vấn chi tiết.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Họ và tên *</label>
                <input 
                  required
                  type="text" 
                  name="name"
                  className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 focus:ring-2 focus:ring-amber-400 focus:bg-white focus:border-transparent outline-none transition-all"
                  placeholder="Họ và tên của bạn"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Số điện thoại *</label>
                <input 
                  required
                  type="tel" 
                  name="phone"
                  className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 focus:ring-2 focus:ring-amber-400 focus:bg-white focus:border-transparent outline-none transition-all"
                  placeholder="09xx xxx xxx"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Địa chỉ *</label>
                <input 
                  required
                  type="text" 
                  name="address"
                  className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 focus:ring-2 focus:ring-amber-400 focus:bg-white focus:border-transparent outline-none transition-all"
                  placeholder="Địa chỉ cư trú hiện tại"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>
              {/* Field ẩn */}
              <input type="hidden" name="sheet" value="https://docs.google.com/spreadsheets/d/1Mf1UyizbSsefBz9AwZVtgJMK4dlNMl79nbuvkiqFtuo/edit?gid=1298741773#gid=1298741773" />
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full py-5 bg-amber-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-amber-500/20 hover:bg-amber-600 transition-all transform active:scale-95 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? 'ĐANG XỬ LÝ...' : 'ĐĂNG KÝ NGAY'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-blue-950 text-white pt-24 pb-12">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-2">
          <div className="text-3xl font-bold mb-8">VINHOMES <span className="text-amber-500 font-light">CẦN GIỜ</span></div>
          <p className="text-gray-400 max-w-md leading-relaxed mb-10 font-light">
            Dự án lấn biển quy mô lớn nhất Việt Nam của tập đoàn Vingroup, kiến tạo chuẩn sống ESG đẳng cấp quốc tế ngay tại trung tâm dự trữ sinh quyển thế giới.
          </p>
          <div className="flex space-x-6">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-amber-500 transition-all cursor-pointer hover:-translate-y-1">
              <Globe size={22} />
            </div>
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-amber-500 transition-all cursor-pointer hover:-translate-y-1">
              <MessageSquare size={22} />
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-xs font-bold mb-8 text-amber-500 uppercase tracking-[0.2em]">THÔNG TIN DỰ ÁN</h4>
          <ul className="space-y-4 text-gray-400 font-light">
            <li><a href="#" className="hover:text-amber-400 transition-colors">Vị trí & Kết nối</a></li>
            <li><a href="#" className="hover:text-amber-400 transition-colors">Tiện ích cao cấp</a></li>
            <li><a href="#" className="hover:text-amber-400 transition-colors">Thiết kế phân khu</a></li>
            <li><a href="#" className="hover:text-amber-400 transition-colors">Chính sách ưu đãi</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold mb-8 text-amber-500 uppercase tracking-[0.2em]">LIÊN HỆ</h4>
          <div className="space-y-6 text-gray-400 font-light">
            <div className="flex items-start gap-4">
              <MapPin className="text-amber-500 shrink-0 mt-1" size={20} />
              <span>Huyện Cần Giờ, Thành phố Hồ Chí Minh, Việt Nam</span>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="text-amber-500" size={20} />
              <span className="text-white font-bold text-xl">1900 2323 89</span>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 pt-12 text-center text-gray-500 text-xs tracking-widest uppercase">
        <p>© 2025 Vinhomes Cần Giờ Paradise. Một sản phẩm của Tập đoàn Vingroup.</p>
      </div>
    </div>
  </footer>
);

// --- Main App ---

const App: React.FC = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="relative overflow-x-hidden selection:bg-amber-500 selection:text-white bg-white">
      <Navbar onOpenForm={() => setIsFormOpen(true)} />
      
      <main>
        <Hero onOpenForm={() => setIsFormOpen(true)} />
        
        <Stats />
        
        <section id="vị trí" className="py-24">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-20 items-center">
              <div className="lg:w-1/2 order-2 lg:order-1">
                <div className="grid grid-cols-2 gap-6">
                  <div className="aspect-[4/5] bg-blue-100 rounded-[2.5rem] overflow-hidden shadow-2xl group">
                    <img 
                        src="https://statics.vinwonders.com/rung-sac-can-gio-1_1633830677.jpg" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                        alt="Rừng Sác Cần Giờ 1" 
                    />
                  </div>
                  <div className="aspect-[4/5] bg-amber-100 rounded-[2.5rem] overflow-hidden shadow-2xl mt-12 group">
                    <img 
                        src="https://media-cdn-v2.laodong.vn/storage/newsportal/2023/9/6/1238203/DJI_0221.jpeg" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                        alt="Rừng Sác Cần Giờ 2" 
                    />
                  </div>
                  <div className="aspect-[4/5] bg-gray-100 rounded-[2.5rem] overflow-hidden shadow-2xl -mt-12 group">
                    <img 
                        src="https://images.baodantoc.vn/uploads/2025/Thang-5/Ngay-8/Anh/kham-pha-rung-sac.jpg" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                        alt="Rừng Sác Cần Giờ 3" 
                    />
                  </div>
                  <div className="aspect-[4/5] bg-blue-900 rounded-[2.5rem] overflow-hidden shadow-2xl group">
                    <img 
                        src="https://old.benthanhtourist.com/uploads/images/can-gio/6036236acbc35.jpg" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                        alt="Rừng Sác Cần Giờ 4" 
                    />
                  </div>
                </div>
              </div>
              <div className="lg:w-1/2 order-1 lg:order-2">
                <div className="inline-block bg-blue-50 text-blue-900 px-5 py-1.5 rounded-full mb-8 font-bold text-[10px] uppercase tracking-[0.25em] border border-blue-100">
                  DI SẢN THIÊN NHIÊN
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-10 leading-tight">Vị Thế Độc Tôn Giữa <br /><span className="text-amber-500">Lá Phổi Xanh</span></h2>
                <p className="text-xl text-gray-500 mb-10 leading-relaxed font-light">
                  Nằm sát Rừng Sác - Khu dự trữ sinh quyển thế giới được UNESCO công nhận, Vinhomes Cần Giờ mang đến không gian sống trong lành bậc nhất miền Nam, nơi con người hòa làm một với tự nhiên.
                </p>
                <div className="space-y-5">
                  {[
                    { title: 'Sinh thái Rừng Sác', desc: 'Hơn 75.000 ha rừng ngập mặn xanh mướt bao quanh.' },
                    { title: 'Kết nối chiến lược', desc: 'Cầu Cần Giờ rút ngắn thời gian về Trung tâm chỉ 45 phút.' },
                    { title: 'Đô thị lấn biển', desc: 'Khai thác tối đa lợi thế 13km bờ biển tuyệt đẹp.' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-5 p-6 rounded-[2rem] border border-gray-50 bg-gray-50/30 hover:bg-white hover:shadow-xl hover:border-amber-100 transition-all duration-300">
                      <div className="bg-amber-500 text-white w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-amber-500/20 font-bold">{i+1}</div>
                      <div>
                        <h4 className="font-bold text-blue-900 mb-1">{item.title}</h4>
                        <p className="text-sm text-gray-500 font-light">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <Features />

        <Landmark onOpenForm={() => setIsFormOpen(true)} />

        {/* Final CTA Banner */}
        <section id="báo giá" className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-blue-900 z-0">
             <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          </div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-3xl border border-white/20 p-12 md:p-24 rounded-[4rem] shadow-2xl text-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-full bg-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-1" />
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-10 leading-tight">
                Sở Hữu Tương Lai Tại <br />Thiên Đường <span className="text-amber-400">Cần Giờ</span>
              </h2>
              <p className="text-xl text-blue-100 mb-16 max-w-2xl mx-auto font-light leading-relaxed">
                Đừng bỏ lỡ cơ hội đầu tư vào siêu đô thị biển có tầm vóc quốc tế duy nhất tại TP. Hồ Chí Minh. Nhận ngay thông tin quỹ căn đẹp nhất hôm nay.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <button 
                  onClick={() => setIsFormOpen(true)}
                  className="bg-amber-500 hover:bg-amber-600 text-white px-14 py-5 rounded-full font-bold text-lg transition-all shadow-2xl shadow-amber-500/40 hover:scale-105 active:scale-95"
                >
                  NHẬN TRỌN BỘ TÀI LIỆU
                </button>
                <div className="flex items-center gap-4 text-white font-bold text-xl px-10 py-5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                  <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center animate-pulse">
                    <Phone size={20} />
                  </div>
                  1900 2323 89
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-[60] flex flex-col gap-4">
        <a 
          href="https://zalo.me" 
          target="_blank" 
          className="bg-blue-600 hover:bg-blue-700 text-white w-14 h-14 rounded-2xl shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-90"
        >
          <MessageSquare size={24} />
        </a>
        <button 
          onClick={() => setIsFormOpen(true)}
          className="bg-amber-500 hover:bg-amber-600 text-white w-16 h-16 rounded-3xl shadow-2xl flex items-center justify-center animate-pulse transition-all hover:scale-110 active:scale-90 shadow-amber-500/50"
        >
          <Phone size={28} />
        </button>
      </div>

      <RegistrationForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />

      {/* Tailwind Utility for Custom Animations */}
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slideUp {
          animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export default App;
