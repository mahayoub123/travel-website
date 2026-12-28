import Image from "next/image";
import Link from "next/link";
import { ArrowDown, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[750px] overflow-hidden bg-white lg:min-h-[850px]"
    >
      {/* Background decoration */}
      <div className="absolute -right-40 -top-40 h-[650px] w-[650px] rounded-full bg-green-50 blur-3xl" />

      <div className="relative mx-auto grid min-h-[750px] max-w-[1440px] grid-cols-1 items-center gap-12 px-6 pb-16 pt-32 lg:min-h-[850px] lg:grid-cols-2 lg:px-16 lg:pt-24 xl:px-20">
        {/* Hero Content */}
        <div className="relative z-10 flex flex-col gap-7">
          <div className="flex w-fit items-center gap-2 rounded-full bg-green-50 px-5 py-3">
            <MapPin size={18} className="text-green-600" />
            <span className="text-sm font-semibold text-green-700">
              Explore the world with us
            </span>
          </div>

          <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.15] tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
            Discover
            <span className="text-green-600"> New Places</span>
            <br />& Create Memories
          </h1>

          <p className="max-w-lg text-base leading-8 text-gray-500 sm:text-lg">
            Explore breathtaking destinations, experience unforgettable
            adventures, and discover the beauty of nature with every journey.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#camp"
              className="flex items-center gap-3 rounded-full bg-green-600 px-8 py-4 font-semibold text-white shadow-lg shadow-green-600/20 transition-all hover:-translate-y-1 hover:bg-green-700"
            >
              Explore Now
              <ArrowDown size={18} />
            </Link>

            <Link
              href="#guide"
              className="rounded-full border border-gray-200 px-8 py-4 font-semibold text-gray-700 transition-all hover:border-green-600 hover:text-green-600"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative mx-auto h-[380px] w-full max-w-[550px] sm:h-[480px] lg:h-[600px]">
          <div className="absolute inset-0 rotate-3 rounded-[40px] bg-green-100" />

          <div className="absolute inset-0 overflow-hidden rounded-[40px] shadow-2xl">
            <Image
              src="/images/hero.jpg"
              alt="Beautiful mountain landscape"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white p-5 shadow-xl sm:-left-8">
            <p className="text-sm font-medium text-gray-500">
              Your next adventure
            </p>
            <p className="mt-1 text-xl font-bold text-gray-900">Starts Here!</p>
          </div>
        </div>
      </div>
    </section>
  );
}
