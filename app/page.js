'use client';

import { useState } from 'react';

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null);

  const features = [
    {
      icon: "✨",
      title: "Beautiful Design",
      desc: "Crafted with attention to every detail.",
      gradient: "from-blue-400 to-cyan-300"
    },
    {
      icon: "⚡",
      title: "Lightning Fast",
      desc: "Optimized for performance."
    },
    {
      icon: "🔒",
      title: "Secure & Reliable",
      desc: "Enterprise-grade security."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Founder, TechStart",
      text: "Nexus transformed how we build.",
      avatar: "SC",
      gradient: "from-purple-400 to-pink-300"
    },
    {
      name: "Marcus Johnson",
      role: "Designer, Creative Co",
      text: "Finally a platform that understands design.",
      avatar: "MJ",
      gradient: "from-blue-400 to-indigo-300"
    },
    {
      name: "Elena Rodriguez",
      role: "CEO, GrowthLabs",
      text: "Best decision we made.",
      avatar: "ER",
      gradient: "from-orange-400 to-red-300"
    }
  ];

  const faqs = [
    {
      q: "Is there a free trial?",
      a: "Yes, we offer a 14-day free trial with full access to all features. No credit card required."
    },
    {
      q: "Can I change plans anytime?",
      a: "Absolutely. Upgrade or downgrade your plan at any time. Changes take effect immediately."
    },
    {
      q: "What about data security?",
      a: "We use enterprise-grade encryption and comply with GDPR, SOC 2, and ISO 27001 standards."
    },
    {
      q: "Do you offer support?",
      a: "Yes, all plans include email support. Pro and Enterprise get priority support."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/80 border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold">Nexus</div>
          <div className="flex gap-8 items-center">
            <a href="#features" className="text-sm text-gray-600 hover:text-black transition">Features</a>
            <a href="#pricing" className="text-sm text-gray-600 hover:text-black transition">Pricing</a>
            <a href="#faq" className="text-sm text-gray-600 hover:text-black transition">FAQ</a>
            <button className="bg-black text-white px-6 py-2 rounded-full text-sm hover:bg-gray-900 transition transform hover:scale-105">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-7xl md:text-8xl font-bold mb-8 leading-tight">
            The future is here
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Create something extraordinary. Our platform makes it simple, elegant, and powerful.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-gray-900 transition transform hover:scale-105">
              Start Free
            </button>
            <button className="border-2 border-gray-300 text-black px-8 py-4 rounded-full font-medium hover:border-gray-400 transition transform hover:scale-105">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-black text-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-5xl font-bold mb-2">10K+</div>
            <div className="text-gray-400">Active Users</div>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2">99.9%</div>
            <div className="text-gray-400">Uptime</div>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2">50ms</div>
            <div className="text-gray-400">Avg Response</div>
          </div>
        </div>
      </section>

      {/* Features Section - Apple Store Style */}
      <section id="features" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-20">Why choose us</h2>
          
          {/* Feature 1 - Full width */}
          <div className="mb-8 rounded-3xl overflow-hidden bg-gradient-to-br from-blue-400 to-cyan-300 h-96 md:h-80 flex items-end p-8 relative group cursor-pointer hover:shadow-2xl transition">
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-10 transition"></div>
            <div className="relative z-10">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-3xl font-bold text-white mb-2">Beautiful Design</h3>
              <p className="text-white/90">Crafted with attention to every detail. Simple, clean, and timeless.</p>
            </div>
          </div>

          {/* Features 2 & 3 - Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-yellow-400 to-orange-300 h-80 flex items-end p-8 relative group cursor-pointer hover:shadow-2xl transition">
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-10 transition"></div>
              <div className="relative z-10">
                <div className="text-5xl mb-4">⚡</div>
                <h3 className="text-3xl font-bold text-white mb-2">Lightning Fast</h3>
                <p className="text-white/90">Optimized for performance. Every millisecond counts.</p>
              </div>
            </div>
            
            <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-green-400 to-teal-300 h-80 flex items-end p-8 relative group cursor-pointer hover:shadow-2xl transition">
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-10 transition"></div>
              <div className="relative z-10">
                <div className="text-5xl mb-4">🔒</div>
                <h3 className="text-3xl font-bold text-white mb-2">Secure & Reliable</h3>
                <p className="text-white/90">Enterprise-grade security for peace of mind.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Apple Store Style */}
      <section className="py-32 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-20">Loved by creators</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div key={i} className={`rounded-3xl overflow-hidden bg-gradient-to-br ${testimonial.gradient} h-96 flex flex-col justify-between p-8 relative group cursor-pointer hover:shadow-2xl transition`}>
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-10 transition"></div>
                <div className="relative z-10">
                  <p className="text-white font-semibold mb-12 text-lg italic">"{testimonial.text}"</p>
                </div>
                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-white">{testimonial.name}</div>
                    <div className="text-white/80 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section - Apple Store Style */}
      <section id="pricing" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-20">Simple Pricing</h2>
          
          {/* Plan 1 */}
          <div className="mb-8 rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-500 to-purple-400 h-96 md:h-80 flex items-end p-8 relative group cursor-pointer hover:shadow-2xl transition">
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-10 transition"></div>
            <div className="relative z-10">
              <h3 className="text-4xl font-bold text-white mb-2">Starter</h3>
              <p className="text-white/90 mb-4">For individuals</p>
              <div className="text-5xl font-bold text-white">$29<span className="text-2xl">/mo</span></div>
            </div>
          </div>

          {/* Plans 2 & 3 */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-pink-500 to-rose-400 h-80 flex items-end p-8 relative group cursor-pointer hover:shadow-2xl transition border-black">
              <div className="absolute top-4 left-8 bg-black text-white px-6 py-2 rounded-full font-bold text-sm">
                Most Popular
              </div>
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-10 transition"></div>
              <div className="relative z-10">
                <h3 className="text-4xl font-bold text-white mb-2">Pro</h3>
                <p className="text-white/90 mb-4">For growing teams</p>
                <div className="text-5xl font-bold text-white">$79<span className="text-2xl">/mo</span></div>
              </div>
            </div>
            
            <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-cyan-500 to-blue-400 h-80 flex items-end p-8 relative group cursor-pointer hover:shadow-2xl transition">
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-10 transition"></div>
              <div className="relative z-10">
                <h3 className="text-4xl font-bold text-white mb-2">Enterprise</h3>
                <p className="text-white/90 mb-4">For large scale</p>
                <div className="text-5xl font-bold text-white">Custom</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-32 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-20">Frequently Asked</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-2xl bg-white border border-gray-200 overflow-hidden transition hover:border-gray-400">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-8 py-6 flex justify-between items-center hover:bg-gray-50 transition"
                >
                  <span className="text-lg font-semibold text-left">{faq.q}</span>
                  <span className="text-2xl text-gray-600">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && (
                  <div className="px-8 pb-6 text-gray-700 border-t border-gray-200">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">Stay updated</h2>
          <p className="text-xl text-gray-600 mb-12">Get the latest news and updates delivered to your inbox.</p>
          <div className="flex gap-4">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-6 py-4 rounded-full border-2 border-gray-300 focus:outline-none focus:border-black transition text-lg"
            />
            <button className="bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-gray-900 transition transform hover:scale-105">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-6xl font-bold mb-8">Ready to get started?</h2>
          <p className="text-2xl text-gray-300 mb-12">Join thousands of users building the future.</p>
          <button className="bg-white text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105">
            Start Your Free Trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h4 className="font-bold mb-6 text-lg">Nexus</h4>
              <p className="text-gray-600">The future of building.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li><a href="#" className="hover:text-black transition">Features</a></li>
                <li><a href="#" className="hover:text-black transition">Pricing</a></li>
                <li><a href="#" className="hover:text-black transition">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li><a href="#" className="hover:text-black transition">About</a></li>
                <li><a href="#" className="hover:text-black transition">Blog</a></li>
                <li><a href="#" className="hover:text-black transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li><a href="#" className="hover:text-black transition">Privacy</a></li>
                <li><a href="#" className="hover:text-black transition">Terms</a></li>
                <li><a href="#" className="hover:text-black transition">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 text-center text-gray-600">
            <p>&copy; 2026 Nexus. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}