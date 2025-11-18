import { MessageCircle, ClipboardList, Zap, PartyPopper } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const steps = [
  {
    icon: MessageCircle,
    title: 'Consultation',
    description: 'We listen to your vision and understand your requirements in detail'
  },
  {
    icon: ClipboardList,
    title: 'Planning',
    description: 'Our team creates a comprehensive plan tailored to your needs'
  },
  {
    icon: Zap,
    title: 'Execution',
    description: 'Professional execution with attention to every detail'
  },
  {
    icon: PartyPopper,
    title: 'Celebration',
    description: 'Enjoy your perfectly executed event without any worries'
  }
];

export default function Process() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
            Our Process
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A seamless journey from concept to celebration
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-green-800 " />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-gray-100 hover:border-green-800">
                  <div className="flex justify-center mb-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-green-800 rounded-full blur-xl opacity-50 animate-pulse" />
                      <div className="relative bg-gradient-to-br from-green-700 to-green-800 p-6 rounded-full">
                        <step.icon className="text-white" size={32} />
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-green-800 font-bold text-lg mb-2">
                      Step {index + 1}
                    </div>
                    <h3 className="text-xl font-bold text-green-800 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
