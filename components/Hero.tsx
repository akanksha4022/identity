import Image from "next/image";

const Hero = () => {
  return (
    <div className="min-h-screen flex flex-col gap-16 items-center px-6">

      {/* Heading */}
      <div className="text-3xl md:text-5xl text-center mt-10 md:mt-20">
        <h1 className="font-[Gilroy]">
          Hi. I am{" "}
          <span className="font-[Sansation] text-[#F79AAF]">
            Akanksha Singh
          </span>
        </h1>
      </div>

      {/* Card Section */}
      <div className="order-2 md:order-2 w-full max-w-5xl border border-[#F79AAF] 
                      flex flex-col md:grid md:grid-cols-2 
                      rounded-3xl overflow-hidden">

        <div className="bg-[#E5A9BF]">
          <div className="p-8 md:p-16 lg:p-24">
            <h1 className="font-[Sansation] text-black text-3xl md:text-4xl font-bold">
              UI UX
            </h1>
            <h1 className="font-[Sansation] text-black text-3xl md:text-4xl font-bold">
              DESIGNER
            </h1>

            <div className="mt-4">
              <p className="text-black leading-6">
                I create clean, easy-to-use designs that make apps and websites
                look great and feel simple to use.
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className=" p-8 md:p-16 lg:p-24 md:text-right text-[#E5A9BF]">
            <h1 className="font-[Sansation] text-3xl md:text-4xl font-bold">
              FULL STACK
            </h1>
            <h1 className="font-[Sansation] text-3xl md:text-4xl font-bold">
              DEVELOPER
            </h1>

            <div className="mt-4">
              <p className="leading-6">
                I turn designs into working, responsive websites that run
                smoothly on any device.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Image */}
      <div className="order-1 md:order-3 relative md:-mt-91 w-40 md:w-72 -m-10
      border border-[#F79AAF] rounded-full 
      overflow-hidden md:overflow-visible 
      md:border-none
      z-[-1] md:z-1">
        <Image
          src="/my_image2.png"
          alt="Logo"
          width={300}
          height={300}
          className="w-full h-auto"
        />
      </div>

    </div>
  );
};

export default Hero;