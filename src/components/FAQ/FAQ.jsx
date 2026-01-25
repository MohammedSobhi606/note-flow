import React, { useState } from "react";
import { frequentlyAskedQuestions } from "../../assets/content";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

const animatebills = {
  initial: {
    y: -20,
    opacity: 0,
  },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      ease: "easeIn",
    },
  },
};
const animateQues = {
  initial: {
    opacity: 0,
    x: -20,
    y: -20,
  },
  animate: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duartion: 0.1,
    },
  },
};

export default function FAQ() {
  const [activeCategory, setactiveCategory] = useState(
    frequentlyAskedQuestions[0].id
  );

  return (
    <section className="bg-linear-to-b from-primary-1500 to-primary-1300  ">
      <div className="wrapper flex flex-col items-center gap-20 container mx-auto sectionPadd">
        <HeadingFaq />
        <QuestionCategoryBills
          setactiveCategory={setactiveCategory}
          activeCategory={activeCategory}
        />
        <Questions activeCategory={activeCategory} />
      </div>
    </section>
  );
}

function HeadingFaq() {
  return (
    <div className="flex flex-col gap-8 items-center text-center">
      <h2 className="text-3xl md:text-4xl font-semibold text-primary-50 ">
        Frequently Asked Questions
      </h2>
      <div className="subheading text-primary-150 text-sm">
        <p>The most commonly asked questions about NoteFlow. </p>
        <p>
          Have any other questions?
          <a href="#" className="underline">
            Chat with our expert tech team
          </a>
        </p>
      </div>
    </div>
  );
}

function QuestionCategoryBills({ setactiveCategory, activeCategory }) {
  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.1 }}
      className="flex items-center flex-wrap  gap-2  "
    >
      {frequentlyAskedQuestions.map((item) => (
        <motion.button
          key={item.id}
          onClick={() => setactiveCategory(item.id)}
          className={`rounded-full px-4 py-2 hover:bg-primary-600 text-primary-50 cursor-pointer border border-primary-50 transition-colors ease-in hover:text-black ${
            activeCategory == item.id && "bg-primary-600 text-black!"
          }`}
          variants={animatebills}
        >
          {item.category}
        </motion.button>
      ))}
    </motion.div>
  );
}

function Questions({ activeCategory }) {
  const questions = frequentlyAskedQuestions.find(
    (item) => item.id == activeCategory
  ).questions;
  const [activeAnswer, setactiveAnswer] = useState(questions[0].id);
  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      transition={{ staggerChildren: 0.2 }}
      className="flex flex-col  items-center w-full max-w-xl"
    >
      {questions.map((question) => {
        return (
          <motion.div
            key={question.id}
            variants={animateQues}
            onClick={() => setactiveAnswer(question.id)}
            className="flex flex-col space-y-2 text-primary-50 w-full cursor-pointer transition-all ease-in  "
          >
            {/* QUESTION AND ICONS */}
            <div className="flex items-center justify-between p-2 ">
              {/* icon + quest */}
              <div className="flex items-center space-x-3 text-xl">
                <question.Icon className="border rounded-sm p-1 size-8" />
                <p>{question.question}</p>
              </div>
              <ChevronDown
                className={`${
                  question.id == activeAnswer && "rotate-180 "
                } transition-transform ease-in`}
              />
            </div>

            <p
              className={`text-sm ml-16 max-w-md text-primary-900 transition-all ease-in`}
            >
              {question.id == activeAnswer && question.answer}
            </p>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
