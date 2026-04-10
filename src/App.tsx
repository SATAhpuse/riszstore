/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Fingerprint, 
  ShieldCheck, 
  Zap, 
  Download, 
  Headphones, 
  Star, 
  Users, 
  Clock, 
  CheckCircle2, 
  X, 
  MessageSquare, 
  Send,
  Instagram,
  MessageCircle,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Bot,
  Copy,
  Check
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';

// --- Types ---
interface Product {
  id: string;
  name: string;
  price: string;
  features: string[];
  color: string;
}

const PRODUCTS: Product[] = [
  {
    id: 'lite',
    name: 'XitData LITE',
    price: 'Rp. 30.000',
    features: ['Aim Assist 20%', 'Aimbot 12%', 'Recoil Reduce 7%'],
    color: 'from-purple-900/50 to-purple-800/30'
  },
  {
    id: 'prime',
    name: 'XitData PRIME',
    price: 'Rp. 50.000',
    features: ['Aim Assist 32%', 'Aimbot 26%', 'Recoil Reduce 18%'],
    color: 'from-purple-700/50 to-purple-600/30'
  },
  {
    id: 'xeira',
    name: 'XitData XEIRA',
    price: 'Rp. 80.000',
    features: [
      'Aim Assist 58%', 
      'Aimbot 45%', 
      'Recoil Reduce 40%', 
      'Optimizer Device', 
      'Responsive Touchscreen', 
      'Full Sensitivity Pack', 
      'AI Aim Assistant'
    ],
    color: 'from-fuchsia-600/50 to-purple-600/30'
  }
];

const FEATURES = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-purple-400" />,
    title: 'Teknologi Bypass Premium',
    desc: 'Bypass ini berfungsi agar file tidak dapat terdeteksi oleh sistem garena dan siapapun itu, serta memperkuat keamanan akun anda.'
  },
  {
    icon: <Zap className="w-8 h-8 text-purple-400" />,
    title: 'Auto Delete Trace',
    desc: 'Berfungsi untuk menghapus jejak setelah bermain free fire otomatis tanpa ada satupun yang tertinggal sehingga mustahil untuk terkena ban.'
  },
  {
    icon: <Download className="w-8 h-8 text-purple-400" />,
    title: 'Easy to Install',
    desc: 'Sangat mudah di pasang dan orang awam pun bisa memasang tanpa adanya kebingungan tetapi sulit untuk di deteksi sistem anti cheat garena.'
  },
  {
    icon: <Headphones className="w-8 h-8 text-purple-400" />,
    title: '24/7 Support',
    desc: 'Di bantu oleh team support professional yang aktif 24/7, dan di respon kurang dari semenit.'
  }
];

const TESTIMONIALS = [
  { name: 'Andi FF', comment: 'Gila sih, aim jadi nempel banget! Langsung naik rank.', rating: 5 },
  { name: 'Budi Gaming', comment: 'Aman banget udah pake 1 bulan no ban. Recommended!', rating: 5 },
  { name: 'Sultan FF', comment: 'Xeira emang beda, device jadi enteng banget.', rating: 5 },
  { name: 'Rizky Pro', comment: 'Supportnya ramah banget, dibantuin sampe bisa.', rating: 5 },
  { name: 'FF Lover', comment: 'Worth it banget harganya dibanding cheat lain.', rating: 5 }
];

const FAQ_DATA = [
  {
    q: "Apa itu Riszx Project?",
    a: "Riszx Project adalah penyedia file optimasi gameplay Free Fire yang dirancang untuk meningkatkan akurasi aim dan performa device secara legal dan aman."
  },
  {
    q: "Apakah akun saya aman dari ban?",
    a: "Ya, kami menggunakan teknologi Bypass Premium dan Auto Delete Trace yang memastikan file tidak terdeteksi oleh sistem anti-cheat Garena."
  },
  {
    q: "Bagaimana cara mendapatkan file setelah membayar?",
    a: "Setelah konfirmasi pembayaran via WhatsApp, admin akan mengirimkan link download beserta panduan instalasi lengkap."
  },
  {
    q: "Apakah bisa digunakan di semua jenis HP?",
    a: "Ya, file kami dioptimalkan untuk berbagai jenis perangkat Android dan iOS, dari spek rendah hingga tinggi."
  },
  {
    q: "Apakah ada garansi jika tidak bekerja?",
    a: "Kami memberikan support 24/7 untuk membantu instalasi. Jika file benar-benar tidak kompatibel dengan device Anda, kami menyediakan opsi solusi alternatif."
  }
];

