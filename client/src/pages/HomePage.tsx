import logo from "../assets/logo.png";
import tickets from "../assets/tickets.png";
import music from "../assets/music.png";
import speaker from "../assets/speaker.png";
import partyPeople from "../assets/party people.png";
import musicFestive from "../assets/musicfestival.png";
import event from "../assets/event.jpg";
import festival from "../assets/festival.png";
import theater from "../assets/theatre.png";
import sports from "../assets/sports.png";
import conference from "../assets/conference.png";
import exhibitions from "../assets/exhibition.png";
import { Clock, MapPin, Heart, X, Plus } from "lucide-react";
import React, { useState } from "react";

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  return (
    <div className="border-b border-gray-200 py-4 transition-all duration-300">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-gray-800 text-lg">{question}</h3>
        <button
          onClick={toggleOpen}
          className={`p-2 cursor-pointer rounded-full transition-all duration-300 ${
            isOpen
              ? "bg-red-100 hover:bg-red-200 text-red-600 rotate-45"
              : "bg-blue-100 hover:bg-blue-200 text-blue-600 rotate-0"
          }`}
          aria-label={isOpen ? "Collapse answer" : "Expand answer"}
        >
          {isOpen ? (
            <X className="w-5 h-5 transition-transform duration-300" />
          ) : (
            <Plus className="w-5 h-5 transition-transform duration-300" />
          )}
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <p className="text-gray-700">{answer}</p>
        </div>
      </div>
    </div>
  );
};

