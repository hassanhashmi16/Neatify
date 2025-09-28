import React from 'react'

const Services = () => {
  const services = [
    {
      title: "Regular House Cleaning",
      description: "Weekly, bi-weekly, or monthly cleaning services to maintain your home's cleanliness.",
      features: ["Dusting & vacuuming", "Kitchen & bathroom cleaning", "Floor mopping", "Trash removal"]
    },
    {
      title: "Deep Cleaning",
      description: "Comprehensive cleaning service that reaches every corner of your home.",
      features: ["Inside appliances", "Baseboards & windows", "Cabinet interiors", "Light fixtures"]
    },
    {
      title: "Move-In/Move-Out",
      description: "Complete cleaning service for your new home or preparing your old one for sale.",
      features: ["Empty house cleaning", "All rooms & closets", "Inside all appliances", "Windows & blinds"]
    },
    {
      title: "Post-Construction",
      description: "Specialized cleaning after renovation or construction work is completed.",
      features: ["Dust removal", "Paint splatter cleanup", "Debris clearing", "Surface restoration"]
    },
    {
      title: "Office Cleaning",
      description: "Professional cleaning services for offices, coworking spaces, and commercial areas.",
      features: ["Desk sanitization", "Floor maintenance", "Restroom cleaning", "Trash & recycling"]
    },
    {
      title: "Carpet & Upholstery",
      description: "Professional deep cleaning for carpets, rugs, and furniture upholstery.",
      features: ["Steam cleaning", "Stain removal", "Odor elimination", "Fabric protection"]
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-blue-600">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From regular maintenance to specialized deep cleaning, we provide comprehensive solutions 
            tailored to your specific needs and schedule.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8 border border-gray-100"
            >
              {/* Icon */}
              <div className="text-4xl mb-6 text-center">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 mb-6 text-center leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-xl text-gray-600 mb-8">
              We offer flexible packages and can create a cleaning plan that perfectly fits your needs and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-200">
                Schedule Consultation
              </button>
              <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200">
                View Pricing
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services