// --- Components ---

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    if (isScanning) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(onComplete, 500);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isScanning, onComplete]);

  return (
    <div className="fixed inset-0 bg-zinc-950 flex flex-col items-center justify-center z-50 overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>
      
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative flex flex-col items-center"
      >
        <div className="text-purple-500 mb-8 font-mono text-xl tracking-widest animate-pulse">
          SYSTEM AUTHENTICATION
        </div>

        <motion.div
          onMouseDown={() => setIsScanning(true)}
          onMouseUp={() => setIsScanning(false)}
          onTouchStart={() => setIsScanning(true)}
          onTouchEnd={() => setIsScanning(false)}
          className="relative cursor-pointer group"
        >
          <div className="absolute -inset-4 bg-purple-500/20 blur-xl rounded-full group-hover:bg-purple-500/40 transition-all duration-500"></div>
          <div className="relative w-32 h-32 border-2 border-purple-500/30 rounded-2xl flex items-center justify-center bg-zinc-900/50 backdrop-blur-sm overflow-hidden">
            <Fingerprint className={`w-20 h-20 transition-colors duration-300 ${isScanning ? 'text-purple-400' : 'text-purple-900'}`} />
            
            {isScanning && (
              <motion.div 
                initial={{ y: -60 }}
                animate={{ y: 60 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute w-full h-1 bg-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.8)]"
              />
            )}
          </div>
        </motion.div>

        <div className="mt-8 w-64 h-1 bg-zinc-900 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-purple-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="mt-4 font-mono text-purple-500/60 text-sm">
          {isScanning ? `SCANNING... ${progress}%` : 'HOLD TO SCAN FINGERPRINT'}
        </div>
      </motion.div>
    </div>
  );
};

