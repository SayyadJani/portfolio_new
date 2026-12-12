"use client";

import React, { useState } from "react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [budget, setBudget] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section
      id="contact"
      className="flex flex-col items-center lg:items-start justify-center gap-[20px] md:gap-[32px] w-full pt-[80px] md:pt-[90px] lg:pt-[120px]"
    >
      {/* Section Heading & Description */}
      <div className="flex flex-col gap-[16px] w-full">
        <h2 className="font-poppins font-bold text-[42px] md:text-[68px] lg:text-[80px] leading-[1.0] text-center lg:text-left theme-text uppercase">
          LET&apos;S BUILD SOMETHING
          <br />
          <span className="theme-faded">TOGETHER</span>
        </h2>

        <p className="font-poppins font-normal text-[15px] md:text-[16px] leading-[1.55] theme-muted text-center lg:text-left max-w-[640px]">
          Have an interesting project, a business idea, or an opportunity to
          collaborate? Feel free to reach out. I&apos;m always interested in
          building innovative web applications and solving real-world problems
          through technology.
        </p>

        {/* Direct Contact Details Bar */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-[16px] pt-[4px] font-poppins text-[14px] theme-muted">
          <span className="inline-flex items-center gap-[6px]">
            <strong className="theme-text">Name:</strong> Sayyad Jani Pasha
          </span>
          <span>•</span>
          <a
            href="mailto:pashajanipasha96@gmail.com"
            className="inline-flex items-center gap-[6px] text-[#f46c38] hover:underline"
          >
            <strong className="theme-text">Email:</strong>{" "}
            pashajanipasha96@gmail.com
          </a>
          <span>•</span>
          <span className="inline-flex items-center gap-[6px]">
            <strong className="theme-text">Location:</strong> Danthalapally,
            Telangana, India
          </span>
        </div>
      </div>

      {/* Contact Form wrapped in Glass Surface */}
      <div className="glass-card w-full p-[20px] md:p-[28px] rounded-[16px]">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-start justify-start gap-[20px] w-full"
        >
          {/* Name & Email Row */}
          <div className="flex flex-col sm:flex-row items-center justify-start gap-[20px] w-full">
            <label className="flex flex-col items-start justify-start gap-[10px] w-full flex-1">
              <span className="font-poppins font-medium text-[12px] theme-label">
                Name
              </span>
              <input
                type="text"
                name="Name"
                required
                placeholder="Your Name"
                className="glass-input w-full h-[40px] px-[12px] rounded-[8px] font-poppins text-[14px] font-normal focus:outline-none transition-all"
              />
            </label>

            <label className="flex flex-col items-start justify-start gap-[10px] w-full flex-1">
              <span className="font-poppins font-medium text-[12px] theme-label">
                Email
              </span>
              <input
                type="email"
                name="Email"
                required
                placeholder="pashajanipasha96@gmail.com"
                className="glass-input w-full h-[40px] px-[12px] rounded-[8px] font-poppins text-[14px] font-normal focus:outline-none transition-all"
              />
            </label>
          </div>

          {/* Budget Select */}
          <label className="flex flex-col items-start justify-start gap-[10px] w-full">
            <span className="font-inter font-medium text-[12px] theme-label">
              Budget
            </span>
            <div className="relative w-full h-[40px]">
              <select
                name="Budget"
                required
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className={`glass-input w-full h-full px-[12px] pr-[36px] rounded-[10px] font-poppins text-[14px] font-normal appearance-none focus:outline-none transition-all ${
                  budget === "" ? "opacity-75" : ""
                }`}
              >
                <option value="" disabled className="text-black/40">
                  Select…
                </option>
                <option value="<$3k" className="text-black">
                  &lt;$3k
                </option>
                <option value="$3k - $5k" className="text-black">
                  $3k - $5k
                </option>
                <option value="$5k - $10k" className="text-black">
                  $5k - $10k
                </option>
                <option value=">$10k" className="text-black">
                  &gt;$10k
                </option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-[12px] flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                >
                  <path
                    d="M 3.5 6 L 8 10.5 L 12.5 6"
                    fill="transparent"
                    strokeWidth="1.5"
                    stroke="rgb(153, 153, 153)"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </label>

          {/* Message Textarea */}
          <label className="flex flex-col items-start justify-start gap-[10px] w-full">
            <span className="font-poppins font-normal text-[12px] leading-[1.4] theme-muted">
              Message
            </span>
            <textarea
              name="Message"
              required
              placeholder="Message"
              className="glass-input w-full min-h-[100px] p-[12px] rounded-[8px] font-poppins text-[14px] font-normal focus:outline-none transition-all resize-y"
            />
          </label>

          {/* Submit Button */}
          <div className="w-full h-[40px]">
            <button
              type="submit"
              className="glass-orange w-full h-full flex items-center justify-center rounded-[8px] hover:brightness-110 active:brightness-95 transition-all cursor-pointer"
            >
              <span className="font-inter font-semibold text-[14px] text-white">
                {submitted ? "Submitted!" : "Submit"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
