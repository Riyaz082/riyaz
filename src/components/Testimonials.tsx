// import { useState, useEffect } from 'react';
// import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
// import { Card, CardContent } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';

// const Testimonials = () => {
//   const [currentTestimonial, setCurrentTestimonial] = useState(0);

//   const testimonials = [
//     {
//       id: 1,
//       name: 'Sarah Johnson',
//       position: 'CEO, TechStart Inc.',
//       image: '/api/placeholder/80/80',
//       rating: 5,
//       text: 'Alex delivered an exceptional e-commerce platform that exceeded our expectations. His attention to detail and technical expertise made the entire project smooth and successful.'
//     },
//     {
//       id: 2,
//       name: 'Michael Chen',
//       position: 'Product Manager, InnovateCorp',
//       image: '/api/placeholder/80/80',
//       rating: 5,
//       text: 'Working with Alex was a game-changer for our product. His full-stack development skills and UI/UX design sense created exactly what we needed. Highly recommended!'
//     },
//     {
//       id: 3,
//       name: 'Emily Rodriguez',
//       position: 'Marketing Director, GrowthLab',
//       image: '/api/placeholder/80/80',
//       rating: 5,
//       text: 'Alex transformed our outdated website into a modern, responsive platform that significantly improved our user engagement. Professional, reliable, and incredibly talented.'
//     },
//     {
//       id: 4,
//       name: 'David Thompson',
//       position: 'CTO, DataFlow Solutions',
//       image: '/api/placeholder/80/80',
//       rating: 5,
//       text: 'The mobile app Alex developed for us has been a huge success. His technical skills combined with great communication made the project enjoyable and stress-free.'
//     }
//   ];

//   const nextTestimonial = () => {
//     setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
//   };

//   const prevTestimonial = () => {
//     setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
//   };

//   // Auto-advance testimonials
//   useEffect(() => {
//     const interval = setInterval(nextTestimonial, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   const renderStars = (rating: number) => {
//     return Array.from({ length: 5 }, (_, i) => (
//       <Star
//         key={i}
//         size={20}
//         className={i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
//       />
//     ));
//   };

//   return (
//     <section id="testimonials" className="py-20 bg-muted/30">
//       <div className="container mx-auto px-6">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
//             What Clients Say
//           </h2>
//           <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
//             Don't just take my word for it - hear from some of the amazing clients I've worked with
//           </p>
//         </div>

//         <div className="max-w-4xl mx-auto">
//           {/* Main Testimonial */}
//           <Card className="relative overflow-hidden border-0 shadow-xl">
//             <CardContent className="p-8 md:p-12">
//               <div className="absolute top-4 left-4 text-accent/20">
//                 <Quote size={80} />
//               </div>
              
//               <div className="relative z-10">
//                 <div className="flex items-center justify-center mb-6">
//                   {renderStars(testimonials[currentTestimonial].rating)}
//                 </div>

//                 <blockquote className="text-xl md:text-2xl text-center text-foreground mb-8 leading-relaxed font-light italic">
//                   "{testimonials[currentTestimonial].text}"
//                 </blockquote>

//                 <div className="flex items-center justify-center space-x-4">
//                   <div 
//                     className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-primary bg-cover bg-center"
//                     style={{ backgroundImage: `url(${testimonials[currentTestimonial].image})` }}
//                   />
//                   <div className="text-center">
//                     <div className="font-bold text-primary text-lg">
//                       {testimonials[currentTestimonial].name}
//                     </div>
//                     <div className="text-muted-foreground">
//                       {testimonials[currentTestimonial].position}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Navigation */}
//           <div className="flex items-center justify-center space-x-4 mt-8">
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={prevTestimonial}
//               className="rounded-full p-2 border-accent text-accent hover:bg-accent hover:text-white"
//             >
//               <ChevronLeft size={20} />
//             </Button>

//             {/* Dots Indicator */}
//             <div className="flex space-x-2">
//               {testimonials.map((_, index) => (
//                 <button
//                   key={index}
//                   onClick={() => setCurrentTestimonial(index)}
//                   className={`w-3 h-3 rounded-full transition-colors duration-300 ${
//                     index === currentTestimonial ? 'bg-accent' : 'bg-muted-foreground/30'
//                   }`}
//                 />
//               ))}
//             </div>

//             <Button
//               variant="outline"
//               size="sm"
//               onClick={nextTestimonial}
//               className="rounded-full p-2 border-accent text-accent hover:bg-accent hover:text-white"
//             >
//               <ChevronRight size={20} />
//             </Button>
//           </div>

//           {/* All Testimonials Grid (Hidden on mobile) */}
//           <div className="hidden lg:grid grid-cols-2 gap-6 mt-16">
//             {testimonials.map((testimonial, index) => (
//               <Card 
//                 key={testimonial.id} 
//                 className={`cursor-pointer transition-all duration-300 hover-lift ${
//                   index === currentTestimonial ? 'ring-2 ring-accent' : 'opacity-60 hover:opacity-100'
//                 }`}
//                 onClick={() => setCurrentTestimonial(index)}
//               >
//                 <CardContent className="p-6">
//                   <div className="flex items-center space-x-4 mb-4">
//                     <div 
//                       className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary bg-cover bg-center"
//                       style={{ backgroundImage: `url(${testimonial.image})` }}
//                     />
//                     <div>
//                       <div className="font-semibold text-primary">{testimonial.name}</div>
//                       <div className="text-sm text-muted-foreground">{testimonial.position}</div>
//                     </div>
//                   </div>
//                   <div className="flex mb-3">
//                     {renderStars(testimonial.rating)}
//                   </div>
//                   <p className="text-sm text-foreground leading-relaxed">
//                     "{testimonial.text.substring(0, 120)}..."
//                   </p>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Testimonials;