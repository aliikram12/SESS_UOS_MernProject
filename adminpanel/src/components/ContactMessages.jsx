import { useState } from "react";
import ContactMessages from "./ContactMessages";
import Media from "./Media";
// ... other imports

export default function AdminPanel() {
  const [activeSection, setActiveSection] = useState("media");

  const renderSection = () => {
    switch (activeSection) {
      case "media":
        return <Media />;
      case "contact-messages":
        return <ContactMessages />;
      // ... other cases
      default:
        return <Media />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="bg-[#0a3d91] text-white w-64 fixed h-full p-4">
        <h1 className="text-2xl font-bold mb-8">Admin Panel</h1>
        <nav>
          <button
            onClick={() => setActiveSection("media")}
            className={`w-full text-left p-3 rounded-lg mb-2 transition ${
              activeSection === "media" ? "bg-blue-700" : "hover:bg-blue-600"
            }`}
          >
            Media Management
          </button>
          <button
            onClick={() => setActiveSection("contact-messages")}
            className={`w-full text-left p-3 rounded-lg mb-2 transition ${
              activeSection === "contact-messages" ? "bg-blue-700" : "hover:bg-blue-600"
            }`}
          >
            Contact Messages
          </button>
          {/* ... other navigation items */}
        </nav>
      </div>

      {/* Main Content */}
      <div className="ml-64">
        {renderSection()}
      </div>
    </div>
  );
}