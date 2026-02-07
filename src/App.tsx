import { 
  Plane, 
  Globe, 
  ShieldCheck, 
  Users, 
  Briefcase, 
  Lightbulb, 
  Headphones, 
  ArrowRight, 
  Menu,
  X,
  User,
  Mail,
  Tag,
  MessageSquare,
  Send
} from 'lucide-react';
import { useState } from 'react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#2A3B4C] text-white py-4 px-6 md:px-12 flex justify-between items-center relative z-50">
      <div className="flex items-center gap-2 text-xl font-bold">
        {/* Simple Logo Placeholder */}
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
          <Plane className="text-[#2A3B4C] w-6 h-6" />
        </div>
        <span>Jetlineaviator</span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-8 text-sm font-medium">
        <a href="#" className="hover:text-[#F59E0B] transition">Home</a>
        <a href="#" className="hover:text-[#F59E0B] transition">About</a>
        <a href="#" className="hover:text-[#F59E0B] transition">Services</a>
        <a href="#" className="hover:text-[#F59E0B] transition">Contact</a>
      </div>

      {/* Mobile Menu Button */}
      <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-[#2A3B4C] p-6 flex flex-col gap-4 md:hidden shadow-lg">
          <a href="#" className="block hover:text-[#F59E0B]">Home</a>
          <a href="#" className="block hover:text-[#F59E0B]">About</a>
          <a href="#" className="block hover:text-[#F59E0B]">Services</a>
          <a href="#" className="block hover:text-[#F59E0B]">Contact</a>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="bg-[#2A3B4C] text-white pt-12 pb-24 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 z-10">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Empowering Aviation with Expertise and Innovation
          </h1>
          <p className="text-slate-300 text-lg max-w-md">
            Your trusted partner in aviation consulting. Delivering top-tier solutions for global airlines and airports.
          </p>
          <button className="border border-white px-8 py-3 rounded-full hover:bg-white hover:text-[#2A3B4C] transition font-semibold">
            Discover More
          </button>
        </div>
        
        {/* Hero Image */}
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1000&auto=format&fit=crop" 
            alt="Airplane on runway" 
            className="rounded-lg shadow-2xl w-full object-cover h-[400px]"
          />
        </div>
      </div>
    </section>
  );
};

const IntroText = () => {
  return (
    <section className="py-20 px-6 text-center max-w-4xl mx-auto">
      <p className="text-2xl md:text-3xl font-medium text-slate-800 leading-relaxed">
        We are a team of experienced aviation consultants providing top-notch consulting services, focused on attention to detail and delivering exceptional results for our clients.
      </p>
    </section>
  );
};

