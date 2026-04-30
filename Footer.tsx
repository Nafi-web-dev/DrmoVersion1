import { Facebook, Instagram, Twitter, Youtube, Send, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-ink text-[#999] py-10 border-t border-gray-800">
      <div className="max-container grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="text-white font-black text-xl mb-4 tracking-tighter">ARJOBD.</div>
          <p className="text-[10px] leading-relaxed max-w-[200px]">
            The ultimate destination for premium quality products delivered to your doorstep.
          </p>
        </div>

        <div>
          <h4 className="text-white text-[12px] font-bold mb-4 uppercase tracking-[2px]">Company</h4>
          <ul className="text-[10px] space-y-2">
            <li><a href="#" className="hover:text-accent">About Us</a></li>
            <li><a href="#" className="hover:text-accent">Careers</a></li>
            <li><a href="#" className="hover:text-accent">Privacy Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-[12px] font-bold mb-4 uppercase tracking-[2px]">Quick Links</h4>
          <ul className="text-[10px] space-y-2">
            <li><a href="#" className="hover:text-accent">Order Tracking</a></li>
            <li><a href="#" className="hover:text-accent">Gift Cards</a></li>
            <li><a href="#" className="hover:text-accent">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-[12px] font-bold mb-4 uppercase tracking-[2px]">Newsletter</h4>
          <div className="flex mt-2">
            <input 
              type="text" 
              className="bg-neutral-800 border-none px-3 py-2 text-[10px] w-full text-white outline-none focus:ring-1 focus:ring-accent" 
              placeholder="Email"
            />
            <button className="bg-accent text-white px-4 py-2 text-[10px] font-bold hover:brightness-110 transition-all uppercase">
              Join
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
