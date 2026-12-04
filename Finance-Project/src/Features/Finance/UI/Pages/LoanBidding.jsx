
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Headset,
  Handshake,
  Building2,
  ChartNoAxesCombined,
  BadgeCheck,
  FileText,
  Search,
  Wallet,
  Trophy,
  Play,
  Gift,
  ChevronRight,
  XCircle,
  Sparkles,
} from "lucide-react";

// ======================================
// BANK OFFERS
// ======================================

const offers = [
  {
    id: 1,
    bank: "HDFC Bank",
    short: "HDFC",
    rate: "9.20%",
    amount: "₹5,00,000",
    emi: "₹10,415",
    tenure: "5 Years",
    fee: "0.5%",
    color: "#0759A8",
    bg: "#EAF2FC",
    description: "Competitive interest rate",
  },
  {
    id: 2,
    bank: "ICICI Bank",
    short: "ICICI",
    rate: "9.80%",
    amount: "₹5,00,000",
    emi: "₹10,577",
    tenure: "5 Years",
    fee: "1%",
    color: "#B52632",
    bg: "#FFF0F0",
    description: "Flexible repayment options",
  },
  {
    id: 3,
    bank: "Axis Bank",
    short: "AXIS",
    rate: "10.10%",
    amount: "₹5,00,000",
    emi: "₹10,650",
    tenure: "5 Years",
    fee: "1%",
    color: "#97144D",
    bg: "#FFF0F5",
    description: "Loan offer for comparison",
  },
  {
    id: 4,
    bank: "SBI Bank",
    short: "SBI",
    rate: "9.50%",
    amount: "₹5,00,000",
    emi: "₹10,501",
    tenure: "5 Years",
    fee: "0.5%",
    color: "#2874A6",
    bg: "#EAF4FC",
    description: "Explore lender options",
  },
  {
    id: 5,
    bank: "Kotak Bank",
    short: "KOTAK",
    rate: "10.25%",
    amount: "₹5,00,000",
    emi: "₹10,686",
    tenure: "5 Years",
    fee: "1%",
    color: "#B52B32",
    bg: "#FFF0F0",
    description: "Loan option for comparison",
  },
];

// Lowest interest rate first
const sortedOffers = [...offers].sort(
  (a, b) => parseFloat(a.rate) - parseFloat(b.rate)
);

// ======================================
// ADVANTAGES
// ======================================

const advantages = [
  {
    icon: ShieldCheck,
    title: "Secure Process",
    description:
      "Your information is handled through a structured and secure process.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Compare Offers",
    description:
      "Explore available lender options and compare important loan details.",
  },
  {
    icon: FileText,
    title: "Clear Information",
    description:
      "Understand interest rates, fees and repayment details before deciding.",
  },
  {
    icon: Headset,
    title: "Expert Assistance",
    description:
      "Get guidance to understand the available loan options.",
  },
];

// ======================================
// PROCESS STEPS
// ======================================

const steps = [
  {
    number: "01",
    icon: FileText,
    title: "Submit Details",
    description:
      "Share your basic loan requirements and relevant information.",
  },
  {
    number: "02",
    icon: Search,
    title: "Profile Review",
    description:
      "Your submitted information is reviewed for available options.",
  },
  {
    number: "03",
    icon: Building2,
    title: "Receive Offers",
    description:
      "Explore loan options from participating lenders.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Compare & Choose",
    description:
      "Compare the details and decide what works for you.",
  },
];

// ======================================
// QUIZ QUESTIONS
// ======================================

const quizQuestions = [
  {
    question: "What is the main purpose of loan bidding?",
    options: [
      "To compare loan offers from different lenders",
      "To increase the loan amount automatically",
      "To avoid repayment",
      "To get a loan without eligibility checks",
    ],
    answer: 0,
  },
  {
    question: "What does the interest rate represent?",
    options: [
      "The processing fee",
      "The cost of borrowing money",
      "The total loan amount",
      "The loan duration",
    ],
    answer: 1,
  },
  {
    question: "What is EMI?",
    options: [
      "Estimated Money Investment",
      "Equated Monthly Instalment",
      "Electronic Money Income",
      "Easy Monthly Interest",
    ],
    answer: 1,
  },
  {
    question: "Why should you compare processing fees?",
    options: [
      "They are always zero",
      "They increase your loan tenure",
      "They add to the overall borrowing cost",
      "They determine your credit score",
    ],
    answer: 2,
  },
  {
    question: "What should you check before accepting a loan offer?",
    options: [
      "Only the bank name",
      "Only the loan amount",
      "Only the EMI",
      "Interest rate, EMI, fees and loan terms",
    ],
    answer: 3,
  },
];