function HomePage() {
  const faqs = [
    {
      question: "How do I book an event ticket online?",
      answer:
        "You can book tickets through our online portal. Select your event, choose tickets, and complete the payment process. You'll receive e-tickets via email immediately after purchase.",
    },
    {
      question: "Can I get a refund for my ticket?",
      answer:
        "Refunds are available up to 48 hours before the event. To request a refund, visit your account dashboard and select the ticket you wish to refund. A 10% processing fee will be applied to all refunds.",
    },
    {
      question: "How can I transfer my ticket to someone else?",
      answer:
        "Ticket transfers are simple through our platform. Go to your tickets section, select the ticket you want to transfer, and enter the recipient's email address. They'll receive instructions to claim their ticket.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, Google Pay, and selected cryptocurrencies (Bitcoin, Ethereum).",
    },
  ];

  return (
    <div className="min-h-screen">
      <div className="bg-yellow-300 flex flex-col">
        {/* Header Section */}
        <header className="px-6 md:px-20 pt-8 font-mono">
          <nav className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <img
                src={logo}
                alt="Tripticket logo"
                className="w-6 h-7 md:w-8 md:h-9"
              />
              <span className="font-bold text-lg md:text-xl">Tripticket</span>
            </div>
            <div className="flex items-center gap-4">
              <button className="hover:text-blue-700 transition-colors">
                Sign up
              </button>
              <button className="bg-white px-4 py-2 rounded-2xl border border-black hover:bg-gray-100 transition-colors">
                Login
              </button>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <main className="px-6 md:px-20 flex-1">
          <section className="pt-10 md:pt-16">
            <h1 className="text-4xl md:text-5xl font-bold text-center leading-tight">
              Your Ultimate Event Destination
            </h1>
            <div className="flex justify-center items-center pt-6">
              <img
                src={speaker}
                alt="Speaker icon"
                className="w-16 md:w-20 h-auto"
              />
              <h1 className="text-4xl md:text-5xl font-bold text-center px-3 md:px-4">
                Find, Book & Enjoy!
              </h1>
              <img
                src={speaker}
                alt="Speaker icon"
                className="w-16 md:w-20 h-auto"
              />
            </div>
            <p className="text-center text-lg pt-5 text-stone-700 max-w-2xl mx-auto leading-relaxed">
              Explore thousands of events, from festivals to concerts. Secure
              your tickets today!
            </p>

            {/* Search Section */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 pt-16 md:pt-20">
              <img
                src={tickets}
                alt="Tickets illustration"
                className="w-40 md:w-48 h-auto object-contain order-1 md:order-none"
              />
              <form className="flex-1 max-w-2xl w-full min-w-[280px] order-3 md:order-none">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                    <svg
                      className="w-5 h-5 text-gray-500"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 20 20"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                      />
                    </svg>
                  </div>
                  <input
                    type="search"
                    id="default-search"
                    className="w-full p-4 pl-12 text-base border border-gray-300 rounded-3xl bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                    placeholder="Search event or category"
                    required
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-2xl px-5 py-2 transition-colors duration-200"
                  >
                    Search
                  </button>
                </div>
              </form>
              <img
                src={music}
                alt="Music illustration"
                className="w-40 md:w-56 h-auto object-contain order-2 md:order-none"
              />
            </div>
          </section>
        </main>
        <div className="w-full mt-auto">
          <div className="flex">
            <img
              src={partyPeople}
              alt=""
              className="w-1/4 opacity-40 mix-blend-multiply"
              aria-hidden="true"
            />
            <img
              src={partyPeople}
              alt=""
              className="w-1/4 opacity-30 mix-blend-multiply"
              aria-hidden="true"
            />
            <img
              src={partyPeople}
              alt=""
              className="w-1/4 opacity-40 mix-blend-multiply"
              aria-hidden="true"
            />
            <img
              src={partyPeople}
              alt=""
              className="w-1/4 opacity-30 mix-blend-multiply"
              aria-hidden="true"
            />
          </div>
        </div>
        <section className="px-6 md:px-20 pb-10 md:pb-16 bg-white w-full">
          <h2 className="text-3xl md:text-4xl font-bold text-center pt-10 md:pt-16">
            Discover Events You'll Love
          </h2>
          <div className="flex justify-center gap-6 pt-10">
            <div className="flex flex-col items-center">
              <img
                src={musicFestive}
                alt="Music Festival"
                className="w-20 p-2 border border-black rounded-full bg-orange-50"
                aria-hidden="true"
              />
              <p>Music Concerts</p>
            </div>
            <div className="flex flex-col items-center">
              <img
                src={festival}
                alt="Music Festival"
                className="w-20 p-2 border border-black rounded-full bg-orange-50"
                aria-hidden="true"
              />
              <p>Festival</p>
            </div>
            <div className="flex flex-col items-center">
              <img
                src={sports}
                alt="Music Festival"
                className="w-20 p-2 border border-black rounded-full bg-orange-50"
                aria-hidden="true"
              />
              <p>Sports Events</p>
            </div>
            <div className="flex flex-col items-center">
              <img
                src={theater}
                alt="Music Festival"
                className="w-20 p-2 border border-black rounded-full bg-orange-50"
                aria-hidden="true"
              />
              <p>Theater & Arts</p>
            </div>
            <div className="flex flex-col items-center">
              <img
                src={conference}
                alt="Music Festival"
                className="w-20 p-2 border border-black rounded-full bg-orange-50"
                aria-hidden="true"
              />
              <p>Conferences</p>
            </div>
            <div className="flex flex-col items-center">
              <img
                src={exhibitions}
                alt="Music Festival"
                className="w-20 p-2 border border-black rounded-full bg-orange-50"
                aria-hidden="true"
              />
              <p>Exhibitions</p>
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <h3 className="text-2xl md:text-3xl font-semibold md:pt-16">
              Top events
            </h3>
            <p className="text-green-300">
              <a href="#" className="flex items-center gap-1">
                {/* Added flex and gap */}
                View all events
                <span className="inline-block">&#x2197;</span>{" "}
                {/* Wrapped arrow */}
              </a>
            </p>
          </div>
          <div className="pt-6 flex gap-10 overflow-x-auto items-center">
            <div className="flex flex-col">
              <div className="relative w-fit">
                <img
                  src={event}
                  alt="Event"
                  className="w-60 h-48 border border-black rounded-2xl"
                />
                <Heart className="absolute top-2 right-2 w-4 h-4 stroke-white" />
                <div className="flex flex-col absolute top-2 left-2 bg-amber-400 p-1 rounded-md items-center">
                  <p className="text-sm font-bold">18</p>
                  <p className="text-xs">Feb</p>
                </div>
                {/* Added right-2 */}
              </div>
              <p className=" font-medium pt-2">The Phantom of Opera</p>
              <div className="flex items-center pt-2 gap-0.5 font-sans text-stone-500">
                <MapPin className="w-4 h-4" />
                <p className="text-sm">Hamilton - Live in London</p>
              </div>
              <div className="flex items-center pt-0.5 gap-0.5 font-sans text-stone-500">
                <Clock className="w-4 h-4" />
                <p className="text-sm">12:00 PM to 02:00 PM</p>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="relative w-fit">
                <img
                  src={event}
                  alt="Event"
                  className="w-60 h-48 border border-black rounded-2xl"
                />
                <Heart className="absolute top-2 right-2 w-4 h-4 stroke-white" />
                <div className="flex flex-col absolute top-2 left-2 bg-amber-400 p-1 rounded-md items-center">
                  <p className="text-sm font-bold">18</p>
                  <p className="text-xs">Feb</p>
                </div>
                {/* Added right-2 */}
              </div>
              <p className=" font-medium pt-2">The Phantom of Opera</p>
              <div className="flex items-center pt-2 gap-0.5 font-sans text-stone-500">
                <MapPin className="w-4 h-4" />
                <p className="text-sm">Hamilton - Live in London</p>
              </div>
              <div className="flex items-center pt-0.5 gap-0.5 font-sans text-stone-500">
                <Clock className="w-4 h-4" />
                <p className="text-sm">12:00 PM to 02:00 PM</p>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="relative w-fit">
                <img
                  src={event}
                  alt="Event"
                  className="w-60 h-48 border border-black rounded-2xl"
                />
                <Heart className="absolute top-2 right-2 w-4 h-4 stroke-white" />
                <div className="flex flex-col absolute top-2 left-2 bg-amber-400 p-1 rounded-md items-center">
                  <p className="text-sm font-bold">18</p>
                  <p className="text-xs">Feb</p>
                </div>
                {/* Added right-2 */}
              </div>
              <p className=" font-medium pt-2">The Phantom of Opera</p>
              <div className="flex items-center pt-2 gap-0.5 font-sans text-stone-500">
                <MapPin className="w-4 h-4" />
                <p className="text-sm">Hamilton - Live in London</p>
              </div>
              <div className="flex items-center pt-0.5 gap-0.5 font-sans text-stone-500">
                <Clock className="w-4 h-4" />
                <p className="text-sm">12:00 PM to 02:00 PM</p>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="relative w-fit">
                <img
                  src={event}
                  alt="Event"
                  className="w-60 h-48 border border-black rounded-2xl"
                />
                <Heart className="absolute top-2 right-2 w-4 h-4 stroke-white" />
                <div className="flex flex-col absolute top-2 left-2 bg-amber-400 p-1 rounded-md items-center">
                  <p className="text-sm font-bold">18</p>
                  <p className="text-xs">Feb</p>
                </div>
                {/* Added right-2 */}
              </div>
              <p className=" font-medium pt-2">The Phantom of Opera</p>
              <div className="flex items-center pt-2 gap-0.5 font-sans text-stone-500">
                <MapPin className="w-4 h-4" />
                <p className="text-sm">Hamilton - Live in London</p>
              </div>
              <div className="flex items-center pt-1.5 gap-0.5 font-sans text-stone-500">
                <Clock className="w-4 h-4" />
                <p className="text-sm">12:00 PM to 02:00 PM</p>
              </div>
            </div>
          </div>
        </section>
        <section className="px-6 md:px-20 pb-10 md:pb-16 bg-lime-300 w-full">
          <h2 className="text-3xl md:text-4xl font-bold text-center pt-10 md:pt-16">
            Events For You
          </h2>
          <div className="pt-6 justify-center gap-6 flex">
            <button className="p-2 w-24 rounded-4xl border-black border">
              Today
            </button>
            <button className="p-2 w-24 rounded-4xl border-black border">
              Tomorrow
            </button>
            <button className="p-2 w-30 rounded-4xl border-black border">
              This Weekend
            </button>
          </div>
        </section>
        <section className="px-6 md:px-20 pb-10 md:pb-16 bg-orange-50 w-full">
          <div className="flex items-baseline justify-between">
            <h3 className="text-3xl md:text-4xl font-semibold md:pt-16">
              Upcoming events
            </h3>
            <p className="">
              <a href="#" className="flex items-center gap-1">
                {/* Added flex and gap */}
                View all events
                <span className="inline-block">&#x2197;</span>{" "}
                {/* Wrapped arrow */}
              </a>
            </p>
          </div>
          <div className="flex gap-10 justify-between border border-black w-11/12 py-3 px-5 items-center rounded-2xl m-6 bg-white">
            <div className="flex gap-1.5 items-center">
              <p className="text-4xl font-bold text-lime-400">18</p>
              <div className="flex flex-col">
                <p className="text-xs">February</p>
                <p className="text-xs">2025</p>
              </div>
            </div>
            <div className="flex flex-col">
              <p className="text-lg font-bold">The Phantom of Opera</p>
              <div className="flex gap-3">
                <div className="flex items-center pt-2 gap-0.5 font-sans text-stone-500">
                  <MapPin className="w-4 h-4" />
                  <p className="text-sm">Hamilton - Live in London</p>
                </div>
                <div className="flex items-center pt-0.5 gap-0.5 font-sans text-stone-500">
                  <Clock className="w-4 h-4" />
                  <p className="text-sm">12:00 PM to 02:00 PM</p>
                </div>
              </div>
            </div>
            <div>
              <button className="p-2 w-24 rounded-4xl bg-green-500 border-black border">
                Book
              </button>
            </div>
          </div>
        </section>
        <section className="px-6 md:px-20 pb-10 md:pb-16 bg-white w-full">
          <h2 className="text-3xl md:text-4xl font-bold text-center pb-6 pt-10 md:pt-16">
            Everything You Need To Know <br />
            About Booking Events
          </h2>
          <div className="p-6">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </div>
        </section>
        <section className="bg-white flex justify-center items-center relative z-10 h-[22rem]">
          <div className="relative z-10 flex justify-between items-center p-10 bg-gradient-to-br from-green-300 via-green-400 to-green-300 w-11/12 h-72 rounded-3xl">
            {/* Left Side: Text + Form */}
            <div className="flex flex-col gap-5 max-w-md">
              <h3 className="font-bold text-3xl">Get Your First Ticket</h3>
              <p>Stay Updated – Subscribe Now For Exclusive Events & Offers!</p>

              <form className="relative w-full">
                <input
                  type="email"
                  id="email"
                  className="w-full p-4 pr-32 text-sm text-gray-900 border border-gray-300 rounded-full bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter Your Email..."
                  required
                />
                <button
                  type="submit"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white bg-black hover:bg-stone-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-3xl text-sm px-4 py-2"
                >
                  Subscribe
                </button>
              </form>
            </div>

            {/* Right Side: Image */}
            <div className="hidden md:block w-1/3">
              <img
                src={tickets}
                alt="Tickets"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </section>
        <div className="relative z-0">
          <div className="absolute top-0 left-0 w-full h-32 bg-gray-200 z-0"></div>
          <section className="bg-gray-200 px-4 pt-10 relative z-10">
            <div className="flex justify-between pb-20">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-1.5">
                  <img src={logo} className="w-4 h-4" />
                  <h3 className="font-bold text-20px">TripTicket</h3>
                </div>
                <p className="text-stone-600 text-xs">
                  Eventick is a global self-service ticketing platform for live
                  <br />
                  experiences that allows anyone to create, share, find and
                  attend
                  <br />
                  events that fuel their passions and enrich their lives.
                </p>
              </div>
              <div>
                <ul>
                  <li>Categories</li>
                  <li className="text-stone-600 text-xs">Top Events</li>
                  <li className="text-stone-600 text-xs">Festivals</li>
                  <li className="text-stone-600 text-xs">Upcoming Events</li>
                </ul>
              </div>
              <div>
                <ul>
                  <li>About Us</li>
                  <li className="text-stone-600 text-xs">We Are Hiring</li>
                  <li className="text-stone-600 text-xs">Logo Center</li>
                  <li className="text-stone-600 text-xs">Latest News</li>
                </ul>
              </div>
              <div>
                <ul>
                  <li>Services</li>
                  <li className="text-stone-600 text-xs">Event Services</li>
                  <li className="text-stone-600 text-xs">Marketing Services</li>
                  <li className="text-stone-600 text-xs">Event Planning</li>
                </ul>
              </div>
              <div>
                <ul>
                  <li>For Partners</li>
                  <li className="text-stone-600 text-xs">Affiliate Program</li>
                </ul>
              </div>
            </div>
            <div className="w-full mt-auto">
              <div className="flex">
                <img
                  src={partyPeople}
                  alt=""
                  className="w-1/4 opacity-40 mix-blend-multiply"
                  aria-hidden="true"
                />
                <img
                  src={partyPeople}
                  alt=""
                  className="w-1/4 opacity-30 mix-blend-multiply"
                  aria-hidden="true"
                />
                <img
                  src={partyPeople}
                  alt=""
                  className="w-1/4 opacity-40 mix-blend-multiply"
                  aria-hidden="true"
                />
                <img
                  src={partyPeople}
                  alt=""
                  className="w-1/4 opacity-30 mix-blend-multiply"
                  aria-hidden="true"
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
