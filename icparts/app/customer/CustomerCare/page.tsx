import React from "react";
import SocialsList from "../../shared/SocialsList/SocialsList";
import Label from "../../components/Label/Label";
import Input from "../../shared/Input/Input";
import Textarea from "../../shared/Textarea/Textarea";
import ButtonPrimary from "../../shared/Button/ButtonPrimary";

const info = [
  {
    title: "🗺 ADDRESS",
    desc: "Photo booth tattooed prism, Portland taiyaki hoodie neutra typewriter",
  },
  {
    title: "💌 EMAIL",
    desc: "nc.example@example.com",
  },
  {
    title: "☎ PHONE",
    desc: "000-123-456-7890",
  },
];

const CustomerCare = () => {
  return (
    <div className="nc-PageContact py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-neutral-900">
      <h2 className="text-center text-3xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100 mb-14">
        Contact
      </h2>

      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left Side - Contact Info */}
          <div className="bg-white/60 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl shadow-lg p-6 md:p-10 space-y-8">
            {info.map((item, index) => (
              <div key={index}>
                <h3 className="uppercase font-semibold text-sm dark:text-neutral-200 tracking-wider">
                  {item.title}
                </h3>
                <span className="block mt-2 text-neutral-600 dark:text-neutral-400">
                  {item.desc}
                </span>
              </div>
            ))}
            <div>
              <h3 className="uppercase font-semibold text-sm dark:text-neutral-200 tracking-wider">
                🌏 SOCIALS
              </h3>
              <SocialsList className="mt-3" />
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="bg-white/60 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl shadow-lg p-6 md:p-10">
            <form className="grid grid-cols-1 gap-6" action="#" method="post">
              <label className="block">
                <Label>Full name</Label>
                <Input
                  placeholder="Example Doe"
                  type="text"
                  className="mt-1"
                />
              </label>
              <label className="block">
                <Label>Email address</Label>
                <Input
                  type="email"
                  placeholder="example@example.com"
                  className="mt-1"
                />
              </label>
              <label className="block">
                <Label>Message</Label>
                <Textarea className="mt-1" rows={6} />
              </label>
              <div>
                <ButtonPrimary>Send Message</ButtonPrimary>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerCare;