// ======================================
// ANIMATION VARIANTS
// ======================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

// ======================================
// BANK OFFER SCOREBOARD
// ======================================

function BankOfferCarousel() {
  return (
    <div className="relative w-full max-w-[420px] mx-auto py-5">
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-10 rounded-full bg-[#DCEDE0] blur-[75px] pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 mb-5 flex items-center justify-between"
      >
        <div>
          <p className="text-[10px] font-bold tracking-[2px] uppercase text-[#087A3D]">
            Bank Rankings
          </p>

          <h3 className="text-xl font-bold text-[#173D2B] mt-1">
            Interest Scoreboard
          </h3>
        </div>

        <div className="rounded-lg bg-[#EDF5EF] px-3 py-2">
          <span className="text-[10px] font-bold text-[#087A3D]">
            TOP 5 BANKS
          </span>
        </div>
      </motion.div>

      <div className="relative z-10 flex flex-col gap-3">
        <AnimatePresence mode="popLayout">
          {sortedOffers.map((offer, index) => (
            <motion.div
              key={offer.id}
              layout
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                layout: {
                  type: "spring",
                  stiffness: 180,
                  damping: 22,
                },
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{
                x: 5,
                borderColor: "#A8CBB2",
              }}
              className={`relative overflow-hidden flex items-center justify-between rounded-xl border bg-white px-4 py-3.5 shadow-[0_5px_18px_rgba(20,65,35,0.06)] ${
                index === 0
                  ? "border-[#D6A91F] shadow-[0_8px_25px_rgba(214,169,31,0.12)]"
                  : "border-[#E5ECE6]"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-extrabold ${
                    index === 0
                      ? "bg-[#D6A91F] text-white"
                      : "bg-[#EDF5EF] text-[#087A3D]"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div>
                  <p className="text-sm font-bold text-[#173D2B]">
                    {offer.bank}
                  </p>

                  {index === 0 && (
                    <p className="text-[9px] font-bold tracking-wide text-[#B28A19] mt-0.5">
                      LOWEST RATE
                    </p>
                  )}
                </div>
              </div>

              <div className="text-right">
                <p
                  className={`text-xl font-extrabold tracking-tight ${
                    index === 0
                      ? "text-[#087A3D]"
                      : "text-[#173D2B]"
                  }`}
                >
                  {offer.rate}
                </p>

                <span className="text-[9px] text-gray-400">
                  per annum
                </span>
              </div>

              {index === 0 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 1.2,
                    ease: "easeOut",
                  }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#D6A91F]"
                />
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <p className="relative z-10 mt-4 text-center text-[10px] text-gray-400">
        Illustrative interest rates for comparison
      </p>
    </div>
  );
}

// ======================================
// LOAN BIDDING EXPLAINED
// ======================================

function LoanBiddingExplained() {
  const features = [
    {
      icon: FileText,
      title: "Share Your Requirements",
      text: "Submit your loan amount, income and basic profile details.",
    },
    {
      icon: Building2,
      title: "Explore Lender Offers",
      text: "Participating lenders can provide suitable loan offers based on your profile.",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Compare & Evaluate",
      text: "Review interest rates, EMI, processing fees and repayment terms.",
    },
  ];

  return (
    <section className="py-20 lg:py-24 bg-white border-y border-[#E7EEE8]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.span
              variants={fadeUp}
              className="text-xs font-bold tracking-[2px] uppercase text-[#087A3D]"
            >
              Understand the concept
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl lg:text-[42px] leading-tight font-bold text-[#173D2B] mt-4"
            >
              What is{" "}
              <span className="text-[#087A3D]">
                Loan Bidding?
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-gray-500 text-sm sm:text-base leading-7 mt-5"
            >
              Loan bidding is a comparison-based process where
              borrowers can explore offers from multiple participating
              lenders. Instead of considering just one option,
              you can review different loan terms and understand
              which offer suits your financial requirements.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 space-y-6"
            >
              {features.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex gap-4 items-start"
                  >
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-[#EDF5EF] flex items-center justify-center">
                      <Icon size={21} className="text-[#087A3D]" />
                    </div>

                    <div>
                      <h3 className="font-bold text-[#173D2B]">
                        {item.title}
                      </h3>

                      <p className="text-sm text-gray-500 leading-6 mt-1">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-[#DDEDE1] rounded-[30px] blur-2xl opacity-60" />

            <div className="relative rounded-[25px] bg-[#F7FAF7] border border-[#E5ECE6] p-6 sm:p-9">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-xs font-bold tracking-widest text-[#087A3D] uppercase">
                    The comparison journey
                  </p>

                  <h3 className="text-xl font-bold text-[#173D2B] mt-2">
                    One requirement.
                    <br />
                    Multiple possibilities.
                  </h3>
                </div>

                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center">
                  <Wallet className="text-[#087A3D]" size={24} />
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 border border-[#E5ECE6] mb-5">
                <p className="text-xs text-gray-400">
                  Your loan requirement
                </p>

                <div className="flex items-center justify-between mt-2">
                  <h3 className="text-2xl font-bold text-[#173D2B]">
                    ₹5,00,000
                  </h3>

                  <span className="text-[10px] bg-[#EDF5EF] text-[#087A3D] font-bold rounded-full px-3 py-1">
                    EXAMPLE
                  </span>
                </div>
              </div>

              <div className="flex justify-center mb-4">
                <div className="h-7 w-[2px] bg-[#C8DDCD]" />
              </div>

              <div className="grid grid-cols-3 gap-3">
                {sortedOffers.slice(0, 3).map((offer) => (
                  <motion.div
                    key={offer.id}
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-xl border border-[#E5ECE6] p-3 text-center"
                  >
                    <p
                      className="text-[10px] font-bold"
                      style={{ color: offer.color }}
                    >
                      {offer.short}
                    </p>

                    <p className="text-lg sm:text-xl font-extrabold text-[#087A3D] mt-3">
                      {offer.rate}
                    </p>

                    <p className="text-[9px] text-gray-400 mt-1">
                      Interest p.a.
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-[#EDF5EF] p-4 flex items-center gap-3">
                <CheckCircle2 className="text-[#087A3D] shrink-0" size={20} />

                <p className="text-xs leading-5 text-[#173D2B]">
                  Compare the complete loan terms before making a decision.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// // ======================================
// // VIDEO + QUIZ SECTION
// // ======================================

// function LoanBiddingQuiz() {
//   const [currentQuestion, setCurrentQuestion] = useState(0);
//   const [selectedAnswer, setSelectedAnswer] = useState(null);
//   const [answers, setAnswers] = useState([]);
//   const [submitted, setSubmitted] = useState(false);

//   const question = quizQuestions[currentQuestion];

//   const score = answers.reduce(
//     (total, answer, index) =>
//       total + (answer === quizQuestions[index].answer ? 1 : 0),
//     0
//   );

//   const progress = submitted
//     ? 100
//     : (currentQuestion / quizQuestions.length) * 100;

//   const handleNext = () => {
//     if (selectedAnswer === null) return;

//     const updatedAnswers = [...answers, selectedAnswer];

//     setAnswers(updatedAnswers);
//     setSelectedAnswer(null);

//     if (currentQuestion === quizQuestions.length - 1) {
//       setSubmitted(true);
//     } else {
//       setCurrentQuestion((prev) => prev + 1);
//     }
//   };

//   const voucherCode = `EKPAISA-${score}WIN-2026`;

//   return (
//     <section className="py-20 lg:py-24 bg-[#F5F9F5]">
//       <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="max-w-[650px] mx-auto text-center mb-14"
//         >
//           <span className="text-xl font-bold tracking-[2px] uppercase text-[#087A3D]">
//             Learn & Win
//           </span>

//           <h2 className="text-3xl sm:text-4xl font-bold text-[#173D2B] mt-4">
//             Learn about loans.
//             <span className="text-[#087A3D]">
//               {" "}Test your knowledge.
//             </span>
//           </h2>

//           <p className="text-sm sm:text-base leading-7 text-gray-500 mt-4">
//             Now that you understand loan bidding, watch the video
//             and take our 5-question challenge. Answer every question
//             correctly to qualify for the voucher reward.
//           </p>
//         </motion.div>

//         <div className="grid lg:grid-cols-2 gap-7 items-stretch">
//           {/* VIDEO SIDE */}

//           <motion.div
//             initial={{ opacity: 0, x: -25 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//             className="rounded-[24px] overflow-hidden bg-[#103D27] shadow-[0_15px_40px_rgba(7,92,48,0.10)]"
//           >
//             <div className="p-6 sm:p-8">
//               <div className="flex items-center justify-between gap-3">
//                 <span className="text-[10px] font-bold tracking-[2px] text-[#B8E0C5] uppercase">
//                   Watch & Learn
//                 </span>

//                 <span className="text-[10px] text-white/60">
//                   Finance Education
//                 </span>
//               </div>

//               <h3 className="text-2xl font-bold text-white mt-4">
//                 Understand Finance & Loan Decisions
//               </h3>

//               <p className="text-sm text-white/65 leading-6 mt-3 mb-7">
//                 Explore financial charts, money management and
//                 the importance of understanding borrowing costs.
//               </p>

//               {/* FINANCE RELATED VIDEO */}

//               <div className="relative overflow-hidden rounded-2xl bg-black aspect-video border border-white/10">
//                 <video
//                   controls
//                   playsInline
//                   preload="metadata"
//                   poster="https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=1200"
//                   className="w-full h-full object-cover"
//                 >
//                      <source
//       src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
//       type="video/mp4"
//     />

//                   Your browser does not support HTML video.
//                 </video>
//               </div>

//               <div className="flex items-center gap-3 mt-6">
//                 <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
//                   <Play size={17} className="text-[#D6A91F]" />
//                 </div>

//                 <div>
//                   <p className="text-sm font-semibold text-white">
//                     Learn before you borrow
//                   </p>

//                   <p className="text-[11px] text-white/50 mt-1">
//                     Finance and loan education
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </motion.div>

//           {/* QUIZ SIDE */}

//           <motion.div
//             initial={{ opacity: 0, x: 25 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//             className="rounded-[24px] bg-white border border-[#E5ECE6] p-6 sm:p-8 shadow-[0_15px_40px_rgba(7,92,48,0.06)]"
//           >
//             <div className="flex items-center justify-between">
//               <div>
//                 <span className="text-[10px] font-bold tracking-[2px] uppercase text-[#087A3D]">
//                   EkPaisa Challenge
//                 </span>

//                 <h3 className="text-2xl font-bold text-[#173D2B] mt-2">
//                   Loan Knowledge Quiz
//                 </h3>
//               </div>

//               <div className="w-12 h-12 rounded-xl bg-[#EDF5EF] flex items-center justify-center">
//                 <Trophy className="text-[#087A3D]" size={23} />
//               </div>
//             </div>

//             <div className="flex items-center justify-between mt-8 mb-3">
//               <p className="text-xs font-semibold text-gray-500">
//                 {submitted
//                   ? "Quiz completed"
//                   : `Question ${currentQuestion + 1} of 5`}
//               </p>

//               <p className="text-xs font-bold text-[#087A3D]">
//                 {Math.round(progress)}% completed
//               </p>
//             </div>

//             <div className="h-2 rounded-full bg-[#EDF3EE] overflow-hidden">
//               <motion.div
//                 animate={{ width: `${progress}%` }}
//                 transition={{ duration: 0.4 }}
//                 className="h-full rounded-full bg-[#087A3D]"
//               />
//             </div>

//             <AnimatePresence mode="wait">
//               {!submitted ? (
//                 <motion.div
//                   key={currentQuestion}
//                   initial={{ opacity: 0, x: 20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   exit={{ opacity: 0, x: -20 }}
//                   transition={{ duration: 0.25 }}
//                   className="mt-8"
//                 >
//                   <h4 className="text-lg sm:text-xl font-bold leading-7 text-[#173D2B]">
//                     {question.question}
//                   </h4>

//                   <div className="space-y-3 mt-6">
//                     {question.options.map((option, index) => {
//                       const isSelected = selectedAnswer === index;

//                       return (
//                         <button
//                           key={index}
//                           type="button"
//                           onClick={() => setSelectedAnswer(index)}
//                           className={`w-full text-left flex items-center gap-3 rounded-xl border p-4 transition-all duration-200 ${
//                             isSelected
//                               ? "border-[#087A3D] bg-[#EDF5EF] shadow-[0_0_0_2px_rgba(8,122,61,0.07)]"
//                               : "border-[#E7EEE8] bg-white hover:border-[#A8CBB2] hover:bg-[#FAFCFA]"
//                           }`}
//                         >
//                           <span
//                             className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-xs font-bold ${
//                               isSelected
//                                 ? "bg-[#087A3D] text-white"
//                                 : "bg-[#F0F4F0] text-gray-500"
//                             }`}
//                           >
//                             {String.fromCharCode(65 + index)}
//                           </span>

//                           <span
//                             className={`text-sm font-medium leading-5 ${
//                               isSelected
//                                 ? "text-[#075C30]"
//                                 : "text-gray-600"
//                             }`}
//                           >
//                             {option}
//                           </span>

//                           {isSelected && (
//                             <CheckCircle2
//                               size={18}
//                               className="text-[#087A3D] ml-auto shrink-0"
//                             />
//                           )}
//                         </button>
//                       );
//                     })}
//                   </div>

//                   <div className="mt-8 flex items-center justify-between gap-3">
//                     <span className="text-xs text-gray-400">
//                       Select one correct answer
//                     </span>

//                     <button
//                       type="button"
//                       disabled={selectedAnswer === null}
//                       onClick={handleNext}
//                       className="inline-flex items-center gap-2 rounded-xl bg-[#075C30] px-6 py-3 text-sm font-bold text-white hover:bg-[#064B28] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
//                     >
//                       {currentQuestion === 4
//                         ? "Finish Quiz"
//                         : "Next Question"}

//                       <ChevronRight size={17} />
//                     </button>
//                   </div>
//                 </motion.div>
//               ) : (
//                 <motion.div
//                   key="result"
//                   initial={{ opacity: 0, scale: 0.95 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   transition={{ duration: 0.4 }}
//                   className="mt-8 text-center"
//                 >
//                   {score === 5 ? (
//                     <>
//                       <div className="w-20 h-20 mx-auto rounded-full bg-[#FFF5D9] flex items-center justify-center">
//                         <Trophy size={38} className="text-[#D6A91F]" />
//                       </div>

//                       <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#087A3D] mt-5">
//                         <Sparkles size={15} />
//                         Perfect Score
//                       </span>

//                       <h3 className="text-3xl font-extrabold text-[#173D2B] mt-2">
//                         Congratulations!
//                       </h3>

//                       <p className="text-sm text-gray-500 mt-3 leading-6">
//                         Amazing! You answered all 5 questions correctly
//                         and qualified for the voucher reward.
//                       </p>

//                       <div className="rounded-2xl bg-[#EDF5EF] border border-[#DCEBDD] p-5 mt-7">
//                         <Gift
//                           size={28}
//                           className="mx-auto text-[#087A3D]"
//                         />

//                         <p className="text-xs font-bold uppercase tracking-wider text-[#087A3D] mt-3">
//                           Your Demo Voucher Code
//                         </p>

//                         <p className="text-xl sm:text-2xl font-extrabold tracking-wide text-[#173D2B] mt-3">
//                           {voucherCode}
//                         </p>

//                         <p className="text-[10px] text-gray-500 mt-3">
//                           Demo code only. Actual voucher redemption
//                           requires backend verification.
//                         </p>

//                         <button
//                           type="button"
//                           onClick={() => {
//                             navigator.clipboard?.writeText(voucherCode);
//                           }}
//                           className="mt-4 rounded-lg bg-[#075C30] text-white px-5 py-2.5 text-xs font-bold hover:bg-[#064B28] transition-all"
//                         >
//                           Copy Voucher Code
//                         </button>
//                       </div>
//                     </>
//                   ) : (
//                     <>
//                       <div className="w-20 h-20 mx-auto rounded-full bg-[#FFF0F0] flex items-center justify-center">
//                         <XCircle size={38} className="text-[#C45B5B]" />
//                       </div>

//                       <h3 className="text-2xl font-bold text-[#173D2B] mt-5">
//                         Good Try!
//                       </h3>

//                       <p className="text-sm text-gray-500 mt-3 leading-6">
//                         You scored {score} out of 5.
//                         A perfect score of 5/5 is required
//                         to qualify for the voucher reward.
//                       </p>

//                       <div className="bg-[#F5F8F5] rounded-xl p-5 mt-6">
//                         <p className="text-4xl font-extrabold text-[#087A3D]">
//                           {score}/5
//                         </p>

//                         <p className="text-xs text-gray-500 mt-2">
//                           Your final quiz score
//                         </p>
//                       </div>
//                     </>
//                   )}
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </motion.div>
//         </div>

//         <p className="text-center text-[11px] text-gray-400 mt-7">
//           Quiz is for educational purposes. Voucher eligibility,
//           issuance and redemption must be governed by official
//           EkPaisa campaign terms.
//         </p>
//       </div>
//     </section>
//   );
// }

// ======================================
// MAIN LOAN BIDDING PAGE
// ======================================

export default function LoanBidding() {
  return (
    <main className="bg-[#F8FAF8] overflow-hidden text-[#173D2B]">

      {/* HERO SECTION */}

      <section className="relative min-h-[620px] flex items-center">
        <div className="max-w-[1200px] mx-auto w-full px-5 sm:px-8 py-16 lg:py-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="relative z-10"
            >
              <motion.div
                variants={fadeUp}
                className="inline-flex items-center gap-2 border border-[#DDE8DF] bg-white rounded-full px-4 py-2 mb-7"
              >
                <span className="w-2 h-2 rounded-full bg-[#087A3D]" />

                <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-[#087A3D]">
                  A Smarter Way to Compare Loans
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="text-[43px] sm:text-[54px] lg:text-[58px] leading-[1.08] font-bold tracking-[-2px] text-[#173D2B]"
              >
                Your Loan.
                <br />

                <span className="text-[#087A3D]">
                  More Choices.
                </span>

                <br />

                Better Decisions.
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-7 max-w-[530px] text-[15px] sm:text-base leading-7 text-gray-500"
              >
                Explore loan options from participating lenders,
                compare important details and make a more informed
                borrowing decision with EkPaisa.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-wrap items-center gap-5 mt-8"
              >
                <a
                  href="#offers"
                  className="inline-flex items-center gap-3 rounded-xl bg-[#075C30] hover:bg-[#064B28] text-white px-7 py-4 text-sm font-semibold shadow-lg shadow-green-900/10 transition-all"
                >
                  Explore Loan Offers
                  <ArrowRight size={18} />
                </a>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#075C30] hover:gap-3 transition-all"
                >
                  How it works
                  <ArrowUpRight size={17} />
                </a>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="flex flex-wrap gap-x-6 gap-y-3 mt-8"
              >
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <ShieldCheck size={16} className="text-[#087A3D]" />
                  Secure process
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <CheckCircle2 size={16} className="text-[#087A3D]" />
                  Clear comparison
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Handshake size={16} className="text-[#087A3D]" />
                  Informed decisions
                </div>
              </motion.div>
            </motion.div>

            {/* SCOREBOARD */}

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-10 w-full"
            >
              <BankOfferCarousel />
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUST HIGHLIGHTS */}

      <section className="py-8 border-y border-[#E7EEE8] bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: ShieldCheck, title: "Secure Process" },
            { icon: Building2, title: "Multiple Lenders" },
            { icon: ChartNoAxesCombined, title: "Easy Comparison" },
            { icon: Headset, title: "Helpful Support" },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#EDF5EF] flex items-center justify-center">
                  <Icon size={20} className="text-[#087A3D]" />
                </div>

                <span className="text-sm font-semibold text-[#173D2B]">
                  {item.title}
                </span>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}

      <section id="how-it-works" className="py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-[650px] mx-auto text-center mb-14"
          >
            <span className="text-xs font-bold tracking-[2px] uppercase text-[#087A3D]">
              Simple process
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-4 text-[#173D2B]">
              A clearer way to explore loan options.
            </h2>

            <p className="text-gray-500 text-sm sm:text-base leading-7 mt-4">
              Understand each step of the loan comparison journey
              before making your decision.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  whileHover={{
                    y: -7,
                    borderColor: "#A8CBB2",
                  }}
                  className="bg-white border border-[#E8EEE9] rounded-2xl p-6 transition-all duration-300"
                >
                  <div className="flex justify-between items-center mb-7">
                    <div className="w-12 h-12 rounded-xl bg-[#EDF5EF] flex items-center justify-center">
                      <Icon size={22} className="text-[#087A3D]" />
                    </div>

                    <span className="text-2xl font-bold text-[#DCE9DF]">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#173D2B]">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-6 text-gray-500 mt-3">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LOAN BIDDING DETAILS */}

      <LoanBiddingExplained />

      {/* VIDEO + QUIZ DIRECTLY BELOW LOAN BIDDING DETAILS */}

      {/* <LoanBiddingQuiz /> */}

      {/* BANK OFFERS */}

      <section id="offers" className="py-20 bg-white border-y border-[#E7EEE8]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-[650px] mb-12">
            <span className="text-xs font-bold tracking-[2px] uppercase text-[#087A3D]">
              Explore lender options
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-4 text-[#173D2B]">
              Compare offers with clarity.
            </h2>

            <p className="text-gray-500 text-sm sm:text-base leading-7 mt-4">
              Review the key details of different lender options
              and understand the costs involved.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sortedOffers.map((offer, index) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                  boxShadow: "0 20px 40px rgba(7, 92, 48, 0.13)",
                  borderColor: "#087A3D",
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="rounded-2xl border border-[#E5ECE6] bg-[#FCFDFC] p-6 transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm"
                      style={{
                        backgroundColor: offer.bg,
                        color: offer.color,
                      }}
                    >
                      {offer.short}
                    </div>

                    <div>
                      <h3 className="font-bold text-[#173D2B]">
                        {offer.bank}
                      </h3>

                      <p className="text-xs text-gray-400">
                        Lender option
                      </p>
                    </div>
                  </div>

                  <BadgeCheck size={21} className="text-[#087A3D]" />
                </div>

                <div className="rounded-xl p-4 mb-5 bg-[#F0F6F1]">
                  <p className="text-xs text-gray-500">
                    Interest rate
                  </p>

                  <p className="text-3xl font-bold text-[#087A3D] mt-1">
                    {offer.rate}

                    <span className="text-xs font-medium text-gray-500 ml-1">
                      p.a.
                    </span>
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    ["Loan amount", offer.amount],
                    ["Estimated EMI", offer.emi],
                    ["Tenure", offer.tenure],
                    ["Processing fee", offer.fee],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex justify-between gap-3 text-sm"
                    >
                      <span className="text-gray-500">
                        {label}
                      </span>

                      <span className="font-semibold text-[#173D2B]">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#E8EEE9] mt-5 pt-4">
                  <p className="text-xs text-gray-400">
                    {offer.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-xs text-gray-400 leading-5 mt-6">
            Note: The rates, EMI amounts and fees shown are
            illustrative examples only, not confirmed or live
            lender offers. Actual terms depend on lender
            eligibility and approval.
          </p>
        </div>
      </section>

      {/* ADVANTAGES */}

      <section className="py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-[650px] mb-12">
            <span className="text-xs font-bold tracking-[2px] uppercase text-[#087A3D]">
              Why EkPaisa
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-4 text-[#173D2B]">
              Make decisions with better information.
            </h2>

            <p className="text-gray-500 leading-7 mt-4">
              A loan decision deserves clarity, careful comparison
              and an understanding of the repayment commitment.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {advantages.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{
                    y: -7,
                    borderColor: "#A8CBB2",
                    boxShadow: "0 15px 30px rgba(7, 92, 48, 0.08)",
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="bg-white rounded-2xl border border-[#E7EEE8] p-6 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#EDF5EF] flex items-center justify-center mb-5">
                    <Icon size={22} className="text-[#087A3D]" />
                  </div>

                  <h3 className="font-bold text-lg text-[#173D2B]">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-500 leading-6 mt-3">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="pb-20 px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-[1200px] mx-auto rounded-[28px] bg-[#075C30] px-7 sm:px-12 py-12 sm:py-16 relative overflow-hidden"
        >
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              rotate: [0, 15, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute w-72 h-72 rounded-full border border-white/10 -right-20 -top-24 pointer-events-none"
          />

          <div className="absolute w-52 h-52 rounded-full border border-white/10 right-20 -bottom-36 pointer-events-none" />

          <div className="relative z-10 max-w-[650px]">
            <span className="text-xs font-bold tracking-[2px] uppercase text-[#B8E0C5]">
              Take the next step
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4">
              Better choices start with clear information.
            </h2>

            <p className="text-sm sm:text-base leading-7 text-white/70 mt-5">
              Explore your loan options, compare important details
              and understand your repayment commitment before choosing.
            </p>

            <a
              href="#offers"
              className="inline-flex items-center gap-3 mt-8 rounded-xl bg-gradient-to-r from-[#D6A91F] to-[#EABD4C] px-7 py-4 text-sm font-bold text-[#173D2B] hover:brightness-105 transition-all"
            >
              Explore Loan Offers
              <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