const PaymentModal = ({ product, onClose }: { product: Product | null; onClose: () => void }) => {
  const [copied, setCopied] = useState(false);
  if (!product) return null;

  const handleConfirm = () => {
    const message = `Halo Riszx Project, saya ingin mengirim bukti pembayaran untuk produk ${product.name} seharga ${product.price}.`;
    window.open(`https://wa.me/62881027334067?text=${encodeURIComponent(message)}`, '_blank');
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText('0881027334067');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-zinc-900 border border-purple-500/30 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl shadow-purple-500/10"
      >
        <div className="p-6 border-b border-purple-500/20 flex justify-between items-center bg-purple-500/5">
          <div>
            <h3 className="text-xl font-bold text-white">Checkout Pembayaran</h3>
            <p className="text-purple-400 text-sm font-mono">{product.name}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-6 h-6 text-zinc-400" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto scrollbar-thin scrollbar-thumb-purple-500/20">
          {/* QRIS Section */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-fuchsia-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-white p-2 rounded-2xl flex flex-col items-center shadow-xl overflow-hidden">
              <img 
                src="https://raw.githubusercontent.com/risz-xn/risz-xn.github.io/main/qris.jpg" 
                alt="QRIS RISZX PROJECT" 
                className="w-full h-auto object-contain rounded-xl"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=ID1025423623095";
                }}
              />
            </div>
          </div>

          {/* Manual Payment Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 px-1">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-purple-500/20"></div>
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-[0.2em]">Manual Transfer</span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-purple-500/20"></div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="bg-zinc-800/40 border border-white/5 p-3 rounded-xl flex flex-col items-center justify-center gap-2 hover:bg-zinc-800/60 transition-colors group/item">
                <div className="h-8 flex items-center justify-center">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/7/72/Logo_dana_blue.svg" alt="DANA" className="h-5 w-auto object-contain brightness-125" referrerPolicy="no-referrer" />
                </div>
                <span className="text-[8px] font-mono text-zinc-500">DANA</span>
              </div>
              <div className="bg-zinc-800/40 border border-white/5 p-3 rounded-xl flex flex-col items-center justify-center gap-2 hover:bg-zinc-800/60 transition-colors group/item">
                <div className="h-8 flex items-center justify-center">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/f/fe/ShopeePay.svg" alt="ShopeePay" className="h-5 w-auto object-contain brightness-125" referrerPolicy="no-referrer" />
                </div>
                <span className="text-[8px] font-mono text-zinc-500">SHOPEEPAY</span>
              </div>
              <div className="bg-zinc-800/40 border border-white/5 p-3 rounded-xl flex flex-col items-center justify-center gap-2 hover:bg-zinc-800/60 transition-colors group/item">
                <div className="h-8 flex items-center justify-center">
                  <div className="flex flex-col items-center">
                    <div className="text-[10px] font-black text-white leading-none">BANK</div>
                    <div className="text-[8px] font-mono text-purple-500 leading-none mt-0.5">TRANSFER</div>
                  </div>
                </div>
                <span className="text-[8px] font-mono text-zinc-500">MANUAL</span>
              </div>
            </div>
            
            <div className="relative group/copy">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 to-fuchsia-500/20 rounded-2xl blur opacity-0 group-hover/copy:opacity-100 transition duration-500"></div>
              <div className="relative bg-zinc-800/80 border border-purple-500/20 p-4 rounded-2xl flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-1">Nomor Tujuan</span>
                  <span className="text-white text-lg font-bold font-mono tracking-wider">0881027334067</span>
                </div>
                <button 
                  onClick={copyToClipboard}
                  className="relative overflow-hidden p-3 bg-purple-500/10 hover:bg-purple-500/20 rounded-xl transition-all text-purple-400 flex items-center gap-2 group/btn"
                >
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.div
                        key="check"
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0 }}
                      >
                        <Check className="w-5 h-5" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="copy"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                      >
                        <Copy className="w-5 h-5" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <div className="bg-zinc-900/50 border border-white/5 p-4 rounded-2xl">
              <div className="flex justify-between items-center mb-4">
                <span className="text-zinc-400 text-sm">Total Tagihan</span>
                <span className="text-2xl font-black text-white">{product.price}</span>
              </div>
              <div className="space-y-2">
                {[
                  "Screenshot bukti transfer",
                  "Pastikan nominal sesuai",
                  "Konfirmasi via WhatsApp"
                ].map((text, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[11px] text-zinc-500">
                    <div className="w-1 h-1 bg-purple-500 rounded-full"></div>
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={handleConfirm}
            className="w-full py-5 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-black rounded-2xl transition-all shadow-xl shadow-purple-600/20 flex items-center justify-center gap-3 group active:scale-[0.98]"
          >
            <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            KONFIRMASI PEMBAYARAN
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const AIAssistant = ({ onClose }: { onClose: () => void }) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string }[]>([
    { role: 'ai', content: 'Halo! Saya asisten AI Riszx Project. Ada yang bisa saya bantu mengenai produk kami?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: {
          systemInstruction: `Anda adalah asisten AI untuk RISZX PROJECT. 
          Riszx Project adalah file optimasi aim untuk Free Fire (Aim Assist, Aimbot, Recoil Reduce).
          Produk: 
          - LITE (30rb): Aim Assist 20%, Aimbot 12%, Recoil 7%.
          - PRIME (50rb): Aim Assist 32%, Aimbot 26%, Recoil 18%.
          - XEIRA (80rb): Aim Assist 58%, Aimbot 45%, Recoil 40%, Optimizer, Responsive, AI Assistant.
          Fitur: Bypass Premium, Auto Delete Trace, Easy Install, 24/7 Support.
          Kontak: WA 62881027334067, IG/TikTok: risz_xn.
          Jawablah dengan gaya hacker yang keren namun ramah dan profesional. Gunakan Bahasa Indonesia.`
        }
      });

      setMessages(prev => [...prev, { role: 'ai', content: response.text || 'Maaf, saya sedang mengalami gangguan koneksi.' }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', content: 'Terjadi kesalahan sistem. Silakan coba lagi nanti.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      className="fixed bottom-24 right-6 z-50 w-full max-w-[350px] h-[500px] bg-zinc-900 border border-purple-500/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
    >
      <div className="p-4 border-b border-purple-500/20 bg-purple-500/10 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-white text-sm">RISZX AI ASSISTANT</span>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full">
          <X className="w-5 h-5 text-zinc-400" />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-purple-500/20">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
              msg.role === 'user' 
                ? 'bg-purple-600 text-white rounded-tr-none' 
                : 'bg-zinc-800 text-zinc-200 rounded-tl-none border border-purple-500/10'
            }`}>
              <ReactMarkdown>{msg.content}</ReactMarkdown>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-zinc-800 p-3 rounded-2xl rounded-tl-none border border-purple-500/10 flex gap-1">
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-purple-500/20 bg-zinc-900/50">
        <div className="relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Tanyakan sesuatu..."
            className="w-full bg-zinc-800 border border-purple-500/20 rounded-xl py-3 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-purple-500/50 transition-all"
          />
          <button 
            onClick={handleSend}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-purple-500 hover:text-purple-400 transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showChat, setShowChat] = useState(false);

  const getScrollReveal = (delay = 0) => ({
    initial: { opacity: 0, y: 30, filter: "blur(10px)" },
    whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
    viewport: { once: false, amount: 0.2 },
    transition: { duration: 0.8, delay }
  });

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-purple-500/30 selection:text-purple-200 font-sans overflow-x-hidden">
      {/* Background Grid & Glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-fuchsia-600/5 blur-[120px] rounded-full"></div>
      </div>

      {/* Header / Hero */}
      <header className="relative pt-20 pb-16 px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-block px-4 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono mb-6 tracking-widest"
        >
          ESTABLISHED 2024
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-2"
        >
          RISZX <span className="text-purple-500">PROJECT</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-2xl md:text-3xl font-mono text-purple-400/80 tracking-[0.3em] mb-12"
        >
          SEASON 1
        </motion.p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          {[
            { label: 'ACTIVE USERS', value: '1K+', icon: <Users className="w-5 h-5" /> },
            { label: 'RATING', value: '4.9/5', icon: <Star className="w-5 h-5" /> },
            { label: 'SUPPORT', value: '24/7', icon: <Clock className="w-5 h-5" /> }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="flex flex-col items-center p-4 rounded-2xl bg-zinc-900/50 border border-white/5 backdrop-blur-sm min-w-[140px]"
            >
              <div className="text-purple-500 mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-[10px] font-mono text-zinc-500 tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </header>

      {/* Intro Section */}
      <section className="relative py-24 px-6 z-10 max-w-4xl mx-auto">
        <motion.div {...getScrollReveal()} className="text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold text-white">Apa itu Riszx Project?</h2>
          <p className="text-zinc-400 text-lg leading-relaxed">
            Riszx project adalah sebuah file yang membantu anda untuk mengoptimalkan aim anda menjadi lebih padat dan gampang untuk mendapatkan headshot di free fire serta pengalaman bermain yang lebih mudah tanpa adanya resiko kehilangan akun, dan <span className="text-purple-400 font-bold">100% legal</span>.
          </p>
          <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5">
              <CheckCircle2 className="text-purple-500 mb-4" />
              <h4 className="text-white font-bold mb-2">Optimasi Aim</h4>
              <p className="text-zinc-500 text-sm">Meningkatkan akurasi tembakan secara signifikan dengan algoritma cerdas.</p>
            </div>
            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5">
              <CheckCircle2 className="text-purple-500 mb-4" />
              <h4 className="text-white font-bold mb-2">Anti-Ban System</h4>
              <p className="text-zinc-500 text-sm">Sistem keamanan berlapis yang menjamin akun Anda tetap aman dari deteksi.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* How to Buy Section */}
      <section className="relative py-24 px-6 z-10 bg-purple-600/5">
        <div className="max-w-6xl mx-auto">
          <motion.div {...getScrollReveal()} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Cara Membeli</h2>
            <p className="text-zinc-500">Ikuti langkah mudah berikut untuk mendapatkan akses Riszx Project.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Pilih Paket", desc: "Pilih paket yang sesuai dengan kebutuhan gaming Anda." },
              { step: "02", title: "Klik Beli", desc: "Tekan tombol 'Beli Sekarang' pada paket pilihan Anda." },
              { step: "03", title: "Bayar", desc: "Scan QRIS atau transfer manual ke DANA/ShopeePay." },
              { step: "04", title: "Konfirmasi", desc: "Kirim bukti pembayaran ke WhatsApp admin kami." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                {...getScrollReveal(i * 0.1)}
                className="relative p-8 rounded-3xl bg-zinc-900/50 border border-white/5 flex flex-col items-center text-center group"
              >
                <div className="text-4xl font-black text-purple-500/20 absolute top-4 right-6 group-hover:text-purple-500/40 transition-colors">
                  {item.step}
                </div>
                <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500 font-bold mb-6 border border-purple-500/20">
                  {i + 1}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-zinc-500 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-6 z-10 bg-zinc-900/30">
        <div className="max-w-6xl mx-auto">
          <motion.div {...getScrollReveal()} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Kenapa Harus Riszx?</h2>
            <p className="text-zinc-500">Keunggulan teknologi kami yang tidak dimiliki kompetitor lain.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((feature, i) => (
              <motion.div 
                key={i}
                {...getScrollReveal(i * 0.1)}
                className="p-8 rounded-3xl bg-zinc-900/80 border border-white/5 hover:border-purple-500/30 transition-all group"
              >
                <div className="mb-6 p-4 rounded-2xl bg-purple-500/10 inline-block group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="relative py-24 px-6 z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div {...getScrollReveal()} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Pilih Paket Anda</h2>
            <p className="text-zinc-500">Tingkatkan performa Anda sesuai kebutuhan.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCTS.map((product, i) => (
              <motion.div 
                key={i}
                {...getScrollReveal(i * 0.1)}
                className={`relative p-8 rounded-[2.5rem] bg-gradient-to-b ${product.color} border border-white/10 flex flex-col h-full group overflow-hidden`}
              >
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Sparkles className="w-12 h-12 text-white" />
                </div>
                
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
                  <div className="text-4xl font-black text-white">{product.price}</div>
                </div>

                <ul className="space-y-4 mb-12 flex-1">
                  {product.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-zinc-300 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => setSelectedProduct(product)}
                  className="w-full py-4 bg-white text-zinc-950 font-bold rounded-2xl hover:bg-purple-400 hover:text-white transition-all flex items-center justify-center gap-2 group/btn"
                >
                  Beli Sekarang
                  <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-24 px-6 z-10 bg-zinc-900/30 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <motion.div {...getScrollReveal()} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Testimoni User</h2>
            <p className="text-zinc-500">Apa kata mereka yang sudah menggunakan Riszx Project.</p>
          </motion.div>

          <div className="flex gap-6 animate-scroll-x">
            {/* Double the array for infinite scroll effect */}
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
              <motion.div 
                key={i}
                className="min-w-[300px] p-6 rounded-2xl bg-zinc-900 border border-white/5"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-purple-500 text-purple-500" />
                  ))}
                </div>
                <p className="text-zinc-300 text-sm italic mb-4">"{t.comment}"</p>
                <div className="font-bold text-white text-sm">— {t.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-24 px-6 z-10">
        <div className="max-w-3xl mx-auto">
          <motion.div {...getScrollReveal()} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">FAQ</h2>
            <p className="text-zinc-500">Pertanyaan yang sering diajukan mengenai Riszx Project.</p>
          </motion.div>

          <div className="space-y-4">
            {FAQ_DATA.map((faq, i) => (
              <motion.div 
                key={i}
                {...getScrollReveal(i * 0.1)}
                className="rounded-2xl bg-zinc-900/50 border border-white/5 overflow-hidden"
              >
                <details className="group">
                  <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                    <span className="text-white font-bold">{faq.q}</span>
                    <ChevronDown className="w-5 h-5 text-purple-500 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="px-6 pb-6 text-zinc-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                    {faq.a}
                  </div>
                </details>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="relative py-24 px-6 z-10 text-center">
        <motion.div {...getScrollReveal()} className="max-w-4xl mx-auto space-y-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white">Follow Riszx Media</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { name: 'TikTok', icon: <MessageSquare className="w-6 h-6" />, link: 'https://tiktok.com/@risz_xn', color: 'hover:bg-zinc-800' },
              { name: 'Instagram', icon: <Instagram className="w-6 h-6" />, link: 'https://instagram.com/risz_xn', color: 'hover:bg-pink-600/20' },
              { name: 'WhatsApp', icon: <MessageCircle className="w-6 h-6" />, link: 'https://wa.me/62881027334067', color: 'hover:bg-green-600/20' }
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-3 px-8 py-4 rounded-2xl bg-zinc-900 border border-white/5 transition-all ${social.color}`}
              >
                {social.icon}
                <span className="font-bold">{social.name}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-6 z-10 border-t border-white/5 text-center">
        <p className="text-zinc-600 text-sm font-mono">
          © 2024 RISZX PROJECT. ALL RIGHTS RESERVED. <br />
          <span className="text-purple-900/50">HACKER THEME V1.0</span>
        </p>
      </footer>

      {/* Floating AI Toggle */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowChat(!showChat)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-purple-600 text-white rounded-full shadow-lg shadow-purple-600/40 flex items-center justify-center group"
      >
        {showChat ? <X className="w-6 h-6" /> : <Bot className="w-6 h-6 group-hover:animate-pulse" />}
      </motion.button>

      {/* Modals */}
      <AnimatePresence>
        {selectedProduct && (
          <PaymentModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
          />
        )}
        {showChat && (
          <AIAssistant onClose={() => setShowChat(false)} />
        )}
      </AnimatePresence>

      <style>{`
        @keyframes scroll-x {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll-x {
          animation: scroll-x 30s linear infinite;
        }
        .animate-scroll-x:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
