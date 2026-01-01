import { useState } from "react";

const faqs = [
  {
    q: "What is React?",
    a: "React is a JavaScript library used to build user interfaces. It is component-based and uses a virtual DOM to efficiently update the UI.",
  },
  {
    q: "Why do we use useState?",
    a: "useState is used to store and manage state inside a component. When the state changes, the component re-renders automatically.",
  },
  {
    q: "What are props in React?",
    a: "Props are used to pass data from a parent component to a child component. Props are read-only and cannot be modified by the child.",
  },
  {
    q: "What is a controlled component?",
    a: "A controlled component is an input element whose value is controlled by React state. The value changes using the onChange event.",
  },
  {
    q: "Why is useEffect used?",
    a: "useEffect is used to handle side effects such as data fetching, event listeners, timers, or updating the DOM after render.",
  },
  {
    q: "Why do we use React Router?",
    a: "React Router is used to handle navigation in single-page applications without reloading the page.",
  },
];

const InterviewFAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-7xl mx-auto mt-10 px-4">
      <h2 className="text-3xl font-bold text-center mb-8">
        React Interview Questions
      </h2>

      <div className="space-y-4">
        {faqs.map((item, index) => (
          <div
            key={index}
            className="border-2 border-gray-400 rounded-xl shadow-sm bg-white"
          >
            <button
              onClick={() => toggle(index)}
              className="w-full flex justify-between items-center p-4 text-left font-semibold"
            >
              <span className="text-2xl">{item.q}</span>
              <span className="text-xl">{openIndex === index ? "−" : "+"}</span>
            </button>

            {openIndex === index && (
              <div className="px-4 pb-4 text-xl text-gray-700">{item.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default InterviewFAQ;