const WhoWeAre = () => {
  return (
    <section className="bg-sky-50 py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <img 
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop" 
            alt="Aircraft flying in the sky" 
            className="rounded-xl shadow-lg w-full max-w-md mx-auto md:mx-0"
          />
        </div>
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-slate-900">Who We Are</h2>
          <p className="text-slate-600 leading-relaxed">
            With decades of combined experience, our team brings a wealth of knowledge to every project. We understand the complexities of the modern aviation landscape and are dedicated to helping our clients navigate them with confidence and efficiency.
          </p>
          <button className="flex items-center gap-2 text-[#2A3B4C] font-bold hover:gap-4 transition-all">
            Read More <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

const Solutions = () => {
  return (
    <section className="relative py-24">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?q=80&w=1600&auto=format&fit=crop" 
          alt="Sunset Plane" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="bg-white p-10 md:p-14 rounded-lg shadow-xl max-w-2xl">
          <h2 className="text-3xl font-bold mb-6 text-slate-900">Comprehensive Aviation Solutions</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            We offer a wide range of services tailored to meet the specific needs of our clients. From operational efficiency and safety management to strategic planning and market analysis, we provide holistic solutions that drive growth and ensure sustainability in a competitive market.
          </p>
          <button className="border-2 border-slate-800 text-slate-800 px-8 py-3 rounded-full hover:bg-slate-800 hover:text-white transition font-semibold">
            View Services
          </button>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: <Briefcase />, title: "Experience You Can Trust", desc: "With decades of experience in the aviation sector, our team brings unparalleled insight and expertise to every project." },
    { icon: <Globe />, title: "Global Reach, Local Focus", desc: "We’ve worked with clients across continents, offering global solutions with localized expertise." },
    { icon: <Users />, title: "User-Centric Solutions", desc: "Every client’s needs are unique, and we tailor our services to meet the specific requirements of your business." },
    { icon: <ShieldCheck />, title: "Industry-Leading Standards", desc: "Our team consists of seasoned professionals with deep expertise in aircraft management, licensing, training, and certification." },
    { icon: <Lightbulb />, title: "Innovative Approach", desc: "We stay ahead of industry trends, leveraging the latest technology and best practices to provide innovative, forward-thinking solutions for our clients." },
    { icon: <Headphones />, title: "24/7 Client Support", desc: "Our dedicated team is available around the clock to provide ongoing support, ensuring that any issues are swiftly addressed, and your operations run smoothly." },
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 opacity-10 uppercase tracking-widest absolute left-0 right-0 -mt-8">The JetlineAviator</h2>
          <h3 className="text-3xl font-bold text-slate-900 relative">Why JetlineAviator?</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {features.map((f, index) => (
            <div key={index} className="text-center space-y-4 p-6 hover:bg-white hover:shadow-lg rounded-xl transition duration-300">
              <div className="text-[#F59E0B] flex justify-center [&>svg]:w-10 [&>svg]:h-10">
                {f.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-800">{f.title}</h4>
              <p className="text-sm text-slate-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-20 px-6 md:px-12 bg-white relative overflow-hidden">
      <h2 className="text-[120px] font-bold text-gray-100 absolute top-0 left-0 -z-10 w-full text-center">TESTIMONIALS</h2>
      
      <div className="max-w-7xl mx-auto">
        <h3 className="text-3xl font-bold mb-12">Client Success Stories</h3>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-50 p-8 rounded-lg shadow-sm border border-gray-100">
            <p className="italic text-slate-600 mb-6">"JetlineAviator helped us optimize our flight routes, resulting in a 15% reduction in fuel costs. Their insights are invaluable."</p>
            <div className="font-bold text-slate-900">- Global Airline CEO</div>
          </div>
          
          <div className="bg-gray-50 p-8 rounded-lg shadow-sm border border-gray-100 mt-8 md:mt-24">
            <p className="italic text-slate-600 mb-6">"The consulting team provided clear, actionable strategies that transformed our ground operations efficiency."</p>
            <div className="font-bold text-slate-900">- Airport Operations Director</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-gray-50 relative overflow-hidden">
      {/* Decorative Background Blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            Let's Take Flight Together
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Ready to elevate your operations? Reach out today and let's discuss your aviation goals.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            
            {/* Name Row */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* First Name */}
              <div className="group relative">
                <label htmlFor="firstName" className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                  First name
                </label>
                <div className="relative flex items-center">
                  <User className="w-5 h-5 text-gray-400 absolute left-0 group-focus-within:text-[#F59E0B] transition-colors" />
                  <input 
                    type="text" 
                    id="firstName"
                    placeholder="Enter your first name" 
                    className="w-full pl-8 border-b-2 border-gray-200 py-3 text-slate-700 font-medium focus:outline-none focus:border-[#F59E0B] transition-all bg-transparent placeholder-gray-400"
                  />
                </div>
              </div>

              {/* Last Name */}
              <div className="group relative">
                <label htmlFor="lastName" className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                  Last name
                </label>
                <div className="relative flex items-center">
                  <User className="w-5 h-5 text-gray-400 absolute left-0 group-focus-within:text-[#F59E0B] transition-colors" />
                  <input 
                    type="text" 
                    id="lastName"
                    placeholder="Enter your last name" 
                    className="w-full pl-8 border-b-2 border-gray-200 py-3 text-slate-700 font-medium focus:outline-none focus:border-[#F59E0B] transition-all bg-transparent placeholder-gray-400"
                  />
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="group relative">
              <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                Email Address
              </label>
              <div className="relative flex items-center">
                <Mail className="w-5 h-5 text-gray-400 absolute left-0 group-focus-within:text-[#F59E0B] transition-colors" />
                <input 
                  type="email" 
                  id="email"
                  placeholder="example@company.com" 
                  className="w-full pl-8 border-b-2 border-gray-200 py-3 text-slate-700 font-medium focus:outline-none focus:border-[#F59E0B] transition-all bg-transparent placeholder-gray-400"
                />
              </div>
            </div>

            {/* Subject */}
            <div className="group relative">
              <label htmlFor="subject" className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                Subject
              </label>
              <div className="relative flex items-center">
                <Tag className="w-5 h-5 text-gray-400 absolute left-0 group-focus-within:text-[#F59E0B] transition-colors" />
                <input 
                  type="text" 
                  id="subject"
                  placeholder="How can we help?" 
                  className="w-full pl-8 border-b-2 border-gray-200 py-3 text-slate-700 font-medium focus:outline-none focus:border-[#F59E0B] transition-all bg-transparent placeholder-gray-400"
                />
              </div>
            </div>

            {/* Message */}
            <div className="group relative">
              <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                Message
              </label>
              <div className="relative flex items-start mt-2">
                <MessageSquare className="w-5 h-5 text-gray-400 absolute left-0 top-1 group-focus-within:text-[#F59E0B] transition-colors" />
                <textarea 
                  id="message"
                  rows={5}
                  placeholder="Tell us about your project..." 
                  className="w-full pl-8 border-b-2 border-gray-200 py-1 text-slate-700 font-medium focus:outline-none focus:border-[#F59E0B] transition-all bg-transparent placeholder-gray-400 resize-none"
                ></textarea>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4 flex justify-end">
              <button className="group flex items-center gap-2 bg-[#F59E0B] text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-orange-600 hover:shadow-orange-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                Send Message
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#1a1a1a] text-slate-400 py-16 px-6 md:px-12 text-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h5 className="text-white font-bold mb-4">Quick Links</h5>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">About Us</a></li>
            <li><a href="#" className="hover:text-white">Our Team</a></li>
            <li><a href="#" className="hover:text-white">Careers</a></li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-bold mb-4">Our Services</h5>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Consulting</a></li>
            <li><a href="#" className="hover:text-white">Safety Audits</a></li>
            <li><a href="#" className="hover:text-white">Training</a></li>
            <li><a href="#" className="hover:text-white">Logistics</a></li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-bold mb-4">Get In Touch</h5>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Support</a></li>
            <li><a href="#" className="hover:text-white">Sales</a></li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-bold mb-4">Contact Info</h5>
          <p>123 Aviation Way</p>
          <p>Skyline City, SC</p>
          <p className="mt-4">info@JetlineAviator.com</p>
        </div>
      </div>
      <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p>&copy; 2024 JetlineAviator Consulting. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

// --- Main App Component ---

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <IntroText />
      <WhoWeAre />
      <Solutions />
      <Features />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;