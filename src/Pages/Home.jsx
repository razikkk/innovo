import React from "react";
import { Phone, Mail } from "lucide-react";

const contacts = [
  { title: "HSE Area Manager", name: "John Doe", phone: "+91 9876543210", email: "john@company.com" },
  { title: "HSE Manager", name: "Ameen Rahman", phone: "+971581779096", email: "ameen@company.com" },
  { title: "HSE Engineer", name: "Sara Khan", phone: "052 928 3739", email: "sara@company.com" },
  { title: "HSE Officer", name: "Mohammed Ali", phone: "+91 9012345678", email: "ali@company.com" },
  { title: "HSE Inspector", name: "Rahul Dev", phone: "+971588496899", email: "rahul@company.com" },
  { title: "Lifting Engineer", name: "Vikram Singh", phone: "+971569634738", email: "vikram@company.com" },
  { title: "Site Nurse", name: "Fatima Noor", phone: "+971556390563", email: "fatima@company.com" },
  { title: "Logistics Coordinator", name: "Ravi Kumar", phone: "+971 56 870 8346", email: "ravi@company.com" },
  { title: "Emergency Number", name: "Emergency Helpline", phone: "+971 54 720 3413", email: "support@company.com" },
];

const galleryImages = [
  "https://images.pexels.com/photos/3856053/pexels-photo-3856053.jpeg",
  "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg",
  "https://images.pexels.com/photos/3937174/pexels-photo-3937174.jpeg",
  "https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg",
  "https://images.pexels.com/photos/3856033/pexels-photo-3856033.jpeg",
  "https://images.pexels.com/photos/207983/pexels-photo-207983.jpeg",
];

const Home = () => {
  return (
    <div className="font-[Outfit] text-gray-800">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-blue-900 to-blue-700 text-white">
  <div className="absolute inset-0 opacity-30">
    <img
      src="https://images.pexels.com/photos/532571/pexels-photo-532571.jpeg"
      alt="HSE Safety"
      className="w-full h-full object-cover"
    />
  </div>

  <div className="relative text-center px-6">
    <h1 className="text-2xl md:text-3xl font-semibold tracking-wide text-pantone-blue mb-3">
      INNOVO HSC A104 DEPARTMENT
    </h1>

    <h2 className="text-4xl md:text-5xl font-bold mb-4">
      Health, Safety & Environment Team
    </h2>

    <p className="text-lg max-w-2xl mx-auto text-gray-200">
      Our dedicated HSE professionals ensure a safe and compliant work environment
      through proactive management and rapid response.
    </p>
  </div>
</section>


      {/* Contacts Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12 text-center">Team Contacts & Emergency</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {contacts.map((contact, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-blue-700 mb-2">{contact.title}</h3>
                {/* <p className="text-gray-700 font-medium mb-1">{contact.name}</p> */}

             <div className="flex items-center text-gray-600 text-sm mb-1">
                  <Phone className="w-4 h-4 mr-2 text-blue-500" />
                  <span>{contact.phone}</span>
                </div>

                {/* <div className="flex items-center text-gray-600 text-sm">
                  <Mail className="w-4 h-4 mr-2 text-blue-500" />
                  <span>{contact.email}</span>
                </div> */}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10 text-center text-gray-800">Safety Moments Gallery</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((img, i) => (
              <div key={i} className="overflow-hidden rounded-2xl shadow-md group">
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <footer className=" text-black text-center py-4 mt-12">
  <p className="text-sm">
    © 2025 Innovo. All rights reserved.
  </p>
</footer>
    </div>
  );
};

export default Home;
