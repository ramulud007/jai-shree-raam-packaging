import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

interface Message {
  id: string;
  from: 'bot' | 'user';
  text: string;
  timestamp: Date;
}

const WHATSAPP_NUMBER = '+919876543210';

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`;

const botResponses: { keywords: string[]; response: string }[] = [
  {
    keywords: ['hello', 'hi', 'hey', 'namaste', 'good morning', 'good evening'],
    response:
      'Namaste! Welcome to JAI SHREE RAAM Packaging Service. How can I assist you today? You can ask me about our services, pricing, booking, or contact details.',
  },
  {
    keywords: ['price', 'pricing', 'cost', 'rate', 'how much', 'charges'],
    response:
      'Our pricing varies based on the type of packaging, quantity, and customization required. For hotel packaging it starts from ₹5/piece, gift boxes from ₹20/piece. For an accurate quote, please call us at +91 98765 43210 or use our booking form.',
  },
  {
    keywords: ['book', 'booking', 'order', 'place order', 'enquiry', 'inquiry'],
    response:
      'You can book our services by clicking the "Book Now" button on our website, or WhatsApp us at +91 98765 43210. Please share your requirements, quantity and delivery timeline for a quick response!',
  },
  {
    keywords: ['hotel', 'restaurant', 'food packaging', 'hotel packaging'],
    response:
      'We offer premium hotel and restaurant food packaging including takeaway boxes, containers, bags, and custom branded packaging. All materials are food-grade and safe. We serve hotels, restaurants, and cloud kitchens.',
  },
  {
    keywords: ['gift', 'gift box', 'gift packaging', 'gift wrap', 'wedding', 'festival', 'diwali'],
    response:
      'Our gift packaging services include luxury gift boxes, ribbon wrapping, custom inserts, and branded packaging for weddings, festivals, corporate gifts, and special occasions. Minimum order 50 pieces.',
  },
  {
    keywords: ['flex', 'banner', 'design', 'branding', 'flex design', 'printing'],
    response:
      'We provide creative flex designing and printing services for banners, hoardings, branding materials, and packaging labels. We offer high-resolution printing with UV-resistant inks.',
  },
  {
    keywords: ['premium', 'luxury', 'high end', 'quality'],
    response:
      'Our premium packaging line uses the finest materials including rigid board, velvet lining, gold foiling, and custom embossing. Perfect for jewellery, electronics, cosmetics, and luxury brands.',
  },
  {
    keywords: ['child', 'kids', 'children', 'baby', 'child packaging'],
    response:
      'Our child food packaging uses 100% food-safe, BPA-free materials with fun, colourful designs. Perfect for kids meal boxes, snack packaging, and children\'s food brands.',
  },
  {
    keywords: ['contact', 'phone', 'number', 'call', 'reach', 'email'],
    response:
      'You can reach us at:\nPhone: +91 98765 43210\nEmail: info@jaishreeram.com\nAddress: Mumbai, Maharashtra\n\nOr simply WhatsApp us for the fastest response!',
  },
  {
    keywords: ['location', 'address', 'where', 'mumbai', 'office'],
    response:
      'We are located in Mumbai, Maharashtra, India. We serve clients across Mumbai and surrounding areas. For outstation orders, we offer courier delivery.',
  },
  {
    keywords: ['delivery', 'shipping', 'how long', 'timeline', 'days'],
    response:
      'Standard delivery takes 5-7 business days after order confirmation. Express delivery (2-3 days) is available at additional cost. Bulk orders may require 10-15 days.',
  },
  {
    keywords: ['minimum', 'minimum order', 'moq', 'small order'],
    response:
      'Our minimum order quantities vary by product: \n- Hotel packaging: 100 pieces\n- Gift boxes: 50 pieces\n- Premium packaging: 25 pieces\nFor smaller quantities, contact us and we\'ll try to accommodate.',
  },
  {
    keywords: ['sample', 'sample order', 'trial'],
    response:
      'Yes, we offer sample orders before bulk purchases! Sample sets are available for a nominal charge. Contact us at +91 98765 43210 to request samples.',
  },
  {
    keywords: ['custom', 'customise', 'customize', 'logo', 'brand', 'personalized'],
    response:
      'Absolutely! All our packaging can be fully customized with your logo, brand colors, and design. Share your brand guidelines and we\'ll create packaging that perfectly represents your brand.',
  },
  {
    keywords: ['whatsapp', 'chat', 'message'],
    response: `You can WhatsApp us directly at +91 98765 43210. Click here: ${WHATSAPP_URL}`,
  },
];

const WELCOME_MESSAGE: Message = {
  id: '0',
  from: 'bot',
  text: "Namaste! I'm Raam AI, your packaging assistant. How can I help you today? Ask me about our services, pricing, booking, or contact information.",
  timestamp: new Date(),
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const item of botResponses) {
    if (item.keywords.some((kw) => lower.includes(kw))) {
      return item.response;
    }
  }
  return `Thank you for your message! For a detailed response, please contact us directly:\n📞 +91 98765 43210\n📧 info@jaishreeram.com\nOr WhatsApp: ${WHATSAPP_URL}`;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async () => {
    const text = inputValue.trim();
    if (!text) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      from: 'user',
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 600));

    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      from: 'bot',
      text: getResponse(text),
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, botResponse]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gold-500 shadow-lg shadow-gold-500/40 flex items-center justify-center text-black ${isOpen ? 'hidden' : ''}`}
        aria-label="Open chat"
      >
        <MessageCircle size={24} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 right-6 z-50 w-80 sm:w-96 flex flex-col shadow-2xl rounded-2xl overflow-hidden border border-gold-700/30"
            style={{ height: '480px', backgroundColor: '#111' }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-gold-600">
              <div className="w-9 h-9 rounded-full bg-black/30 flex items-center justify-center">
                <Bot size={18} className="text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">Raam AI</p>
                <p className="text-gold-100 text-xs">Packaging Assistant • Online</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.from === 'bot' && (
                    <div className="w-7 h-7 rounded-full bg-gold-600/20 border border-gold-600/30 flex items-center justify-center mr-2 mt-auto flex-shrink-0">
                      <Bot size={12} className="text-gold-400" />
                    </div>
                  )}
                  <div
                    className={`max-w-[78%] rounded-xl px-3 py-2 text-xs leading-relaxed whitespace-pre-line ${
                      msg.from === 'user'
                        ? 'bg-gold-600 text-white rounded-br-none'
                        : 'bg-white/10 text-gray-200 rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-end gap-2">
                  <div className="w-7 h-7 rounded-full bg-gold-600/20 border border-gold-600/30 flex items-center justify-center flex-shrink-0">
                    <Bot size={12} className="text-gold-400" />
                  </div>
                  <div className="bg-white/10 rounded-xl rounded-bl-none px-3 py-2">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-gold-400"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.2 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <div className="px-3 py-2 flex gap-2 overflow-x-auto scrollbar-hide border-t border-white/10">
              {['Pricing', 'Book Now', 'Services', 'Contact'].map((label) => (
                <button
                  key={label}
                  onClick={() => {
                    setInputValue(label);
                  }}
                  className="flex-shrink-0 text-xs px-3 py-1 rounded-full border border-gold-500/40 text-gold-400 hover:bg-gold-500/10 transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 px-3 py-3 border-t border-white/10">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a message..."
                className="flex-1 bg-white/10 text-white placeholder-gray-500 text-xs rounded-full px-4 py-2 outline-none border border-white/10 focus:border-gold-500/50"
              />
              <button
                onClick={sendMessage}
                disabled={!inputValue.trim()}
                className="w-9 h-9 rounded-full bg-gold-500 hover:bg-gold-600 disabled:bg-gray-700 flex items-center justify-center text-black transition-colors flex-shrink-0"
              >
                <Send size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
