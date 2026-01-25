import React, { useState } from "react";
import { testimonials } from "../assets/content";
import { Minus, PlusIcon, Star } from "lucide-react";

export default function Testimonials() {
  const [numberOfTest, setnumberOfTest] = useState(6);
  const limitedTest = testimonials.slice(0, numberOfTest);

  return (
    <section className="bg-linear-to-b to-primary-1500 from-primary-1300  ">
      <div className="wrapper flex flex-col items-center gap-20 max-w-7xl mx-auto sectionPadd">
        <HeadingTest />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-6 mask-b-from-60% ">
          {limitedTest.map((item) => (
            <TestimonialCard data={item} key={item.id} />
          ))}
        </div>
        {/* SHOW MORE */}
        <button
          onClick={() =>
            setnumberOfTest((prev) =>
              prev >= testimonials.length ? 6 : testimonials.length
            )
          }
          className="border border-primary-50 rounded-full p-4 text-primary-50 flex items-center gap-2 transition-colors ease-in hover:bg-primary-600 cursor-pointer"
        >
          {numberOfTest >= testimonials.length ? (
            <span className="flex items-center gap-1.5">
              show less
              <Minus />
            </span>
          ) : (
            <span className="flex items-center gap-1.5">
              show more
              <PlusIcon />
            </span>
          )}
        </button>
      </div>
    </section>
  );
}

function HeadingTest() {
  return (
    <div className="flex flex-col gap-8 items-center max-w-md">
      <div className="badge p-3 rounded-full bg-primary-250">Testimonials</div>
      <h2 className="text-4xl font-semibold text-primary-50 text-center ">
        What our AI-powered notetakers have to say
      </h2>
      <div className="subheading text-primary-150 text-sm text-center">
        <p>
          NoteFlow has helped 1000’s supercharge their productivity with cutting
          edge AI note taking tools{" "}
        </p>
      </div>
    </div>
  );
}
function TestimonialCard({ data }) {
  const unfilledStars = 5 - data.rating;

  return (
    <div
      key={data.id}
      className="flex bg-primary-1300 p-8  flex-col gap-8 text-primary-50 rounded-lg max-w-64 h-fit "
    >
      <div className="flex items-center space-x-1">
        {Array.from({ length: data.rating }).map((_) => (
          <Star className="size-5  fill-primary-50" />
        ))}
        {Array.from({ length: unfilledStars }).map((_) => (
          <Star className="size-5 " />
        ))}
      </div>
      <p className="text-sm">{data.description}</p>
      <UserData data={data} />
    </div>
  );
}
function UserData({ data }) {
  return (
    <div className="flex items-center gap-2">
      <img src={data.src} alt={data.alt} className="rounded-full size-10" />
      <div>
        <h2 className="text-primary-100 font-semibold">{data.name}</h2>
        <p className="text-sm">{data.title}</p>
      </div>
    </div>
  );
}
