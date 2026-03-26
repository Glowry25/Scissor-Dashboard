import { Link } from "react-router-dom";
import Logo from "../assets/Logo.png";
import HeroImage from "../assets/hero.jpg";
import Feature1 from "../assets/track.webp";
import Feature2 from "../assets/image1.jpg";
import Feature3 from "../assets/image3.jpg";
import AboutImage from "../assets/aboutImage.jpg";
import { Phone } from "lucide-react";
import { Mail } from "lucide-react";
import { MapPin } from "lucide-react";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";

function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
     
      <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50 px-4 md:px-8 py-4 flex justify-between items-center">
        <img src={Logo} alt="Logo" className="w-28" />

        <nav className="hidden md:flex gap-6 text-gray-700 font-mediu pt-2">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="flex gap-3">
          <Link to="/login" className="text-gray-700 font-medium">
            Login
          </Link>

          <Link
            to="/signup"
            className="bg-blue-500 text-white px-4 py-2 rounded-lg"
          >
            Sign Up
          </Link>
        </div>
      </header>

      <section
        id="home"
        className="min-h-screen bg-gradient-to-r from-blue-400 to-blue-600 text-white px-4 md:px-12 pt-24 grid md:grid-cols-2 items-center gap-10"
      >
      
        <div className="max-w-lg">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Learn Smarter, Grow Faster
          </h1>

          <p className="text-blue-100 mb-2 text-sm md:text-base">
            Build real skills, track your progress, and grow your career.
          </p>
          <p className="text-blue-200 mb-6 text-sm">
            Stay consistent and achieve your goals faster.
          </p>

          <Link
            to="/login"
            className="bg-blue-500 text-white-600 px-6 py-3 rounded-xl font-medium"
          >
            Get Started
          </Link>
        </div>

    
        <img
          src={HeroImage}
          alt="Hero"
          className="w-full md:w-[500px] lg:w-[650px] rounded-xl shadow-lg transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl"
        />
      </section>

      <section id="features" className="px-4 md:px-8 py-16 bg-white">
         <div className="text-center mb-10">
    <h6 className="text-blue-500 font-medium text-2xl uppercase tracking-wide">
      Features
    </h6>
    
  </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 bg-gray-50 rounded-xl shadow-sm text-center ">
            <img
              src={Feature1}
              alt=""
              className="mx-auto mb-3 w-fit rounded-xl cursor-pointer hover:brightness-50"
            />
            <h3 className="font-semibold mb-2 text-blue-500">Track Progress</h3>
            <p className="text-gray-600 text-sm">
              Monitor your learning journey and stay consistent.
            </p>
          </div>

          <div className="p-6 bg-gray-50 rounded-xl shadow-sm text-center">
            <img
              src={Feature2}
              alt=""
              className="mx-auto mb-3 w-fit rounded-xl cursor-pointer hover:brightness-50"
            />
            <h3 className="font-semibold mb-2  text-blue-500">
              Interactive Courses
            </h3>
            <p className="text-gray-600 text-sm">
              Learn with engaging and practical content.
            </p>
          </div>

          <div className="p-6 bg-gray-50 rounded-xl shadow-sm text-center">
            <img
              src={Feature3}
              alt=""
              className="mx-auto mb-3 w-fit rounded-xl cursor-pointer hover:brightness-50"
            />
            <h3 className="font-semibold mb-2  text-blue-500">
              Flexible Learning
            </h3>
            <p className="text-gray-600 text-sm">
              Study anytime at your own pace.
            </p>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="px-4 md:px-12 py-20 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-16"
      >
        <img
          src={AboutImage}
          alt="About"
          className="w-full md:w-[500px] lg:w-[650px] rounded-xl shadow-lg transition-all duration-500 hover:scale-110 hover:-translate-y-2 hover:shadow-2xl"
        />

        <div className="max-w-lg text-center md:text-left">
          <h2 className="text-3xl md:text-2xl font-semibold mb-4 text-blue-500">
            About Us
          </h2>
          <p className="text-gray-600 text-sm md:text-base">
            At Scissor, we’re shaping the next generation of tech innovators.
            Our platform offers structured courses in coding, design, and
            digital skills, combined with smart tools to track progress and
            measure success. We empower students to learn efficiently, master
            the technologies of tomorrow, and achieve their career goals. By
            blending hands-on projects, expert guidance, and interactive
            resources, we make tech education accessible, practical, and
            inspiring. Join us and turn your passion for technology into
            real-world skills that open doors to a successful future.
          </p>
        </div>
      </section>
      <footer className="bg-gray-900 text-white px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <img src={Logo} alt="Logo" className="w-32 mb-4" />
          </div>

          <div>
            <h3 className="font-semibold mb-3">Quick Link</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#home" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white">
                  Features
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  Contact
                </a>
              </li>
              <li>
                <Link to="/login" className="hover:text-white">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-white">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>

         
          <div>
            <h3 className="font-semibold mb-3">Services</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Frontend Development</li>
              <li>Backend Development</li>
              <li>Full Stack Development</li>
              <li>UI/UX Design</li>
              <li>Mobile Development</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Information</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-400" />
                +23470584279
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-400" />
                Scissor@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                Maryland, Lagos State, Nigeria.
              </li>
            </ul>

            <div className="mt-4">
              <h4 className="mb-2 text-sm">Follow Us On</h4>
              <div className="flex gap-3 text-xl">
                <FaFacebookF className="cursor-pointer hover:text-blue-500" />

                <FaTwitter className="cursor-pointer hover:text-blue-400" />

                <FaLinkedinIn className="cursor-pointer hover:text-blue-600" />

                <FaTiktok className="cursor-pointer hover:text-blue-600" />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
