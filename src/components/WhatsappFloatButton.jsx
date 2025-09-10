import React from "react";

const whatsappNumber = "5493855152148"; // Número actualizado

function WhatsappFloatButton() {
  return (
    <a
      href={`https://wa.me/${whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: 1000,
        background: "#25D366",
        borderRadius: "50%",
        width: "60px",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 16px rgba(0,0,0,0.18)",
        transition: "transform 0.2s",
      }}
      aria-label="WhatsApp"
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 32 32"
        fill="white"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M16.001 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.6 4.47 1.74 6.41L3.2 28.8l6.56-1.71c1.87 1.02 3.98 1.56 6.24 1.56 7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.8-12.8zm0 23.04c-2.01 0-3.98-.53-5.68-1.53l-.41-.24-3.89 1.01 1.04-3.78-.27-.43c-1.07-1.7-1.64-3.66-1.64-5.67 0-6.01 4.89-10.9 10.9-10.9s10.9 4.89 10.9 10.9-4.89 10.9-10.9 10.9zm5.97-8.18c-.33-.17-1.95-.96-2.25-1.07-.3-.11-.52-.17-.74.17-.22.33-.85 1.07-1.04 1.29-.19.22-.38.25-.71.08-.33-.17-1.39-.51-2.65-1.62-.98-.87-1.64-1.94-1.83-2.27-.19-.33-.02-.51.15-.67.16-.16.33-.41.5-.62.17-.21.22-.36.33-.6.11-.24.06-.45-.03-.62-.09-.17-.74-1.78-1.01-2.44-.27-.65-.54-.56-.74-.57-.19-.01-.41-.01-.63-.01-.22 0-.57.08-.87.37-.3.29-1.14 1.11-1.14 2.71 0 1.6 1.16 3.15 1.32 3.37.16.22 2.28 3.48 5.53 4.74.77.33 1.37.53 1.84.68.77.25 1.47.21 2.02.13.62-.09 1.95-.8 2.23-1.57.28-.77.28-1.43.2-1.57-.08-.14-.3-.22-.63-.39z"/>
      </svg>
    </a>
  );
}

export default WhatsappFloatButton;