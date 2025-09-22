// app/page5.tsx
import Image from 'next/image';

export default function HomePage5() {
  const schedule = [
    { time: '9:00 AM', title: 'Registration & Welcome Coffee', speaker: '' },
    { time: '10:00 AM', title: 'Opening Keynote: Future of AI', speaker: 'Dr. Anya Sharma' },
    { time: '11:00 AM', title: 'Panel Discussion: Ethical Tech', speaker: 'Various Experts' },
    { time: '12:00 PM', title: 'Networking Lunch', speaker: '' },
    { time: '1:30 PM', title: 'Workshop: Advanced Web Dev', speaker: 'Mark Johnson' },
    { time: '3:00 PM', title: 'Closing Remarks & Farewell', speaker: 'Event Organizers' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-red-50 to-orange-100 text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-md py-4 px-8 sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-4xl font-bold text-red-600">InnovateCon 2024</h1>
        
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[65vh] flex items-center justify-center text-white mb-12 overflow-hidden">
        <Image
          src="/ttt.png" // Add an image of a conference/event
          alt="Conference background"
          layout="fill"
          objectFit="cover"
          className="absolute inset-0 z-0 opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to opacity-60 z-0"></div>
        <div className="relative z-10 text-center max-w-5xl px-4">
          <p className="text-lg font-semibold mb-3">Oct 20-22, 2024 | Virtual & On-site</p>
          <h2 className="text-7xl font-black mb-6 leading-tight drop-shadow-lg">
            InnovateCon 2024: Shaping Tomorrow's Technology
          </h2>
          <p className="text-2xl mb-8 leading-relaxed drop-shadow">
            Join leading experts and innovators for three days of groundbreaking insights, networking, and future-forward discussions.
          </p>
          <button className="px-10 py-5 bg-yellow-300 text-red-800 font-bold rounded-full text-xl shadow-2xl hover:bg-yellow-200 transition-colors duration-300 transform hover:scale-105">
            Secure Your Spot
          </button>
        </div>
      </section>

      {/* Event Details and Schedule */}
      <main className="flex-grow container mx-auto p-8">
        <section className="text-center mb-16">
          <h3 className="text-5xl font-extrabold text-gray-900 mb-6">What to Expect</h3>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            A diverse program featuring keynotes, workshops, and panel discussions covering the most critical topics in technology and innovation.
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-12 mb-12">
          <div className="bg-white p-8 rounded-xl shadow-xl">
            <h4 className="text-4xl font-bold text-red-700 mb-6 text-center">Event Highlights</h4>
            <ul className="space-y-4 text-lg text-gray-700">
              <li className="flex items-center"><span className="text-2xl mr-3 text-green-500">✅</span> 30+ Expert Speakers</li>
              <li className="flex items-center"><span className="text-2xl mr-3 text-green-500">✅</span> Interactive Workshops</li>
              <li className="flex items-center"><span className="text-2xl mr-3 text-green-500">✅</span> Networking Opportunities</li>
              <li className="flex items-center"><span className="text-2xl mr-3 text-green-500">✅</span> Virtual & On-site Access</li>
              <li className="flex items-center"><span className="text-2xl mr-3 text-green-500">✅</span> Cutting-edge Tech Demos</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-xl">
            <h4 className="text-4xl font-bold text-orange-700 mb-6 text-center">Event Schedule</h4>
            <ul className="space-y-4">
              {schedule.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-red-500 font-bold w-24 flex-shrink-0 text-lg">{item.time}</span>
                  <div>
                    <p className="font-semibold text-xl text-gray-800">{item.title}</p>
                    {item.speaker && <p className="text-gray-600 text-base">Speaker: {item.speaker}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="text-center p-12 bg-red-600 text-white rounded-xl shadow-2xl">
          <h3 className="text-4xl font-bold mb-4">Don't Miss Out!</h3>
          <p className="text-xl max-w-3xl mx-auto mb-8">
            Limited spots available. Register today to secure your attendance at the premier tech event of the year.
          </p>
          <button className="px-8 py-4 bg-white text-red-800 font-semibold rounded-full shadow-lg hover:bg-gray-100 transition-colors duration-300 text-lg">
            View Pricing
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white p-6 mt-16">
        <div className="container mx-auto text-center">
          <p>&copy; {new Date().getFullYear()} InnovateCon. All rights reserved.</p>
          <div className="flex justify-center space-x-4 mt-2">
            <a href="#" className="hover:text-gray-300">FAQ</a>
            <a href="#" className="hover:text-gray-300">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}