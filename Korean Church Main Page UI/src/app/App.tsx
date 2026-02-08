import { Search, Menu, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { motion } from 'motion/react';

export default function App() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
    viewport: { once: true, margin: "-100px" }
  };

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif' }}>
      {/* Header */}
      <header className="h-16 border-b border-gray-100 px-8 flex items-center justify-between sticky top-0 bg-white z-50">
        <div className="text-xl font-semibold text-gray-900">은혜교회</div>
        
        <nav className="hidden lg:flex gap-10 text-[15px] text-gray-700">
          <a href="#" className="hover:text-gray-900 transition">교회소개</a>
          <a href="#" className="hover:text-gray-900 transition">예배안내</a>
          <a href="#" className="hover:text-gray-900 transition">설교</a>
          <a href="#" className="hover:text-gray-900 transition">사역</a>
          <a href="#" className="hover:text-gray-900 transition">다음세대</a>
          <a href="#" className="hover:text-gray-900 transition">소식</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-50 rounded-lg transition">
            <Search className="w-5 h-5 text-gray-700" />
          </button>
          <button className="p-2 hover:bg-gray-50 rounded-lg transition lg:hidden">
            <Menu className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black">
          <img
            src="https://images.unsplash.com/photo-1682263557065-192c50c79d30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3JzaGlwJTIwY2h1cmNoJTIwcGVvcGxlJTIwcHJheWluZ3xlbnwxfHx8fDE3NzA1NTg0ODF8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Worship"
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-6xl md:text-7xl lg:text-8xl mb-6" style={{ fontFamily: 'Georgia, serif', fontWeight: 500 }}>
            Welcome to Church
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-gray-200 tracking-wide">
            말씀과 예배로 세상을 섬기는 공동체
          </p>
        </div>
      </section>

      {/* 비대칭 그리드 섹션 (설교 / 사역) */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* 왼쪽: 설교 */}
          <motion.div {...fadeInUp} className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
                설교 말씀
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                하나님의 말씀을 삶 속에서 듣고 살아냅니다.
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-gray-900 hover:gap-4 transition-all">
                설교 더보기 <ArrowRight className="w-5 h-5" />
              </a>
            </div>
            
            <div className="space-y-4">
              <div className="aspect-[4/3] overflow-hidden rounded-sm">
                <img
                  src="https://images.unsplash.com/photo-1605238721408-3876d8fd3942?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcGVuJTIwYmlibGUlMjBsaWdodCUyMHdpbmRvd3xlbnwxfHx8fDE3NzA1NTg0ODN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Bible"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[4/3] overflow-hidden rounded-sm">
                  <img
                    src="https://images.unsplash.com/photo-1750688468246-4679eaea864b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbXB0eSUyMGNodXJjaCUyMGludGVyaW9yJTIwc3VubGlnaHR8ZW58MXx8fHwxNzcwNTU4NDgxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Church interior"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-sm">
                  <img
                    src="https://images.unsplash.com/photo-1706486540611-3b4221f1c3ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJtJTIwaW50ZXJpb3IlMjBzaGFkb3clMjB3YWxsfGVufDF8fHx8MTc3MDU1ODQ4M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Interior shadow"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* 오른쪽: 사역 */}
          <motion.div {...fadeInUp} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="aspect-[3/4] overflow-hidden rounded-sm">
                <img
                  src="https://images.unsplash.com/photo-1765309541707-4b2bf887e1ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjaHVyY2glMjBidWlsZGluZyUyMGV4dGVyaW9yfGVufDF8fHx8MTc3MDQ1MjYxNnww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Church exterior"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="aspect-[3/4] overflow-hidden rounded-sm">
                <img
                  src="https://images.unsplash.com/photo-1594295828534-283d0d5f8e68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYnJpZ2h0JTIwaW50ZXJpb3IlMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzcwNTU4NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Modern architecture"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-8 rounded-sm">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  선교 사역
                </h3>
                <p className="text-gray-600">
                  복음으로 세상을 섬깁니다.
                </p>
              </div>
              <div className="bg-gray-50 p-8 rounded-sm">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  지역 섬김
                </h3>
                <p className="text-gray-600">
                  이웃과 함께하는 교회
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 풀스크린 배너 섹션 */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-black">
          <img
            src="https://images.unsplash.com/photo-1611655906612-a06e250203fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHN1bnJpc2V8ZW58MXx8fHwxNzcwNTQ2OTY2fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Nature landscape"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <motion.div {...fadeInUp} className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12 w-full">
          <div className="ml-auto max-w-2xl text-white text-right">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
              일상 속에서 만나는<br />하나님
            </h2>
            <p className="text-lg md:text-xl text-gray-200 mb-8">
              삶의 자리에서 예배가 이어지는 공동체를 꿈꿉니다.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-white border-b border-white hover:gap-4 transition-all">
              교회 비전 보기 <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* 2단 카드 섹션 (교회 소식) */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 py-20 md:py-32">
        <motion.div {...fadeInUp} className="mb-12">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900">
            Church News
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* 카드 1 */}
          <motion.div {...fadeInUp} className="group">
            <div className="aspect-[4/3] overflow-hidden rounded-sm mb-6">
              <img
                src="https://images.unsplash.com/photo-1766611581020-5698e9c9ba9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMG5hdHVyZSUyMHNjZW5lcnklMjBza3l8ZW58MXx8fHwxNzcwNTU4NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Event"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-3">
              2026년 신년 말씀 집회
            </h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              새해를 말씀으로 시작하는 은혜의 시간에 초대합니다.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-gray-900 hover:gap-4 transition-all">
              자세히 보기 <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>

          {/* 카드 2 */}
          <motion.div {...fadeInUp} className="group">
            <div className="aspect-[4/3] overflow-hidden rounded-sm mb-6">
              <img
                src="https://images.unsplash.com/photo-1750688468246-4679eaea864b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbXB0eSUyMGNodXJjaCUyMGludGVyaW9yJTIwc3VubGlnaHR8ZW58MXx8fHwxNzcwNTU4NDgxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Retreat"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-3">
              봄맞이 전교인 수련회
            </h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              말씀과 교제로 하나 되는 공동체의 시간
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-gray-900 hover:gap-4 transition-all">
              자세히 보기 <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* 비대칭 레이아웃 섹션 (다음세대) */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* 왼쪽: 큰 이미지 */}
          <motion.div {...fadeInUp} className="lg:col-span-2">
            <div className="aspect-[3/4] overflow-hidden rounded-sm mb-6">
              <img
                src="https://images.unsplash.com/photo-1706486540611-3b4221f1c3ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJtJTIwaW50ZXJpb3IlMjBzaGFkb3clMjB3YWxsfGVufDF8fHx8MTc3MDU1ODQ4M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Community"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <h3 className="text-3xl font-semibold text-gray-900">
              함께 자라는 공동체
            </h3>
          </motion.div>

          {/* 오른쪽: 컨텐츠 */}
          <motion.div {...fadeInUp} className="lg:col-span-3 space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-6">
                다음세대를 세우는 교회
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                아이부터 청년까지, 믿음의 다음 세대를 세워갑니다.
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-gray-900 hover:gap-4 transition-all">
                다음세대 사역 보기 <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[4/3] overflow-hidden rounded-sm">
                <img
                  src="https://images.unsplash.com/photo-1594295828534-283d0d5f8e68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYnJpZ2h0JTIwaW50ZXJpb3IlMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzcwNTU4NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Youth ministry"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-sm">
                <img
                  src="https://images.unsplash.com/photo-1765309541707-4b2bf887e1ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjaHVyY2glMjBidWlsZGluZyUyMGV4dGVyaW9yfGVufDF8fHx8MTc3MDQ1MjYxNnww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Children ministry"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 하단 어두운 배너 2개 */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* 배너 1 */}
          <motion.div {...fadeInUp} className="relative h-80 overflow-hidden rounded-sm group">
            <div className="absolute inset-0 bg-black">
              <img
                src="https://images.unsplash.com/photo-1605238721408-3876d8fd3942?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcGVuJTIwYmlibGUlMjBsaWdodCUyMHdpbmRvd3xlbnwxfHx8fDE3NzA1NTg0ODN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="First visit"
                className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-end p-10">
              <h3 className="text-3xl font-semibold text-white mb-3">
                처음 오셨나요?
              </h3>
              <p className="text-gray-200 mb-6">
                은혜교회를 처음 방문하신 분들을 환영합니다.
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-white border-b border-white hover:gap-4 transition-all self-start">
                처음 오신 분 안내 <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* 배너 2 */}
          <motion.div {...fadeInUp} className="relative h-80 overflow-hidden rounded-sm group">
            <div className="absolute inset-0 bg-black">
              <img
                src="https://images.unsplash.com/photo-1766611581020-5698e9c9ba9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMG5hdHVyZSUyMHNjZW5lcnklMjBza3l8ZW58MXx8fHwxNzcwNTU4NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Prayer request"
                className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-end p-10">
              <h3 className="text-3xl font-semibold text-white mb-3">
                함께 기도해주세요
              </h3>
              <p className="text-gray-200 mb-6">
                기도 제목을 나누고 함께 중보합니다.
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-white border-b border-white hover:gap-4 transition-all self-start">
                기도 요청하기 <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#FAFAFA] py-16 md:py-20">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
            {/* 컬럼 1 */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                은혜교회
              </h3>
              <p className="text-gray-600">
                하나님의 사랑으로 세상을 섬기는 교회
              </p>
            </div>

            {/* 컬럼 2 */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">
                예배 안내
              </h4>
              <div className="space-y-2 text-gray-600">
                <p>주일예배 | 오전 11시</p>
                <p>수요예배 | 오후 7시 30분</p>
              </div>
            </div>

            {/* 컬럼 3 */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">
                연락처
              </h4>
              <div className="space-y-2 text-gray-600">
                <p>서울시 강남구 테헤란로 123</p>
                <p>02-000-0000</p>
              </div>
            </div>

            {/* 컬럼 4 */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">
                바로가기
              </h4>
              <div className="space-y-2">
                <a href="#" className="block text-gray-600 hover:text-gray-900 transition">교회소개</a>
                <a href="#" className="block text-gray-600 hover:text-gray-900 transition">설교</a>
                <a href="#" className="block text-gray-600 hover:text-gray-900 transition">사역</a>
                <a href="#" className="block text-gray-600 hover:text-gray-900 transition">다음세대</a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
            © 2026 은혜교회. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}