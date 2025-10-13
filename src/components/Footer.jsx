import React from "react";

function Footer() {
  const currentYear = new Date().getFullYear();
  const yourName = "Yash Pardeshi";

  return (
    <footer className="bg-white border-t border-gray-200 py-6 mt-12">
      <div className="max-w-5xl mx-auto px-4 flex flex-col items-center text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-sm text-gray-600">
          © {currentYear}{" "}
          <span className="font-medium text-gray-800">{yourName}</span>. All
          rights reserved.
        </p>
        <p className="text-sm text-gray-500 mt-2 sm:mt-0">
          Built with <span className="font-medium text-gray-700">React</span>,{" "}
          <span className="font-medium text-gray-700">Express</span>, and{" "}
          <span className="font-medium text-gray-700">MongoDB</span>.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
