import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export default function Reviews() {
  const reviews = [
    {
      name: "Sarah Johnson",
      location: "Downtown",
      rating: 5,
      text: "Absolutely incredible service! My home has never been cleaner. The team was professional, punctual, and paid attention to every detail. Highly recommend!",
      service: "Deep Cleaning"
    },
    {
      name: "Michael Chen",
      location: "Suburban Area",
      rating: 5,
      text: "Been using Neatify for 6 months now. Consistent quality, trustworthy team, and my house always sparkles after their visits. Worth every penny!",
      service: "Regular Cleaning"
    },
    {
      name: "Emma Rodriguez",
      location: "City Center",
      rating: 5,
      text: "The move-out cleaning was fantastic! They made my old apartment look brand new. Got my full security deposit back thanks to their thorough work.",
      service: "Move-Out Cleaning"
    },
    {
      name: "David Thompson",
      location: "Business District",
      rating: 5,
      text: "Our office has never looked better. Professional team, eco-friendly products, and they work around our schedule perfectly. Great communication too!",
      service: "Office Cleaning"
    },
    {
      name: "Lisa Park",
      location: "Residential Area",
      rating: 5,
      text: "After our kitchen renovation, Neatify handled the post-construction cleanup beautifully. Removed all dust and debris - saved us hours of work!",
      service: "Post-Construction"
    },
    {
      name: "James Wilson",
      location: "Uptown",
      rating: 5,
      text: "Reliable, efficient, and thorough. The team treats my home with care and respect. I can always count on them for exceptional service.",
      service: "Regular Cleaning"
    }
  ]

  return (
    <section className="py-16 bg-blue-500">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
             <span className='text-blue-950'>What Our </span> <span className="text-white">Customers</span> <span className="text-blue-950">Say</span>
          </h2>
          <p className="text-xl text-white max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </div>

        {/* Reviews Carousel */}
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {reviews.map((review, index) => (
              <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="h-full border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6 flex flex-col h-full">
                    {/* Stars */}
                    <div className="flex mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <span key={i} className="text-yellow-400 text-xl">★</span>
                      ))}
                    </div>

                    {/* Review Text */}
                    <p className="text-gray-700 mb-6 leading-relaxed flex-grow">
                      "{review.text}"
                    </p>

                    {/* Customer Info */}
                    <div className="mt-auto">
                      <div className="flex items-center mb-2">
                        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{review.name}</h4>
                          <p className="text-sm text-gray-500">{review.location}</p>
                        </div>
                      </div>
                      <div className="ml-16">
                        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full">
                          {review.service}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>

        {/* Bottom Stats */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div>
              <div className="text-4xl font-bold text-blue-950 mb-2">500+</div>
              <p className="text-blue-950">Happy Customers</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-950 mb-2">4.9★</div>
              <p className="text-blue-950">Average Rating</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-950 mb-2">2+</div>
              <p className="text-blue-950">Years of Excellence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}