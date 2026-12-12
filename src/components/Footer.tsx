import React from "react";

export default function Footer() {
  return (
    <footer className="w-full flex flex-col items-center justify-center gap-[30px] pt-[160px] pb-[80px]">
      <div className="flex flex-row items-center justify-center w-full px-[20px]">
        <p className="font-poppins font-normal text-[16px] leading-[1.4] theme-muted text-center">
          © 2026{" "}
          <a
            href="mailto:pashajanipasha96@gmail.com"
            className="text-[#f46c38] hover:underline"
          >
            Sayyad Jani Pasha
          </a>{" "}
          | Danthalapally, Telangana, India
        </p>
      </div>
    </footer>
  );
}
