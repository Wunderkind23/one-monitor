import { createContext, useContext, useState, useCallback, useEffect } from "react"


// Toaster component that renders the toast
export default function Toaster({ title, message, variant, duration = 5000 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (message) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [message, duration]);


  // Variant-based styling
  const getVariantStyles = () => {
    switch (variant) {
      case "error":
        return "border-l-4 border-l-red-500"
      case "warning":
        return "border-l-4 border-l-yellow-500"
      case "success":
        return "border-l-4 border-l-green-500"
      default:
        return "border-l-4 border-l-gray-500"
    }
  }

  return (
    visible && (
    <div className="fixed top-4 right-4 z-50">
      <div
        className={`bg-white rounded-md shadow-md p-4 flex items-start max-w-sm w-full ${getVariantStyles()}`}
        role="alert"
      >
        <div className="flex-1 mr-2">
          {title && <h4 className="font-semibold text-gray-900">{title}</h4>}
          <p className="text-sm text-gray-700">{message}</p>
        </div>
        <button
          //onClick={removeToast}
          className="text-gray-400 hover:text-gray-600 transition-colors w-5 h-5 flex items-center justify-center"
          aria-label="Close toast"
        >
          <span className="text-lg leading-none">&times;</span>
        </button>
      </div>
    </div>
    )
  )
}