// import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
// import { useState, useEffect, useRef } from 'react';

// const testimonials = [
//   {
//     name: 'Sarah Johnson',
//     title: 'CEO, TechCorp',
//     image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
//     rating: 5,
//     text: 'Chandraa Events transformed our annual conference into an unforgettable experience. Their attention to detail and professionalism is unmatched.'
//   },
//   {
//     name: 'Michael Chen',
//     title: 'Marketing Director',
//     image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
//     rating: 5,
//     text: 'From planning to execution, every aspect of our product launch was flawless. The team went above and beyond our expectations.'
//   },
//   {
//     name: 'Priya Sharma',
//     title: 'Bride',
//     image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
//     rating: 5,
//     text: 'Our wedding was absolutely magical! They handled everything with such care and made our special day truly unforgettable.'
//   },
//   {
//     name: 'David Williams',
//     title: 'Event Coordinator',
//     image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
//     rating: 5,
//     text: 'Professional, creative, and reliable. Chandraa Events consistently delivers exceptional results for all our corporate events.'
//   }
// ];

// export default function Testimonials() {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isVisible, setIsVisible] = useState(false);
//   const sectionRef = useRef<HTMLElement>(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//         }
//       },
//       { threshold: 0.1 }
//     );

//     if (sectionRef.current) {
//       observer.observe(sectionRef.current);
//     }

//     return () => observer.disconnect();
//   }, []);

//   const nextTestimonial = () => {
//     setCurrentIndex((prev) => (prev + 1) % testimonials.length);
//   };

//   const prevTestimonial = () => {
//     setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
//   };

//   return (
//     <section id="testimonials" ref={sectionRef} className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
//       <div className="container mx-auto px-4 lg:px-8">
//         <div className={`text-center mb-16 transition-all duration-1000 ${
//           isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
//         }`}>
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             What Our Clients Say
//           </h2>
//           <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//             Trusted by thousands of satisfied clients worldwide
//           </p>
//         </div>

//         <div className="relative max-w-4xl mx-auto">
//           <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 overflow-hidden">
//             {testimonials.map((testimonial, index) => (
//               <div
//                 key={index}
//                 className={`transition-all duration-500 ${
//                   index === currentIndex ? 'opacity-100 block' : 'opacity-0 hidden'
//                 }`}
//               >
//                 <div className="flex flex-col items-center text-center">
//                   <div className="relative mb-6">
//                     <div className="absolute inset-0 bg-amber-400 rounded-full blur-xl opacity-30" />
//                     <img
//                       src={testimonial.image}
//                       alt={testimonial.name}
//                       className="relative w-24 h-24 rounded-full object-cover border-4 border-amber-500"
//                     />
//                   </div>

//                   <div className="flex mb-4">
//                     {[...Array(testimonial.rating)].map((_, i) => (
//                       <Star key={i} className="text-amber-500 fill-amber-500" size={20} />
//                     ))}
//                   </div>

//                   <p className="text-xl text-gray-700 mb-6 leading-relaxed italic">
//                     "{testimonial.text}"
//                   </p>

//                   <h4 className="text-xl font-bold text-gray-900">
//                     {testimonial.name}
//                   </h4>
//                   <p className="text-gray-600">
//                     {testimonial.title}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <button
//             onClick={prevTestimonial}
//             className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white hover:bg-amber-600 text-gray-800 hover:text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
//           >
//             <ChevronLeft size={24} />
//           </button>
//           <button
//             onClick={nextTestimonial}
//             className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white hover:bg-amber-600 text-gray-800 hover:text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
//           >
//             <ChevronRight size={24} />
//           </button>

//           <div className="flex justify-center mt-8 space-x-2">
//             {testimonials.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => setCurrentIndex(index)}
//                 className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                   index === currentIndex ? 'bg-amber-600 w-8' : 'bg-gray-300'
//                 }`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
