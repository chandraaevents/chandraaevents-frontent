import { Briefcase, Heart, TrendingUp, Users } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import weds from '../media/wedding.webp';
import meet from '../media/meeting.webp';
import first from '../media/hall.jpeg';
import four from '../media/party.jpeg';

const services = [
  {
    icon: Briefcase,
    title: 'Corporate Events',
    description:
      'Professional conferences, seminars, product launches, and team-building events tailored to your business needs.',
    image: first,
  },
  {
    icon: Heart,
    title: 'Wedding Events',
    description:
      'From intimate ceremonies to grand celebrations, we create magical moments that last a lifetime.',
    image: weds,
  },
  {
    icon: TrendingUp,
    title: 'Exhibitions',
    description:
      'Engaging trade shows and exhibitions designed to showcase your brand and connect with your audience.',
    image: meet,
  },
  {
    icon: Users,
    title: 'Conferences',
    description:
      'Seamlessly organized conferences with state-of-the-art facilities and professional execution.',
    image: four,
  },
];

export default function Services() {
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
    <section
      id="services"
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-green-800">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We specialize in creating memorable events that exceed expectations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* UPDATED ICON COLOR */}
                <div className="absolute bottom-4 left-4 bg-green-800 p-3 rounded-full transition-all duration-300 group-hover:bg-green-700">
                  <service.icon className="text-white" size={24} />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-800 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
