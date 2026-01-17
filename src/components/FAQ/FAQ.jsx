import React, { useState } from "react";
import { frequentlyAskedQuestions } from "../../assets/content";
import { ArrowDownIcon } from "lucide-react";

export default function FAQ() {
  const [activeCategory, setactiveCategory] = useState(
    frequentlyAskedQuestions[0].id
  );

  return (
    <section className="bg-linear-to-b from-primary-1500 to-primary-1300  py-28 px-25 flex flex-col items-center gap-20">
      <HeadingFaq />
      <QuestionCategoryBills
        setactiveCategory={setactiveCategory}
        activeCategory={activeCategory}
      />
      <Questions activeCategory={activeCategory} />
    </section>
  );
}

function HeadingFaq() {
  return (
    <div className="flex flex-col gap-8 items-center">
      <h2 className="text-4xl font-semibold text-primary-50 ">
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
    <div className="flex items-center space-x-2 ">
      {frequentlyAskedQuestions.map((item) => (
        <button
          key={item.id}
          onClick={() => setactiveCategory(item.id)}
          className={`rounded-full px-4 py-2 hover:bg-primary-600 text-primary-50 cursor-pointer border border-primary-50 transition-colors ease-in hover:text-black ${
            activeCategory == item.id && "bg-primary-600 text-black!"
          }`}
        >
          {item.category}
        </button>
      ))}
    </div>
  );
}

function Questions({ activeCategory }) {
  const questions = frequentlyAskedQuestions.find(
    (item) => item.id == activeCategory
  ).questions;
  const [activeAnswer, setactiveAnswer] = useState(questions[0].id);
  return (
    <div className="flex flex-col gap-14 items-start">
      {questions.map((question) => {
        return (
          <div
            onClick={() => setactiveAnswer(question.id)}
            className="flex flex-col space-y-2 text-primary-50 w-xl cursor-pointer transition-all ease-in  "
          >
            {/* QUESTION AND ICONS */}
            <div className="flex items-center justify-between p-2 ">
              {/* icon + quest */}
              <div className="flex items-center space-x-3">
                <question.Icon className="border rounded-sm p-1" />
                <p>{question.question}</p>
              </div>
              <ArrowDownIcon
                className={`${
                  question.id == activeAnswer && "rotate-45 "
                } transition-transform ease-in`}
              />
            </div>

            <p
              className={`text-sm ml-10 max-w-md text-primary-200 transition-all ease-in`}
            >
              {question.id == activeAnswer && question.answer}
            </p>
          </div>
        );
      })}
    </div>
  );
}
